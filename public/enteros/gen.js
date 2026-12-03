/* Revision generators: Unidad 4, números enteros (1º ESO). Harder than the textbook; every answer is computed, not typed in. */
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const shuf = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const sgn = () => (Math.random() < 0.5 ? -1 : 1);
const M = '−'; // proper minus sign
const f = (v) => (v < 0 ? M + (-v) : String(v));               // plain number
const pn = (v) => (v < 0 ? `(${M}${-v})` : String(v));         // negatives in brackets
const sp = (v) => (v < 0 ? `(${M}${-v})` : `(+${v})`);         // signed, as in the book
const pw = (b, n) => `${b}<sup>${n}</sup>`;
const sup = (v, n) => pw(pn(v), n);

/* ---------- expression trees ---------- */
const N = (v) => ({ k: 'n', v });
const Gp = (c) => ({ k: 'g', c });
const prec = (o) => (o === '+' || o === '-' ? 1 : 2);
const isOp = (x) => x.k === 'o';
function mk(o, l, r) {
  if (prec(o) === 2 && isOp(l) && prec(l.o) === 1) l = Gp(l);
  if (isOp(r) && ((o === '-' && prec(r.o) === 1) || o === '*' || o === '/')) r = Gp(r);
  return { k: 'o', o, l, r };
}
function ev(n) {
  if (n.k === 'n') return n.v;
  if (n.k === 'g') return ev(n.c);
  const a = ev(n.l), b = ev(n.r); if (a === null || b === null) return null;
  let v; if (n.o === '+') v = a + b; else if (n.o === '-') v = a - b; else if (n.o === '*') v = a * b; else { if (b === 0 || a % b !== 0) return null; v = a / b; }
  return Math.abs(v) > 400 ? null : v;
}
const hasG = (n) => (n.k === 'g' ? true : n.k === 'o' ? hasG(n.l) || hasG(n.r) : false);
const height = (n) => (n.k === 'g' ? 1 + height(n.c) : n.k === 'o' ? Math.max(height(n.l), height(n.r)) : 0);
const count = (n) => (n.k === 'n' ? 1 : n.k === 'g' ? count(n.c) : count(n.l) + count(n.r));
const OPS = { '+': ' + ', '-': ` ${M} `, '*': ' · ', '/': ' : ' };
function show(n) {
  if (n.k === 'n') return pn(n.v);
  if (n.k === 'o') return show(n.l) + OPS[n.o] + show(n.r);
  const h = height(n.c); const [a, b] = h === 0 ? ['(', ')'] : ['[', ']'];
  return a + show(n.c) + b;
}
function leaf() { return N(ri(1, 9) * sgn()); }
function sub(d) { return d > 0 && Math.random() < 0.65 ? Gp(expr(d - 1)) : leaf(); }
function expr(d) {
  if (d <= 0) return leaf();
  const r = Math.random();
  if (r < 0.28) return mk('+', sub(d), sub(d));
  if (r < 0.55) return mk('-', sub(d), sub(d));
  if (r < 0.8) return mk('*', sub(d), sub(d));
  for (let t = 0; t < 40; t++) { const l = sub(d), den = ri(2, 6) * sgn(), v = ev(l); if (v !== null && v !== 0 && v % den === 0) return mk('/', l, N(den)); }
  return mk('*', sub(d), sub(d));
}
function ops(n, set) { if (n.k === 'o') { set.add(n.o); ops(n.l, set); ops(n.r, set); } else if (n.k === 'g') ops(n.c, set); return set; }
function bigExpr(minNums, maxNums, minH) {
  for (let t = 0; t < 8000; t++) {
    const e = expr(3), v = ev(e); if (v === null || e.k !== 'o') continue;
    const c = count(e), s = ops(e, new Set());
    if (c < minNums || c > maxNums || height(e) < minH || !s.has('/') || !s.has('*') || Math.abs(v) > 250) continue;
    return e;
  }
  return mk('-', N(12), mk('*', N(-3), Gp(mk('+', N(4), N(-9)))));
}
/* step-by-step working in the style of the book */
function steps(root) {
  const out = []; let t = root;
  const innerG = (n, a) => { if (n.k === 'g') { if (!hasG(n.c)) a.push(n); else innerG(n.c, a); } else if (n.k === 'o') { innerG(n.l, a); innerG(n.r, a); } return a; };
  const rebuild = (n, set) => (n.k === 'g' ? (set.has(n) ? N(ev(n.c)) : Gp(rebuild(n.c, set))) : n.k === 'o' ? { k: 'o', o: n.o, l: rebuild(n.l, set), r: rebuild(n.r, set) } : n);
  while (hasG(t)) {
    const gs = innerG(t, []), cap = gs.map((g) => `${show(g.c)} = ${f(ev(g.c))}`).join('; ');
    t = rebuild(t, new Set(gs)); out.push(`Primero los paréntesis más interiores (${cap}): ${show(t)}`);
  }
  const tok = []; (function w(n) { if (n.k === 'n') tok.push({ n: n.v }); else { w(n.l); tok.push({ o: n.o }); w(n.r); } })(t);
  const str = (a) => a.map((x) => (x.o ? OPS[x.o] : pn(x.n))).join('');
  if (tok.some((x) => x.o === '*' || x.o === '/')) {
    const nt = [], cap = []; let i = 0;
    while (i < tok.length) {
      if (i + 1 < tok.length && (tok[i + 1].o === '*' || tok[i + 1].o === '/')) {
        let acc = tok[i].n, left = pn(acc); let j = i + 1;
        while (j < tok.length && (tok[j].o === '*' || tok[j].o === '/')) { const b = tok[j + 1].n; left += OPS[tok[j].o] + pn(b); acc = tok[j].o === '*' ? acc * b : acc / b; j += 2; }
        cap.push(`${left} = ${f(acc)}`); nt.push({ n: acc }); i = j;
      } else { nt.push(tok[i]); i++; }
      if (i < tok.length) { nt.push(tok[i]); i++; }
    }
    out.push(`Después multiplicaciones y divisiones (${cap.join('; ')}): ${str(nt)}`); tok.splice(0, tok.length, ...nt);
  }
  if (tok.length > 1) {
    const terms = [{ s: 1, v: tok[0].n }]; for (let i = 1; i < tok.length; i += 2) terms.push({ s: tok[i].o === '+' ? 1 : -1, v: tok[i + 1].n });
    const flat = terms.map((x, i) => { const v = x.s * x.v; return i === 0 ? f(v) : (v < 0 ? ` ${M} ${-v}` : ` + ${v}`); }).join('');
    if (terms.some((x, i) => i > 0 && (x.v < 0)) || terms[0].v < 0) out.push(`Quitamos los paréntesis (+ por − da −, − por − da +): ${flat}`);
    out.push(`Sumamos y restamos de izquierda a derecha: ${f(terms.reduce((a, x) => a + x.s * x.v, 0))}`);
  }
  return out;
}
const divisors = (n) => { let c = 0; for (let k = 1; k <= n; k++) if (n % k === 0) c++; return c; };
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));

