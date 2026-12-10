/* Unidad 4 (págs. 80–101), números enteros: revisión completa, nivel por encima del libro. Se carga después de /enteros/gen.js y reutiliza sus ayudas. */
const G1 = {};
const sg = (v) => (v < 0 ? M + (-v) : '+' + v);                 // number with explicit sign
const tm = (v, first) => (first ? f(v) : v < 0 ? ` ${M} ${-v}` : ` + ${v}`); // term in a sum
const flatSum = (xs) => xs.map((v, i) => tm(v, i === 0)).join('');
const absn = (v) => `|${f(v)}|`;

/* ---------- 1. recta, orden, valor absoluto ---------- */
G1.rOrder = () => { const s = new Set(); while (s.size < 6) s.add(ri(-12, 12)); const xs = [...s], up = Math.random() < 0.5, o = [...xs].sort((a, b) => (up ? a - b : b - a));
  return { t: 'rec', kind: 'num', q: `Ordena de ${up ? 'menor a mayor' : 'mayor a menor'} (escribe los seis números separados por espacios): ${xs.map(f).join(', ')}`, a: { nums: o }, work: [up ? 'En la recta, un número es menor cuanto más a la izquierda está: primero los negativos más grandes en valor absoluto.' : 'Empieza por el que está más a la derecha en la recta.', `Orden: ${o.map(f).join(', ')}`] }; };
G1.rBetween = () => { const a = ri(-15, -2), b = ri(-1, 14), m = Math.random() < 0.5;
  return m ? { t: 'rec', kind: 'num', q: `¿Cuántos números enteros hay entre ${f(a)} y ${f(b)}, sin contar esos dos?`, a: { nums: [b - a - 1] }, work: [`Van desde ${f(a + 1)} hasta ${f(b - 1)}.`, `Hay ${b - 1} ${M} ${pn(a + 1)} + 1 = ${b - a - 1} números (el 0 también cuenta).`] }
    : { t: 'rec', kind: 'num', q: `¿Cuántos números enteros hay entre ${f(a)} y ${f(b)}, incluyendo esos dos?`, a: { nums: [b - a + 1] }, work: [`Van desde ${f(a)} hasta ${f(b)}.`, `${b} ${M} ${pn(a)} + 1 = ${b - a + 1} números.`] }; };
G1.rAbsExpr = () => { const a = ri(2, 15) * sgn(), b = ri(2, 15) * sgn(), c = ri(2, 15) * sgn(), v = Math.abs(a) - Math.abs(b) + Math.abs(c), neg = Math.random() < 0.5;
  if (neg) { const w = -Math.abs(a) - Math.abs(b) + Math.abs(c); return { t: 'rec', kind: 'num', q: `Calcula: ${M}${absn(a)} ${M} ${absn(b)} + ${absn(c)}`, a: { nums: [w] }, work: [`${absn(a)} = ${Math.abs(a)}, ${absn(b)} = ${Math.abs(b)}, ${absn(c)} = ${Math.abs(c)}.`, `El signo menos de delante de la barra se aplica después: ${M}${Math.abs(a)} ${M} ${Math.abs(b)} + ${Math.abs(c)} = ${f(w)}`] }; }
  return { t: 'rec', kind: 'num', q: `Calcula: ${absn(a)} ${M} ${absn(b)} + ${absn(c)}`, a: { nums: [v] }, work: [`${absn(a)} = ${Math.abs(a)}, ${absn(b)} = ${Math.abs(b)}, ${absn(c)} = ${Math.abs(c)}.`, `${Math.abs(a)} ${M} ${Math.abs(b)} + ${Math.abs(c)} = ${f(v)}`] }; };
G1.rOpp = () => { const a = ri(2, 20) * sgn(), k = ri(2, 5), v = k % 2 ? -a : a;
  return { t: 'rec', kind: 'num', q: `¿Cuál es el número ${k === 2 ? 'opuesto del opuesto' : k === 3 ? 'opuesto del opuesto del opuesto' : `que se obtiene al calcular el opuesto ${k} veces seguidas`} de ${f(a)}?`, a: { nums: [v] }, work: [`Cada vez que tomas el opuesto cambias el signo.`, `${k} cambios de signo: ${k % 2 ? 'número impar, el signo queda cambiado' : 'número par, el signo queda igual'}.`, `Resultado: ${f(v)}`] }; };
G1.rDist = () => { const m = ri(0, 2);
  if (m === 0) { const a = ri(-14, -1), b = ri(1, 14); return { t: 'rec', kind: 'num', q: `¿Cuántas unidades hay entre ${f(a)} y +${b} en la recta numérica?`, a: { nums: [b - a] }, work: [`Desde ${f(a)} hasta 0 hay ${-a} unidades y de 0 a ${b} hay ${b} más.`, `${-a} + ${b} = ${b - a}`] }; }
  if (m === 1) { const a = ri(-12, 12), k = ri(3, 15), left = Math.random() < 0.5; return { t: 'rec', kind: 'num', q: `¿Qué número está ${k} unidades a la ${left ? 'izquierda' : 'derecha'} de ${f(a)} en la recta?`, a: { nums: [left ? a - k : a + k] }, work: [left ? `A la izquierda los números son menores: ${f(a)} ${M} ${k}.` : `A la derecha los números son mayores: ${f(a)} + ${k}.`, `Resultado: ${f(left ? a - k : a + k)}`] }; }
  const a = ri(-15, -1), h = ri(2, 12), b = a + 2 * h; return { t: 'rec', kind: 'num', q: `¿Qué número está justo en medio de ${f(a)} y ${f(b)}, a la misma distancia de los dos?`, a: { nums: [a + h] }, work: [`La distancia entre ellos es ${b - a}; la mitad es ${h}.`, `${f(a)} + ${h} = ${f(a + h)}`] }; };
