/* 1º ESO Lengua: la noticia, formación de palabras, técnicas narrativas. Hand-written bank; mc = options (first is correct, shuffled at run time), ty = typed answers. */
const MC = (t, q, ok, bad, why) => ({ t, k: 'mc', q, o: [ok, ...bad], why });
const TY = (t, q, acc, why, show) => ({ t, k: 'ty', q, acc, why, show: show || acc[0] });
const TF = (t, q, v, why) => ({ t, k: 'tf', q, v, why });
const BANK = [
/* ---- la noticia ---- */
MC('not', '¿Qué es una noticia?', 'Un texto informativo que cuenta un hecho reciente de forma objetiva', ['Un texto en el que el periodista da su opinión sobre un tema', 'Un cuento inventado para entretener', 'Una conversación entre un periodista y una persona famosa'], 'La noticia pertenece a los géneros periodísticos informativos: cuenta hechos reales y actuales sin opinar.'),
MC('not', '¿Qué parte de la noticia es el primer párrafo, que resume lo más importante?', 'La entradilla', ['El titular', 'El cuerpo', 'El pie de foto'], 'La entradilla resume lo esencial: qué ha pasado, quién, cuándo, dónde, cómo y por qué.'),
MC('not', '¿Cuál es la función del titular?', 'Llamar la atención y anticipar de qué trata la noticia', ['Contar todos los detalles y las causas', 'Dar la opinión del periodista', 'Explicar la fotografía'], 'El titular es el título, en letra grande: breve y llamativo.'),
MC('not', '¿Qué parte de la noticia desarrolla los detalles, las causas y las consecuencias?', 'El cuerpo', ['La entradilla', 'El titular', 'El pie de foto'], 'El cuerpo amplía la información de la entradilla con más datos, declaraciones y detalles.'),
MC('not', '¿Cuál de estos NO es un género periodístico informativo?', 'El editorial', ['La noticia', 'El reportaje', 'La crónica'], 'El editorial es un género de opinión: expresa la postura del periódico.'),
TF('not', 'En una noticia el periodista expresa su opinión personal.', false, 'Es falso: la noticia es objetiva e informativa; las opiniones van en géneros como el editorial o el artículo de opinión.'),
MC('not', '¿A qué preguntas responde la entradilla?', 'Qué, quién, cuándo, dónde, cómo y por qué', ['Solo a «qué opinas»', 'Solo a «cuánto cuesta»', 'A ninguna: solo repite el titular'], 'Son las llamadas «seis preguntas» del periodismo.'),
TY('not', 'Una noticia tiene tres partes: titular, entradilla y cuerpo. Escribe cuál es la que va primero y en letras grandes.', ['titular', 'el titular'], 'Es el titular.', 'el titular'),
MC('not', '¿Cómo se ordena la información en una noticia?', 'De lo más importante a lo menos importante', ['De lo menos importante a lo más importante', 'Siguiendo el orden de las opiniones del autor', 'Al azar'], 'Es la estructura de «pirámide invertida»: lo esencial al principio.'),
MC('not', '¿Qué lenguaje es propio de una noticia?', 'Claro, objetivo y normalmente en tercera persona', ['Muy literario, con rimas y metáforas', 'Subjetivo y en primera persona', 'Lleno de insultos y exclamaciones'], 'Debe informar con claridad, sin dejar ver lo que piensa quien escribe.'),
MC('not', 'Lees: «Los móviles deberían prohibirse en clase, en mi opinión». ¿Qué tipo de texto es?', 'Un texto de opinión', ['Una noticia', 'Una crónica', 'Un reportaje informativo'], 'Aparece «creo que»: hay valoración personal, así que no es una noticia.'),
MC('not', 'El primer párrafo dice: «El 3 de diciembre, 200 alumnos participaron en una jornada deportiva en Valencia». ¿Qué parte de la noticia es?', 'La entradilla', ['El titular', 'El cuerpo', 'El editorial'], 'Resume qué (jornada deportiva), quién (200 alumnos), cuándo y dónde.'),
MC('not', '¿Cuál de estos titulares es propio de una noticia?', 'Abierto el plazo de matrícula en los institutos de la región', ['Por qué los deberes son una pérdida de tiempo', 'Mi día favorito en la playa', '¡Basta ya de ruido, queridos vecinos!'], 'Los otros expresan opinión o son personales; el primero informa de un hecho.'),
TF('not', 'El cuerpo de la noticia puede incluir datos, testimonios y declaraciones.', true, 'Es verdadero: ahí se amplía la información.'),
MC('not', '¿Qué significa el término «pie de foto» en una noticia?', 'El texto breve que explica la fotografía de la noticia', ['El último párrafo de la noticia', 'El nombre del periodista', 'El titular en letra pequeña'], 'Acompaña a la imagen y la explica.'),
TY('not', 'Completa: una noticia que no contiene opiniones es un texto ______ (una palabra).', ['informativo', 'objetivo'], 'Es informativo (y objetivo).', 'informativo'),
/* ---- formación de palabras ---- */
MC('pal', '¿Qué significa el término «raíz» (o lexema) en una palabra?', 'La parte que contiene el significado básico y comparten las palabras de su familia', ['La parte que indica solo el género y el número', 'Siempre la última sílaba', 'La sílaba que lleva la tilde'], 'Ejemplo: en niñ-o, niñ-ita, niñ-ez la raíz es niñ-.'),
MC('pal', '¿Qué dos clases de afijos hay?', 'Derivativos y flexivos', ['Simples y compuestos', 'Agudos y llanos', 'Prefijos y raíces'], 'Los derivativos (prefijos y sufijos) forman palabras nuevas; los flexivos marcan género, número, persona, tiempo…'),
TY('pal', '¿Cuál es la raíz de «desigual»?', ['igual'], 'des- (prefijo) + igual (raíz).'),
TY('pal', '¿Cuál es la raíz de «laboral»?', ['labor'], 'labor (raíz) + -al (sufijo).'),
TY('pal', '¿Cuál es la raíz de «capacidad»?', ['capac', 'capaz'], 'La raíz es capaz; delante de -idad se escribe capac- (la z cambia a c, como en caz-a / cac-ería). Vale capaz o capac.', 'capaz (capac-)'),
TY('pal', '¿Cuál es la raíz de «niñas»?', ['niñ', 'nin'], 'niñ- (raíz) + -as (morfemas de género y número).', 'niñ'),
MC('pal', '¿Qué tipo de palabra es «videojuego»?', 'Compuesta (video + juego)', ['Simple', 'Derivada con prefijo', 'Derivada con sufijo'], 'Tiene dos raíces: video y juego.'),
MC('pal', '¿Qué tipo de palabra es «baloncesto»?', 'Compuesta (balón + cesto)', ['Simple', 'Derivada con sufijo', 'Derivada con prefijo'], 'Une dos raíces.'),
MC('pal', '¿Qué tipo de palabra es «zapatería»?', 'Derivada (zapat- + -ería)', ['Simple', 'Compuesta', 'Flexiva'], 'Raíz + sufijo derivativo.'),
MC('pal', '¿Qué tipo de palabra es «sol»?', 'Simple', ['Derivada', 'Compuesta', 'Parasintética'], 'Solo tiene raíz, sin afijos derivativos.'),
MC('pal', '¿Cuál de estas palabras es compuesta?', 'Videocámara', ['Niñata', 'Estudiante', 'Natural'], 'Video + cámara. Las otras son derivadas.'),
MC('pal', '¿Cuál de estas palabras es derivada con prefijo?', 'Desigual', ['Paraguas', 'Mesa', 'Lavaplatos'], 'des- + igual. Paraguas y lavaplatos son compuestas; mesa es simple.'),
MC('pal', 'En «niñita», el elemento -ita es…', 'Un sufijo derivativo', ['Un morfema flexivo de plural', 'La raíz', 'Un prefijo'], 'Forma una palabra nueva (diminutivo) a partir de la raíz niñ-.'),
MC('pal', 'En «escolares», el elemento -es es…', 'Un morfema flexivo de número (plural)', ['Un prefijo', 'Un sufijo derivativo', 'La raíz'], 'Marca el plural; no crea una palabra nueva.'),
MC('pal', '¿Cuál NO pertenece a la familia de palabras de «natural»?', 'Nacional', ['Naturaleza', 'Naturalmente', 'Naturales'], 'Nacional viene de nación.'),
MC('pal', '¿Cuál NO pertenece a la familia de palabras de «estudiar»?', 'Estuche', ['Estudiante', 'Estudio', 'Estudiando'], 'Estuche tiene otro origen.'),
TF('pal', 'Los afijos flexivos sirven para crear palabras nuevas con otro significado (como niña → niñata).', false, 'Eso lo hacen los derivativos. Los flexivos solo indican género, número, persona o tiempo.'),
TY('pal', 'Escribe el sufijo de «adolescencia».', ['encia', '-encia'], 'adolesc- (raíz) + -encia (sufijo).', '-encia'),
/* ---- técnicas narrativas ---- */
MC('nar', '¿Qué es un narrador interno?', 'El que cuenta la historia en primera persona porque es un personaje', ['El que cuenta en tercera persona sin aparecer', 'El que solo reproduce diálogos', 'El autor del libro'], 'Dice «yo» o «nosotros» y participa en los hechos.'),
MC('nar', '¿Qué caracteriza al narrador externo omnisciente?', 'Cuenta en tercera persona y lo sabe todo, incluso lo que piensan los personajes', ['Cuenta en primera persona y no conoce nada', 'Solo cuenta lo que ve y oye', 'Es siempre el protagonista'], 'Omnisciente = lo sabe todo.'),
MC('nar', '¿Qué hace un narrador externo observador (objetivo)?', 'Cuenta solo lo que se ve y se oye, sin entrar en los pensamientos', ['Cuenta lo que piensa cada personaje', 'Habla de sí mismo en primera persona', 'Opina sobre el final'], 'Es como una cámara de cine.'),
MC('nar', '«Yo no sabía qué pensaba mi hermano; solo vi que cerraba la puerta.» ¿Qué narrador es?', 'Interno y no omnisciente', ['Externo omnisciente', 'Externo observador', 'No hay narrador'], 'Habla en primera persona y no conoce los pensamientos de los demás.'),
MC('nar', '¿Qué significa el término «protagonista» en un relato?', 'El personaje principal, en torno al cual gira la historia', ['El personaje que se opone a todos', 'El que cuenta siempre la historia', 'Cualquier personaje que habla'], 'No tiene por qué ser el narrador.'),
MC('nar', '¿Qué significa el término «personajes secundarios» en un relato?', 'Los que acompañan o rodean al protagonista y tienen menos importancia', ['Los que protagonizan el final', 'Los narradores', 'Los personajes inventados por el lector'], 'Por ejemplo, la madre, el abuelo o los amigos del protagonista.'),
MC('nar', '¿Qué significa el término «antagonista» en un relato?', 'El personaje que se opone al protagonista', ['El que ayuda al protagonista', 'El que escribe la historia', 'El personaje más viejo'], 'Genera el conflicto.'),
MC('nar', '¿Cuáles son las partes de una estructura narrativa lineal?', 'Planteamiento, nudo y desenlace', ['Titular, entradilla y cuerpo', 'Raíz, afijo y desinencia', 'Introducción, tesis y opinión'], 'La estructura lineal sigue el orden cronológico.'),
MC('nar', '¿Qué ocurre en el nudo?', 'Se desarrolla el conflicto y los problemas del protagonista', ['Se presentan los personajes y el lugar', 'Se resuelve todo y termina la historia', 'Se da la opinión del autor'], 'El planteamiento presenta; el nudo complica; el desenlace resuelve.'),
MC('nar', '¿Qué ocurre en el planteamiento?', 'Se presentan personajes, lugar y tiempo', ['Se resuelve el conflicto', 'Se desarrolla el conflicto', 'Se dan las conclusiones'], 'Es el comienzo de la historia.'),
MC('nar', '¿Qué ocurre en el desenlace?', 'Se resuelve el conflicto y termina la historia', ['Se presentan los personajes', 'Aparece el conflicto', 'Se describe el paisaje'], 'Es la parte final.'),
MC('nar', 'Una historia que empieza ya en mitad de la acción (en el nudo) y luego retrocede utiliza el comienzo…', 'In medias res', ['In extrema res', 'Lineal', 'Interno'], 'In medias res significa «en medio de las cosas».'),
MC('nar', 'Una historia que empieza por el final y luego cuenta cómo se llegó a él utiliza el comienzo…', 'In extrema res', ['In medias res', 'Lineal', 'Omnisciente'], 'In extrema res = empieza por el desenlace.'),
MC('nar', 'En estilo directo se…', 'reproducen literalmente las palabras del personaje (con raya o comillas)', ['cuenta con otras palabras lo que dijo el personaje', 'describe el paisaje', 'resume toda la historia'], 'Ejemplo: —Ven aquí —dijo mamá. En el indirecto: Mamá dijo que fuera.'),
TF('nar', 'Un narrador en tercera persona es siempre un personaje de la historia.', false, 'Es falso: el narrador externo cuenta la historia desde fuera.'),
TY('nar', 'En literatura, el personaje que protagoniza un relato (el principal, alrededor del cual gira la historia) recibe un nombre técnico. Escríbelo: pro______', ['protagonista', 'el protagonista'], 'Es el protagonista.', 'protagonista'),
TY('nar', 'Si el narrador usa la primera persona («yo»), es un narrador ______ (interno / externo).', ['interno'], 'Interno: forma parte de la historia.', 'interno')
];
const TOPN = { not: ['La noticia', 'Titular, entradilla, cuerpo; informativa y objetiva.'], pal: ['Formación de palabras', 'Raíz y afijos, simples, derivadas y compuestas, familias.'], nar: ['Técnicas narrativas', 'Narrador, personajes, estructura y orden de la historia.'] };
const SUMMARY = {
 not: ['<b>Género periodístico:</b> la noticia (género informativo: cuenta hechos reales, actuales y objetivos; sin opinión).', '<b>Titular:</b> título en letra grande; llama la atención.', '<b>Entradilla:</b> primer párrafo; resume lo esencial (qué, quién, cuándo, dónde, cómo, por qué).', '<b>Cuerpo:</b> desarrolla los detalles. Orden: de lo más importante a lo menos.'],
 pal: ['<b>Palabra = raíz + afijos.</b> La raíz (lexema) lleva el significado.', '<b>Afijos derivativos</b> (prefijos y sufijos): forman palabras nuevas. <b>Flexivos:</b> género, número, persona y tiempo.', '<b>Simples</b> (una raíz, sin derivativos: sol), <b>derivadas</b> (raíz + afijo derivativo: desigual, laboral, capacidad) y <b>compuestas</b> (dos raíces: videojuego, baloncesto).', '<b>Familia de palabras:</b> comparten la raíz (niña, niñata, niñita; natural, naturalmente, naturales…).'],
 nar: ['<b>Narrador interno</b> (1ª persona, es personaje) · <b>externo</b> (3ª persona): omnisciente (lo sabe todo) u observador (solo ve y oye).', '<b>Personajes:</b> protagonista, secundarios y antagonista.', '<b>Estructura:</b> planteamiento, nudo y desenlace. Puede empezar en el nudo (in medias res) o por el final (in extrema res).', '<b>Estilo directo</b> (palabras literales) e <b>indirecto</b>.']
};
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
const NOTES = {
 not: [
  ['Qué es', 'La noticia es un <b>género periodístico informativo</b>: cuenta un hecho real y reciente, de forma <b>objetiva</b> (sin opinión). Otros géneros informativos: reportaje, crónica. Géneros de <b>opinión</b>: editorial, artículo de opinión, columna, carta al director.'],
  ['Partes', '<ul><li><b>Titular:</b> el título, en letra grande. Es breve y llama la atención.</li><li><b>Entradilla:</b> el primer párrafo. Resume lo esencial y responde a <i>qué, quién, cuándo, dónde, cómo y por qué</i>.</li><li><b>Cuerpo:</b> el resto. Da detalles, causas, consecuencias, datos y declaraciones.</li><li>Además puede llevar fotografía y <b>pie de foto</b> (explica la imagen).</li></ul>'],
  ['Orden', 'La información va de <b>lo más importante a lo menos importante</b> (pirámide invertida). Por eso se puede dejar de leer en cualquier punto y ya se sabe lo esencial.'],
  ['Lenguaje', 'Claro, preciso y objetivo; casi siempre en <b>tercera persona</b>; sin «yo creo» ni «en mi opinión»; sin insultos ni exclamaciones.'],
  ['Cómo reconocerla', 'Pregúntate: ¿cuenta un hecho o da una valoración? Si aparece «en mi opinión», «deberían», «es injusto», es un texto de opinión, no una noticia.'],
  ['Ejemplo de clase', 'Texto sobre estereotipos de género en el deporte: <b>es informativo porque no hay opinión</b> y es una noticia. Se señalan el titular, la entradilla («El día… de género») y el cuerpo («Aunque… el deporte»).']
 ],
 pal: [
  ['Palabra = raíz + afijos', 'La <b>raíz (lexema)</b> lleva el significado: <i>niñ-</i>. Los <b>afijos</b> se añaden a la raíz: <i>niñ-a, niñ-ita, niñ-ata</i>.'],
  ['Afijos derivativos', 'Son <b>prefijos</b> (van antes: <i>des</i>-igual) y <b>sufijos</b> (van después: labor-<i>al</i>, capac-<i>idad</i>, niñ-<i>ata</i>). <b>Crean palabras nuevas</b>.'],
  ['Afijos flexivos', 'Marcan <b>género, número, persona y tiempo</b>, sin crear una palabra nueva: niñ-<i>as</i> (femenino plural), escolar-<i>es</i> (plural), trabaj-<i>ando</i>.'],
  ['Simples, derivadas y compuestas', '<ul><li><b>Simples:</b> una raíz y ningún afijo derivativo: <i>sol, mesa</i>.</li><li><b>Derivadas:</b> raíz + prefijo o sufijo: <i>desigual, laboral, capacidad, zapatería</i>.</li><li><b>Compuestas:</b> dos o más raíces: <i>video + juego, balón + cesto, video + cámara</i>.</li></ul>'],
  ['Familia de palabras', 'Comparten la <b>misma raíz</b> y un significado relacionado: <i>niña, niñata, niñita</i> · <i>trabajar, trabajo, trabajando</i> · <i>natural, naturalmente, naturales</i> · <i>estudiante, estudiar, estudiando</i> · <i>adolescente, adolescencia</i> · <i>género, genérico, general</i>. Cuidado con los parecidos engañosos: <i>nacional</i> no es de la familia de <i>natural</i>.'],
  ['Truco para analizar', '1) Quita lo que se pueda quitar al principio y al final. 2) Lo que queda con el significado básico es la raíz. 3) Si hay dos raíces, es compuesta. Ej.: <i>capacidad</i> → capac- + -idad (sufijo).']
 ],
 nar: [
  ['El narrador', '<ul><li><b>Interno:</b> cuenta en <b>primera persona</b> («yo») porque es personaje. Sabe lo que él mismo piensa, pero no lo que piensan los demás (<i>interno, no omnisciente</i>).</li><li><b>Externo:</b> cuenta en <b>tercera persona</b> sin ser personaje. Puede ser <b>omnisciente</b> (lo sabe todo, hasta los pensamientos) u <b>observador</b> (solo cuenta lo que se ve y se oye, como una cámara).</li></ul>'],
  ['Los personajes', '<ul><li><b>Protagonista:</b> personaje principal; la historia gira en torno a él.</li><li><b>Secundarios:</b> lo acompañan; menos importancia (en clase: mamá, abuelo, Orejones, López, Nicolás…).</li><li><b>Antagonista:</b> se opone al protagonista y crea el conflicto.</li></ul>'],
  ['Estructura', '<ul><li><b>Planteamiento:</b> se presentan personajes, lugar y tiempo.</li><li><b>Nudo:</b> aparece y se desarrolla el conflicto.</li><li><b>Desenlace:</b> se resuelve el conflicto y termina la historia.</li></ul>'],
  ['Orden de la historia', '<ul><li><b>Lineal:</b> sigue el orden planteamiento → nudo → desenlace.</li><li><b>In medias res:</b> empieza <b>en el nudo</b>, en plena acción (como la historia de clase).</li><li><b>In extrema res:</b> empieza por el <b>final</b> y luego cuenta cómo se llegó a él.</li></ul>'],
  ['Estilo directo e indirecto', '<b>Directo:</b> repite las palabras exactas del personaje, con raya o comillas: <i>—Ven aquí —dijo mamá.</i> <b>Indirecto:</b> el narrador las cuenta con sus palabras: <i>Mamá dijo que fuera.</i>'],
  ['Para identificar el narrador', 'Fíjate en el verbo: «vi, pensé, fui» → interno. «Vio, pensó, fue» → externo. Si además dice lo que siente cada personaje → omnisciente.']
 ]
};

