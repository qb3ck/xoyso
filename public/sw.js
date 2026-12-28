// Offline support for the times tables pages only. Everything else goes straight to the network.
const V='tables-v2';
const PAGES=['/tables','/tables-guide','/config.js','/icon.svg','/tables.webmanifest'];
const OWN=new Set(['/tables','/tables.html','/tables-guide','/tables-guide.html','/config.js','/icon.svg','/tables.webmanifest']);
const key=p=>p.replace(/\.html$/,'');           // /tables.html and /tables are the same page
const clean=r=>r&&r.redirected?new Response(r.body,{status:200,headers:r.headers}):r; // a redirected response can't answer a page load
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(PAGES.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok&&c.put(u,clean(r))).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  const own=u.origin===location.origin&&OWN.has(u.pathname);
  if(!(font||own))return;
  const k=own?new Request(location.origin+key(u.pathname)):r;
  e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(k,{ignoreSearch:true});
    const net=fetch(own&&r.mode==='navigate'?k.url:r).then(async res=>{if(res&&(res.ok||res.type==='opaque'))await c.put(k,clean(res.clone()));return clean(res)}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    return (await net)||new Response(own?'<meta name=viewport content="width=device-width"><body style="font-family:sans-serif;padding:2em"><h2>Not saved yet</h2><p>Open this page once with an internet connection, then it will work offline.</p>':'Offline',{status:own?200:503,headers:{'Content-Type':own?'text/html':'text/plain'}})}))});