G1.rSeq = () => { const s = ri(-14, 3), d0 = ri(2, 4) * sgn(), st = sgn() > 0 ? 1 : -1, xs = [s]; let d = d0;
  for (let i = 0; i < 6; i++) { xs.push(xs[i] + d); d += st; }
  const shown = xs.slice(0, 5);
  return { t: 'rec', kind: 'num', q: `Escribe los dos números que siguen en esta serie (separados por un espacio): ${shown.map(f).join(', ')}, …`, a: { nums: [xs[5], xs[6]] }, work: [`Mira las diferencias entre términos: ${shown.slice(1).map((x, i) => f(x - shown[i])).join(', ')}.`, `La diferencia ${st > 0 ? 'aumenta' : 'disminuye'} 1 cada vez, así que las siguientes son ${f(xs[5] - xs[4])} y ${f(xs[6] - xs[5])}.`, `${f(xs[4])} → ${f(xs[5])} → ${f(xs[6])}`] }; };
G1.rClass = () => { const xs = shuf([-9, -6, -4, -2, 0, 1, 3, 5, 7, 8, 11, -11].map((x) => x)).slice(0, 9), k = ri(-5, 4), gt = Math.random() < 0.5, c = xs.filter((x) => (gt ? x > k : x < k)).length;
  return { t: 'rec', kind: 'num', q: `De los números ${xs.map(f).join(', ')}, ¿cuántos son ${gt ? 'mayores' : 'menores'} que ${f(k)}?`, a: { nums: [c] }, work: [`Colócalos en la recta: ${gt ? 'mayores' : 'menores'} son los que quedan a la ${gt ? 'derecha' : 'izquierda'} de ${f(k)}.`, `Los que cumplen: ${xs.filter((x) => (gt ? x > k : x < k)).map(f).join(', ') || 'ninguno'}.`, `Son ${c}.`] }; };
const TF1 = [
  ['El valor absoluto de un número entero es siempre positivo.', false, '|0| = 0, que no es positivo. Es positivo o cero.'],
  ['Cualquier número positivo es mayor que cualquier número negativo.', true, 'Los positivos están a la derecha del 0 y los negativos a la izquierda.'],
  ['Entre −3 y +3 hay exactamente cinco números enteros.', true, 'Son −2, −1, 0, 1 y 2.'],
  ['El opuesto de −7 es +7.', true, 'Los opuestos tienen el mismo valor absoluto y distinto signo.'],
  ['Si a < b, entonces |a| < |b|.', false, 'Con a = −5 y b = 2: −5 < 2, pero |−5| = 5 es mayor que |2| = 2.'],
  ['El número 0 es positivo.', false, 'El 0 no es ni positivo ni negativo.'],
  ['La suma de dos números enteros negativos es siempre negativa.', true, 'Se suman los valores absolutos y se pone el signo menos.'],
  ['La resta de dos números enteros siempre es menor que el minuendo.', false, 'Con 4 − (−3) = 7, que es mayor que 4.'],
  ['Dos números opuestos tienen el mismo valor absoluto.', true, '|−6| = |+6| = 6.'],
  ['−8 es mayor que −3.', false, 'En los negativos es mayor el que tiene menor valor absoluto: −3 > −8.'],
  ['El conjunto Z contiene a los números naturales.', true, 'Z = {…, −2, −1, 0, 1, 2, …} incluye los naturales 0, 1, 2, …'],
  ['(−4) : (−4) = −1', false, 'Negativo entre negativo da positivo: (−4) : (−4) = +1.'],
  ['El cociente de dos números enteros negativos es siempre un número entero positivo.', false, 'Es positivo, pero puede no ser entero: (−3) : (−7) no es entero.'],
  ['−2 + (−3) es lo mismo que −2 − 3.', true, 'Sumar un negativo equivale a restar su valor absoluto.'],
  ['(−12) − (−12) = −24', false, 'Restar un negativo es sumar: −12 + 12 = 0.'],
  ['√(−9) = −3', false, 'No existe la raíz cuadrada de un número negativo.'],
  ['(−2)<sup>3</sup> = −8', true, '(−2)·(−2)·(−2) = (+4)·(−2) = −8.'],
  ['−|−5| = +5', false, '|−5| = 5, y el signo menos de delante da −5.'],
  ['Un número entero y su opuesto siempre suman 0.', true, 'a + (−a) = 0.'],
  ['El producto de un número negativo por 0 es negativo.', false, 'Cualquier número por 0 da 0.'],
  ['Si multiplicas tres números negativos, el resultado es negativo.', true, 'Tres es impar: queda un signo menos sin pareja.'],
  ['En una suma, cambiar el orden de los sumandos cambia el resultado.', false, 'La suma es conmutativa.'],
  ['En una resta, cambiar el orden de los términos no cambia el resultado.', false, '5 − 3 = 2 pero 3 − 5 = −2: la resta no es conmutativa.'],
  ['−5 está más lejos del 0 que +3.', true, '|−5| = 5 es mayor que |3| = 3.']];
G1.rTF = () => { const [s, v, why] = pick(TF1); return { t: 'rec', kind: 'tf', q: `¿Verdadero o falso? ${s}`, a: { tf: v }, work: [why] }; };

/* ---------- 2. sumas y restas ---------- */
G1.sLong = () => { const n = ri(8, 11), xs = Array.from({ length: n }, () => ri(1, 20) * sgn()), v = xs.reduce((a, b) => a + b, 0), P = xs.filter((x) => x > 0), Q = xs.filter((x) => x < 0);
  return { t: 'sr', kind: 'num', q: `Calcula: ${flatSum(xs)}`, a: { nums: [v] }, work: [`Suma por separado los positivos: ${P.join(' + ') || '0'} = ${P.reduce((a, b) => a + b, 0)}.`, `Suma los negativos: ${Q.map((x) => f(x)).join(' ') ? Q.map((x) => `(${f(x)})`).join(' + ') : '0'} = ${f(Q.reduce((a, b) => a + b, 0))}.`, `${P.reduce((a, b) => a + b, 0)} + ${pn(Q.reduce((a, b) => a + b, 0))} = ${f(v)}`] }; };