/* ---- batch 2: textbook pp. 76-79, 82-85, 112 and notebook classwork ---- */
TOPN.ace = ['Acentos y tilde', 'Agudas, llanas, esdrújulas y cuándo llevan tilde.'];
const TLD = (w, kind, tilde, why) => { const t = !tilde.startsWith('no'); const oth = kind === 'Aguda' ? 'Llana' : 'Aguda'; const f = (k, x) => `${k}, ${x ? 'con' : 'sin'} tilde`; const parts = why.split(':')[0].split('-').map((x) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '')); const si = kind === 'Aguda' ? parts.length - 1 : parts.length - 2; const shown = parts.map((x, i) => (i === si ? x.toUpperCase() : x.toLowerCase())).join('-'); return MC('ace', `La palabra «${shown}» aparece sin tilde y con la sílaba fuerte en mayúsculas. ¿Qué tipo de palabra es y lleva tilde?`, f(kind, t), [f(kind, !t), f(oth, t), f('Esdrújula', true)], why + ' (' + tilde + ')'); };
const STR = (t, q, acc, why) => ({ t, k: 'ty', strict: true, q, acc, why, show: acc[0] });
BANK.push(
/* noticia */
MC('not', 'Según tus apuntes, ¿qué tres cualidades debe tener una noticia?', 'Objetiva, veraz y actual', ['Divertida, larga y personal', 'Opinativa, fantástica y antigua', 'Breve, rimada y emotiva'], 'Objetiva (sin opinión), veraz (cierta) y actual (reciente).'),
MC('not', '¿Cómo se escribe normalmente el titular?', 'Con una letra más grande y en negrita', ['Con letra más pequeña que el resto', 'En cursiva, al final de la noticia', 'Sin destacar'], 'Se destaca para llamar la atención.'),
MC('not', 'En la «pirámide invertida», ¿qué va al final del cuerpo de la noticia?', 'Los detalles menos importantes', ['Lo más importante', 'El titular', 'La opinión del periodista'], 'Primero lo importante; al final, lo secundario.'),
/* formación de palabras */
MC('pal', '¿En qué unidades más pequeñas con significado se dividen las palabras?', 'En morfemas', ['En sílabas', 'En oraciones', 'En letras'], 'Los morfemas principales son la raíz y los afijos.'),
TY('pal', '¿Cuál es la raíz de «panadería» (y de panadero, panecillo)?', ['pan'], 'pan- + -adería / -adero / -ecillo.'),
MC('pal', '¿Cuál NO es de la familia léxica de «pan»?', 'Pantalla', ['Panadero', 'Panadería', 'Panecillo'], 'Pantalla tiene otro origen aunque empiece igual.'),
MC('pal', 'En «alumn-a», el elemento -a es…', 'Un morfema flexivo de género (femenino)', ['Un sufijo derivativo', 'Un prefijo', 'La raíz'], 'Los flexivos no crean palabras nuevas.'),
MC('pal', 'En «coche-s», el elemento -s indica…', 'Número plural', ['Género femenino', 'Primera persona', 'Tiempo pasado'], 'Es un afijo flexivo de número.'),
MC('pal', 'En «escrib-o», el elemento -o indica…', 'Primera persona del singular del presente', ['Género masculino', 'Número plural', 'Un diminutivo'], 'En los verbos, los flexivos dan persona, número y tiempo.'),
MC('pal', 'El prefijo pre- significa…', 'Antes (preescolar)', ['Debajo', 'Contrario', 'Negación'], 'Preescolar = antes de la escuela.'),
MC('pal', 'El prefijo des- (como en «descontento») expresa…', 'Negación', ['Antes', 'Debajo', 'Muchos'], 'Descontento = que no está contento.'),
MC('pal', 'El prefijo sub- (como en «subsuelo») significa…', 'Debajo', ['Antes', 'Contrario', 'Entre'], 'Subsuelo = debajo del suelo.'),
MC('pal', 'El prefijo anti- (como en «antivirus») significa…', 'Contrario', ['Antes', 'Debajo', 'Muchos'], 'Antivirus = que actúa contra los virus.'),
MC('pal', 'Los prefijos i-, in- e im- expresan…', 'Negación (ilógico, inexperto, imposible)', ['Lugar', 'Abundancia', 'Acción'], 'Ilógico = que no es lógico.'),
MC('pal', 'El sufijo -dor (como en «organizador») indica…', 'Agente: quien realiza la acción', ['Golpe', 'Abundancia', 'Diminutivo'], 'Organizador = quien organiza.'),
MC('pal', 'El sufijo -azo (como en «codazo», «golazo») significa…', 'Golpe o grande', ['Acción', 'Abundancia', 'Agente'], 'Codazo = golpe con el codo; golazo = gran gol.'),
MC('pal', 'El sufijo -oso (como en «nuboso») expresa…', 'Abundancia', ['Golpe', 'Negación', 'Agente'], 'Nuboso = con muchas nubes.'),
MC('pal', 'El sufijo -ción (como en «grabación») expresa…', 'Acción', ['Abundancia', 'Agente', 'Negación'], 'Grabación = acción de grabar.'),
MC('pal', '¿Cuál de estas palabras tiene un prefijo de negación?', 'Inexperto', ['Invierno', 'Imán', 'Iglesia'], 'in- + experto: que no tiene experiencia.'),
MC('pal', '«Sacapuntas» es una palabra…', 'Compuesta (saca + puntas)', ['Simple', 'Derivada con prefijo', 'Derivada con sufijo'], 'Une dos raíces.'),
MC('pal', '«Rompehielos» es una palabra…', 'Compuesta (rompe + hielos)', ['Derivada con sufijo', 'Simple', 'Derivada con prefijo'], 'Une dos raíces.'),
MC('pal', '«Deshielo» es una palabra…', 'Derivada con prefijo (des- + hielo)', ['Derivada con sufijo', 'Simple', 'Compuesta'], 'Prefijo des- + raíz hiel-.'),
MC('pal', '«Azucarillo» es una palabra…', 'Derivada con sufijo (azúcar + -illo)', ['Derivada con prefijo', 'Simple', 'Compuesta'], 'La raíz es azucar- y el sufijo -illo.'),
MC('pal', '«Hielo» es una palabra…', 'Simple', ['Derivada con sufijo', 'Derivada con prefijo', 'Compuesta'], 'Solo tiene raíz.'),
MC('pal', '«Superfácil» es una palabra…', 'Derivada con prefijo (super- + fácil)', ['Derivada con sufijo', 'Simple', 'Compuesta'], 'El prefijo super- va delante de la raíz.'),
TY('pal', '¿Cuál es el prefijo de «internacional»?', ['inter'], 'inter- + nacion- + -al.'),
MC('pal', 'En «bimotor», «bicolor» y «bilingüe», el prefijo bi- significa…', 'Dos', ['Uno', 'Muchos', 'Sin'], 'Bi- = dos.'),
MC('pal', 'En «monodosis», «monomando» y «monocultivo», el prefijo mono- significa…', 'Uno', ['Dos', 'Muchos', 'Contrario'], 'Mono- = uno.'),
MC('pal', 'En «pianista», «futbolista» y «ciclista», el sufijo -ista indica…', 'La persona que practica o se dedica a algo', ['Un golpe', 'Abundancia', 'Negación'], 'Persona relacionada con el piano, el fútbol, el ciclismo.'),
MC('pal', 'La raíz de «cazar» cambia a «cac-» en «cacería». ¿Qué ocurre?', 'La raíz cambia su escritura (z → c) según la vocal que sigue, pero es la misma', ['Son dos raíces distintas', 'Se ha añadido un prefijo', 'Es una palabra compuesta'], 'Variación gráfica: caz-a, pero cac-ería (z delante de a, o, u; c delante de e, i).'),
MC('pal', 'En la palabra simple «mesa», la -a final es…', 'Una marca de palabra: vocal átona final que no expresa género', ['Un sufijo derivativo', 'Un prefijo', 'Un morfema de plural'], 'Igual que coch-e o tiemp-o.'),
TY('pal', 'Escribe el sufijo de «dulzura».', ['ura', '-ura'], 'dulz- (raíz de dulce) + -ura.', '-ura'),
/* narrativa */
MC('nar', '¿Qué es un narrador múltiple?', 'Cuando en el relato hay más de un narrador', ['Un narrador que sabe de todo', 'Un narrador que no aparece', 'Un narrador que habla con rimas'], 'Los narradores se van turnando para contar la historia.'),
MC('nar', 'Un narrador no omnisciente es el que…', 'Solo sabe lo que ve o lo que le cuentan', ['Lo sabe todo, incluso los pensamientos', 'No existe', 'Solo habla en tercera persona'], 'Omnisciente = sabe todo; no omnisciente = sabe solo lo que ve o le cuentan.'),
MC('nar', 'Un personaje redondo es el que…', 'Tiene profundidad psicológica y cambia o evoluciona (como el Joker)', ['Tiene características fijas y sencillas', 'Nunca habla', 'Es siempre el narrador'], 'Los personajes redondos evolucionan durante la historia.'),
MC('nar', 'Un personaje plano es el que…', 'Tiene unas características fijas y sencillas y no cambia (como Superman)', ['Evoluciona mucho', 'Es el narrador', 'Es siempre el antagonista'], 'Es fácil de reconocer porque no cambia.'),
MC('nar', 'Según su importancia, los personajes se clasifican en…', 'Principales (protagonista y antagonista) y secundarios', ['Redondos y planos', 'Internos y externos', 'Abiertos y cerrados'], 'Redondos y planos los clasifica según su profundidad.'),
MC('nar', 'Según su profundidad, los personajes se clasifican en…', 'Redondos y planos', ['Principales y secundarios', 'Internos y externos', 'Aguda y llana'], 'Principales y secundarios es según su importancia.'),
MC('nar', 'En narrativa, el término «trama» significa…', 'La forma en que se organiza la historia', ['El lugar donde ocurre', 'Quien cuenta la historia', 'El tiempo verbal'], 'La historia es lo que se cuenta; la trama, cómo se cuenta.'),
MC('nar', '¿Qué orden de partes sigue una historia que empieza «in medias res»?', 'Nudo, planteamiento, desenlace', ['Planteamiento, nudo, desenlace', 'Desenlace, planteamiento, nudo', 'Desenlace, nudo, planteamiento'], 'Empieza en el nudo (en plena acción).'),
MC('nar', '¿Qué orden de partes sigue una historia que empieza «in extrema res»?', 'Desenlace, planteamiento, nudo', ['Planteamiento, nudo, desenlace', 'Nudo, planteamiento, desenlace', 'Nudo, desenlace, planteamiento'], 'Empieza por el final.'),
MC('nar', 'En el nudo, según el libro, se desarrollan…', 'El conflicto y las reacciones', ['La presentación de personajes', 'La moraleja solamente', 'Solo la descripción del lugar'], 'Planteamiento, nudo (conflicto y reacciones) y desenlace.'),
MC('nar', 'Un desenlace abierto es aquel en el que…', 'La historia se interrumpe sin llegar a concluir del todo (típico del terror y el misterio)', ['La historia tiene un final definitivo', 'La historia empieza por el final', 'Hay muchos narradores'], 'En el desenlace cerrado, la historia está acabada.'),
MC('nar', 'Un desenlace cerrado es aquel en el que…', 'La historia está acabada y tiene un final definitivo', ['La historia se interrumpe sin concluir', 'Falta el nudo', 'El narrador desaparece'], 'Es lo contrario del desenlace abierto.'),
TY('nar', 'Escribe una palabra: el desenlace de una historia que se interrumpe sin concluir es…', ['abierto'], 'Es un desenlace abierto.', 'abierto'),
MC('nar', '¿Qué significa el término «espacio» en una narración?', 'El lugar donde se producen los hechos', ['El momento en que ocurren', 'La persona que cuenta', 'El final de la historia'], 'Junto al tiempo forma el marco narrativo.'),
MC('nar', 'Un espacio estático es el que…', 'Es único: solo aparece un espacio (si cambia continuamente, es dinámico)', ['Cambia continuamente', 'Es siempre fantástico', 'Es siempre interior'], 'Estático = uno; dinámico = cambia.'),
MC('nar', 'La forma más habitual de representar el espacio en una narración es…', 'La descripción', ['El diálogo', 'El título', 'La moraleja'], 'Se describe el lugar para que el lector lo imagine.'),
MC('nar', 'El tiempo externo de una narración es…', 'La época de la historia y cuánto dura la acción', ['El orden de los hechos', 'El tiempo verbal', 'La velocidad del relato'], 'Días, meses o años.'),
MC('nar', 'El tiempo interno de una narración se refiere a…', 'El tiempo verbal, el orden y el ritmo', ['La época de la historia', 'El nombre del narrador', 'El número de personajes'], 'El orden puede ser natural o alterado; el ritmo, rápido o lento.'),
MC('nar', 'Una «vuelta al pasado» (flashback) es…', 'Un salto del presente al pasado, por ejemplo un recuerdo', ['Un salto al futuro', 'Omitir un acontecimiento', 'Un narrador múltiple'], 'Ejemplo: la voz de su madre, en el huerto de la infancia.'),
MC('nar', 'Un «salto al futuro» consiste en…', 'Adelantar sucesos que todavía no se han dado', ['Contar un recuerdo', 'Omitir hechos', 'Cambiar el narrador'], 'Adelanta lo que ocurrirá más tarde.'),
MC('nar', 'La elipsis es…', 'La omisión de acontecimientos que no interesan o no se quieren contar', ['Una vuelta al pasado', 'Un narrador omnisciente', 'Un final abierto'], 'Se salta una parte de la historia.'),
MC('nar', 'Un ritmo lento es el que…', 'Dedica mucho espacio a contar algo que dura muy poco', ['Cuenta muchos años en una línea', 'Omite todos los hechos', 'Tiene varios narradores'], 'Ejemplo: cortar el cable de una bomba en cinco segundos, contado con mucho detalle.'),
/* acentos */
MC('ace', '¿Qué significa el término «sílaba tónica»?', 'La que se pronuncia con más fuerza', ['La primera sílaba', 'La última sílaba', 'La que lleva tilde siempre'], 'Las demás son sílabas átonas.'),
MC('ace', '¿Dónde está la sílaba tónica de una palabra aguda?', 'En la última sílaba (rotulador, café)', ['En la penúltima', 'En la antepenúltima', 'En la primera siempre'], 'Agudas: última sílaba.'),
MC('ace', '¿Dónde está la sílaba tónica de una palabra llana?', 'En la penúltima sílaba (pizarra, libro)', ['En la última', 'En la antepenúltima', 'Antes de la antepenúltima'], 'Llanas: penúltima.'),
MC('ace', '¿Dónde está la sílaba tónica de una palabra esdrújula?', 'En la antepenúltima sílaba (sílaba, plátano)', ['En la última', 'En la penúltima', 'Antes de la antepenúltima'], 'Esdrújulas: antepenúltima.'),
MC('ace', '¿Dónde está la sílaba tónica de una palabra sobreesdrújula?', 'Antes de la antepenúltima (pregúntaselo, repítemelo)', ['En la última', 'En la penúltima', 'En la antepenúltima'], 'Suelen ser verbos con pronombres añadidos.'),
MC('ace', '¿Cuándo llevan tilde las palabras agudas?', 'Si acaban en n, s o vocal', ['Si no acaban en n, s o vocal', 'Siempre', 'Nunca'], 'Ejemplos: balón, compás, sofá.'),
MC('ace', '¿Cuándo llevan tilde las palabras llanas?', 'Si NO acaban en n, s o vocal', ['Si acaban en n, s o vocal', 'Siempre', 'Nunca'], 'Ejemplos: chándal, lápiz, póster.'),
MC('ace', '¿Cuándo llevan tilde las esdrújulas y las sobreesdrújulas?', 'Siempre', ['Si acaban en vocal', 'Si acaban en n o s', 'Nunca'], 'Ejemplos: paréntesis, matemáticas, píntaselo, coméntamelo.'),
TLD('móvil', 'Llana', 'lleva tilde porque termina en l (no es n, s ni vocal)', 'Mó-vil: tónica la penúltima; acaba en l, así que lleva tilde.'),
TLD('portátil', 'Llana', 'lleva tilde porque termina en l (no es n, s ni vocal)', 'Por-tá-til: tónica la penúltima.'),
TLD('cartabón', 'Aguda', 'lleva tilde porque termina en n', 'Car-ta-bón: tónica la última, y acaba en n.'),
TLD('televisor', 'Aguda', 'no lleva tilde porque termina en r', 'Te-le-vi-sor: tónica la última, pero acaba en r.'),
TLD('pared', 'Aguda', 'no lleva tilde porque termina en d', 'Pa-red: tónica la última, pero acaba en d.'),
TLD('agradar', 'Aguda', 'no lleva tilde porque termina en r', 'A-gra-dar: tónica la última, acaba en r.'),
TLD('preguntó', 'Aguda', 'lleva tilde porque termina en vocal', 'Pre-gun-tó: tónica la última, acaba en vocal.'),
TLD('Sebastián', 'Aguda', 'lleva tilde porque termina en n', 'Se-bas-tián: tónica la última, acaba en n.'),
TLD('Madrid', 'Aguda', 'no lleva tilde porque termina en d', 'Ma-drid: tónica la última, acaba en d.'),
TLD('récord', 'Llana', 'lleva tilde porque no termina en n, s ni vocal', 'Ré-cord: tónica la penúltima y acaba en d.'),
TLD('mástil', 'Llana', 'lleva tilde porque termina en l (no es n, s ni vocal)', 'Más-til: tónica la penúltima y acaba en l.'),
MC('ace', '«Océano» y «auténtico» son palabras…', 'Esdrújulas: siempre llevan tilde', ['Llanas: llevan tilde por acabar en vocal', 'Agudas: llevan tilde por acabar en vocal', 'Llanas: no llevan tilde'], 'O-cé-a-no, au-tén-ti-co: tónica la antepenúltima.'),
MC('ace', 'Los adverbios acabados en -mente llevan tilde si…', 'El adjetivo del que proceden la lleva (fácil → fácilmente)', ['Siempre', 'Nunca', 'Solo si son largos'], 'Seria → seriamente (sin tilde); fácil → fácilmente (con tilde).'),
MC('ace', '«Circuló» (Ella circuló por la ciudad) es una palabra…', 'Aguda con tilde porque acaba en vocal', ['Llana sin tilde', 'Esdrújula', 'Aguda sin tilde'], 'Circulo (llana), círculo (esdrújula) y circuló (aguda): el acento cambia el significado.'),
MC('ace', '¿Cuál de estas palabras está bien escrita?', 'carácter', ['caracter', 'cáracter', 'carácterr'], 'Ca-rác-ter: llana acabada en r, así que lleva tilde.'),
MC('ace', '¿Cuál de estas palabras está bien escrita?', 'lápiz', ['lapiz', 'lapíz', 'lápis'], 'Lá-piz: llana acabada en z.'),
MC('ace', '¿Cuál de estas palabras está bien escrita?', 'interés', ['interes', 'ínteres', 'intérez'], 'In-te-rés: aguda acabada en s.'),
MC('ace', '¿Cuál de estas palabras está bien escrita?', 'bolígrafo', ['boligrafo', 'boligráfo', 'bolígrafó'], 'Bo-lí-gra-fo: esdrújula, siempre con tilde.'),
STR('ace', 'Escribe con tilde si hace falta: arbol', ['árbol'], 'Ár-bol: llana acabada en l.'),
STR('ace', 'Escribe con tilde si hace falta: solucion', ['solución'], 'So-lu-ción: aguda acabada en n.'),
STR('ace', 'Escribe con tilde si hace falta: telefono', ['teléfono'], 'Te-lé-fo-no: esdrújula.'),
STR('ace', 'Escribe con tilde si hace falta: obstaculo', ['obstáculo'], 'Obs-tá-cu-lo: esdrújula.'),
STR('ace', 'Escribe con tilde si hace falta: verdad', ['verdad'], 'Ver-dad: aguda acabada en d, no lleva tilde.'),
STR('ace', 'Escribe con tilde si hace falta: cajon', ['cajón'], 'Ca-jón: aguda acabada en n.'),
STR('ace', 'Escribe con tilde si hace falta: debil', ['débil'], 'Dé-bil: llana acabada en l.'),
STR('ace', 'Escribe con tilde si hace falta: tambien', ['también'], 'Tam-bién: aguda acabada en n.'),
MC('ace', '¿Cuál es la palabra «carné» (documento)?', 'Aguda con tilde, porque acaba en vocal', ['Llana: carne', 'Esdrújula', 'Aguda sin tilde'], 'Carne (llana, alimento) y carné (aguda, documento).')
);
NOTES.not.push(['Apuntes de clase: partes', '<ul><li><b>Titular:</b> letra más grande y en negrita.</li><li><b>Entrada / entradilla:</b> presenta los datos esenciales; es un pequeño párrafo y responde a qué, quién, dónde, cuándo, cómo y por qué.</li><li><b>Cuerpo:</b> se emplea la información en forma de <b>triángulo invertido</b>: primero lo importante y al final el «lujo extra».</li></ul><p>Cualidades: <b>objetiva, veraz y actual</b>.</p>']);
NOTES.pal.push(['Los morfemas (libro pág. 76)', 'La mayoría de las palabras se dividen en <b>morfemas</b>: unidades más pequeñas con significado. Hay dos tipos principales: la <b>raíz</b> (aporta la base del significado; no varía o varía muy poco) y los <b>afijos</b> (se unen a la raíz para completar la palabra o crear otras nuevas).<br>Ejemplo de clase: <i>pan-adero, pan-adería, pan-ecillo</i> → raíz <i>pan</i>, común a toda la familia léxica.<br>La raíz puede variar en la escritura según la vocal que sigue: <i>caz-a / cac-ería</i>, <i>pesc-a / pesqu-ero</i>, <i>mang-o / mangu-ito</i>, <i>moz-uelo / moc-ito</i>.'],
 ['Afijos derivativos: prefijos y sufijos', '<ul><li><b>Prefijos</b> (delante de la raíz): <i>pre-</i> («antes»: preescolar), <i>des-</i> («negación»: descontento), <i>i-, in-, im-</i> («negación»: ilógico, inexperto), <i>sub-</i> («debajo»: subsuelo), <i>anti-</i> («contrario»: antivirus). También: <i>bi-</i> (dos), <i>mono-</i> (uno), <i>multi-</i> (muchos), <i>inter-</i>, <i>sobre-</i>, <i>extra-</i>, <i>re-</i>.</li><li><b>Sufijos</b> (detrás de la raíz): <i>-ción</i> («acción»: grabación), <i>-oso</i> («abundancia»: nuboso), <i>-dor</i> («agente»: organizador), <i>-azo</i> («golpe» o «grande»: codazo, golazo). También: <i>-al, -ura, -idad, -izar, -ista, -ería, -ero, -illo, -ita</i>.</li></ul>'],
 ['Afijos flexivos (libro pág. 78)', 'Aparecen al final de la palabra y dan información gramatical: <b>número, género, persona o tiempo</b>. Ejemplos: <i>coche-s</i> (plural), <i>alumn-a</i> (femenino), <i>escrib-o</i> (1ª persona del singular del presente). <b>No crean palabras nuevas</b>: coches es el mismo término que coche.<br><b>Marca de palabra:</b> vocal átona final de una palabra simple que no expresa género (<i>mes-a, coch-e, tiemp-o</i>).'],
 ['Las clases de palabras', '<ul><li><b>Simples:</b> una sola raíz (pueden llevar flexivos): <i>pan, comer, mesa, alto</i>.</li><li><b>Derivadas:</b> raíz + prefijo o sufijo: <i>profesorado, problemón, exjefa, ilegal</i>.</li><li><b>Compuestas:</b> unión de dos o más raíces: <i>lavavajillas</i> (lavar + vajilla), <i>rojiblanco</i> (rojo + blanco), <i>malvivir</i> (mal + vivir), <i>sacapuntas</i>, <i>rompehielos</i>.</li></ul>']);