const G = {};
/* ---------- A. multiplicación y división ---------- */
G.mSigns = () => { const n = ri(5, 7), xs = Array.from({ length: n }, () => ri(1, 4) * sgn()), v = xs.reduce((a, b) => a * b, 1), neg = xs.filter((x) => x < 0).length;
  return { t: 'mul', kind: 'num', q: `Calcula: ${xs.map(pn).join(' · ')}`, a: { nums: [v] }, work: [`Cuenta los factores negativos: hay ${neg}. ${neg % 2 ? 'Es impar, así que el producto es negativo.' : 'Es par, así que el producto es positivo.'}`, `Multiplica los valores absolutos: ${xs.map((x) => Math.abs(x)).join(' · ')} = ${Math.abs(v)}.`, `Resultado: ${f(v)}`] }; };
G.mMissing = () => { const a = ri(11, 19) * sgn(), b = ri(6, 14) * sgn(), p = a * b;
  return { t: 'mul', kind: 'num', q: `Halla el número entero que falta: ${pn(a)} · □ = ${p > 0 ? '+' : M}${Math.abs(p)}`, a: { nums: [b] }, work: [`Se trata de la operación inversa: □ = (${p > 0 ? '+' : M}${Math.abs(p)}) : ${pn(a)}.`, `Los signos ${(p < 0) === (a < 0) ? 'son iguales, así que el cociente es positivo' : 'son distintos, así que el cociente es negativo'}: ${Math.abs(p)} : ${Math.abs(a)} = ${Math.abs(b)}.`, `□ = ${f(b)}. Comprobación: ${pn(a)} · ${pn(b)} = ${f(p)}.`] }; };
G.mChain = () => { const a = ri(2, 6), b = ri(2, 6), c = ri(2, 5), s = [sgn(), sgn(), sgn()], N0 = a * b * c * s[0], x = -s[1] * a, y = -s[2] * b, z = Math.round(N0 / x / y) , res = N0 / x / y;
  return { t: 'mul', kind: 'num', q: `Calcula de izquierda a derecha: ${sp(N0)} : ${sp(x)} : ${sp(y)}`, a: { nums: [res] }, work: [`Primero ${sp(N0)} : ${sp(x)} = ${f(N0 / x)}.`, `Luego ${pn(N0 / x)} : ${sp(y)} = ${f(res)}.`] }; };
G.mAssoc = () => { const q = ri(2, 4), r = ri(2, 4), p = ri(2, 5), s1 = sgn(), s2 = sgn(), s3 = sgn(), A = p * q * r * 1 * s1, B = q * s2, C = r * s3, v1 = A / (B / C), v2 = (A / B) / C;
  return { t: 'mul', kind: 'num', q: `Calcula ${sp(A)} : [${sp(B)} : ${sp(C)}] ${M} [${sp(A)} : ${sp(B)}] : ${sp(C)}`, a: { nums: [v1 - v2] }, work: [`Primera parte: ${sp(B)} : ${sp(C)} = ${f(B / C)}; después ${sp(A)} : ${pn(B / C)} = ${f(v1)}.`, `Segunda parte: ${sp(A)} : ${sp(B)} = ${f(A / B)}; después ${pn(A / B)} : ${sp(C)} = ${f(v2)}.`, `Resta: ${pn(v1)} ${M} ${pn(v2)} = ${f(v1 - v2)}.`, `La división no es asociativa: agrupar de otra forma cambia el resultado.`] }; };