G1.sMissing = () => { const m = ri(0, 3), a = ri(3, 25) * sgn(), b = ri(3, 25) * sgn();
  if (m === 0) return { t: 'sr', kind: 'num', q: `Halla el número que falta: □ + ${pn(a)} = ${f(b)}`, a: { nums: [b - a] }, work: [`□ = ${f(b)} ${M} ${pn(a)} = ${f(b - a)}.`, `Comprobación: ${f(b - a)} + ${pn(a)} = ${f(b)}.`] };
  if (m === 1) return { t: 'sr', kind: 'num', q: `Halla el número que falta: ${pn(a)} ${M} □ = ${f(b)}`, a: { nums: [a - b] }, work: [`□ = ${pn(a)} ${M} ${pn(b)} = ${f(a - b)}.`, `Comprobación: ${pn(a)} ${M} ${pn(a - b)} = ${f(b)}.`] };
  if (m === 2) return { t: 'sr', kind: 'num', q: `Halla el número que falta: □ ${M} ${pn(a)} = ${f(b)}`, a: { nums: [a + b] }, work: [`Restar es lo contrario de sumar: □ = ${f(b)} + ${pn(a)} = ${f(a + b)}.`, `Comprobación: ${f(a + b)} ${M} ${pn(a)} = ${f(b)}.`] };
  return { t: 'sr', kind: 'num', q: `Halla el número que falta: ${f(a)} + □ ${M} ${pn(b)} = 0`, a: { nums: [b - a] }, work: [`${f(a)} + □ ${M} ${pn(b)} = 0 significa que □ ${M} ${pn(b)} = ${f(-a)}.`, `Entonces □ = ${f(-a)} + ${pn(b)} = ${f(b - a)}.`, `Comprobación: ${f(a)} + ${pn(b - a)} ${M} ${pn(b)} = ${f(a + b - a - b)}.`] }; };
G1.sPair = () => { const n = ri(5, 40) * 2, odd = Math.random() < 0.5, alt = Math.random() < 0.5;
  if (alt) return { t: 'sr', kind: 'num', q: `Calcula: ${M}1 + 2 ${M} 3 + 4 ${M} 5 + 6 ${M} … + ${n}   (los signos se alternan hasta llegar a ${n})`, a: { nums: [n / 2] }, work: [`Agrupa por parejas: (${M}1 + 2) = 1, (${M}3 + 4) = 1, …`, `Hay ${n / 2} parejas y cada una da +1.`, `Resultado: ${n / 2}`] };
  return { t: 'sr', kind: 'num', q: `Calcula: 1 ${M} 2 + 3 ${M} 4 + 5 ${M} … ${M} ${n}   (los signos se alternan hasta llegar a ${n})`, a: { nums: [-n / 2] }, work: [`Agrupa por parejas: (1 ${M} 2) = ${M}1, (3 ${M} 4) = ${M}1, …`, `Hay ${n / 2} parejas y cada una da ${M}1.`, `Resultado: ${f(-n / 2)}`] }; };
G1.sMax = () => { const s = new Set(); while (s.size < 6) s.add(ri(-12, 12)); const xs = [...s].sort((a, b) => a - b), m = ri(0, 2);
  if (m === 0) return { t: 'sr', kind: 'num', q: `Con los números {${xs.map(f).join(', ')}}, elige dos distintos para que su suma sea la mayor posible. ¿Cuánto vale esa suma?`, a: { nums: [xs[5] + xs[4]] }, work: [`Hay que coger los dos mayores: ${f(xs[5])} y ${f(xs[4])}.`, `${f(xs[5])} + ${pn(xs[4])} = ${f(xs[5] + xs[4])}`] };
  if (m === 1) return { t: 'sr', kind: 'num', q: `Con los números {${xs.map(f).join(', ')}}, elige dos distintos para que su suma sea la menor posible. ¿Cuánto vale esa suma?`, a: { nums: [xs[0] + xs[1]] }, work: [`Hay que coger los dos menores: ${f(xs[0])} y ${f(xs[1])}.`, `${f(xs[0])} + ${pn(xs[1])} = ${f(xs[0] + xs[1])}`] };
  return { t: 'sr', kind: 'num', q: `Con los números {${xs.map(f).join(', ')}}, ¿cuál es la mayor diferencia posible (el mayor menos el menor)?`, a: { nums: [xs[5] - xs[0]] }, work: [`Resta el mayor menos el menor: ${f(xs[5])} ${M} ${pn(xs[0])}.`, `${f(xs[5])} + ${-xs[0] > 0 ? -xs[0] : '(' + f(-xs[0]) + ')'} = ${f(xs[5] - xs[0])}`] }; };
G1.sWalk = () => { const s = ri(-9, 9), mv = Array.from({ length: ri(4, 6) }, () => ri(2, 12) * sgn()), v = s + mv.reduce((a, b) => a + b, 0), lo = Math.min(...mv.reduce((a, x) => (a.push(a[a.length - 1] + x), a), [s]));
  return { t: 'sr', kind: 'num', q: `Un punto empieza en ${f(s)} sobre la recta numérica y se mueve ${mv.map((x) => (x < 0 ? `${-x} a la izquierda` : `${x} a la derecha`)).join(', ')}, en ese orden. ¿En qué número acaba?`, a: { nums: [v] }, work: [`Izquierda resta y derecha suma: ${f(s)}${mv.map((x) => (x < 0 ? ` ${M} ${-x}` : ` + ${x}`)).join('')}.`, `Resultado: ${f(v)}`] }; };

