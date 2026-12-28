// Offline support for the times tables pages only. Everything else goes straight to the network.
const V='tables-v1';
const PAGES=['/tables','/tables.html','/tables-guide','/tables-guide.html','/config.js','/icon.svg','/tables.webmanifest'];
const OWN=new Set(PAGES);
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(PAGES.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(!(font||(u.origin===location.origin&&OWN.has(u.pathname))))return;
  e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    return (await net)||new Response('Offline',{status:503})}))});