NOTES.nar.push(['Omnisciente o no omnisciente', 'Tanto el narrador interno como el externo pueden ser <b>omniscientes</b> (lo saben todo) o <b>no omniscientes</b> (solo saben lo que ven o lo que les cuentan; el externo no omnisciente es un «observador»). Si hay más de un narrador, es un <b>narrador múltiple</b>.'],
 ['La trama: el orden', '<ul><li><b>Orden cronológico (natural):</b> planteamiento → nudo → desenlace.</li><li><b>In medias res:</b> nudo → planteamiento → desenlace.</li><li><b>In extrema res:</b> desenlace → planteamiento → nudo (como en los relatos de detectives).</li></ul>El <b>nudo</b> incluye el conflicto y las reacciones. Algunos relatos incluyen la moraleja.'],
 ['El final: abierto o cerrado', '<b>Desenlace abierto:</b> la historia se interrumpe en un punto sin llegar a concluir (típico de los relatos de terror o de misterio). <b>Desenlace cerrado:</b> la historia está acabada y tiene un final definitivo.'],
 ['Los personajes, más a fondo', '<ul><li><b>Según su importancia:</b> principales (el protagonista y, a veces, el antagonista) y secundarios.</li><li><b>Según su profundidad:</b> <b>redondos</b> (tienen profundidad psicológica, evolucionan o cambian, como el Joker) y <b>planos</b> (características fijas y sencillas, no cambian, como Superman).</li></ul>'],
 ['El espacio', 'Es el <b>lugar</b> donde se producen los hechos. Junto al tiempo forma el <b>marco narrativo</b>. Puede ser <b>realista o fantástico</b>, <b>estático</b> (solo aparece uno) o <b>dinámico</b> (cambia), <b>interior o exterior</b>. Se representa sobre todo con la <b>descripción</b>.'],
 ['El tiempo', '<ul><li><b>Externo:</b> la época de la historia y cuánto dura la acción (días, meses, años).</li><li><b>Interno:</b> el tiempo verbal, el <b>orden</b> (cronológico o desordenado) y el <b>ritmo</b> (rápido o lento).</li></ul><ul><li><b>Vuelta al pasado (flashback):</b> salto del presente al pasado, p. ej. un recuerdo.</li><li><b>Salto al futuro:</b> adelanta sucesos que todavía no se han dado.</li><li><b>Omisión de acontecimientos (elipsis):</b> no se narran los sucesos que no interesan.</li><li><b>Ritmo rápido:</b> se narra en muy poco espacio un gran periodo de tiempo. <b>Ritmo lento:</b> se dedica mucho espacio a algo que dura muy poco.</li></ul>']);