/* ---------- 3. paréntesis y corchetes ---------- */
G1.pRemove = () => { const [a, b, c, d, e] = Array.from({ length: 5 }, () => ri(2, 15) * sgn()), s1 = sgn(), s2 = sgn(), s3 = sgn(), s4 = sgn(),
    S = (s) => (s > 0 ? '+' : M), v = a + s1 * (b + s2 * c) + s3 * (d + s4 * e);
  return { t: 'par', kind: 'num', q: `Calcula: ${f(a)} ${S(s1)} (${f(b)} ${S(s2)} ${pn(c)}) ${S(s3)} (${f(d)} ${S(s4)} ${pn(e)})`, a: { nums: [v] }, work: [`Primero cada paréntesis: ${f(b)} ${S(s2)} ${pn(c)} = ${f(b + s2 * c)} y ${f(d)} ${S(s4)} ${pn(e)} = ${f(d + s4 * e)}.`, `Queda: ${f(a)} ${S(s1)} ${pn(b + s2 * c)} ${S(s3)} ${pn(d + s4 * e)}.`, `Resultado: ${f(v)}`] }; };
G1.pSigns = () => { const n = ri(4, 5), tms = Array.from({ length: n }, () => ri(1, 15) * sgn()), s = Array.from({ length: n }, () => sgn()), S = (x) => (x > 0 ? '+' : M);
  let str = sp(tms[0]); const terms = [tms[0]]; for (let i = 1; i < n; i++) { str += ` ${S(s[i])} ${sp(tms[i])}`; terms.push(s[i] * tms[i]); }
  const v = terms.reduce((a, b) => a + b, 0);
  return { t: 'par', kind: 'num', q: `Calcula: ${str}`, a: { nums: [v] }, work: [`Quita los paréntesis con la regla de los signos: + con − da −, − con − da +.`, `Queda: ${flatSum(terms)}.`, `Resultado: ${f(v)}`] }; };
G1.pBrack = () => { const [a, b, c, d, e, g, h] = Array.from({ length: 7 }, () => ri(2, 12) * sgn()), v = a - (b + (c - d) - (e - g)) + h; // a − [b + (c − d) − (e − g)] + h
  const in1 = c - d, in2 = e - g, br = b + in1 - in2;
  return { t: 'par', kind: 'num', q: `Calcula: ${f(a)} ${M} [${pn(b)} + (${f(c)} ${M} ${pn(d)}) ${M} (${f(e)} ${M} ${pn(g)})] + ${pn(h)}`, a: { nums: [v] }, work: [`Primero los paréntesis interiores: ${f(c)} ${M} ${pn(d)} = ${f(in1)} y ${f(e)} ${M} ${pn(g)} = ${f(in2)}.`, `Dentro del corchete: ${pn(b)} + ${pn(in1)} ${M} ${pn(in2)} = ${f(br)}.`, `${f(a)} ${M} ${pn(br)} + ${pn(h)} = ${f(a - br)} + ${pn(h)} = ${f(v)}`] }; };
G1.pMissing = () => { const a = ri(5, 25) * sgn(), b = ri(3, 15) * sgn(), c = ri(3, 25) * sgn(), x = c < 0 ? 0 : 0, m = ri(0, 1);
  if (m === 0) { const r = a - c + b; return { t: 'par', kind: 'num', q: `Halla el número que falta: ${f(a)} ${M} (□ ${M} ${pn(b)}) = ${f(c)}`, a: { nums: [r] }, work: [`${f(a)} ${M} (algo) = ${f(c)}, así que ese algo vale ${f(a)} ${M} ${pn(c)} = ${f(a - c)}.`, `□ ${M} ${pn(b)} = ${f(a - c)}, luego □ = ${f(a - c)} + ${pn(b)} = ${f(r)}.`] }; }
  const r = c - a - b; return { t: 'par', kind: 'num', q: `Halla el número que falta: ${f(a)} + (${pn(b)} + □) = ${f(c)}`, a: { nums: [r] }, work: [`Lo que hay dentro del paréntesis vale ${f(c)} ${M} ${pn(a)} = ${f(c - a)}.`, `${pn(b)} + □ = ${f(c - a)}, luego □ = ${f(c - a)} ${M} ${pn(b)} = ${f(r)}.`] }; };
G1.pLetters = () => { const a = ri(-7, 7), b = ri(-7, 7), c = ri(-7, 7), forms = [
  { s: 'a ' + M + ' (b + c)', v: a - (b + c) }, { s: '(a ' + M + ' b) ' + M + ' (c ' + M + ' a)', v: a - b - (c - a) }, { s: M + 'a ' + M + ' (' + M + 'b + c)', v: -a - (-b + c) }, { s: 'a ' + M + ' [b ' + M + ' (c ' + M + ' a)]', v: a - (b - (c - a)) }, { s: M + '(a + b) ' + M + ' (' + M + 'c)', v: -(a + b) + c }], F = pick(forms);
  return { t: 'par', kind: 'num', q: `Si a = ${f(a)}, b = ${f(b)} y c = ${f(c)}, calcula: ${F.s}`, a: { nums: [F.v] }, work: [`Sustituye cada letra por su número, poniendo los negativos entre paréntesis.`, `${F.s.replace(/a/g, pn(a)).replace(/b/g, pn(b)).replace(/c/g, pn(c))} = ${f(F.v)}`] }; };

