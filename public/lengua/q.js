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
TY('not', 'Escribe el nombre de la parte de la noticia que va primero y en letras grandes.', ['titular', 'el titular'], 'Es el titular.', 'el titular'),
MC('not', '¿Cómo se ordena la información en una noticia?', 'De lo más importante a lo menos importante', ['De lo menos importante a lo más importante', 'Siguiendo el orden de las opiniones del autor', 'Al azar'], 'Es la estructura de «pirámide invertida»: lo esencial al principio.'),
MC('not', '¿Qué lenguaje es propio de una noticia?', 'Claro, objetivo y normalmente en tercera persona', ['Muy literario, con rimas y metáforas', 'Subjetivo y en primera persona', 'Lleno de insultos y exclamaciones'], 'Debe informar con claridad, sin dejar ver lo que piensa quien escribe.'),
MC('not', 'Lees: «Los móviles deberían prohibirse en clase, en mi opinión». ¿Qué tipo de texto es?', 'Un texto de opinión', ['Una noticia', 'Una crónica', 'Un reportaje informativo'], 'Aparece «en mi opinión»: hay valoración personal, así que no es una noticia.'),
MC('not', 'El primer párrafo dice: «El 3 de diciembre, 200 alumnos participaron en una jornada deportiva en Valencia». ¿Qué parte de la noticia es?', 'La entradilla', ['El titular', 'El cuerpo', 'El editorial'], 'Resume qué (jornada deportiva), quién (200 alumnos), cuándo y dónde.'),
MC('not', '¿Cuál de estos titulares es propio de una noticia?', 'Abierto el plazo de matrícula en los institutos de la región', ['Por qué los deberes son una pérdida de tiempo', 'Mi día favorito en la playa', '¡Basta ya de ruido, queridos vecinos!'], 'Los otros expresan opinión o son personales; el primero informa de un hecho.'),
TF('not', 'El cuerpo de la noticia puede incluir datos, testimonios y declaraciones.', true, 'Es verdadero: ahí se amplía la información.'),
MC('not', '¿Qué es el pie de foto?', 'El texto breve que explica la fotografía de la noticia', ['El último párrafo de la noticia', 'El nombre del periodista', 'El titular en letra pequeña'], 'Acompaña a la imagen y la explica.'),
TY('not', 'Completa: una noticia que no contiene opiniones es un texto ______ (una palabra).', ['informativo', 'objetivo'], 'Es informativo (y objetivo).', 'informativo'),
/* ---- formación de palabras ---- */
MC('pal', '¿Qué es la raíz (o lexema) de una palabra?', 'La parte que contiene el significado básico y comparten las palabras de su familia', ['La parte que indica solo el género y el número', 'Siempre la última sílaba', 'La sílaba que lleva la tilde'], 'Ejemplo: en niñ-o, niñ-ita, niñ-ez la raíz es niñ-.'),
MC('pal', '¿Qué dos clases de afijos hay?', 'Derivativos y flexivos', ['Simples y compuestos', 'Agudos y llanos', 'Prefijos y raíces'], 'Los derivativos (prefijos y sufijos) forman palabras nuevas; los flexivos marcan género, número, persona, tiempo…'),
TY('pal', '¿Cuál es la raíz de «desigual»? (des- es el prefijo)', ['igual'], 'des- (prefijo) + igual (raíz).'),
TY('pal', '¿Cuál es la raíz de «laboral»? (-al es el sufijo)', ['labor'], 'labor (raíz) + -al (sufijo).'),
TY('pal', '¿Cuál es la raíz de «capacidad»? (-idad es el sufijo)', ['capac'], 'capac- (raíz) + -idad (sufijo), como en capaz.', 'capac'),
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
TY('pal', 'Escribe el sufijo de «adolescencia» (la raíz es adolesc-).', ['encia', '-encia'], 'adolesc- (raíz) + -encia (sufijo).', '-encia'),
/* ---- técnicas narrativas ---- */
MC('nar', '¿Qué es un narrador interno?', 'El que cuenta la historia en primera persona porque es un personaje', ['El que cuenta en tercera persona sin aparecer', 'El que solo reproduce diálogos', 'El autor del libro'], 'Dice «yo» o «nosotros» y participa en los hechos.'),
MC('nar', '¿Qué caracteriza al narrador externo omnisciente?', 'Cuenta en tercera persona y lo sabe todo, incluso lo que piensan los personajes', ['Cuenta en primera persona y no conoce nada', 'Solo cuenta lo que ve y oye', 'Es siempre el protagonista'], 'Omnisciente = lo sabe todo.'),
MC('nar', '¿Qué hace un narrador externo observador (objetivo)?', 'Cuenta solo lo que se ve y se oye, sin entrar en los pensamientos', ['Cuenta lo que piensa cada personaje', 'Habla de sí mismo en primera persona', 'Opina sobre el final'], 'Es como una cámara de cine.'),
MC('nar', '«Yo no sabía qué pensaba mi hermano; solo vi que cerraba la puerta.» ¿Qué narrador es?', 'Interno y no omnisciente', ['Externo omnisciente', 'Externo observador', 'No hay narrador'], 'Habla en primera persona y no conoce los pensamientos de los demás.'),
MC('nar', '¿Quién es el protagonista?', 'El personaje principal, en torno al cual gira la historia', ['El personaje que se opone a todos', 'El que cuenta siempre la historia', 'Cualquier personaje que habla'], 'No tiene por qué ser el narrador.'),
MC('nar', '¿Qué son los personajes secundarios?', 'Los que acompañan o rodean al protagonista y tienen menos importancia', ['Los que protagonizan el final', 'Los narradores', 'Los personajes inventados por el lector'], 'Por ejemplo, la madre, el abuelo o los amigos del protagonista.'),
MC('nar', '¿Quién es el antagonista?', 'El personaje que se opone al protagonista', ['El que ayuda al protagonista', 'El que escribe la historia', 'El personaje más viejo'], 'Genera el conflicto.'),
MC('nar', '¿Cuáles son las partes de una estructura narrativa lineal?', 'Planteamiento, nudo y desenlace', ['Titular, entradilla y cuerpo', 'Raíz, afijo y desinencia', 'Introducción, tesis y opinión'], 'La estructura lineal sigue el orden cronológico.'),
MC('nar', '¿Qué ocurre en el nudo?', 'Se desarrolla el conflicto y los problemas del protagonista', ['Se presentan los personajes y el lugar', 'Se resuelve todo y termina la historia', 'Se da la opinión del autor'], 'El planteamiento presenta; el nudo complica; el desenlace resuelve.'),
MC('nar', '¿Qué ocurre en el planteamiento?', 'Se presentan personajes, lugar y tiempo', ['Se resuelve el conflicto', 'Se desarrolla el conflicto', 'Se dan las conclusiones'], 'Es el comienzo de la historia.'),
MC('nar', '¿Qué ocurre en el desenlace?', 'Se resuelve el conflicto y termina la historia', ['Se presentan los personajes', 'Aparece el conflicto', 'Se describe el paisaje'], 'Es la parte final.'),
MC('nar', 'Una historia que empieza ya en mitad de la acción (en el nudo) y luego retrocede utiliza el comienzo…', 'In medias res', ['In extremis res', 'Lineal', 'Interno'], 'In medias res significa «en medio de las cosas».'),
MC('nar', 'Una historia que empieza por el final y luego cuenta cómo se llegó a él utiliza el comienzo…', 'In extremis res', ['In medias res', 'Lineal', 'Omnisciente'], 'In extremis res = empieza por el desenlace.'),
MC('nar', 'En estilo directo se…', 'reproducen literalmente las palabras del personaje (con raya o comillas)', ['cuenta con otras palabras lo que dijo el personaje', 'describe el paisaje', 'resume toda la historia'], 'Ejemplo: —Ven aquí —dijo mamá. En el indirecto: Mamá dijo que fuera.'),
TF('nar', 'Un narrador en tercera persona es siempre un personaje de la historia.', false, 'Es falso: el narrador externo cuenta la historia desde fuera.'),
TY('nar', 'Escribe el nombre del personaje principal de una historia.', ['protagonista', 'el protagonista'], 'Es el protagonista.', 'el protagonista'),
TY('nar', 'Si el narrador usa la primera persona («yo»), es un narrador ______ (interno / externo).', ['interno'], 'Interno: forma parte de la historia.', 'interno')
];
const TOPN = { not: ['La noticia', 'Titular, entradilla, cuerpo; informativa y objetiva.'], pal: ['Formación de palabras', 'Raíz y afijos, simples, derivadas y compuestas, familias.'], nar: ['Técnicas narrativas', 'Narrador, personajes, estructura y orden de la historia.'] };
const SUMMARY = {
 not: ['<b>Género periodístico:</b> la noticia (género informativo: cuenta hechos reales, actuales y objetivos; sin opinión).', '<b>Titular:</b> título en letra grande; llama la atención.', '<b>Entradilla:</b> primer párrafo; resume lo esencial (qué, quién, cuándo, dónde, cómo, por qué).', '<b>Cuerpo:</b> desarrolla los detalles. Orden: de lo más importante a lo menos.'],
 pal: ['<b>Palabra = raíz + afijos.</b> La raíz (lexema) lleva el significado.', '<b>Afijos derivativos</b> (prefijos y sufijos): forman palabras nuevas. <b>Flexivos:</b> género, número, persona y tiempo.', '<b>Simples</b> (una raíz, sin derivativos: sol), <b>derivadas</b> (raíz + afijo derivativo: desigual, laboral, capacidad) y <b>compuestas</b> (dos raíces: videojuego, baloncesto).', '<b>Familia de palabras:</b> comparten la raíz (niña, niñata, niñita; natural, naturalmente, naturales…).'],
 nar: ['<b>Narrador interno</b> (1ª persona, es personaje) · <b>externo</b> (3ª persona): omnisciente (lo sabe todo) u observador (solo ve y oye).', '<b>Personajes:</b> protagonista, secundarios y antagonista.', '<b>Estructura:</b> planteamiento, nudo y desenlace. Puede empezar en el nudo (in medias res) o por el final (in extremis res).', '<b>Estilo directo</b> (palabras literales) e <b>indirecto</b>.']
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
  ['Orden de la historia', '<ul><li><b>Lineal:</b> sigue el orden planteamiento → nudo → desenlace.</li><li><b>In medias res:</b> empieza <b>en el nudo</b>, en plena acción (como la historia de clase).</li><li><b>In extremis res:</b> empieza por el <b>final</b> y luego cuenta cómo se llegó a él.</li></ul>'],
  ['Estilo directo e indirecto', '<b>Directo:</b> repite las palabras exactas del personaje, con raya o comillas: <i>—Ven aquí —dijo mamá.</i> <b>Indirecto:</b> el narrador las cuenta con sus palabras: <i>Mamá dijo que fuera.</i>'],
  ['Para identificar el narrador', 'Fíjate en el verbo: «vi, pensé, fui» → interno. «Vio, pensó, fue» → externo. Si además dice lo que siente cada personaje → omnisciente.']
 ]
};