NOTES.ace = [
 ['La sílaba tónica', 'La mayoría de las palabras llevan un <b>acento</b> en la sílaba que se pronuncia con más fuerza, la <b>sílaba tónica</b>. Las demás son <b>átonas</b>. Para reconocerla, separa las sílabas: <i>ins-ti-tu-to</i> → tónica <i>tu</i>.'],
 ['Cuatro clases de palabras', '<ul><li><b>Agudas:</b> tónica en la <b>última</b> sílaba (rotulador, café, ordenador, francés).</li><li><b>Llanas:</b> en la <b>penúltima</b> (pizarra, libro, montaña, carácter).</li><li><b>Esdrújulas:</b> en la <b>antepenúltima</b> (sílaba, plátano, brújula, célula).</li><li><b>Sobreesdrújulas:</b> <b>antes de la antepenúltima</b> (pregúntaselo, repítemelo).</li></ul>'],
 ['¿Cuándo llevan tilde?', '<table class="t"><tr><th>Palabras</th><th>Regla</th><th>Ejemplos</th></tr><tr><td>Agudas</td><td>si acaban en <b>n, s o vocal</b></td><td>balón, compás, sofá, salió</td></tr><tr><td>Llanas</td><td>si <b>no</b> acaban en n, s o vocal</td><td>chándal, lápiz, póster, árbol</td></tr><tr><td>Esdrújulas</td><td><b>siempre</b></td><td>paréntesis, matemáticas</td></tr><tr><td>Sobreesdrújulas</td><td><b>siempre</b></td><td>píntaselo, coméntamelo</td></tr></table>'],
 ['Ejemplos de clase', '<ul><li>Portátil: llana, lleva tilde porque termina en l. Móvil, mástil: igual.</li><li>Cartabón: aguda, lleva tilde porque termina en n. Sebastián: igual.</li><li>Televisor, agradar: agudas, no llevan tilde porque terminan en r. Pared, Madrid: terminan en d.</li><li>Preguntó, está: agudas, llevan tilde porque acaban en vocal.</li><li>Récord: llana, lleva tilde porque no termina en n, s ni vocal. Océano, auténtico: esdrújulas.</li></ul>'],
 ['Otras ideas', '<ul><li><b>Adverbios en -mente</b> llevan tilde si el adjetivo la lleva: <i>fácil → fácilmente</i>, <i>seria → seriamente</i>.</li><li>La tilde evita confusiones: <i>circulo</i> (yo circulo), <i>círculo</i> (figura), <i>circuló</i> (ella circuló). Igual con <i>carne / carné</i>, <i>papa / papá</i>, <i>sabana / sábana</i>, <i>hábito / habito / habitó</i>.</li></ul>']
];