/* ---------- 4. multiplicación y división ---------- */
G1.mProd = () => { const n = 4, xs = Array.from({ length: n }, () => ri(2, 6) * sgn()), v = xs.reduce((a, b) => a * b, 1), neg = xs.filter((x) => x < 0).length;
  return { t: 'md', kind: 'num', q: `Calcula: ${xs.map(pn).join(' · ')}`, a: { nums: [v] }, work: [`Hay ${neg} factores negativos: ${neg % 2 ? 'cantidad impar, el signo es −' : 'cantidad par, el signo es +'}.`, `${xs.map((x) => Math.abs(x)).join(' · ')} = ${Math.abs(v)}.`, `Resultado: ${f(v)}`] }; };
G1.mDiv = () => { const a = ri(2, 12), b = ri(2, 9), ok = Math.random() < 0.6, sa = sgn(), sb = sgn();
  if (ok) { const p = a * b * sa; return { t: 'md', kind: 'num', q: `Calcula ${pn(p)} : ${pn(a * sb)}. Si no se puede, escribe «no existe».`, a: { nums: [p / (a * sb)] }, work: [`${Math.abs(p)} : ${a} = ${b}.`, `Signos ${(p < 0) === (a * sb < 0) ? 'iguales: +' : 'distintos: −'}.`, `Resultado: ${f(p / (a * sb))}`] }; }
  const p = a * b + ri(1, a - 1 || 1), d = a * sb; return { t: 'md', kind: 'num', q: `Calcula ${pn(p * sa)} : ${pn(d)}. Si no es un número entero, escribe «no existe».`, a: { text: 'noexiste' }, work: [`${p} no es múltiplo de ${a}.`, `La división no es exacta, así que no hay resultado entero.`] }; };
G1.mDivMissing = () => { const a = ri(2, 9) * sgn(), b = ri(2, 12) * sgn(), m = ri(0, 1);
  if (m === 0) return { t: 'md', kind: 'num', q: `Halla el número que falta: □ : ${pn(a)} = ${f(b)}`, a: { nums: [a * b] }, work: [`Dividendo = cociente · divisor: □ = ${pn(b)} · ${pn(a)} = ${f(a * b)}.`] };
  return { t: 'md', kind: 'num', q: `Halla el número que falta: ${f(a * b)} : □ = ${f(a)}`, a: { nums: [b] }, work: [`Divisor = dividendo : cociente: □ = ${pn(a * b)} : ${pn(a)} = ${f(b)}.`] }; };
G1.mChain = () => { const x = ri(2, 6) * sgn(), y = ri(2, 6) * sgn(), w = ri(2, 6) * sgn(), p = x * y, val = x * w;
  return { t: 'md', kind: 'num', q: `Calcula: ${pn(x)} · ${pn(y)} · ${pn(w)} : ${pn(y)}`, a: { nums: [val] }, work: [`Se opera de izquierda a derecha.`, `${pn(x)} · ${pn(y)} = ${f(p)}; ${pn(p)} · ${pn(w)} = ${f(p * w)}.`, `${pn(p * w)} : ${pn(y)} = ${f(val)}`] }; };
G1.mCombo = () => { const e = bigExpr(4, 6, 0), v = ev(e), st = steps(e);
  return { t: 'md', kind: 'num', q: `Calcula: ${show(e)}`, a: { nums: [v] }, work: [...st, `Resultado: ${f(v)}`] }; };
G1.mPriority = () => { const a = ri(2, 12) * sgn(), b = ri(2, 6) * sgn(), c = ri(2, 6) * sgn(), d = ri(2, 12) * sgn(), v1 = a + b * c - d;
  return { t: 'md', kind: 'num', q: `Calcula: ${f(a)} + ${pn(b)} · ${pn(c)} ${M} ${pn(d)}`, a: { nums: [v1] }, work: [`Primero la multiplicación: ${pn(b)} · ${pn(c)} = ${f(b * c)}.`, `Luego de izquierda a derecha: ${f(a)} + ${pn(b * c)} ${M} ${pn(d)} = ${f(v1)}`] }; };

/* ---------- 5. potencias y raíces ---------- */
G1.wPow = () => { const a = ri(2, 6), n = ri(2, 4), m = ri(0, 2), forms = [
  { s: `(${M}${a})<sup>${n}</sup>`, v: Math.pow(-a, n), w: `La base es −${a}, con paréntesis: se eleva el signo también. Exponente ${n % 2 ? 'impar: sale negativo' : 'par: sale positivo'}.` },
  { s: `${M}${a}<sup>${n}</sup>`, v: -Math.pow(a, n), w: `Sin paréntesis, el exponente solo afecta a ${a}. Primero ${a}<sup>${n}</sup> = ${Math.pow(a, n)} y después el signo menos.` },
  { s: `(+${a})<sup>${n}</sup>`, v: Math.pow(a, n), w: `Base positiva: el resultado es siempre positivo.` }], F = forms[m];
  return { t: 'pr', kind: 'num', q: `Calcula: ${F.s}`, a: { nums: [F.v] }, work: [F.w, `${F.s} = ${f(F.v)}`] }; };
G1.wExp = () => { const a = ri(2, 5), n = ri(3, 6) , sg2 = Math.random() < 0.5 ? 1 : -1;
  if (Math.random() < 0.5) { const b = sg2 * a, v = Math.pow(b, n); return { t: 'pr', kind: 'num', q: `¿Qué exponente positivo hace cierta la igualdad? ${pn(b)}<sup>□</sup> = ${f(v)}`, a: { nums: [n] }, work: [`Multiplica ${pn(b)} por sí mismo y cuenta: ${Array.from({ length: n }, (_, i) => f(Math.pow(b, i + 1))).join(', ')}.`, `Se llega a ${f(v)} con exponente ${n}.`] }; }
  const e = pick([3, 5]), b = sg2 * a, v = Math.pow(b, e); return { t: 'pr', kind: 'num', q: `¿Qué número entero hace cierta la igualdad? □<sup>${e}</sup> = ${f(v)}`, a: { nums: [b] }, work: [`${Math.abs(b)}<sup>${e}</sup> = ${Math.abs(v)}.`, `El exponente ${e} es impar, así que el signo de la base es el del resultado.`, `□ = ${f(b)}`] }; };