G.mPairs = () => { const n = pick([12, 18, 20, 24, 30, 36, 40, 48]), d = divisors(n), ds = []; for (let k = 1; k <= n; k++) if (n % k === 0) ds.push(k);
  return { t: 'mul', kind: 'num', q: `¿Cuántos pares ordenados de números enteros (a, b) cumplen a · b = ${M}${n}? (Por ejemplo, (2, ${M}${n / 2}) y (${M}${n / 2}, 2) son pares distintos.)`, a: { nums: [2 * d] }, work: [`Los divisores positivos de ${n} son ${ds.join(', ')}: ${d} divisores.`, `Para el producto negativo, un factor es positivo y el otro negativo. Si a es positivo (${d} posibilidades), b queda determinado y es negativo.`, `Lo mismo si a es negativo (otras ${d}).`, `Total: 2 · ${d} = ${2 * d} pares.`] }; };
G.mFact = () => { const n = ri(5, 8), v = (n % 2 ? -1 : 1) * fact(n), xs = Array.from({ length: n }, (_, i) => pn(-(i + 1)));
  return { t: 'mul', kind: 'num', q: `Calcula: ${xs.join(' · ')}`, a: { nums: [v] }, work: [`Hay ${n} factores negativos: ${n % 2 ? 'impar, el resultado es negativo' : 'par, el resultado es positivo'}.`, `1 · 2 · … · ${n} = ${fact(n)}.`, `Resultado: ${f(v)}`] }; };
G.mCount = () => { const k = ri(3, 7), hi = ri(20, 60), xs = []; for (let x = -100; x <= 100; x++) if (x * -k > 0 && x * -k < hi) xs.push(x);
  return { t: 'mul', kind: 'num', q: `¿Cuántos números enteros x cumplen que ${M}${k} · x es positivo y menor que ${hi}?`, a: { nums: [xs.length] }, work: [`Para que ${M}${k} · x sea positivo, x tiene que ser negativo.`, `Además ${k} · |x| < ${hi}, es decir |x| < ${hi / k}.`, `Los valores son ${xs.slice(0, 3).join(', ')}${xs.length > 3 ? ', …, ' + xs[xs.length - 1] : ''}: ${xs.length} números.`] }; };

/* ---------- B. operaciones combinadas ---------- */
G.cBig = () => { const e = bigExpr(7, 11, 2), v = ev(e), st = steps(e);
  return { t: 'comb', kind: 'num', q: `Calcula: ${show(e)}`, a: { nums: [v] }, work: [...st, `Resultado: ${f(v)}`] }; };
G.cBigMid = () => { const e = bigExpr(5, 7, 1), v = ev(e), st = steps(e);
  return { t: 'comb', kind: 'num', q: `Calcula: ${show(e)}`, a: { nums: [v] }, work: [...st, `Resultado: ${f(v)}`] }; };
G.cMissing = () => { for (let t = 0; t < 500; t++) { const m = ri(2, 6) * sgn(), p = ri(1, 9) * sgn(), q = ri(1, 9) * sgn(), k = ri(5, 20) * sgn(), x = ri(-9, 9);
    if (x === 0) continue; const r = k - (m * (x - p) + q); if (Math.abs(r) > 99) continue;
    const eq = `${f(k)} ${M} [${pn(m)} · (□ ${p < 0 ? '+ ' + (-p) : M + ' ' + p}) ${q < 0 ? M + ' ' + (-q) : '+ ' + q}] = ${f(r)}`;
    return { t: 'comb', kind: 'num', q: `Halla el número entero □ que hace cierta la igualdad: ${eq}`, a: { nums: [x] }, work: [`Trabaja hacia atrás. Primero, lo que se resta a ${f(k)} vale ${f(k)} ${M} ${pn(r)} = ${f(k - r)}.`, `Así ${pn(m)} · (□ ${p < 0 ? '+ ' + (-p) : M + ' ' + p}) ${q < 0 ? M + ' ' + (-q) : '+ ' + q} = ${f(k - r)}, y ${pn(m)} · (□ ${p < 0 ? '+ ' + (-p) : M + ' ' + p}) = ${f(k - r - q)}.`, `Dividimos entre ${pn(m)}: □ ${p < 0 ? '+ ' + (-p) : M + ' ' + p} = ${f((k - r - q) / m)}.`, `□ = ${f(x)}.`] }; }
  return G.cBigMid(); };