/* ---- batch 3: invented example texts (no quotes from the textbook) ---- */
BANK.push(
/* tipo de narrador */
MC('nar', '«Cuando abrí la puerta del desván, el corazón me latía tan fuerte que pensé que Lucía lo oiría desde el pasillo.» ¿Qué narrador es?', 'Interno (cuenta en primera persona)', ['Externo omnisciente', 'Externo observador', 'Narrador múltiple'], 'Dice «abrí», «me latía»: quien cuenta es un personaje.'),
MC('nar', '«Marta cerró la maleta con rabia. Sabía que su hermano la había escondido y por eso decidió no decirle nada hasta la cena.» ¿Qué narrador es?', 'Externo omnisciente', ['Interno', 'Externo observador', 'Narrador múltiple'], 'Tercera persona, y conoce lo que Marta sabe y decide por dentro.'),
MC('nar', '«El detective entró en el bar. Pidió un café, miró el reloj y se sentó junto a la ventana. Dos hombres con gabardina lo observaban desde la barra.» ¿Qué narrador es?', 'Externo no omnisciente (observador)', ['Interno', 'Externo omnisciente', 'Narrador múltiple'], 'Cuenta solo lo que se ve, como una cámara; no dice qué piensa nadie.'),
MC('nar', '«Yo vi cómo Pablo salía corriendo del patio. No sé por qué lo hizo; quizá estaba enfadado, pero a mí no me dijo nada.» ¿Qué narrador es?', 'Interno no omnisciente', ['Interno omnisciente', 'Externo omnisciente', 'Externo observador'], 'Primera persona, y no conoce los pensamientos de Pablo.'),
MC('nar', 'Capítulo 1: «Yo creía que mi hermano me odiaba», cuenta Clara. Capítulo 2: «A mí me parecía que Clara no me escuchaba», cuenta Iván. ¿Qué tipo de narrador hay?', 'Narrador múltiple', ['Narrador externo omnisciente', 'Narrador externo observador', 'Un solo narrador interno'], 'Hay más de un narrador, uno por capítulo.'),
MC('nar', 'Un relato dice: «Los dos amigos caminaban en silencio. Ninguno sabía que el otro pensaba lo mismo: huir esa noche.» ¿Por qué es omnisciente el narrador?', 'Porque conoce lo que piensan los dos personajes', ['Porque habla en primera persona', 'Porque solo describe lo que se ve', 'Porque hay dos narradores'], 'Sabe más que los propios personajes.'),
/* tiempo */
MC('nar', '«Mientras miraba el mar, Hugo recordó el verano en que su abuelo le enseñó a pescar en ese mismo muelle.» ¿Qué técnica del tiempo aparece?', 'Vuelta al pasado (flashback)', ['Salto al futuro', 'Elipsis', 'Ritmo rápido'], 'Salta del presente al recuerdo.'),
MC('nar', '«Ana no lo sabía todavía, pero años después sería la mejor astronauta del país.» ¿Qué técnica del tiempo aparece?', 'Salto al futuro', ['Vuelta al pasado', 'Elipsis', 'Ritmo lento'], 'Adelanta algo que aún no ha ocurrido.'),
MC('nar', '«Se despidieron en la estación. Tres semanas más tarde, Nora ya vivía en Lima.» ¿Qué técnica del tiempo aparece?', 'Elipsis: se omite el viaje y lo ocurrido en esas semanas', ['Vuelta al pasado', 'Salto al futuro', 'Ritmo lento'], 'No se narra lo que pasó entre la despedida y la llegada.'),
MC('nar', '«Pasaron los inviernos, crecieron los hijos y el pueblo se quedó vacío.» ¿Qué ritmo tiene?', 'Rápido', ['Lento', 'Detenido', 'Interno'], 'Resume muchos años en una sola frase.'),
MC('nar', '«Tomó el vaso. Lo levantó despacio. Sintió el frío del cristal en los dedos, vio la luz temblar en el agua y, por fin, lo acercó a los labios.» ¿Qué ritmo tiene?', 'Lento', ['Rápido', 'Alterado', 'Elíptico'], 'Dedica muchas palabras a una acción que dura un segundo.'),
/* orden y desenlace */
MC('nar', 'Una novela empieza con el protagonista corriendo por el bosque perseguido por un lobo. Después cuenta cómo llegó allí y, al final, se salva. ¿Qué tipo de comienzo es?', 'In medias res (empieza en el nudo)', ['In extrema res', 'Orden cronológico', 'Narrador múltiple'], 'Empieza en plena acción.'),
MC('nar', 'Un relato empieza así: «Murió en el barco, tal y como habían predicho.» Luego vuelve atrás para contar cómo se llegó a eso. ¿Qué comienzo tiene?', 'In extrema res (empieza por el final)', ['In medias res', 'Orden cronológico', 'Elipsis'], 'Empieza por el desenlace.'),
MC('nar', '«Los niños oyeron pasos en el piso de arriba. Subieron la escalera, la puerta crujió… y la historia termina ahí.» ¿Qué desenlace es?', 'Abierto', ['Cerrado', 'In medias res', 'Plano'], 'No sabemos qué pasó: la historia se interrumpe sin concluir.'),
MC('nar', '«Por fin atraparon al ladrón, devolvieron las joyas y la ciudad volvió a dormir tranquila.» ¿Qué desenlace es?', 'Cerrado', ['Abierto', 'In extrema res', 'Redondo'], 'Tiene un final definitivo.'),
/* personajes y espacio */
MC('nar', '«Don Remigio es siempre amable y ayuda a todos; durante toda la novela nunca cambia de carácter.» ¿Qué tipo de personaje es?', 'Plano', ['Redondo', 'Antagonista', 'Narrador'], 'Tiene características fijas y sencillas.'),
MC('nar', '«Elena empieza la historia siendo tímida y miedosa; al final, tras superar muchas pruebas, se convierte en una líder valiente.» ¿Qué tipo de personaje es?', 'Redondo', ['Plano', 'Secundario', 'Omnisciente'], 'Evoluciona y cambia a lo largo de la historia.'),
MC('nar', 'Leo quiere ganar el torneo de ajedrez. Su rival, Darío, hace trampas para impedírselo. La profesora de Leo lo anima desde las gradas. ¿Quién es el antagonista?', 'Darío', ['Leo', 'La profesora', 'Nadie'], 'Es quien se opone al protagonista (Leo).'),
MC('nar', 'En el mismo cuento, ¿qué personaje es secundario?', 'La profesora', ['Leo', 'Darío', 'El tablero'], 'Acompaña al protagonista, con menos importancia.'),
MC('nar', 'Un cuento transcurre entero dentro de un faro, de principio a fin. ¿Qué tipo de espacio tiene?', 'Estático', ['Dinámico', 'Fantástico siempre', 'Omnisciente'], 'Aparece un único lugar.'),
MC('nar', 'En una novela, los protagonistas viajan de Madrid a París, después a Roma y por último a Atenas. ¿Qué tipo de espacio tiene?', 'Dinámico', ['Estático', 'Interior', 'Cerrado'], 'El espacio cambia continuamente.'),
/* noticia */
MC('not', 'Noticia inventada: «Cierran la biblioteca del instituto por una gotera». ¿Qué parte de la noticia es esta frase?', 'El titular', ['La entradilla', 'El cuerpo', 'El pie de foto'], 'Es el título, breve y llamativo.'),
MC('not', '«La biblioteca del IES Cervantes permanecerá cerrada hasta el lunes por una gotera en el techo, según informó ayer la dirección del centro.» ¿Qué parte de la noticia es?', 'La entradilla', ['El titular', 'El cuerpo', 'El pie de foto'], 'Resume qué, dónde, cuándo y por qué en el primer párrafo.'),
MC('not', '«El director explicó que los técnicos revisarán el tejado mañana y que los libros dañados serán reemplazados antes de Navidad.» ¿Qué parte de la noticia es?', 'El cuerpo', ['El titular', 'La entradilla', 'El editorial'], 'Amplía la información con detalles y declaraciones.'),
MC('not', 'En la entradilla «El sábado, 300 vecinos limpiaron la playa de Poniente», ¿qué dato responde a «¿dónde?»?', 'La playa de Poniente', ['300 vecinos', 'El sábado', 'Limpiaron'], '«Quién» es 300 vecinos, «cuándo» es el sábado y «qué» es limpiaron la playa.'),
MC('not', 'En esa misma entradilla, ¿qué dato responde a «¿quién?»?', '300 vecinos', ['La playa de Poniente', 'El sábado', 'Limpiaron'], 'Las personas que realizan la acción.'),
MC('not', '¿Cuál de estos dos textos es informativo (propio de una noticia)?', 'El colegio ha ampliado el comedor con 40 plazas más.', ['Es una vergüenza que el comedor siga siendo tan pequeño.', 'Yo creo que el comedor debería ser gratis.', 'Qué ganas tengo de que llegue el recreo.'], 'Cuenta un hecho; los otros expresan opiniones o sentimientos.'),
MC('not', '«El Ayuntamiento ha cometido un error terrible al cerrar el parque.» ¿Por qué no es propio de una noticia?', 'Porque contiene una valoración personal («error terrible»)', ['Porque es demasiado corta', 'Porque habla del Ayuntamiento', 'Porque está en tercera persona'], 'La noticia debe ser objetiva.'),
/* palabras */
MC('pal', 'En la frase «El panadero horneó pan fresco en su panadería», ¿qué palabra NO es de la familia léxica de «pan»?', 'Horneó', ['Panadero', 'Pan', 'Panadería'], 'Horneó viene de horno.'),
TY('pal', '¿Cuál es la raíz de «lentitud»?', ['lent', 'lento'], 'lent- (raíz de lento) + -itud.', 'lent-'),
TY('pal', '¿Cuál es el prefijo de «reescribir»?', ['re'], 're- + escribir.', 're-'),
TY('pal', '¿Cuál es el prefijo de «infeliz»?', ['in'], 'in- (negación) + feliz.', 'in-'),
MC('pal', '¿Qué clase de palabra es «pastelera» (en «Mi vecina es una pastelera muy simpática»)?', 'Derivada con sufijo (pastel + -era)', ['Simple', 'Compuesta', 'Derivada con prefijo'], 'Raíz pastel- y sufijo -era.'),
MC('pal', '¿Cuál de estas palabras es compuesta?', 'Abrelatas', ['Latón', 'Lateral', 'Latita'], 'Abre + latas: dos raíces.'),
MC('pal', '¿Qué clase de palabra es «paraguas»?', 'Compuesta (para + aguas)', ['Simple', 'Derivada con prefijo', 'Derivada con sufijo'], 'Une dos raíces.'),
MC('pal', 'En «gatas», ¿qué indican los afijos -a y -s?', 'Femenino y plural (flexivos)', ['Diminutivo y plural (derivativos)', 'Acción y agente', 'Negación y abundancia'], 'Son afijos flexivos de género y número.'),
MC('pal', 'En «zapatazo», ¿qué significa el sufijo -azo?', 'Golpe (un golpe con el zapato) o grande', ['Negación', 'Abundancia', 'Antes'], 'Zapatazo = golpe dado con un zapato.'),
MC('pal', '¿Cuál de estas palabras tiene un prefijo?', 'Descongelar', ['Helado', 'Frigorífico', 'Escarcha'], 'des- + congelar.'),
MC('pal', 'En «Mi hermana toca el piano. Es una pianista excelente», ¿qué indica el sufijo de «pianista»?', 'La persona que se dedica a tocar el piano', ['Un golpe', 'Una acción', 'Abundancia'], 'Piano + -ista.'),
MC('pal', 'La señora vende flores en su floristería. ¿Qué dos palabras de la frase son de la misma familia léxica?', 'Flores y floristería', ['Vende y flores', 'Señora y vende', 'Flores y señora'], 'Comparten la raíz flor-.'),
MC('pal', '«Mi tío es cartero y reparte cartas todos los días.» ¿Qué palabras comparten raíz?', 'Cartero y cartas', ['Tío y cartas', 'Reparte y cartero', 'Todos y días'], 'Raíz cart-.')
);