G1.wRed = () => { const a = ri(2, 3) * sgn(), m = ri(2, 4), n = ri(1, 3), same = Math.random() < 0.5;
  if (same) { const e = m + n, v = Math.pow(a, e); return { t: 'pr', kind: 'num', q: `Calcula: ${pn(a)}<sup>${m}</sup> · ${pn(a)}<sup>${n}</sup>`, a: { nums: [v] }, work: [`Misma base: se suman los exponentes, ${m} + ${n} = ${e}.`, `${pn(a)}<sup>${e}</sup> = ${f(v)}`] }; }
  const e = m + n, v = Math.pow(a, m); return { t: 'pr', kind: 'num', q: `Calcula: ${pn(a)}<sup>${e}</sup> : ${pn(a)}<sup>${n}</sup>`, a: { nums: [v] }, work: [`Misma base: se restan los exponentes, ${e} ${M} ${n} = ${m}.`, `${pn(a)}<sup>${m}</sup> = ${f(v)}`] }; };
G1.wRoot = () => { const a = pick(SQ), b = pick(SQ.slice(0, 10)), forms = [
  { s: `√(+${a}) + √(+${b})`, v: rt(a) + rt(b), w: `√${a} = ${rt(a)} y √${b} = ${rt(b)}.` },
  { s: `√(+${a}) ${M} √(+${b})`, v: rt(a) - rt(b), w: `√${a} = ${rt(a)} y √${b} = ${rt(b)}.` },
  { s: `${M}√(+${a}) + √(+${b})`, v: -rt(a) + rt(b), w: `√${a} = ${rt(a)}; el signo de delante da ${M}${rt(a)}.` }], F = pick(forms);
  return { t: 'pr', kind: 'num', q: `Calcula: ${F.s}`, a: { nums: [F.v] }, work: [F.w, `Resultado: ${f(F.v)}`] }; };
G1.wExists = () => G.rExists();
G1.wBetween = () => G.rBetween();
G1.wMix = () => { const a = ri(2, 4), b = ri(2, 3), v = Math.pow(-a, 2) - Math.pow(-b, 3) + rt(pick([4, 9, 16, 25]) ) * 0, n = pick([4, 9, 16, 25, 36]), w = Math.pow(-a, 2) - Math.pow(-b, 3) - rt(n);
  return { t: 'pr', kind: 'num', q: `Calcula: (${M}${a})<sup>2</sup> ${M} (${M}${b})<sup>3</sup> ${M} √(+${n})`, a: { nums: [w] }, work: [`(${M}${a})<sup>2</sup> = ${a * a}; (${M}${b})<sup>3</sup> = ${f(Math.pow(-b, 3))}; √${n} = ${rt(n)}.`, `${a * a} ${M} (${f(Math.pow(-b, 3))}) ${M} ${rt(n)} = ${a * a} + ${b ** 3} ${M} ${rt(n)} = ${f(w)}`] }; };

/* ---------- 6. problemas ---------- */
G1.bTemp = () => { const m = ri(0, 2);
  if (m === 0) { const lo = -ri(2, 14), hi = ri(3, 18); return { t: 'prob', kind: 'num', q: `En una ciudad, la temperatura mínima de un día fue de ${f(lo)} °C y la máxima de ${hi} °C. ¿Cuántos grados de diferencia hay?`, a: { nums: [hi - lo] }, work: [`Diferencia = máxima ${M} mínima = ${hi} ${M} ${pn(lo)} = ${hi - lo} °C.`] }; }
  if (m === 1) { const s = -ri(2, 10), up = ri(2, 6), dn = ri(2, 12), h = ri(2, 5), v = s + up * h - dn; return { t: 'prob', kind: 'num', q: `A las 7:00 hay ${f(s)} °C. Cada hora sube ${up} °C durante ${h} horas y luego cae de golpe ${dn} °C. ¿Qué temperatura hay al final? (Solo el número, con su signo.)`, a: { nums: [v] }, work: [`Sube ${h} · ${up} = ${h * up} °C: ${f(s)} + ${h * up} = ${f(s + h * up)}.`, `Cae ${dn}: ${pn(s + h * up)} ${M} ${dn} = ${f(v)} °C.`] }; }
  const a = -ri(3, 12), d = ri(2, 7), n = ri(3, 5); return { t: 'prob', kind: 'num', q: `La temperatura de un congelador es de ${f(a)} °C. Se estropea y sube ${d} °C cada hora. ¿Qué temperatura tendrá a las ${n} horas? (Solo el número, con su signo.)`, a: { nums: [a + d * n] }, work: [`Sube ${n} · ${d} = ${n * d} °C.`, `${f(a)} + ${n * d} = ${f(a + d * n)} °C.`] }; };