G.cSigns = () => { const n = ri(6, 7), tm = Array.from({ length: n }, () => ri(2, 19) * sgn()), s = Array.from({ length: n }, () => (Math.random() < 0.5 ? '+' : '-'));
  let str = sp(tm[0]).replace('(+', '(+'); let val = tm[0], nums = [f(tm[0])]; const terms = [tm[0]];
  for (let i = 1; i < n; i++) { str += ` ${s[i] === '+' ? '+' : M} ${sp(tm[i])}`; const t = s[i] === '+' ? tm[i] : -tm[i]; val += t; terms.push(t); }
  const flat = terms.map((v, i) => (i === 0 ? f(v) : v < 0 ? ` ${M} ${-v}` : ` + ${v}`)).join('');
  return { t: 'comb', kind: 'num', q: `Quita los paréntesis y opera: ${str}`, a: { nums: [val] }, work: [`Aplica las reglas de los signos: sumar un negativo es restar; restar un negativo es sumar; restar un positivo es restar.`, `Queda: ${flat}.`, `Resultado: ${f(val)}`] }; };
G.cGroup = () => { const a = ri(2, 9) * sgn(), b = ri(2, 12) * sgn(), c = ri(2, 12) * sgn(), d = ri(2, 12) * sgn(), den = ri(2, 6);
  const nn = (b - c) * den * sgn(); // make (b-c)·... divisible
  const x = ri(2, 9) * sgn(), y = ri(2, 9) * sgn(), z = ri(2, 9) * sgn(); const v1 = x - y, v2 = z; const t = (x * z - y * z); // (x − y)·z
  const w = ri(2, 6) * sgn(); const top = (x - y) * z * w; const bot = w; const val = top / bot; // ((x−y)·z·w) : w
  return { t: 'comb', kind: 'num', q: `Calcula: [(${f(x)} ${M} ${pn(y)}) · ${pn(z)} · ${pn(w)}] : ${pn(w)} + ${pn(a)} · ${pn(b)}`, a: { nums: [val + a * b] }, work: [`Paréntesis interior: ${f(x)} ${M} ${pn(y)} = ${f(x - y)}.`, `Dentro del corchete: ${pn(x - y)} · ${pn(z)} · ${pn(w)} = ${f(top)}.`, `Dividimos: ${pn(top)} : ${pn(w)} = ${f(val)}. (Se podía simplificar el ${f(w)}.)`, `Multiplicamos aparte: ${pn(a)} · ${pn(b)} = ${f(a * b)}.`, `Sumamos: ${f(val)} + ${pn(a * b)} = ${f(val + a * b)}.`] }; };

/* ---------- C. potencias ---------- */
G.pTrap = () => { const a = ri(2, 4), n = ri(2, 5), P = Math.pow(-a, n), Q = -Math.pow(a, n), forms = [
  { s: `${sup(-a, n)} + (${M}${pw(a, n)})`, v: P + Q }, { s: `${sup(-a, n)} ${M} (${M}${pw(a, n)})`, v: P - Q }, { s: `${M}${pw(a, n)} ${M} ${sup(-a, n)}`, v: Q - P }, { s: `${sup(-a, n)} · (${M}${pw(a, n)})`, v: P * Q }], F = pick(forms);
  return { t: 'pot', kind: 'num', q: `Calcula: ${F.s}`, a: { nums: [F.v] }, work: [`${sup(-a, n)} = ${f(P)}, porque la base negativa está dentro del paréntesis y el exponente ${n} es ${n % 2 ? 'impar' : 'par'}.`, `${M}${pw(a, n)} = ${M}(${a}${n > 1 ? ' · ' + a : ''}…) = ${f(Q)}: aquí el signo menos no se eleva, solo se aplica al final.`, `Sustituye y opera: ${F.s.replace(/<sup>/g, '^').replace(/<\/sup>/g, '')} = ${f(F.v)}.`] }; };
G.pRules = () => { const a = ri(2, 3) * sgn(), m = ri(3, 6), n = ri(2, 5), k = ri(2, m + n - 1), e = m + n - k, v = Math.pow(a, e);
  return { t: 'pot', kind: 'num', q: `Reduce a una sola potencia y calcula: ${sup(a, m)} · ${sup(a, n)} : ${sup(a, k)}`, a: { nums: [v] }, work: [`Mismo base: al multiplicar se suman los exponentes y al dividir se restan.`, `${sup(a, m)} · ${sup(a, n)} = ${sup(a, m + n)}.`, `${sup(a, m + n)} : ${sup(a, k)} = ${sup(a, e)}.`, `${sup(a, e)} = ${f(v)}`] }; };
G.pSameExp = () => { const a = ri(2, 4) * sgn(), b = ri(2, 4) * sgn(), n = ri(3, 5), mul = Math.random() < 0.5;
  if (mul) { const v = Math.pow(a * b, n); return { t: 'pot', kind: 'num', q: `Calcula usando las propiedades: ${sup(a, n)} · ${sup(b, n)}`, a: { nums: [v] }, work: [`Mismo exponente: (a · b)<sup>n</sup> = a<sup>n</sup> · b<sup>n</sup>.`, `${sup(a, n)} · ${sup(b, n)} = ${sup(a * b, n)}.`, `${sup(a * b, n)} = ${f(v)}`] }; }
  const v = Math.pow(a, n); return { t: 'pot', kind: 'num', q: `Calcula usando las propiedades: ${sup(a * b, n)} : ${sup(b, n)}`, a: { nums: [v] }, work: [`Mismo exponente: (a : b)<sup>n</sup> = a<sup>n</sup> : b<sup>n</sup>, al revés.`, `${sup(a * b, n)} : ${sup(b, n)} = ${sup(a, n)}.`, `${sup(a, n)} = ${f(v)}`] }; };
