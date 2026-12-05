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