/* equalise option detail: parenthetical examples live in the explanation, not in the options */
BANK.forEach((q) => { if (q.k === 'mc') q.o = q.o.map((x) => x.replace(/\s*\([^)]*\)/g, '').replace(/\s+([.,])/g, '$1')); });

/* rewrite lopsided answer sets so all four options have the same level of detail (first = correct) */
const FIX = {
 '¿Qué es una noticia?': ['Un texto informativo sobre un hecho reciente', 'Un texto en el que el periodista da su opinión', 'Un cuento inventado para entretener', 'Una charla entre un periodista y un famoso'],
 '¿Cuál es la función del titular?': ['Llamar la atención del lector', 'Contar todos los detalles y las causas', 'Dar la opinión del periodista', 'Explicar la fotografía'],
 '¿A qué preguntas responde la entradilla?': ['Qué, quién, cuándo, dónde, cómo y por qué', 'Solo a «qué opina el autor» y «por qué opina así»', 'Solo a «cuánto cuesta» y «dónde se compra»', 'A ninguna: solo repite el titular'],
 '¿Qué lenguaje es propio de una noticia?': ['Claro, objetivo y en tercera persona', 'Muy literario, con rimas y metáforas', 'Subjetivo y en primera persona', 'Lleno de insultos y exclamaciones'],
 '¿Qué significa el término «pie de foto»': ['El texto breve que explica la foto', 'El último párrafo de la noticia', 'El nombre del periodista', 'El titular en letra pequeña'],
 '¿Qué significa el término «raíz»': ['La parte con el significado básico de la palabra', 'La parte que marca el género y el número', 'La última sílaba de la palabra', 'La sílaba que lleva la tilde'],
 '¿Qué es un narrador interno?': ['El que cuenta en primera persona como personaje', 'El que cuenta en tercera persona sin aparecer', 'El que solo reproduce los diálogos', 'El autor real del libro'],
 '¿Qué caracteriza al narrador externo omnisciente?': ['Cuenta en tercera persona y lo sabe todo', 'Cuenta en primera persona y no sabe nada', 'Solo cuenta lo que ve y oye', 'Es siempre el protagonista'],
 '¿Qué hace un narrador externo observador': ['Cuenta solo lo que se ve y se oye', 'Cuenta lo que piensa cada personaje', 'Habla de sí mismo en primera persona', 'Opina sobre el final de la historia'],
 '¿Qué significa el término «protagonista»': ['El personaje principal de la historia', 'El personaje que se opone a todos', 'El que cuenta siempre la historia', 'Cualquier personaje que habla'],
 '¿Qué significa el término «personajes secundarios»': ['Los que acompañan al protagonista y son menos importantes', 'Los que protagonizan el final de la historia', 'Los que narran la historia', 'Los que inventa el lector del libro'],
 '¿Qué ocurre en el nudo?': ['Se desarrolla el conflicto del protagonista', 'Se presentan los personajes y el lugar', 'Se resuelve todo y termina la historia', 'Se da la opinión del autor'],
 '¿Cómo se escribe normalmente el titular?': ['En una letra más grande y en negrita', 'En una letra más pequeña que el resto', 'En cursiva, al final de la noticia', 'Sin destacar nada'],
 'La raíz de «cazar»': ['La misma raíz cambia de escritura', 'Son dos raíces distintas', 'Se ha añadido un prefijo', 'Es una palabra compuesta'],
 'En la palabra simple «mesa»': ['Una marca de palabra', 'Un sufijo derivativo', 'Un prefijo', 'Un morfema de plural'],
 'Un narrador no omnisciente': ['Solo sabe lo que ve o le cuentan', 'Lo sabe todo, incluso los pensamientos', 'No existe en las narraciones', 'Solo habla en tercera persona'],
 'Un personaje redondo': ['Tiene profundidad y cambia en la historia', 'Tiene características fijas y sencillas', 'Nunca habla en la historia', 'Es siempre el narrador'],
 'Un personaje plano': ['Tiene características fijas y no cambia', 'Evoluciona mucho durante la historia', 'Es el narrador del relato', 'Es siempre el antagonista'],
 'Un desenlace abierto': ['La historia se interrumpe sin concluir', 'La historia tiene un final definitivo', 'La historia empieza por el final', 'Hay muchos narradores a la vez'],
 'Un desenlace cerrado': ['La historia tiene un final definitivo', 'La historia se interrumpe sin concluir', 'Falta el nudo de la historia', 'El narrador desaparece del relato'],
 'Un espacio estático': ['Solo aparece un espacio, siempre el mismo', 'El espacio cambia continuamente', 'Es siempre un lugar fantástico', 'Es siempre un espacio interior'],
 'Una «vuelta al pasado»': ['Un salto del presente al pasado', 'Un salto del presente al futuro', 'Omitir un acontecimiento', 'Un narrador múltiple'],
 'La elipsis es': ['La omisión de hechos que no se cuentan', 'Una vuelta al pasado en la historia', 'Un narrador que lo sabe todo', 'Un final abierto de la historia'],
 'Un ritmo lento': ['Dedica mucho espacio a algo que dura poco', 'Cuenta muchos años en una sola línea', 'Omite todos los hechos de la historia', 'Tiene varios narradores a la vez'],
 '¿Cuándo llevan tilde las palabras agudas?': ['Si acaban en n, s o vocal', 'Si no acaban en n, s o vocal', 'Siempre, acaben como acaben', 'Nunca, acaben como acaben'],
 '¿Cuándo llevan tilde las palabras llanas?': ['Si no acaban en n, s o vocal', 'Si acaban en n, s o vocal', 'Siempre, acaben como acaben', 'Nunca, acaben como acaben'],
 'Los adverbios acabados en -mente': ['Si el adjetivo de origen la lleva', 'Siempre que acaben en -mente', 'Nunca, porque acaban en vocal', 'Solo si son palabras muy largas'],
 '«Circuló»': ['Aguda con tilde', 'Llana sin tilde', 'Esdrújula con tilde', 'Aguda sin tilde'],
 '¿Cuál es la palabra «carné»': ['Aguda con tilde', 'Llana sin tilde', 'Esdrújula con tilde', 'Aguda sin tilde'],
 '«Se despidieron en la estación.': ['Elipsis', 'Vuelta al pasado', 'Salto al futuro', 'Ritmo lento'],
 'En «Mi hermana toca el piano.': ['Persona que se dedica a algo', 'Un golpe o algo grande', 'Abundancia de algo', 'Negación de algo'],
 'En «pianista», «futbolista»': ['Persona que se dedica a algo', 'Un golpe o algo grande', 'Abundancia de algo', 'Negación de algo'],
 'El sufijo -dor': ['Agente: quien hace la acción', 'Golpe: lo que se da con algo', 'Abundancia: gran cantidad de algo', 'Diminutivo: algo pequeño'],
 'En «escrib-o»': ['Primera persona del singular', 'Segunda persona del singular', 'Tercera persona del plural', 'Género masculino']
};
BANK.forEach((q) => { if (q.k === 'mc') { const k = Object.keys(FIX).find((p) => q.q.startsWith(p) || q.q.includes(p)); if (k) q.o = FIX[k]; } });