G.pExpUnknown = () => { const a = ri(2, 4) * sgn(), n = ri(3, 7), v = Math.pow(a, n);
  return { t: 'pot', kind: 'num', q: `¿Qué exponente positivo hace cierta la igualdad? ${pn(a)}<sup>□</sup> = ${f(v)}`, a: { nums: [n] }, work: [`Multiplica ${pn(a)} por sí mismo hasta llegar a ${f(v)}.`, `${Array.from({ length: n }, (_, i) => f(Math.pow(a, i + 1))).join(', ')}: se llega en el paso ${n}.`, `□ = ${n}`] }; };
G.pZeroOne = () => { const a = ri(2, 9) * sgn(), n1 = ri(10, 99), n2 = n1 + ri(1, 2) * 1, v = 1 + Math.pow(-1, n1) - Math.pow(-1, n2) + 0;
  return { t: 'pot', kind: 'num', q: `Calcula: ${sup(a, 0)} + ${sup(-1, n1)} ${M} ${sup(-1, n2)} + 0<sup>5</sup>`, a: { nums: [v] }, work: [`Cualquier número distinto de 0 elevado a 0 vale 1: ${sup(a, 0)} = 1.`, `${sup(-1, n1)} = ${f(Math.pow(-1, n1))} (exponente ${n1 % 2 ? 'impar' : 'par'}) y ${sup(-1, n2)} = ${f(Math.pow(-1, n2))} (exponente ${n2 % 2 ? 'impar' : 'par'}).`, `0<sup>5</sup> = 0.`, `1 + ${pn(Math.pow(-1, n1))} ${M} ${pn(Math.pow(-1, n2))} + 0 = ${f(v)}`] }; };
G.pAlt = () => { const k = pick([1999, 2000, 2026, 2027, 100, 101, 1000]), v = k % 2 ? -1 : 0;
  return { t: 'pot', kind: 'num', q: `Calcula: ${sup(-1, 1)} + ${sup(-1, 2)} + ${sup(-1, 3)} + … + ${sup(-1, k)}   (suma de las potencias de ${M}1 desde el exponente 1 hasta el ${k})`, a: { nums: [v] }, work: [`Los términos alternan: ${M}1, +1, ${M}1, +1, …`, `Cada pareja (${M}1 + 1) suma 0.`, k % 2 ? `Hay ${k} términos, un número impar: sobran las ${(k - 1) / 2} parejas (suman 0) y queda el último término, ${sup(-1, k)} = ${M}1.` : `Hay ${k} términos, un número par: son ${k / 2} parejas que suman 0.`, `Resultado: ${f(v)}`] }; };
G.pMix = () => { const a = ri(2, 3), b = ri(2, 3), c = ri(2, 4), v = -Math.pow(a, 2) * Math.pow(-b, 2) - Math.pow(-c, 3);
  return { t: 'pot', kind: 'num', q: `Calcula: ${M}${pw(a, 2)} · ${sup(-b, 2)} ${M} ${sup(-c, 3)}`, a: { nums: [v] }, work: [`${M}${pw(a, 2)} = ${f(-a * a)}.`, `${sup(-b, 2)} = ${f(b * b)}.`, `${sup(-c, 3)} = ${f(-c * c * c)}.`, `${pn(-a * a)} · ${b * b} ${M} ${pn(-c * c * c)} = ${f(-a * a * b * b)} + ${c * c * c} = ${f(v)}`] }; };

/* ---------- D. raíces ---------- */
const SQ = [4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400];
const rt = (n) => Math.round(Math.sqrt(n));
G.rExpr = () => { const a = pick(SQ), b = pick(SQ), c = pick(SQ.slice(0, 12)), v = rt(a) - rt(b) - (-rt(c));
  return { t: 'raiz', kind: 'num', q: `Calcula: √(+${a}) ${M} √(+${b}) ${M} (${M}√(+${c}))`, a: { nums: [v] }, work: [`√(+${a}) = ${rt(a)}; √(+${b}) = ${rt(b)}; √(+${c}) = ${rt(c)}. Por convenio la raíz es la positiva.`, `${rt(a)} ${M} ${rt(b)} ${M} (${M}${rt(c)}) = ${rt(a)} ${M} ${rt(b)} + ${rt(c)} = ${f(v)}`] }; };
G.rExists = () => { const cases = [
  () => { const n = pick(SQ); return { s: `√(${M}${n})`, v: null, why: `No existe: el cuadrado de un número entero nunca es negativo.` }; },
  () => { const n = pick(SQ); return { s: `${M}√(${M}${n})`, v: null, why: `El radicando es negativo, así que la raíz no existe (el signo de delante no lo arregla).` }; },
  () => { const n = pick(SQ); return { s: `${M}√(+${n})`, v: -rt(n), why: `√(+${n}) = ${rt(n)}, y el signo menos de delante da ${M}${rt(n)}.` }; },
  () => { const n = pick([15, 20, 50, 200, 1000]); return { s: `√(+${n})`, v: null, why: `${n} no es un cuadrado perfecto, así que no tiene solución entera.` }; },
  () => ({ s: '√0', v: 0, why: `0 · 0 = 0, así que √0 = 0.` })], c = pick(cases)();
  return { t: 'raiz', kind: 'num', q: `Escribe la solución entera, si existe (si no existe, escribe: no existe): ${c.s}`, a: c.v === null ? { text: 'noexiste' } : { nums: [c.v] }, work: [c.why] }; };