G1.bYears = () => { const m = ri(0, 2);
  if (m === 0) { const a = ri(2, 6) * 100 + ri(0, 9) * 10, b = ri(3, 19) * 100 + ri(0, 9) * 10 + 10; return { t: 'prob', kind: 'num', q: `Una ciudad se fundó en el año ${a} a. C. y una catedral se terminó en el año ${b} d. C. ¿Cuántos años pasaron? (Usa la convención del libro: a. C. es negativo y se resta directamente, sin año 0.)`, a: { nums: [a + b] }, work: [`Año de fundación: ${M}${a}. Catedral: +${b}.`, `${b} ${M} (${M}${a}) = ${b} + ${a} = ${a + b} años.`] }; }
  if (m === 1) { const a = ri(3, 9) * 100 + ri(0, 9) * 10, age = ri(50, 80); return { t: 'prob', kind: 'num', q: `Un filósofo nació en el año ${a} a. C. y murió con ${age} años. ¿En qué año murió? (Escribe el año con signo: negativo si es a. C.)`, a: { nums: [-a + age] }, work: [`Nació en ${M}${a}.`, `${f(-a)} + ${age} = ${f(-a + age)}.`] }; }
  const a = ri(3, 9) * 100 + ri(0, 9) * 10, d = ri(1, 12) * 50; return { t: 'prob', kind: 'num', q: `Un barco se hundió en el año ${a} a. C. y un tesoro se enterró ${d} años después. ¿En qué año se enterró? (Escribe el año con signo: negativo si es a. C.)`, a: { nums: [-a + d] }, work: [`Barco: ${M}${a}. «Después» significa sumar años.`, `${f(-a)} + ${d} = ${f(-a + d)}.`] }; };
G1.bBank = () => { const s = -ri(20, 150), fa = [ri(20, 80), ri(20, 80), ri(20, 80)], ing = ri(40, 200), an = fa[ri(0, 2)], v = s - fa[0] - fa[1] - fa[2] + an + ing;
  return { t: 'prob', kind: 'num', q: `Una cuenta tiene ${f(s)} €. Se pagan tres facturas de ${fa.join(' €, ')} € y se ingresan ${ing} €. Después se anula una de las facturas, la de ${an} €, y el banco la devuelve. ¿Cuál es el saldo? (Solo el número, con su signo.)`, a: { nums: [v] }, work: [`Facturas: ${f(s)} ${M} ${fa[0]} ${M} ${fa[1]} ${M} ${fa[2]} = ${f(s - fa[0] - fa[1] - fa[2])}.`, `Ingreso: + ${ing} y devolución: + ${an}.`, `${f(s - fa[0] - fa[1] - fa[2])} + ${ing} + ${an} = ${f(v)} €.`] }; };
G1.bExam = () => { const n = ri(12, 25), ok = ri(5, n - 3), ko = ri(1, n - ok - 1), p = ri(2, 4), q = ri(1, p), v = ok * p - ko * q, bl = n - ok - ko;
  return { t: 'prob', kind: 'num', q: `En un test, cada respuesta correcta da +${p} puntos, cada error resta ${q} punto${q > 1 ? 's' : ''} y las respuestas en blanco no puntúan. Ana tuvo ${ok} aciertos, ${ko} errores y dejó ${bl} en blanco. ¿Cuántos puntos tiene?`, a: { nums: [v] }, work: [`Aciertos: ${ok} · ${p} = ${ok * p}.`, `Errores: ${ko} · (${M}${q}) = ${M}${ko * q}.`, `${ok * p} ${M} ${ko * q} = ${f(v)}`] }; };
G1.bPoints = () => { const a = ri(3, 15), d = ri(2, 12), m = ri(0, 2);
  if (m === 0) return { t: 'prob', kind: 'num', q: `En un juego, Abel tiene ${f(-a)} puntos y Laura tiene ${d} puntos menos que Abel. ¿Cuántos puntos tiene Laura? (Solo el número, con su signo.)`, a: { nums: [-a - d] }, work: [`Tener ${d} puntos menos es restar ${d}.`, `${f(-a)} ${M} ${d} = ${f(-a - d)}.`] };
  if (m === 1) return { t: 'prob', kind: 'num', q: `Abel tiene ${f(-a)} puntos y Laura tiene ${d} puntos menos que Abel. ¿Cuántos puntos suman entre los dos?`, a: { nums: [-2 * a - d] }, work: [`Laura: ${f(-a)} ${M} ${d} = ${f(-a - d)}.`, `Suma: ${f(-a)} + ${pn(-a - d)} = ${f(-2 * a - d)}.`] };
  const c = ri(2, 4), s = a * c; return { t: 'prob', kind: 'num', q: `Una moneda da +${c} puntos si sale cara y ${M}${c} si sale cruz. Abel lanzó la moneda ${a + 4} veces y sacó ${a + 1} caras. ¿Cuántos puntos tiene?`, a: { nums: [(a + 1) * c - 3 * c] }, work: [`Cruces: ${a + 4} ${M} ${a + 1} = 3.`, `Puntos: ${a + 1} · ${c} ${M} 3 · ${c} = ${(a + 1) * c} ${M} ${3 * c} = ${f((a + 1) * c - 3 * c)}.`] }; };
G1.bDive = () => { const a = ri(5, 25), b = ri(3, 15), c = ri(5, 20), mv = [-a, b, -c], pos = [0, -a, -a + b, -a + b - c], mn = Math.min(...pos), fin = pos[3];
  const m = ri(0, 1);
  return m === 0 ? { t: 'prob', kind: 'num', q: `Un buzo sale de la superficie (0 m), baja ${a} m, sube ${b} m y vuelve a bajar ${c} m. ¿A qué profundidad queda? (Escribe un número negativo.)`, a: { nums: [fin] }, work: [`${M}${a} + ${b} ${M} ${c} = ${f(fin)} m.`] }
    : { t: 'prob', kind: 'num', q: `Un buzo sale de la superficie (0 m), baja ${a} m, sube ${b} m y vuelve a bajar ${c} m. ¿Cuál fue el punto más profundo que alcanzó? (Escribe un número negativo.)`, a: { nums: [mn] }, work: [`Posiciones: 0 → ${f(-a)} → ${f(-a + b)} → ${f(fin)}.`, `La menor es ${f(mn)} m.`] }; };