Object.assign(FIX, {
 '¿Cómo se ordena la información en una noticia?': ['De lo más importante a lo menos', 'De lo menos importante a lo más', 'Según las opiniones del autor', 'Sin ningún orden, al azar'],
 '¿Cuál de estos titulares es propio de una noticia?': ['Abierto el plazo de matrícula en los institutos', 'Por qué los deberes son una pérdida de tiempo', 'Mi día favorito en la playa de verano', '¡Basta ya de ruido, queridos vecinos!'],
 'En «niñita»': ['Un sufijo derivativo', 'Un sufijo flexivo', 'Un prefijo derivativo', 'La raíz de la palabra'],
 'En «escolares»': ['Un morfema flexivo de plural', 'Un sufijo derivativo', 'Un prefijo derivativo', 'La raíz de la palabra'],
 'En «alumn-a»': ['Un morfema flexivo de género', 'Un sufijo derivativo', 'Un prefijo derivativo', 'La raíz de la palabra'],
 '¿Qué es un narrador interno?': ['El que cuenta como personaje, en primera persona', 'El que cuenta en tercera persona, sin aparecer', 'El que solo reproduce los diálogos', 'El autor real del libro'],
 '¿Qué significa el término «personajes secundarios»': ['Los que acompañan al protagonista', 'Los que protagonizan el final', 'Los que narran la historia', 'Los que inventa el lector'],
 '¿Qué ocurre en el desenlace?': ['Se resuelve el conflicto y termina', 'Se presentan los personajes y el lugar', 'Aparece el conflicto del protagonista', 'Se describe el paisaje del relato'],
 'En estilo directo': ['reproducen las palabras exactas del personaje', 'se cuenta con otras palabras lo que dijo el personaje', 'se describe el paisaje del relato', 'se resume toda la historia'],
 '¿Cómo se escribe normalmente el titular?': ['En letra más grande y en negrita', 'En letra más pequeña que el resto', 'En cursiva, al final de la noticia', 'Sin destacarlo del resto'],
 'En la «pirámide invertida»': ['Los detalles menos importantes', 'Lo más importante de la noticia', 'El titular de la noticia', 'La opinión del periodista'],
 'En narrativa, el término «trama»': ['La forma de organizar la historia', 'El lugar donde ocurre la historia', 'Quien cuenta la historia', 'El tiempo verbal de la historia'],
 'El tiempo externo': ['La época y la duración de la historia', 'El orden de los hechos', 'El tiempo verbal que se usa', 'La velocidad del relato'],
 'Un «salto al futuro»': ['Adelantar sucesos que aún no han ocurrido', 'Contar un recuerdo del pasado', 'Omitir hechos que no interesan', 'Cambiar de narrador a mitad de historia'],
 '¿Qué significa el término «sílaba tónica»': ['La que se pronuncia con más fuerza', 'La primera sílaba de la palabra', 'La última sílaba de la palabra', 'La que siempre lleva tilde'],
 '«El detective entró en el bar.': ['Externo, no omnisciente (observador)', 'Interno, no omnisciente', 'Externo, omnisciente', 'Narrador múltiple']
});
BANK.forEach((q) => { if (q.k === 'mc') { const k = Object.keys(FIX).reverse().find((p) => q.q.startsWith(p) || q.q.includes(p)); if (k) q.o = FIX[k]; } });

Object.assign(FIX, {
 '¿Qué es un narrador interno?': ['El que cuenta como personaje', 'El que cuenta sin aparecer', 'El que solo reproduce diálogos', 'El autor real del libro'],
 'En estilo directo': ['se copian las palabras exactas del personaje', 'se cuentan con otras palabras las del personaje', 'se describe el paisaje del relato', 'se resume el final de la historia'],
 '«El detective entró en el bar.': ['Externo, no omnisciente', 'Interno, no omnisciente', 'Externo, omnisciente', 'Narrador múltiple']
});
BANK.forEach((q) => { if (q.k === 'mc') { const k = Object.keys(FIX).reverse().find((p) => q.q.startsWith(p) || q.q.includes(p)); if (k) q.o = FIX[k]; } });

/* grammar / clarity pass */
const PATCH = [
 ['En estilo directo', 'En el estilo directo, el narrador…', ['copia las palabras exactas del personaje', 'cuenta con otras palabras lo que dijo el personaje', 'describe el paisaje del relato', 'resume el final de la historia']],
 ['Un espacio estático', 'Un espacio estático es el que…', ['siempre es el mismo lugar', 'cambia continuamente de lugar', 'es siempre un lugar fantástico', 'es siempre un lugar interior']],
 ['En el nudo, según el libro', null, ['El conflicto y las reacciones', 'La presentación de los personajes', 'La moraleja de la historia', 'La descripción del lugar']],
 ['En el mismo cuento', 'Leo quiere ganar el torneo de ajedrez. Su rival, Darío, hace trampas para impedírselo. La profesora de Leo lo anima desde las gradas. ¿Qué personaje es secundario?', null],
 ['En esa misma entradilla, ¿qué dato responde a «¿quién?»', 'En la entradilla «El sábado, 300 vecinos limpiaron la playa de Poniente», ¿qué dato responde a «¿quién?»?', null],
 ['¿Cuál de estos dos textos', '¿Cuál de estos textos es informativo (propio de una noticia)?', null],
 ['¿Cuál es la palabra «carné»', '¿Qué tipo de palabra es «carné» (el documento) y lleva tilde?', ['Aguda, con tilde', 'Llana, sin tilde', 'Esdrújula, con tilde', 'Aguda, sin tilde']],
 ['¿Cuál de estas palabras está bien escrita?', null, null],
 ['Una historia que empieza ya en mitad', 'Una historia empieza ya en mitad de la acción (en el nudo) y luego retrocede. ¿Qué tipo de comienzo tiene?', null],
 ['Una historia que empieza por el final', 'Una historia empieza por el final y luego cuenta cómo se llegó a él. ¿Qué tipo de comienzo tiene?', null],
 ['En literatura, el personaje que protagoniza', '¿Cómo se llama el personaje principal de un relato? Empieza por «pro».', null],
 ['Escribe una palabra: el desenlace', 'Completa con una palabra: si una historia se interrumpe sin concluir, su desenlace es ______.', null],
 ['¿Qué es un narrador múltiple?', null, ['Un relato en el que cuentan varios narradores', 'Un narrador que sabe de todo', 'Un narrador que no aparece', 'Un narrador que habla con rimas']]
];
BANK.forEach((q) => { PATCH.forEach(([p, nq, no]) => { if (q.q.startsWith(p) || q.q.includes(p)) { if (nq) q.q = nq; if (no && q.k === 'mc') q.o = no; } }); if (q.k === 'mc') q.o = q.o.map((x) => x === 'carácterr' ? 'caractér' : x); });

/* remove hints in brackets from question text */
const KEEP = ['carné', 'Circuló', 'pastelera'];
BANK.forEach((q) => { if (!KEEP.some((k) => q.q.includes(k))) q.q = q.q.replace(/\s*\((?!Ella)[^)]*\)/g, ''); });