G.rBetween = () => { let n; do n = ri(20, 300); while (rt(n) ** 2 === n); const lo = Math.floor(Math.sqrt(n));
  return { t: 'raiz', kind: 'num', q: `Completa con dos enteros consecutivos (escribe los dos números): □ < √(+${n}) < □`, a: { nums: [lo, lo + 1] }, work: [`${lo}² = ${lo * lo} y ${lo + 1}² = ${(lo + 1) ** 2}.`, `Como ${lo * lo} < ${n} < ${(lo + 1) ** 2}, entonces ${lo} < √${n} < ${lo + 1}.`] }; };
const TRI = [[3, 4], [5, 12], [8, 15], [6, 8], [9, 12], [7, 24], [20, 21], [12, 16]];
G.rSum = () => { const [a, b] = pick(TRI), c = Math.round(Math.hypot(a, b)), A = a * a, B = b * b, v = c - (a + b);
  return { t: 'raiz', kind: 'num', q: `Calcula y observa la diferencia: √(+${A} + ${B}) ${M} (√(+${A}) + √(+${B}))`, a: { nums: [v] }, work: [`Primero la suma dentro de la raíz: ${A} + ${B} = ${A + B}, y √${A + B} = ${c}.`, `Por otro lado √${A} + √${B} = ${a} + ${b} = ${a + b}.`, `${c} ${M} ${a + b} = ${f(v)}. La raíz de una suma NO es la suma de las raíces.`] }; };
G.rCount = () => { const n = ri(100, 400), cnt = Math.floor(Math.sqrt(n - 1)), mode = pick(['sq', 'x2']);
  if (mode === 'sq') return { t: 'raiz', kind: 'num', q: `¿Cuántos números enteros positivos menores que ${n} son cuadrados perfectos?`, a: { nums: [cnt] }, work: [`Buscamos k² < ${n} con k ≥ 1.`, `${cnt}² = ${cnt * cnt} < ${n}, pero ${cnt + 1}² = ${(cnt + 1) ** 2} ya no.`, `Son ${cnt} cuadrados (1², 2², …, ${cnt}²).`] };
  return { t: 'raiz', kind: 'num', q: `¿Cuántos números enteros x (positivos, negativos o cero) cumplen x² < ${n}?`, a: { nums: [2 * cnt + 1] }, work: [`Hace falta |x| ≤ ${cnt}, porque ${cnt}² = ${cnt * cnt} < ${n} y ${cnt + 1}² = ${(cnt + 1) ** 2} ya no.`, `Desde ${M}${cnt} hasta ${cnt} hay ${cnt} negativos, el 0 y ${cnt} positivos.`, `Total: ${2 * cnt + 1}.`] }; };
G.rMultiple = () => { const m = pick([12, 18, 20, 24, 28, 32, 40, 45, 48, 50, 52, 54, 60, 72, 75, 98, 108, 150]); let k = 1; while (rt(m * k) ** 2 !== m * k) k++;
  const fz = []; let x = m; for (let p = 2; p <= x; p++) { let e = 0; while (x % p === 0) { x /= p; e++; } if (e) fz.push(`${p}${e > 1 ? '<sup>' + e + '</sup>' : ''}`); }
  return { t: 'raiz', kind: 'num', q: `¿Cuál es el menor número entero positivo por el que hay que multiplicar ${m} para obtener un cuadrado perfecto?`, a: { nums: [k] }, work: [`Descomponemos: ${m} = ${fz.join(' · ')}.`, `Un cuadrado perfecto tiene todos los exponentes pares, así que multiplicamos por los primos que tienen exponente impar.`, `Eso da ${k}: ${m} · ${k} = ${m * k} = ${rt(m * k)}².`] }; };

/* ---------- E. problemas y razonamiento ---------- */
G.qAbs = () => { const mode = pick([0, 1, 2]);
  if (mode === 0) { const n = ri(5, 15); return { t: 'prob', kind: 'num', q: `¿Cuántos números enteros tienen un valor absoluto menor que ${n}?`, a: { nums: [2 * n - 1] }, work: [`Hay que tener |x| ≤ ${n - 1}.`, `Desde ${M}${n - 1} hasta ${n - 1}: ${n - 1} negativos, el 0 y ${n - 1} positivos.`, `${2 * (n - 1) + 1}`] }; }
  if (mode === 1) { const a = ri(2, 6), b = a + ri(3, 7); return { t: 'prob', kind: 'num', q: `¿Cuántos números enteros tienen un valor absoluto comprendido entre ${a} y ${b}, ambos incluidos?`, a: { nums: [2 * (b - a + 1)] }, work: [`Positivos: de ${a} a ${b}, hay ${b - a + 1}.`, `Negativos: de ${M}${b} a ${M}${a}, otros ${b - a + 1}.`, `Total: ${2 * (b - a + 1)}.`] }; }
  const n = ri(4, 12); return { t: 'prob', kind: 'num', q: `¿Cuál es la suma de todos los números enteros cuyo valor absoluto es menor que ${n}?`, a: { nums: [0] }, work: [`Son los enteros desde ${M}${n - 1} hasta ${n - 1}.`, `Cada positivo se cancela con su opuesto, y el 0 no suma nada.`, `Suma: 0.`] }; };