G1.bElev = () => { const s = ri(-3, 4), mv = [ri(2, 7), -ri(3, 9), ri(2, 6), -ri(2, 5)], pos = mv.reduce((a, x) => (a.push(a[a.length - 1] + x), a), [s]), fin = pos[4];
  if (fin < -4 || fin > 20) return G1.bElev();
  return { t: 'prob', kind: 'num', q: `Un ascensor sale de la planta ${f(s)} (el −1 es un sótano). Sube ${mv[0]} plantas, baja ${-mv[1]}, sube ${mv[2]} y baja ${-mv[3]}. ¿En qué planta se para?`, a: { nums: [fin] }, work: [`${f(s)} + ${mv[0]} = ${f(pos[1])}; ${pn(pos[1])} ${M} ${-mv[1]} = ${f(pos[2])};`, `${pn(pos[2])} + ${mv[2]} = ${f(pos[3])}; ${pn(pos[3])} ${M} ${-mv[3]} = ${f(fin)}.`] }; };
G1.bBalance = () => { const n = ri(4, 6), xs = Array.from({ length: n }, () => ri(10, 90) * sgn()), t = xs.reduce((a, b) => a + b, 0);
  return { t: 'prob', kind: 'num', q: `Los resultados de una tienda en ${n} meses seguidos fueron (en euros, negativo = pérdidas): ${xs.map(f).join(', ')}. ¿Cuál es el resultado total?`, a: { nums: [t] }, work: [`Suma todos: ${flatSum(xs)}.`, `Resultado: ${f(t)} €.`] }; };
G1.bTank = () => { const fill = ri(2, 4) * 10, out = ri(1, fill / 10 - 1 || 1) * 10, h = ri(4, 8), ini = ri(2, 6) * 10, v = ini + fill * h - out * h;
  return { t: 'prob', kind: 'num', q: `Un depósito tiene ${ini} litros. Un grifo echa ${fill} litros por minuto y un desagüe saca ${out} litros por minuto. ¿Cuántos litros hay tras ${h} minutos con ambos abiertos?`, a: { nums: [v] }, work: [`Cada minuto el cambio es +${fill} ${M} ${out} = ${f(fill - out)} litros.`, `${ini} + ${h} · ${pn(fill - out)} = ${f(v)} litros.`] }; };
G1.bMagic = () => { const m = ri(0, 2), a = ri(-4, 4), b = ri(-4, 4);
  if (m === 0) return { t: 'prob', kind: 'num', q: `Un cuadrado mágico 3×3 se rellena con los números ${M}4, ${M}3, ${M}2, ${M}1, 0, +1, +2, +3, +4, sin repetir. ¿Cuánto suman las tres casillas de cada fila?`, a: { nums: [0] }, work: [`Los nueve números suman 0 (los opuestos se cancelan).`, `Son 3 filas con la misma suma: 0 : 3 = 0.`] };
  if (m === 1) return { t: 'prob', kind: 'num', q: `En un cuadrado mágico 3×3 relleno con los números de ${M}4 a +4 (sin repetir) en el que cada fila, columna y diagonal suma 0, ¿qué número va en la casilla central?`, a: { nums: [0] }, work: [`La casilla central entra en 4 líneas (fila, columna y 2 diagonales). Sumando esas 4 líneas, todo el cuadrado cuenta una vez y el centro 3 veces más.`, `Total = 0 + 3 · centro = 0, así que el centro es 0.`] };
  if (a === b) return G1.bMagic();
  return { t: 'prob', kind: 'num', q: `En una fila de un cuadrado mágico 3×3 hecho con los números de ${M}4 a +4 (cada fila suma 0) ya hay dos números: ${f(a)} y ${f(b)}. ¿Cuál es el tercero?`, a: { nums: [-(a + b)] }, work: [`Los tres suman 0, así que el tercero es el opuesto de ${pn(a)} + ${pn(b)} = ${f(a + b)}.`, `Tercero: ${f(-(a + b))}.`] }; };
G1.bDist = () => { const a = ri(5, 40), b = ri(5, 90), m = ri(0, 1);
  return m ? { t: 'prob', kind: 'num', q: `Un delfín está a ${a} m bajo el nivel del mar y un ave vuela a ${b} m sobre él. ¿Qué distancia vertical hay entre los dos?`, a: { nums: [a + b] }, work: [`Posiciones: ${M}${a} y +${b}.`, `${b} ${M} (${M}${a}) = ${a + b} m.`] }
    : { t: 'prob', kind: 'num', q: `Un dron está a ${b} m de altura y un submarino a ${a} m de profundidad. El dron baja ${b + 3} m. ¿A qué altura queda respecto al nivel del mar? (Con su signo.)`, a: { nums: [-3] }, work: [`${b} ${M} ${b + 3} = ${M}3.`, `Queda 3 m por debajo del nivel del mar: ${M}3.`] }; };

const POOL1 = {
  rec: [G1.rOrder, G1.rBetween, G1.rAbsExpr, G1.rOpp, G1.rDist, G1.rSeq, G1.rClass, G1.rTF, G1.rTF],
  sr: [G1.sLong, G1.sLong, G1.sMissing, G1.sPair, G1.sMax, G1.sWalk],
  par: [G1.pRemove, G1.pSigns, G1.pBrack, G1.pMissing, G1.pLetters],
  md: [G1.mProd, G1.mDiv, G1.mDivMissing, G1.mChain, G1.mCombo, G1.mPriority],
  pr: [G1.wPow, G1.wPow, G1.wExp, G1.wRed, G1.wRoot, G1.wExists, G1.wBetween, G1.wMix],
  prob: [G1.bTemp, G1.bYears, G1.bBank, G1.bExam, G1.bPoints, G1.bDive, G1.bElev, G1.bBalance, G1.bTank, G1.bMagic, G1.bDist]
};