/* ---- batch 2: textbook pp. 76-79, 82-85, 112 and notebook classwork ---- */
TOPN.ace = ['Acentos y tilde', 'Agudas, llanas, esdrújulas y cuándo llevan tilde.'];
const TLD = (w, kind, tilde, why) => MC('ace', `¿Cómo es «${w}» y por qué lleva o no lleva tilde?`, `${kind}; ${tilde}`, kind === 'Aguda' ? ['Llana; ' + tilde, 'Esdrújula; siempre lleva tilde', 'Aguda; ' + (tilde.startsWith('no') ? tilde.replace('no lleva', 'lleva').replace('porque', 'porque') : tilde.replace('lleva', 'no lleva'))] : ['Aguda; ' + tilde, 'Esdrújula; siempre lleva tilde', 'Llana; ' + (tilde.startsWith('no') ? tilde.replace('no lleva', 'lleva') : tilde.replace('lleva', 'no lleva'))], why);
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
MC('nar', 'La trama es…', 'La forma en que se organiza la historia', ['El lugar donde ocurre', 'Quien cuenta la historia', 'El tiempo verbal'], 'La historia es lo que se cuenta; la trama, cómo se cuenta.'),
MC('nar', '¿Qué orden de partes sigue una historia que empieza «in medias res»?', 'Nudo, planteamiento, desenlace', ['Planteamiento, nudo, desenlace', 'Desenlace, planteamiento, nudo', 'Desenlace, nudo, planteamiento'], 'Empieza en el nudo (en plena acción).'),
MC('nar', '¿Qué orden de partes sigue una historia que empieza «in extremis res»?', 'Desenlace, planteamiento, nudo', ['Planteamiento, nudo, desenlace', 'Nudo, planteamiento, desenlace', 'Nudo, desenlace, planteamiento'], 'Empieza por el final.'),
MC('nar', 'En el nudo, según el libro, se desarrollan…', 'El conflicto y las reacciones', ['La presentación de personajes', 'La moraleja solamente', 'Solo la descripción del lugar'], 'Planteamiento, nudo (conflicto y reacciones) y desenlace.'),
MC('nar', 'Un desenlace abierto es aquel en el que…', 'La historia se interrumpe sin llegar a concluir del todo (típico del terror y el misterio)', ['La historia tiene un final definitivo', 'La historia empieza por el final', 'Hay muchos narradores'], 'En el desenlace cerrado, la historia está acabada.'),
MC('nar', 'Un desenlace cerrado es aquel en el que…', 'La historia está acabada y tiene un final definitivo', ['La historia se interrumpe sin concluir', 'Falta el nudo', 'El narrador desaparece'], 'Es lo contrario del desenlace abierto.'),
TY('nar', 'Escribe una palabra: el desenlace de una historia que se interrumpe sin concluir es…', ['abierto'], 'Es un desenlace abierto.', 'abierto'),
MC('nar', '¿Qué es el espacio en una narración?', 'El lugar donde se producen los hechos', ['El momento en que ocurren', 'La persona que cuenta', 'El final de la historia'], 'Junto al tiempo forma el marco narrativo.'),
MC('nar', 'Un espacio estático es el que…', 'Es único: solo aparece un espacio (si cambia continuamente, es dinámico)', ['Cambia continuamente', 'Es siempre fantástico', 'Es siempre interior'], 'Estático = uno; dinámico = cambia.'),
MC('nar', 'La forma más habitual de representar el espacio en una narración es…', 'La descripción', ['El diálogo', 'El título', 'La moraleja'], 'Se describe el lugar para que el lector lo imagine.'),
MC('nar', 'El tiempo externo de una narración es…', 'La época de la historia y cuánto dura la acción', ['El orden de los hechos', 'El tiempo verbal', 'La velocidad del relato'], 'Días, meses o años.'),
MC('nar', 'El tiempo interno de una narración se refiere a…', 'El tiempo verbal, el orden y el ritmo', ['La época de la historia', 'El nombre del narrador', 'El número de personajes'], 'El orden puede ser natural o alterado; el ritmo, rápido o lento.'),
MC('nar', 'Una «vuelta al pasado» (flashback) es…', 'Un salto del presente al pasado, por ejemplo un recuerdo', ['Un salto al futuro', 'Omitir un acontecimiento', 'Un narrador múltiple'], 'Ejemplo: la voz de su madre, en el huerto de la infancia.'),
MC('nar', 'Un «salto al futuro» consiste en…', 'Adelantar sucesos que todavía no se han dado', ['Contar un recuerdo', 'Omitir hechos', 'Cambiar el narrador'], 'Adelanta lo que ocurrirá más tarde.'),
MC('nar', 'La elipsis es…', 'La omisión de acontecimientos que no interesan o no se quieren contar', ['Una vuelta al pasado', 'Un narrador omnisciente', 'Un final abierto'], 'Se salta una parte de la historia.'),
MC('nar', '«Así pasaron treinta años, sin que hubiera más cambios en sus vidas.» ¿Qué ritmo tiene?', 'Rápido: narra un gran periodo en muy poco espacio', ['Lento', 'Alterado', 'Estático'], 'Ritmo rápido = mucho tiempo en pocas palabras.'),
MC('nar', 'Un ritmo lento es el que…', 'Dedica mucho espacio a contar algo que dura muy poco', ['Cuenta muchos años en una línea', 'Omite todos los hechos', 'Tiene varios narradores'], 'Ejemplo: cortar el cable de una bomba en cinco segundos, contado con mucho detalle.'),
MC('nar', '«Me llamo Sebastián Balbuena, tengo once años y en estos momentos un león gigantesco corre detrás de mí.» ¿Qué narrador es?', 'Interno (primera persona)', ['Externo omnisciente', 'Externo observador', 'Narrador múltiple'], 'Dice «me llamo» y «de mí»: es el protagonista quien cuenta.'),
MC('nar', 'En «Pronto se supo en todo el reino que el príncipe Walid convocaba a todos los poetas…» (sabe cómo ocupaba su tiempo el príncipe), el narrador es…', 'Externo y omnisciente (tercera persona)', ['Interno', 'Narrador múltiple', 'Externo observador'], 'Cuenta en tercera persona y sabe cómo se extiende la noticia y cómo ocupa su tiempo el príncipe.'),
/* acentos */
MC('ace', '¿Qué es la sílaba tónica?', 'La que se pronuncia con más fuerza', ['La primera sílaba', 'La última sílaba', 'La que lleva tilde siempre'], 'Las demás son sílabas átonas.'),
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
 ['La trama: el orden', '<ul><li><b>Orden cronológico (natural):</b> planteamiento → nudo → desenlace.</li><li><b>In medias res:</b> nudo → planteamiento → desenlace.</li><li><b>In extremis res:</b> desenlace → planteamiento → nudo (como en los relatos de detectives).</li></ul>El <b>nudo</b> incluye el conflicto y las reacciones. Algunos relatos incluyen la moraleja.'],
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