G.qSum = () => { const a = ri(6, 15), b = ri(3, 12); let s = 0; for (let x = -a + 1; x < b; x++) s += x;
  return { t: 'prob', kind: 'num', q: `Suma todos los números enteros comprendidos entre ${M}${a} y +${b} (sin incluir esos dos números).`, a: { nums: [s] }, work: [`Los números son ${f(-a + 1)}, …, ${b - 1}.`, `Los de ${M}${Math.min(a - 1, b - 1)} a ${Math.min(a - 1, b - 1)} se cancelan por parejas.`, `Quedan los ${a > b ? 'negativos desde ' + f(-(a - 1)) + ' hasta ' + f(-b) : 'positivos desde ' + a + ' hasta ' + (b - 1)}: la suma es ${f(s)}.`] }; };
G.qWord = () => { const m = ri(0, 2);
  if (m === 0) { const s = -ri(3, 12), u = ri(2, 5), h1 = ri(3, 6), d = ri(2, 6), h2 = ri(2, 5), v = s + u * h1 - d * h2;
    return { t: 'prob', kind: 'num', q: `A las 8:00 la temperatura es de ${M}${-s} °C. Durante ${h1} horas sube ${u} °C cada hora y después, durante ${h2} horas, baja ${d} °C cada hora. ¿Qué temperatura hay al final? (Escribe solo el número, con su signo.)`, a: { nums: [v] }, work: [`Sube: ${h1} · (+${u}) = +${u * h1}.`, `Baja: ${h2} · (${M}${d}) = ${M}${d * h2}.`, `${f(s)} + ${u * h1} ${M} ${d * h2} = ${f(v)} °C.`] }; }
  if (m === 1) { const s = -ri(40, 120), r = ri(3, 6), c = ri(15, 40), i = ri(2, 4), g = ri(30, 60), v = s - r * c + i * g;
    return { t: 'prob', kind: 'num', q: `Una cuenta bancaria tiene un saldo de ${M}${-s} €. Se pagan ${r} recibos de ${c} € y se ingresan ${i} cheques de ${g} €. ¿Cuál es el saldo final? (Escribe solo el número, con su signo.)`, a: { nums: [v] }, work: [`Recibos: ${r} · (${M}${c}) = ${M}${r * c}.`, `Cheques: ${i} · (+${g}) = +${i * g}.`, `${f(s)} ${M} ${r * c} + ${i * g} = ${f(v)} €.`] }; }
  const s = -ri(60, 150), u = ri(5, 15), t1 = ri(3, 6), d = ri(4, 9), t2 = ri(3, 6), v = s + u * t1 - d * t2;
  return { t: 'prob', kind: 'num', q: `Un submarino está a ${M}${-s} m (profundidad negativa). Sube ${u} m cada minuto durante ${t1} minutos y luego baja ${d} m cada minuto durante ${t2} minutos. ¿A qué altura queda? (Escribe solo el número, con su signo.)`, a: { nums: [v] }, work: [`Sube: ${t1} · ${u} = ${u * t1} m.`, `Baja: ${t2} · ${d} = ${d * t2} m.`, `${f(s)} + ${u * t1} ${M} ${d * t2} = ${f(v)} m.`] }; };
G.qDice = () => { const m = ri(0, 2), sums = new Set(), prods = new Set(); let zero = 0;
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) { sums.add(a - b); prods.add(a * -b); if (a - b === 0) zero++; }
  const head = 'Un dado tiene las caras +1, +2, +3, +4, +5, +6 y otro dado tiene las caras −1, −2, −3, −4, −5, −6. Se lanzan los dos a la vez.';
  if (m === 0) return { t: 'prob', kind: 'num', q: `${head} ¿Cuántos resultados distintos puede tener la suma de las dos caras?`, a: { nums: [sums.size] }, work: [`La suma más pequeña es +1 + (${M}6) = ${M}5 y la más grande, +6 + (${M}1) = +5.`, `Salen todos los enteros de ${M}5 a +5, incluido el 0: ${sums.size} resultados.`] };
  if (m === 1) return { t: 'prob', kind: 'num', q: `${head} ¿De cuántas formas distintas (de las 36 combinaciones) la suma es 0?`, a: { nums: [zero] }, work: [`La suma es 0 cuando las dos caras son opuestas: (+1, ${M}1), (+2, ${M}2), …, (+6, ${M}6).`, `Son ${zero} combinaciones.`] };
  return { t: 'prob', kind: 'num', q: `${head} ¿Cuántos resultados distintos puede tener el producto de las dos caras?`, a: { nums: [prods.size] }, work: [`El producto siempre es negativo: ${M}(a · b) con a y b entre 1 y 6.`, `Valores distintos de a · b: ${[...new Set([...prods].map((x) => -x))].sort((x, y) => x - y).join(', ')}.`, `Son ${prods.size} productos distintos.`] }; };