const SYL = ['En la última', 'En la penúltima', 'En la antepenúltima', 'Antes de la antepenúltima'];
const ord = (a) => [a, ...SYL.filter((x) => x !== a)];
const P2 = [
 ['Lees: «Los móviles', 'Lees: «Creo que los móviles deberían prohibirse en clase». ¿Qué tipo de texto es?', null],
 ['La raíz de «cazar»', null, ['Es la misma raíz, escrita de otro modo', 'Son dos raíces diferentes', 'Se ha añadido un prefijo', 'Es una palabra compuesta']],
 ['En la palabra simple «mesa»', 'En «mesa», la -a final es…', null],
 ['El tiempo interno de una narración', null, ['Los verbos, el orden de los hechos y el ritmo', 'La época en la que ocurre la historia', 'El nombre del narrador', 'El número de personajes']],
 ['Una «vuelta al pasado»', null, ['Saltar del momento actual a algo ya ocurrido', 'Saltar del momento actual a algo que aún no ha ocurrido', 'Omitir un acontecimiento', 'Tener varios narradores']],
 ['sílaba tónica de una palabra aguda', null, ord('En la última')],
 ['sílaba tónica de una palabra llana', null, ord('En la penúltima')],
 ['sílaba tónica de una palabra esdrújula', null, ord('En la antepenúltima')],
 ['sílaba tónica de una palabra sobreesdrújula', null, ord('Antes de la antepenúltima')]
];
BANK.forEach((q) => { P2.forEach(([p, nq, no]) => { if (q.q.includes(p)) { if (nq) q.q = nq; if (no && q.k === 'mc') q.o = no; } }); });

const P3 = [
 ['«carné»', '«car-NE» (el documento) aparece sin tilde y con la sílaba fuerte en mayúsculas. ¿Qué tipo de palabra es y lleva tilde?'],
 ['«Océano» y «auténtico»', '«o-CE-a-no» y «au-TEN-ti-co» son palabras…'],
 ['«Circuló»', 'En «Ella circulo por la ciudad», la palabra «ci-cu-LO» aparece con la sílaba fuerte en mayúsculas. ¿Qué tipo de palabra es y lleva tilde?']
];
BANK.forEach((q) => { P3.forEach(([p, nq]) => { if (q.q.includes(p)) q.q = nq; }); });
const PO = [['«o-CE-a-no»', ['Esdrújulas: siempre llevan tilde', 'Llanas: llevan tilde por acabar en vocal', 'Agudas: llevan tilde por acabar en vocal', 'Llanas: no llevan tilde']], ['«ci-cu-LO»', ['Aguda, con tilde', 'Llana, sin tilde', 'Esdrújula, con tilde', 'Aguda, sin tilde']]];
BANK.forEach((q) => { PO.forEach(([p, o]) => { if (q.q.includes(p)) q.o = o; }); });

BANK.forEach((q) => { if (q.q.startsWith('«car-NE»')) { q.q = 'Un documento se pronuncia «car-NE», con la sílaba fuerte al final (la última). ¿Cómo se escribe y qué tipo de palabra es?'; q.o = ['Carné: aguda, con tilde', 'Carne: aguda, sin tilde', 'Carne: llana, sin tilde', 'Cárne: esdrújula, con tilde']; q.why = 'Car-né: la sílaba fuerte es la última (aguda) y acaba en vocal, así que lleva tilde. Sin tilde, «carne» (la comida) se pronuncia CAR-ne y es llana.'; } });

const SENT = { 'MO-vil': 'Mi hermano pierde su movil en el parque.', 'por-TA-til': 'Mi madre trabaja con un portatil nuevo.', 'car-ta-BON': 'Uso el cartabon para trazar rectas.', 'te-le-vi-SOR': 'Hemos comprado un televisor muy grande.', 'pa-RED': 'Colgue el cuadro en la pared.'.replace('Colgue', 'Cuelgo'), 'a-gra-DAR': 'Quiero agradar a mis abuelos.', 'pre-gun-TO': 'Ayer la profesora me pregunto una duda.', 'se-bas-TIAN': 'Sebastian vive cerca de mi casa.', 'ma-DRID': 'Vivo en Madrid con mi familia.', 'RE-cord': 'El atleta quiere batir el record de saltos.', 'MAS-til': 'El mastil del barco es muy alto.' };
BANK.forEach((q) => { const m = q.q.match(/«([^»]+)» aparece sin tilde/); if (m && SENT[m[1]]) q.q = q.q.replace(/ ¿Qué tipo/, ' Ejemplo: «' + SENT[m[1]] + '» ¿Qué tipo'); if (q.q.startsWith('Un documento se pronuncia')) q.q = 'En la frase «Para entrar al club necesito mi carne de socio», la palabra se pronuncia «car-NE», con la sílaba fuerte al final. ¿Cómo se escribe y qué tipo de palabra es?'; });

BANK.forEach((q) => { const m = q.q.match(/«([^»]+)» aparece sin tilde/); if (m && /Ejemplo: «/.test(q.q)) { const plain = m[1].replace(/-/g, '').toLowerCase(); q.q = q.q.replace(/(Ejemplo: «[^»]*)»/, (all, a) => a.replace(new RegExp('\\b' + plain + '\\b', 'i'), (w) => w[0] === w[0].toUpperCase() ? m[1][0].toUpperCase() + m[1].slice(1) : m[1]) + '»'); } if (q.q.startsWith('En la frase «Para entrar al club')) q.q = q.q.replace('mi carne de socio', 'mi car-NE de socio').replace('se pronuncia «car-NE», con la sílaba fuerte al final', 'lleva la sílaba fuerte al final'); });

/* notebook page: time and space scheme + exam pages */
NOTES.nar.push(['Esquema de clase: tiempo y espacio', '<p><b>El tiempo en la narración</b></p><ul><li><b>Externo:</b> la <b>época</b> (pasado, presente o futuro) y <b>cuánto dura</b> la historia.</li><li><b>Interno:</b> el <b>tiempo verbal</b> (a veces presente o pasado), el <b>orden</b> y el <b>ritmo</b>.<ul><li><b>Orden:</b> vuelta al pasado (para contar algo que pasó: un recuerdo) y salto al futuro (adelanta acontecimientos).</li><li><b>Ritmo:</b> elipsis (omisión de acontecimientos), ritmo rápido y ritmo lento.</li></ul></li></ul><p><b>El espacio</b> es el lugar donde se producen los hechos. Se clasifica así:</p><ul><li><b>Real / fantástico</b></li><li><b>Estático / dinámico</b></li><li><b>Interno / externo</b></li><li><b>Rural / urbano</b></li></ul>']);
NOTES.not.push(['Páginas del examen', 'Géneros periodísticos: libro <b>pág. 73</b>.']);
NOTES.pal.push(['Páginas del examen', 'La palabra y los morfemas: libro <b>págs. 76, 77 y 78</b>. Ejemplo de clase: <i>niñas</i> → niñ- (raíz) + -a (género) + -s (número, plural).']);
NOTES.nar.push(['Páginas del examen', 'Técnicas narrativas: libro <b>págs. 82, 83, 84 y 85</b>. Ejercicio de clase: analiza las técnicas narrativas de un fragmento.']);
NOTES.ace.push(['Páginas del examen', 'Acentos y tilde: libro <b>pág. 112</b>.']);
BANK.push(
 MC('nar', 'Una novela cuenta cómo vivían los pastores de la montaña en el siglo XVIII. ¿Qué época tiene?', 'Pasado', ['Presente', 'Futuro', 'Atemporal'], 'La época es el momento en que ocurre la historia: aquí, el pasado.'),
 MC('nar', 'Una novela cuenta cómo será la vida en una ciudad de la Luna en el año 2300. ¿Qué época tiene?', 'Futuro', ['Pasado', 'Presente', 'Atemporal'], 'Ocurre en un momento que aún no ha llegado.'),
 MC('nar', 'En un cuento, «toda la historia dura tres días». ¿A qué parte del tiempo se refiere esa información?', 'Al tiempo externo', ['Al tiempo interno', 'Al espacio', 'Al narrador'], 'El tiempo externo es la época y cuánto dura la historia.'),
 MC('nar', 'En un relato se dice: «Los verbos están en pasado y a veces cambian al presente». ¿De qué hablamos?', 'Del tiempo verbal', ['Del orden', 'Del espacio', 'Del desenlace'], 'El tiempo verbal forma parte del tiempo interno.'),
 MC('nar', 'La historia transcurre en un pueblo pequeño, entre huertos, ovejas y caminos de tierra. ¿Qué espacio tiene?', 'Rural', ['Urbano', 'Fantástico', 'Dinámico'], 'El campo y los pueblos pequeños son espacios rurales.'),
 MC('nar', 'Los protagonistas corren por avenidas, plazas y edificios de una gran capital. ¿Qué espacio tiene?', 'Urbano', ['Rural', 'Fantástico', 'Estático'], 'Las ciudades son espacios urbanos.'),
 MC('nar', 'Dos niñas viajan a un planeta donde los árboles hablan y los ríos son de nubes. ¿Qué espacio tiene?', 'Fantástico', ['Real', 'Rural', 'Estático'], 'Un lugar imaginario que no existe es un espacio fantástico.'),
 MC('nar', 'Toda la escena ocurre dentro de una casa, con las puertas y ventanas cerradas. ¿Qué espacio tiene?', 'Interno', ['Externo', 'Rural', 'Fantástico'], 'Un lugar cerrado es un espacio interno (interior).'),
 MC('nar', 'Los términos «real» y «fantástico» sirven para clasificar…', 'El espacio', ['El orden', 'El ritmo', 'El narrador'], 'Tanto real/fantástico como rural/urbano, estático/dinámico e interno/externo clasifican el espacio.'),
 MC('nar', 'Los términos «rural» y «urbano» sirven para clasificar…', 'El espacio', ['El ritmo', 'El orden', 'El narrador'], 'Clasifican el lugar donde ocurren los hechos.'),
 MC('nar', '«Pasaron veinte años y Clara volvió a su pueblo.» ¿Qué ritmo tiene la frase?', 'Rápido', ['Lento', 'Interno', 'Cronológico'], 'Se cuenta un periodo muy largo en muy poco espacio.'),
 MC('nar', 'Según tu esquema, ¿qué dos técnicas forman el orden del tiempo interno?', 'Vuelta al pasado y salto al futuro', ['Ritmo rápido y ritmo lento', 'Época y duración', 'Elipsis y descripción'], 'Orden: vuelta al pasado (un recuerdo) y salto al futuro (adelanta acontecimientos). Ritmo: elipsis, rápido y lento.'),
 MC('nar', 'Según tu esquema, ¿dentro de qué grupo está la elipsis?', 'Dentro del ritmo', ['Dentro del orden', 'Dentro del tiempo externo', 'Dentro del espacio'], 'El ritmo incluye elipsis (omisión de acontecimientos), ritmo rápido y ritmo lento.'),
 TF('nar', 'En el esquema de clase, «estático» y «dinámico» son dos tipos de espacio.', true, 'Sí: espacio estático (solo uno) o dinámico (cambia).'),
 TF('nar', 'La época de una historia (pasado, presente o futuro) forma parte del tiempo interno.', false, 'Es tiempo externo. El tiempo interno es el tiempo verbal, el orden y el ritmo.')
);