const TF = [
  ['(−5)² = −25', false, '(−5)² = (−5) · (−5) = +25. Es −5² (sin paréntesis) lo que vale −25.'],
  ['−3⁴ y (−3)⁴ son el mismo número.', false, '−3⁴ = −81, pero (−3)⁴ = +81.'],
  ['Si el exponente es impar, el resultado es siempre negativo.', false, 'Solo si la base es negativa. (+3)³ = +27.'],
  ['El cuadrado de cualquier número entero distinto de 0 es positivo.', true, 'Positivo · positivo = positivo y negativo · negativo = positivo.'],
  ['√(a²) = a para cualquier número entero a.', false, 'Con a = −3: √(9) = 3, que no es −3. Siempre sale la raíz positiva.'],
  ['Hay exactamente dos números enteros x tales que x² = 49.', true, 'x = 7 y x = −7.'],
  ['(−2)¹⁰ es mayor que (−2)¹¹.', true, '(−2)¹⁰ = +1024 y (−2)¹¹ = −2048.'],
  ['La división de números enteros cumple la propiedad asociativa.', false, '(24 : 6) : 2 = 2, pero 24 : (6 : 2) = 8.'],
  ['La multiplicación de números enteros cumple la propiedad asociativa.', true, 'Agrupar los factores de distinta forma no cambia el producto.'],
  ['Un número entero positivo siempre tiene dos raíces cuadradas enteras.', false, 'El 15 no tiene raíces cuadradas enteras; solo los cuadrados perfectos las tienen.'],
  ['(−a)ⁿ = −aⁿ para cualquier exponente n.', false, 'Solo si n es impar. Con n = 2 y a = 3: (−3)² = 9 y −3² = −9.'],
  ['El producto de cuatro números enteros negativos es positivo.', true, 'Cuatro es par, así que los signos se cancelan por parejas.'],
  ['La diferencia de dos números enteros es siempre menor que su suma.', false, 'Con 5 y −3: 5 − (−3) = 8 y 5 + (−3) = 2.'],
  ['El opuesto de la suma de dos números es igual a la suma de sus opuestos.', true, '−(a + b) = (−a) + (−b).'],
  ['√(a² + b²) = a + b', false, 'Con a = 3 y b = 4: √25 = 5, pero 3 + 4 = 7.'],
  ['(−1)ⁿ vale +1 si n es par y −1 si n es impar.', true, 'Cada factor extra de −1 cambia el signo.'],
  ['(+4) : (−5) es un número entero.', false, '4 no es múltiplo de 5, así que no tiene resultado entero.'],
  ['(−7) : 0 = 0', false, 'No se puede dividir entre 0: la operación no tiene resultado.'],
  ['(−3)⁰ = 1', true, 'Cualquier número distinto de 0 elevado a 0 vale 1.'],
  ['Hay números enteros que son iguales a su valor absoluto y a su opuesto a la vez.', true, 'Solo el 0: |0| = 0 y −0 = 0.']];
G.qTF = () => { const [s, v, why] = pick(TF); return { t: 'prob', kind: 'tf', q: `¿Verdadero o falso? ${s.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m) => `<sup>${[...m].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')}</sup>`)}`, a: { tf: v }, work: [why] }; };

const POOL = {
  mul: [G.mSigns, G.mMissing, G.mChain, G.mAssoc, G.mPairs, G.mFact, G.mCount],
  comb: [G.cBig, G.cBig, G.cBigMid, G.cMissing, G.cSigns, G.cGroup],
  pot: [G.pTrap, G.pRules, G.pSameExp, G.pExpUnknown, G.pZeroOne, G.pAlt, G.pMix],
  raiz: [G.rExpr, G.rExists, G.rBetween, G.rSum, G.rCount, G.rMultiple],
  prob: [G.qAbs, G.qSum, G.qWord, G.qDice, G.qTF, G.qTF]
};
/* ---------- grading ---------- */
function gradeAns(spec, typed) {
  const t = String(typed).trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (spec.tf !== undefined) return t === (spec.tf ? 'v' : 'f') || t === (spec.tf ? 'verdadero' : 'falso');
  if (spec.text) return t.replace(/[^a-z]/g, '') === spec.text || t.replace(/[^a-z]/g, '') === 'imposible';
  const s = t.replace(/[−–—]/g, '-').replace(/([+-])\s+(?=\d)/g, '$1').replace(/(\d)[.\s](?=\d{3}\b)/g, '$1');
  const got = (s.match(/[+-]?\d+/g) || []).map(Number);
  return got.length === spec.nums.length && got.every((x, i) => x === spec.nums[i]);
}
const ansText = (spec) => (spec.tf !== undefined ? (spec.tf ? 'Verdadero' : 'Falso') : spec.text ? 'No existe' : spec.nums.map(f).join(' y '));
