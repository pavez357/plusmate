/* +MATE Learning System v0.92
   Academy = guided learning; challenges = deliberate practice; review = transfer to real games.
   This layer preserves the existing chess board and legal-move engine.
*/
(function(){
'use strict';
const curriculum=[
 {id:'start',range:'0–400',title:'Aprender a jugar',goal:'Conocer las reglas y entender qué hace cada pieza.',skills:['rules','piece-safety']},
 {id:'safe',range:'400–800',title:'Dejar de regalar piezas',goal:'Detectar amenazas, piezas indefensas y tácticas básicas.',skills:['piece-safety','tactics']},
 {id:'think',range:'800–1100',title:'Empezar a pensar',goal:'Crear planes sencillos y calcular respuestas del rival.',skills:['strategy','calculation']},
 {id:'plan',range:'1100–1300',title:'Construir una estrategia',goal:'Comprender estructuras, casillas débiles y coordinación.',skills:['strategy','calculation']},
 {id:'solid',range:'1300–1500',title:'Consolidar el juego',goal:'Unir repertorio, cálculo, técnica y análisis.',skills:['openings','endgames','calculation']},
 {id:'compete',range:'1500–1700',title:'Jugar con precisión',goal:'Preparar planes, anticipar al rival y reducir errores.',skills:['strategy','preparation']},
 {id:'advanced',range:'1700–1850',title:'Profundizar',goal:'Analizar variantes y dominar posiciones complejas.',skills:['calculation','endgames','preparation']},
 {id:'master',range:'1850–2000',title:'Perfeccionar',goal:'Mejorar evaluación, preparación y técnica competitiva.',skills:['calculation','strategy','preparation']}
];
const skillNames={rules:'Reglas y movimiento', 'piece-safety':'Seguridad de las piezas', openings:'Aperturas', tactics:'Táctica', strategy:'Estrategia',calculation:'Cálculo',endgames:'Finales',preparation:'Preparación'};
const lessonContent={
 board:{skill:'rules',stage:'start',learn:'El tablero tiene 8 columnas (a–h) y 8 filas (1–8). Cada casilla tiene un nombre único. Las blancas empiezan en las filas 1 y 2; las negras, en las filas 7 y 8. Coloca el tablero con una casilla clara en la esquina inferior derecha.',key:'La casilla se nombra primero por su columna y después por su fila: e4, no 4e.',example:'e2 es la columna e, fila 2. Desde la perspectiva de blancas, el peón de e2 avanza hacia e4.',think:'Antes de mover, ¿puedes nombrar la casilla de origen y la de destino?',check:['Identifico columnas y filas.','Sé localizar una casilla sin contar desde el lado equivocado.']},
 first:{skill:'rules',stage:'start',learn:'El peón avanza hacia delante una casilla. Desde su casilla inicial puede avanzar dos si ambas están libres. Captura en diagonal, nunca hacia delante. No puede retroceder.',key:'Avanzar y capturar son movimientos distintos: el peón no captura en línea recta.',example:'El peón blanco de e2 puede avanzar a e3 o e4 si el camino está libre. Para capturar necesita una pieza rival en d3 o f3.',think:'Si tienes un peón delante de una pieza rival, ¿puedes capturarla avanzando recto?',check:['Distingo avance de captura.','Recuerdo el avance doble inicial.']},
 develop:{skill:'rules',stage:'start',learn:'El caballo se mueve dos casillas en una dirección y una perpendicular: dibuja una L. Es la única pieza que puede saltar por encima de otras piezas.',key:'El caballo cambia de color de casilla en cada movimiento.',example:'Desde g1 puede saltar a f3 o h3, entre otras casillas legales. En f3 controla casillas centrales y ayuda a desarrollar el juego.',think:'¿Qué casillas controla tu caballo después de llegar a f3?',check:['Reconozco sus destinos en forma de L.','Busco casillas activas, no solo movimientos posibles.']},
 bishop:{skill:'openings',stage:'start',learn:'En la apertura desarrolla primero las piezas menores (caballos y alfiles), lucha por el centro y prepara la seguridad del rey. El alfil se mueve en diagonal y necesita diagonales despejadas.',key:'Desarrollar significa sacar una pieza de su casilla inicial hacia una casilla útil.',example:'En la Italiana, el alfil de f1 llega a c4 y presiona la zona de f7. No es una amenaza de mate automática: es presión y desarrollo.',think:'¿Qué piezas siguen en su casilla inicial y qué casilla útil podrían ocupar?',check:['Desarrollo piezas antes de mover varias veces la misma.','Entiendo qué objetivo tiene una pieza desarrollada.']},
 rook:{skill:'rules',stage:'start',learn:'La torre se mueve en línea recta por filas y columnas, tantas casillas como estén libres. No puede saltar piezas. En general entra en juego cuando se abren columnas.',key:'Una torre suele ganar actividad en columnas abiertas o semiabiertas.',example:'Una torre en una columna abierta puede atacar peones y penetrar en la posición rival.',think:'¿Hay alguna columna donde tu torre pueda tener más actividad?',check:['Distingo filas y columnas.','Sé que las piezas bloquean el recorrido.']},
 queenmove:{skill:'rules',stage:'start',learn:'La dama combina los movimientos de torre y alfil: se desplaza en línea recta o diagonal. Es muy poderosa, pero también es una pieza valiosa que puede convertirse en objetivo si sale demasiado pronto.',key:'No confundas movilidad con buen desarrollo: sacar la dama pronto puede hacerte perder tiempos.',example:'Una dama que sale a atacar un peón puede ser perseguida mientras el rival desarrolla piezas.',think:'¿Tu dama tiene una casilla segura o el rival puede atacarla ganando un tiempo?',check:['Conozco sus ocho direcciones.','No saco la dama sin una razón concreta.']},
 kingmove:{skill:'rules',stage:'start',learn:'El rey se mueve una casilla en cualquier dirección, pero nunca puede entrar en una casilla atacada por el rival. El rey no se captura: una posición donde está atacado y no puede escapar es jaque mate.',key:'Antes de mover el rey, comprueba todas las casillas de destino y las piezas que las atacan.',example:'Una casilla vacía no siempre es segura. Puede estar controlada por un alfil, una torre, un caballo, un peón o el rey rival.',think:'¿Está defendida la casilla a la que quieres mover el rey?',check:['No dejo mi rey en jaque.','Compruebo las casillas controladas por el rival.']},
 castle:{skill:'piece-safety',stage:'safe',learn:'El enroque mueve el rey dos casillas hacia una torre y esa torre salta al otro lado. Solo se puede enrocar si ni el rey ni esa torre se han movido, el camino está libre y el rey no está en jaque ni atraviesa una casilla atacada.',key:'El enroque es una herramienta para poner a salvo al rey y activar la torre; no es una obligación automática.',example:'Antes de enrocar, comprueba si el centro está abierto y si el rival tiene jaques o ataques que lo impidan.',think:'¿Tu rey está más seguro después del enroque? ¿Hay alguna casilla del recorrido atacada?',check:['Conozco todas las condiciones.','No enroco sin revisar las amenazas.']},
 center:{skill:'openings',stage:'safe',learn:'El centro (d4, e4, d5 y e5) influye en el espacio y en la movilidad de las piezas. Ocuparlo con peones y controlarlo con piezas ayuda a desarrollar un juego activo.',key:'No basta con poner un peón en el centro: hay que sostenerlo y entender cuándo cambiarlo o avanzarlo.',example:'El avance d2–d4 desafía el peón e5 y abre líneas para piezas blancas. Antes de hacerlo, calcula las capturas y respuestas del rival.',think:'Si avanzas d4, ¿qué puede capturar el rival y qué líneas se abren?',check:['Identifico las cuatro casillas centrales.','Pienso en la respuesta rival antes de romper el centro.']},
 capture:{skill:'piece-safety',stage:'safe',learn:'Una pieza indefensa no tiene protección suficiente. Antes de capturar, cuenta atacantes y defensores y comprueba si la pieza que captura queda a su vez expuesta.',key:'No captures automáticamente: una pieza puede parecer gratis y estar protegida por una táctica.',example:'Si una dama está atacada y sin defensa, capturarla puede ganar material. Pero si la torre que captura queda atacada por una pieza oculta, la cuenta cambia.',think:'¿Qué pieza rival está atacada? ¿Quién la defiende? ¿Qué queda atacado después de capturar?',check:['Cuento atacantes y defensores.','Reviso la respuesta del rival tras mi captura.']},
 mate:{skill:'tactics',stage:'safe',learn:'Jaque es un ataque directo al rey. El rey debe responder: moverse, capturar la pieza que da jaque o bloquear la línea cuando sea posible. Hay jaque mate cuando ninguna respuesta legal funciona.',key:'Para dar mate no basta con atacar: hay que quitar todas las escapatorias y defensas legales.',example:'La dama puede dar mate con ayuda del rey y otras piezas. Comprueba las casillas de escape y si el rey rival puede capturarla.',think:'Después de dar jaque, ¿qué respuestas legales tiene el rival?',check:['Distingo jaque de jaque mate.','Compruebo las casillas de escape y defensas.']},
 promotion:{skill:'endgames',stage:'solid',learn:'Cuando un peón alcanza la última fila se transforma en dama, torre, alfil o caballo. La dama es la elección habitual, pero no siempre la mejor: a veces promocionar a caballo da jaque o evita tablas.',key:'La promoción es una decisión táctica: elige la pieza que resuelve la posición, no siempre la dama.',example:'Antes de coronar, calcula si la nueva pieza da jaque, permite mate o provoca ahogado.',think:'¿Qué pieza da el mejor resultado en esta posición y qué respuesta tiene el rival?',check:['Conozco las cuatro promociones.','Sé que promocionar a caballo puede ser decisivo.']},
 spanish:{skill:'openings',stage:'think',learn:'La Apertura Española (Ruy López) comienza con 1.e4 e5 2.Cf3 Cc6 3.Ab5. Las blancas desarrollan el alfil y aumentan la presión sobre el caballo que sostiene el peón de e5. No se trata de ganar ese peón inmediatamente, sino de crear presión y preparar el desarrollo.',key:'En la Española, el alfil b5 presiona al caballo c6; el objetivo es luchar por el centro, no capturar sin calcular.',example:'Tras 3.Ab5, las negras pueden responder 3...a6. El alfil suele retirarse a a4 y conserva la presión.',think:'¿Qué pieza estás presionando con Ab5 y qué respuesta puede jugar el rival?',check:['Reconozco la posición inicial de la Española.','Entiendo por qué Ab5 desarrolla y crea presión.']},
 sicilian:{skill:'openings',stage:'think',learn:'La Defensa Siciliana aparece después de 1.e4 c5. Las negras responden de forma asimétrica: en lugar de ocupar el centro con un peón e, atacan d4 desde el flanco. Suele generar posiciones desequilibradas y juego activo para ambos bandos.',key:'En la Siciliana, ...c5 lucha por d4 y evita una estructura simétrica.',example:'Tras 1.e4 c5 2.Cf3 d6, las blancas pueden jugar 3.d4. Si ...cxd4, el caballo de f3 puede recuperar en d4.',think:'¿Qué casilla central ataca el peón negro de c5?',check:['Identifico la respuesta inicial ...c5.','Comprendo la lucha por d4 y la idea de abrir el centro.']},
 french:{skill:'openings',stage:'think',learn:'La Defensa Francesa comienza con 1.e4 e6 2.d4 d5. Las negras desafían el centro blanco y preparan una estructura sólida. A menudo el peón de e6 limita inicialmente al alfil de c8, por lo que las negras deben buscar cómo desarrollarlo.',key:'En la Francesa, las negras atacan el centro con ...d5 y deben resolver el desarrollo del alfil de c8.',example:'Después de 3.Cc3, las negras pueden capturar el peón de e4 con ...dxe4; las blancas pueden recuperar con el caballo.',think:'¿Qué peón blanco está atacando el peón negro de d5?',check:['Reconozco la estructura e6–d5.','Sé que el desarrollo del alfil de c8 puede requerir un plan.']},
 caro:{skill:'openings',stage:'think',learn:'La Defensa Caro-Kann comienza con 1.e4 c6 2.d4 d5. Las negras preparan ...d5 apoyándolo con el peón c6. Suele ofrecer una estructura sólida y un desarrollo relativamente seguro, aunque las blancas pueden ganar espacio.',key:'A diferencia de la Francesa, el peón c6 sostiene d5 y deja libre la diagonal del alfil de c8.',example:'Tras 3.Cc3, las negras pueden jugar ...dxe4 y las blancas recuperar con Cxe4.',think:'¿Qué ventaja tiene apoyar d5 con el peón de c6 antes de avanzar?',check:['Reconozco la estructura inicial de la Caro-Kann.','Entiendo cómo c6 apoya d5 y libera el alfil de c8.']},
 'mate-patterns':{skill:'tactics',stage:'safe',learn:'Cuando buscas una jugada, empieza por las opciones forzantes: jaques, capturas y amenazas. Un jaque obliga al rival a responder y puede permitirte coordinar tus piezas para dar mate.',key:'Primero comprueba todos los jaques legales; después calcula la respuesta del rival, no te quedes solo con la apariencia del movimiento.',example:'En esta posición la dama puede dar mate en b7 porque el rey blanco protege esa casilla y el rey negro no tiene una respuesta legal.',think:'¿Qué jaques tienes y qué casillas de escape quedan después de cada uno?',check:['Busco jaques antes de jugadas tranquilas.','Compruebo las respuestas legales del rival.']},
 materialCount:{skill:'piece-safety',stage:'safe',learn:'Antes de capturar una pieza, comprueba si está defendida y qué piezas quedan atacadas después del cambio. Ganar material exige calcular la respuesta rival, no solo ver una pieza en la misma columna.',key:'Una captura solo gana material si la pieza que captura no queda perdida inmediatamente.',example:'La torre puede capturar la dama en d7. Antes de hacerlo, revisa si el rey rival puede capturar la torre o si otra pieza la defiende.',think:'Después de tu captura, ¿qué pieza puede tomar el rival y con qué resultado?',check:['Cuento atacantes y defensores.','Calculo al menos una respuesta rival después de capturar.']},
 candidateMoves:{skill:'calculation',stage:'think',learn:'En una posición complicada no muevas la primera pieza que te llama la atención. Genera varias jugadas candidatas y ordénalas: jaques, capturas y amenazas. Después calcula las respuestas más fuertes del rival.',key:'Una buena decisión empieza por comparar candidatas, no por elegir la primera jugada legal.',example:'La torre tiene una captura directa en d7. Compárala con las jugadas tranquilas y comprueba si la captura es segura.',think:'¿Qué jaques, capturas y amenazas tienes? ¿Cuál obliga más al rival?',check:['Encuentro más de una jugada candidata.','Comparo la respuesta más fuerte del rival antes de decidir.']}

};
const puzzleSkills={mate1:'tactics',queen:'piece-safety','bishop-prize':'piece-safety','rook-prize':'piece-safety','mate-corner':'tactics','queen-file':'piece-safety','bishop-file':'piece-safety','rook-file':'calculation'};
const guidedSequences={
 first:[{side:'w',uci:'e2e4'},{side:'b',uci:'e7e5'},{side:'w',uci:'g1f3',prompt:'Desarrolla el caballo de g1 a f3 y ayuda a controlar el centro.'}],
 develop:[{side:'w',uci:'g1f3'},{side:'b',uci:'d7d5'},{side:'w',uci:'d2d4',prompt:'El rival ocupa el centro. Responde avanzando tu peón de d2 a d4.'}],
 bishop:[{side:'w',uci:'f1c4'},{side:'b',uci:'g8f6'},{side:'w',uci:'d2d3',prompt:'Desarrolla el alfil y ahora apoya el centro con d2 a d3.'}],
 center:[{side:'w',uci:'d2d4'},{side:'b',uci:'e5d4'},{side:'w',uci:'f3d4',prompt:'El rival ha capturado tu peón. Recupera el material con el caballo de f3.'}],
 'week1-center':[{side:'w',uci:'e2e4'},{side:'b',uci:'e7e5'},{side:'w',uci:'g1f3',prompt:'El rival ha ocupado el centro. Desarrolla el caballo y ataca el peón de e5.'}],
 'week1-knight':[{side:'w',uci:'g1f3'},{side:'b',uci:'d7d5'},{side:'w',uci:'d2d4',prompt:'El rival ocupa el centro. Refuerza tu presencia central con d2 a d4.'}],
 'week1-bishop':[{side:'w',uci:'f1c4'},{side:'b',uci:'g8f6'},{side:'w',uci:'d2d3',prompt:'El caballo negro ataca e4. Apoya tu centro y abre una diagonal con d2 a d3.'}],
 'week1-castle':[{side:'w',uci:'e1g1'},{side:'b',uci:'a8a7'},{side:'w',uci:'a1d1',prompt:'Has enrocado. Activa ahora la torre de a1 llevándola a la columna abierta d.'}],
 'week1-break':[{side:'w',uci:'d2d4'},{side:'b',uci:'e5d4'},{side:'w',uci:'f3d4',prompt:'El peón negro ha capturado en d4. Recupera el peón con tu caballo de f3.'}],
 'week1-tactic':[{side:'w',uci:'e1e7'},{side:'b',uci:'h8g8'},{side:'w',uci:'e7e8',prompt:'Has ganado la dama. El rey se ha desplazado a g8: da jaque con la torre en e8.'}],
 queen:[{side:'w',uci:'e1e7'},{side:'b',uci:'h8g8'},{side:'w',uci:'e7e8',prompt:'Has ganado la dama. El rey se ha desplazado a g8: da jaque con la torre en e8.'}],
 'bishop-prize':[{side:'w',uci:'e1e2'},{side:'b',uci:'h8g7'},{side:'w',uci:'e2g2',prompt:'Has ganado el alfil. El rey negro se acerca: coloca la torre en g2 y da jaque.'}],
 'rook-prize':[{side:'w',uci:'e1e7'},{side:'b',uci:'h8g8'},{side:'w',uci:'e7e8',prompt:'Has ganado la torre. Continúa con jaque llevando tu torre a e8.'}],
 spanish:[{side:'w',uci:'f1b5',prompt:'Desarrolla el alfil a b5 y presiona el caballo que defiende e5.'},{side:'b',uci:'a7a6'},{side:'w',uci:'b5a4',prompt:'El rival te pregunta por el alfil con ...a6. Retíralo a a4 y conserva la presión.'}],
 sicilian:[{side:'w',uci:'d2d4',prompt:'En la Siciliana, juega d4 para disputar el centro y desafiar el peón de c5.'},{side:'b',uci:'c5d4'},{side:'w',uci:'f3d4',prompt:'El peón negro ha capturado en d4. Recupera con tu caballo de f3.'}],
 french:[{side:'w',uci:'b1c3',prompt:'Desarrolla el caballo a c3 y apoya el centro.'},{side:'b',uci:'d5e4'},{side:'w',uci:'c3e4',prompt:'El peón de d5 ha capturado en e4. Recupera el peón con tu caballo.'}],
 caro:[{side:'w',uci:'b1c3',prompt:'Desarrolla el caballo a c3 y apoya el centro.'},{side:'b',uci:'d5e4'},{side:'w',uci:'c3e4',prompt:'El peón de d5 ha capturado en e4. Recupera el peón con tu caballo.'}],
 'mate-patterns':[{side:'w',uci:'b6b7',prompt:'Busca el jaque de dama en b7. Comprueba que el rey blanco protege la casilla y que es mate.'}],
 'material-count':[{side:'w',uci:'d1d7',prompt:'Antes de capturar la dama en d7, calcula si el rey negro puede recuperar tu torre.'}],
 'candidateMoves':[{side:'w',uci:'d1d7',prompt:'Compara jaques, capturas y amenazas. La captura de la torre en d7 es una candidata; comprueba la respuesta rival.'}],
 'mate-corner':[{side:'w',uci:'b6b7',prompt:'Encuentra el jaque mate con la dama en b7.'}],
 'queen-file':[{side:'w',uci:'d1d7',prompt:'Captura la dama de d7 y comprueba si la torre queda segura.'}],
 'bishop-file':[{side:'w',uci:'d1d2',prompt:'La torre puede capturar el alfil de d2. Calcula si hay una respuesta rival.'}],
 'rook-file':[{side:'w',uci:'d1d7',prompt:'Aprovecha la columna abierta para capturar la torre de d7.'}]

};
const weeklySkills={'week1-center':'openings','week1-knight':'openings','week1-bishop':'openings','week1-castle':'piece-safety','week1-break':'openings','week1-tactic':'piece-safety','week1-checkmate':'tactics'};
let cloudLearning=null,cloudLoadFor='';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function ensureStats(){if(!data.skillMastery||typeof data.skillMastery!=='object')data.skillMastery={};}
function mergedLessons(){return [...new Set(currentAuthUser?(cloudLearning?.lessons_completed||[]):(data.lessons||[]))]}
function mergedPuzzles(){return [...new Set(currentAuthUser?(cloudLearning?.puzzles_completed||[]):(data.puzzles||[]))]}
function skillCount(skill){ensureStats();const local=data.skillMastery[skill]||{};const cloud=cloudLearning?.skill_mastery?.[skill]||{};return Math.max(Number(local.correct_topics)||0,Number(cloud.correct_topics)||0)}
function renderCompetencyPanel(){
 const done=mergedLessons(),completedSkills=Object.keys(skillNames).map(skill=>({skill,count:skillCount(skill)}));
 const el=document.getElementById('learningCompetencies');if(!el)return;
 el.innerHTML='<div class="learning-skill-grid">'+completedSkills.map(x=>'<div class="learning-skill"><div><b>'+esc(skillNames[x.skill])+'</b><small>'+x.count+' tema(s) practicados</small></div><span class="learning-meter"><i style="width:'+Math.min(100,x.count*20)+'%"></i></span></div>').join('')+'</div><p class="learning-footnote">Estos indicadores registran práctica, no certifican dominio. Un tema solo se considerará consolidado después de demostrarlo en ejercicios variados y partidas reales.</p>';
}
function renderLessons(){
 const done=mergedLessons(),host=document.getElementById('lessonCards');if(!host)return;
 const roadmap=document.getElementById('learningRoadmap');
 if(roadmap)roadmap.innerHTML=curriculum.map(stage=>{
  const stageLessons=lessons.filter(item=>lessonContent[item.id]?.stage===stage.id);
  const completed=stageLessons.filter(item=>done.includes(item.id)).length;
  const future=stageLessons.length===0;
  return '<article class="roadmap-stage '+(future?'roadmap-future':'')+'"><div class="roadmap-range">'+stage.range+' Elo orientativo</div><h3>'+esc(stage.title)+'</h3><p>'+esc(stage.goal)+'</p><div class="roadmap-progress"><i style="width:'+(stageLessons.length?completed/stageLessons.length*100:0)+'%"></i></div><small>'+(future?'Temario avanzado en preparación':completed+' / '+stageLessons.length+' temas practicados')+'</small></article>';
 }).join('');
 host.innerHTML=lessons.map(item=>{
  const id=item.id,c=lessonContent[id];if(!c)return '';
  const complete=done.includes(id),stage=curriculum.find(x=>x.id===c.stage);
  const isOpening=openingLessonIds.has(id);
  return '<article class="lesson-card learning-lesson-card"><div class="big">'+esc(item.icon)+'</div><span class="pill">'+esc(stage?stage.range+' Elo · '+stage.title:c.stage)+'</span><h3>'+esc(item.title)+'</h3><p>'+esc(item.desc)+'</p><div class="learning-card-key">'+esc(c.key)+'</div>'+(isOpening?'<div class="learning-card-key opening-side-label">DOS RECORRIDOS · BLANCAS / NEGRAS</div>':'')+'<div class="learning-card-meta"><span>'+esc(skillNames[c.skill])+'</span><span>'+(complete?'PRACTICADA':'LECCIÓN GUIADA')+'</span></div><button class="primary" onclick="openLearningLesson(\''+id+'\')">'+(complete?'Repasar tema':'Estudiar y practicar')+'</button></article>';
 }).join('');
 renderCompetencyPanel();
}
function ensureLearningModal(){
 if(document.getElementById('learningModal'))return;
 const modal=document.createElement('div');modal.id='learningModal';modal.className='learning-modal';modal.hidden=true;modal.innerHTML='<div class="learning-modal-card" role="dialog" aria-modal="true" aria-labelledby="learningModalTitle"><button class="learning-close" onclick="closeLearningLesson()" aria-label="Cerrar">×</button><div class="eyebrow" id="learningModalStage"></div><h2 id="learningModalTitle"></h2><p class="learning-lead" id="learningModalLearn"></p><div class="learning-key" id="learningModalKey"></div><h3>Ejemplo en el tablero</h3><p id="learningModalExample"></p><div class="learning-think"><b>Antes de mover, piensa:</b><p id="learningModalThink"></p></div><h3>Comprueba que lo has entendido</h3><ul id="learningModalCheck"></ul><p class="learning-footnote">La primera práctica es solo el comienzo. Para consolidar este conocimiento tendrás que reconocerlo en otras posiciones y aplicarlo en partidas.</p><button class="primary" id="learningPracticeBtn">He entendido el concepto · Practicar en el tablero</button></div>';
 modal.addEventListener('click',e=>{if(e.target===modal)closeLearningLesson()});document.body.appendChild(modal);
}
function openLearningLesson(id){
 const c=lessonContent[id],item=lessons.find(x=>x.id===id);if(!c||!item)return;
 ensureLearningModal();const stage=curriculum.find(x=>x.id===c.stage);
 document.getElementById('learningModalStage').textContent=(stage?stage.range+' Elo orientativo · ':'')+skillNames[c.skill];
 document.getElementById('learningModalTitle').textContent=item.title;
 document.getElementById('learningModalLearn').textContent=c.learn;
 document.getElementById('learningModalKey').textContent='IDEA CLAVE · '+c.key;
 document.getElementById('learningModalExample').textContent=c.example;
 document.getElementById('learningModalThink').textContent=c.think;
 document.getElementById('learningModalCheck').innerHTML=c.check.map(x=>'<li>'+esc(x)+'</li>').join('');
 document.getElementById('learningPracticeBtn').onclick=()=>beginLearningPractice(id);
 document.getElementById('learningModal').hidden=false;document.body.classList.add('learning-modal-open');
}
function closeLearningLesson(){const modal=document.getElementById('learningModal');if(modal)modal.hidden=true;document.body.classList.remove('learning-modal-open')}
const openingLessonIds=new Set(['spanish','sicilian','french','caro']);
function beginLearningPractice(id){
 closeLearningLesson();
 const item=lessons.find(x=>x.id===id);if(!item)return;
 if(openingLessonIds.has(id)){showOpeningColorPicker(id);return}
 window.startTask('lesson',item);
}
function injectOpeningStyles(){
 if(document.getElementById('openingCoachStyles'))return;
 const style=document.createElement('style');style.id='openingCoachStyles';
 style.textContent='.opening-coach-modal{position:fixed;inset:0;z-index:1100;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(3,5,16,.9);backdrop-filter:blur(9px);overflow-y:auto}.opening-coach-card{position:relative;width:min(100%,440px);max-height:calc(100dvh - 36px);overflow-y:auto;padding:22px;border:1px solid #8061c8;border-radius:20px;background:linear-gradient(145deg,#17132b,#0d1328);box-shadow:0 20px 70px #0009;color:#f5f0ff}.opening-coach-card h2{margin:4px 0 10px}.opening-coach-card p{color:#c9c1df;line-height:1.55}.opening-coach-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}.opening-coach-actions button,.opening-coach-close{min-height:50px;width:100%;margin-top:12px;font-weight:800}.opening-coach-summary-dismiss{position:sticky;top:0;float:right;z-index:2;width:42px;height:42px;border:1px solid #bca2ff;border-radius:12px;background:#30234f;color:#fff;font-size:25px;line-height:1;cursor:pointer}.opening-coach-summary-dismiss:focus-visible{outline:3px solid #fff;outline-offset:3px}.opening-coach-kicker{color:#bca2ff;font-size:11px;font-weight:800;letter-spacing:1.2px}.opening-coach-note{font-size:12px;color:#a9a0c4}.opening-coach-summary-list{display:grid;gap:8px;margin:14px 0}.opening-coach-summary-item{padding:10px;border:1px solid #ffffff20;border-radius:10px;background:#ffffff08;font-size:13px}.opening-coach-summary-item b{display:block;color:#d9caff;margin-bottom:3px}.opening-coach-stop{width:100%;margin:0 0 12px;min-height:44px;border:1px solid #bca2ff!important;color:#fff!important;background:linear-gradient(110deg,#5b35a4,#315b9a)!important;font-weight:800}.opening-coach-rating{font-weight:900;color:#d7c2ff}.opening-coach-modal[hidden]{display:none!important}';
 document.head.appendChild(style);
}
const openingSidePlans={
 spanish:{
  w:'Con blancas: ocupa el centro, desarrolla con ritmo y utiliza la presión del alfil en b5 para dificultar la defensa del peón e5.',
  b:'Con negras: aprende a responder a la Española. Cuestiona el alfil con ...a6, desarrolla con ...Cf6 y ...Ae7, y busca contrajuego sin descuidar el centro.'
 },
 sicilian:{
  w:'Con blancas: construye un centro activo con d4, desarrolla piezas y busca espacio e iniciativa.',
  b:'Con negras: la Siciliana es una defensa activa. Ataca el centro desde el flanco con ...c5, prepara rupturas como ...d5 y crea contrajuego.'
 },
 french:{
  w:'Con blancas: gana espacio con e5 cuando corresponda y conserva una cadena central que tendrás que defender.',
  b:'Con negras: desafía el centro con ...e6 y ...d5, y ataca la base de la cadena blanca con ...c5. Aprende a liberar el alfil de c8.'
 },
 caro:{
  w:'Con blancas: ocupa el centro con e4 y d4, desarrolla con precisión y aprovecha el espacio.',
  b:'Con negras: construye una estructura sólida con ...c6 y ...d5, desarrolla pronto el alfil de c8 y prepara el contrajuego central.'
 }
};
function showOpeningColorPicker(id){
 injectOpeningStyles();
 const item=lessons.find(x=>x.id===id);if(!item)return;
 const modal=document.createElement('div');modal.className='opening-coach-modal';modal.id='openingColorPicker';
 const card=document.createElement('div');card.className='opening-coach-card';
 const plans=openingSidePlans[id]||{w:'Con blancas: desarrolla las piezas y lucha por el centro.',b:'Con negras: responde al plan blanco, defiende el centro y busca contrajuego.'};
 card.innerHTML='<div class="opening-coach-kicker">ELIGE QUÉ REPERTORIO QUIERES APRENDER</div><h2>'+esc(item.title)+'</h2><p>La misma apertura se juega de forma distinta según el color. Elige el itinerario que quieres estudiar:</p><div class="opening-coach-side-choice"><button type="button" class="primary" data-side="w"><b>♔ Aprender con blancas</b><span>'+esc(plans.w)+'</span></button><button type="button" class="primary" data-side="b"><b>♚ Aprender con negras</b><span>'+esc(plans.b)+'</span></button></div><p class="opening-coach-note">Cada recorrido tiene sus propias jugadas, explicaciones y planes. Stockfish responderá y valorará tus decisiones.</p>';
 modal.appendChild(card);modal.addEventListener('click',e=>{if(e.target===modal)modal.remove()});
 card.querySelectorAll('[data-side]').forEach(btn=>btn.addEventListener('click',()=>{const side=btn.dataset.side;modal.remove();startOpeningCoach(id,side)}));
 document.body.appendChild(modal);
}
function ensureOpeningCoachUi(){
 injectOpeningStyles();
 let button=document.getElementById('openingCoachStop');
 if(!button){
  button=document.createElement('button');button.type='button';button.id='openingCoachStop';button.className='opening-coach-stop';button.textContent='■ Terminar práctica y ver resumen';button.hidden=true;
  const returnBtn=document.getElementById('taskReturnBtn');
  if(returnBtn)returnBtn.insertAdjacentElement('afterend',button);
  button.addEventListener('click',()=>finishOpeningCoach());
 }
 button.hidden=false;
}
const openingRepertoires={
 spanish:['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','Be7','Re1','b5','Bb3','d6'],
 sicilian:['e4','c5','Nf3','d6','d4','cxd4','Nxd4','Nf6','Nc3','a6','Be3','e6','Qd2','Be7'],
 french:['e4','e6','d4','d5','Nc3','Nf6','e5','Nfd7','f4','c5','Nf3','Nc6'],
 caro:['e4','c6','d4','d5','Nc3','dxe4','Nxe4','Bf5','Ng3','Bg6','Nf3','Nd7']
};
function openingBookReply(coach){
 const line=openingRepertoires[coach?.id];if(!line)return null;
 const history=game.history();
 const nextIndex=history.length;
 if(nextIndex>=line.length)return null;
 for(let i=0;i<nextIndex;i++)if(history[i]!==line[i])return null;
 const probe=new Chess(game.fen());
 try{const move=probe.move(line[nextIndex]);return move?line[nextIndex]:null}catch(error){return null}
}
function startOpeningCoach(id,side){
 const base=lessons.find(x=>x.id===id);if(!base)return;
 const item={...base,fen:'start',uci:'',objective:'Juega libremente esta apertura desde la posición inicial. El rival seguirá la línea de referencia de la apertura cuando coincida con tus decisiones; si te desvías, Stockfish buscará una respuesta.',why:'Sesión de apertura finalizada.'};
 window.startTask('lesson',item);
 if(!modeTask)return;
 taskReturnView='lessons';const returnBtn=document.getElementById('taskReturnBtn');if(returnBtn)returnBtn.textContent='← Volver a la academia';
 modeTask.guidedSequence=null;
 const c=lessonContent[id];
 modeTask.openingCoach={id,side,thinking:false,records:[],beforeFen:null,finished:false,title:base.title,openingLine:openingRepertoires[id]||null,concept:c?.key||'Desarrolla tus piezas, lucha por el centro y mantén seguro al rey.',roleText:openingSidePlans[id]?.[side]||''};
 human=side;flipped=side==='b';taskDone=false;gameMode='task';clockStarted=false;clockOn=false;clockExpired=false;clearInterval(clockTimer);seconds={w:600,b:600};const clockButton=document.getElementById('clockBtn');if(clockButton){clockButton.disabled=false;clockButton.textContent='Ⅱ Pausar reloj';}updateClockDisplay();
 ensureOpeningCoachUi();renderBoard();
 document.getElementById('taskTitle').textContent='ENTRENAMIENTO DE APERTURA';
 document.getElementById('taskText').textContent='Juega desde la posición inicial. '+modeColorName(side)+' mueven primero. Stockfish analizará tus decisiones y responderá automáticamente.\\n\\nTU PLAN · '+modeTask.openingCoach.roleText+'\\n\\nIDEA CLAVE · '+modeTask.openingCoach.concept;
 document.getElementById('feedback').textContent=side==='w'?'Tu turno. Elige una jugada que desarrolle tus piezas y luche por el centro.':'Stockfish prepara la primera jugada con blancas…';
 if(side==='b')openingEngineStarts(modeTask);
}
function modeColorName(side){return side==='w'?'Las blancas':'Las negras'}
const openingMoveLessons={
 spanish:[
  '1.e4 ocupa el centro y abre diagonales para la dama y el alfil de f1. También prepara el desarrollo rápido.',
  '…e5 disputa directamente el centro y responde simétricamente: ambos bandos luchan por las casillas centrales.',
  'Cf3 desarrolla una pieza hacia el centro y ataca el peón de e5. Además, prepara el enroque.',
  '…Cc6 defiende e5 y desarrolla una pieza. Las negras sostienen su peón central sin perder tiempos.',
  'Ab5 es la idea característica de la Española: presiona al caballo de c6, que ayuda a defender e5. No busca ganar el caballo inmediatamente, sino aumentar la presión sobre el centro.',
  '…a6 pregunta al alfil qué hará y gana espacio en el flanco de dama. Las negras intentan resolver la presión sobre c6.',
  'Aa4 conserva la presión sobre el caballo y evita cambiar el alfil sin necesidad. La idea es mantener tensión mientras se completa el desarrollo.',
  '…Cf6 desarrolla otra pieza y ataca e4. Las negras aumentan la presión central y preparan el enroque.',
  'El enroque pone al rey a salvo y conecta las torres. En la apertura, la seguridad del rey suele ser más importante que iniciar ataques prematuros.',
  '…Ae7 desarrolla el alfil y deja libre el camino para que las negras enroquen. Es una respuesta sólida y flexible.',
  'Te1 coloca la torre detrás del peón e4, lo refuerza y prepara posibles avances centrales. Las piezas empiezan a coordinarse.',
  '…b5 gana espacio y ataca al alfil de a4, obligándolo a decidir. Las negras aprovechan el tiempo para expandirse en el flanco de dama.',
  'Ab3 mantiene el alfil en una diagonal activa, apuntando hacia el enroque negro y conservando la presión sobre f7.',
  '…d6 sostiene e5 y abre el desarrollo del alfil de c8. Las negras consolidan el centro antes de completar su posición.'
 ],
 sicilian:[
  '1.e4 ocupa el centro y abre líneas para desarrollar piezas. También deja la casilla d4 como punto clave de la lucha.',
  '…c5 es la respuesta característica de la Siciliana: ataca d4 desde un flanco y crea una posición asimétrica, buscando contrajuego en lugar de imitar a las blancas.',
  'Cf3 desarrolla una pieza y prepara el avance d4. Las blancas buscan abrir el centro antes de que las negras consoliden su estructura.',
  '…d6 controla e5 y sostiene la estructura negra. También prepara el desarrollo del caballo y del alfil.',
  'd4 es la ruptura central temática: las blancas desafían el peón de c5 y buscan abrir líneas para sus piezas.',
  '…cxd4 cambia el peón c por el peón d y elimina parte del centro blanco. Las negras aceptan el intercambio para activar sus piezas.',
  'Cxd4 recupera el peón con desarrollo: el caballo llega a una casilla central activa y aumenta su control del tablero.',
  '…Cf6 desarrolla con tempo, atacando e4. Las negras presionan el centro y obligan a las blancas a defenderlo.',
  'Cc3 refuerza e4 y desarrolla otra pieza. Las blancas mantienen presencia central y preparan el desarrollo del alfil.',
  '…a6 gana espacio en el flanco de dama y puede preparar …b5. También evita algunas molestias de piezas blancas en b5.',
  'Ae3 desarrolla el alfil y prepara coordinación en el centro y el flanco de rey. En muchas Sicilianas puede apoyar planes con dama y enroque largo.',
  '…e6 refuerza d5 y abre la diagonal del alfil de f8. Las negras preparan un desarrollo sólido y contrajuego central.',
  'Dd2 conecta ideas de coordinación y puede preparar enroque largo. Antes de comprometer el rey, conviene comprobar las amenazas del rival.',
  '…Ae7 completa el desarrollo y prepara el enroque corto, priorizando la seguridad del rey.'
 ],
 french:[
  '1.e4 ocupa el centro y abre líneas para desarrollar el alfil y la dama. Las blancas reclaman espacio desde el primer movimiento.',
  '…e6 prepara …d5 y construye la Defensa Francesa. Las negras desafían el centro, aunque el alfil de c8 puede quedar algo limitado.',
  'd4 establece un centro de dos peones y gana espacio. Las blancas deben estar preparadas para la ruptura …d5.',
  '…d5 ataca directamente e4 y plantea la tensión central característica de la Francesa.',
  'Cc3 desarrolla una pieza y defiende e4. Las blancas aumentan el control central, aunque deben decidir cómo responder a …dxe4.',
  '…Cf6 desarrolla atacando e4. Las negras aumentan la presión sobre el centro y obligan a las blancas a tomar una decisión.',
  'e5 gana espacio y expulsa al caballo de f6. La contrapartida es que el centro queda más cerrado y las negras buscarán romperlo con …c5.',
  '…Cd7 se retira a una casilla desde la que puede apoyar …c5 y reorganizar las piezas. Las negras preparan atacar la cadena de peones blanca.',
  'f4 sostiene el peón avanzado e5 y refuerza el espacio en el flanco de rey. También puede preparar planes de ataque, pero debilita algunas casillas.',
  '…c5 ataca la base del centro blanco en d4. En la Francesa, esta ruptura es esencial para liberar las piezas negras.',
  'Cf3 desarrolla otra pieza y refuerza d4. Las blancas deben mantener el centro sin descuidar el desarrollo.',
  '…Cc6 aumenta la presión sobre d4 y desarrolla una pieza. Las negras concentran sus esfuerzos en desafiar la cadena central.'
 ],
 caro:[
  '1.e4 ocupa el centro y abre líneas para desarrollar piezas. Las blancas reclaman espacio y preparan d4.',
  '…c6 prepara …d5 con apoyo del peón c. La Caro-Kann busca un centro sólido y, a menudo, un desarrollo más cómodo del alfil de c8 que en la Francesa.',
  'd4 ocupa el centro junto a e4. Las blancas ganan espacio y plantean la tensión central.',
  '…d5 desafía e4 de inmediato. Las negras establecen la estructura característica de la Caro-Kann.',
  'Cc3 desarrolla y defiende e4. Las blancas sostienen el centro y aumentan la presión sobre d5.',
  '…dxe4 cambia el peón d por el peón e para cuestionar el centro blanco. Las negras buscan una estructura sólida y desarrollo fluido.',
  'Cxe4 recupera el peón desarrollando el caballo hacia una casilla central activa. Las blancas mantienen presencia en el centro.',
  '…Af5 desarrolla el alfil fuera de la cadena de peones antes de cerrar la posición. Esta es una de las ideas estratégicas importantes de la Caro-Kann.',
  'Cg3 ataca el alfil de f5 y gana un tiempo para reorganizar el caballo. Las blancas intentan cuestionar el desarrollo negro.',
  '…Ag6 conserva el alfil en una diagonal útil y evita cambiarlo por el caballo sin necesidad.',
  'Cf3 desarrolla otra pieza, controla casillas centrales y prepara el enroque. Las blancas deben completar el desarrollo antes de iniciar operaciones.',
  '…Cd7 desarrolla y refuerza el control central. Las negras preparan completar el desarrollo y coordinar sus piezas.'
 ]
};
function openingMoveExplanation(coach,playedSan,bestSan){
 const line=openingRepertoires[coach?.id]||[],history=game.history(),ply=history.length-1;
 const expected=line[ply],lesson=openingMoveLessons[coach?.id]?.[ply];
 if(expected===playedSan&&lesson)return 'IDEA DE ESTA JUGADA · '+lesson;
 const plans=openingSidePlans[coach?.id]||{};
 let text='PLAN DE TU COLOR · '+(plans[coach?.side]||coach?.concept||'Desarrolla tus piezas, controla el centro y busca coordinación.');
 if(expected)text+=' La línea de referencia proponía '+expected+'.';
 if(bestSan)text+=' Stockfish considera '+bestSan+' la alternativa más precisa en esta posición.';
 text+=' No se trata de memorizar: entiende qué amenaza tu rival, qué pieza necesita mejorar y cuándo conviene cambiar el plan.';
 return text;
}
function requestOpeningAnalysis(fen){
 return loadStockfish().then(()=>new Promise((resolve,reject)=>{
  const start=()=>{
   stockfishBusy=true;const id=++engineRequestId;let latest=null;
   window.xmateInfoHandler=(responseId,line)=>{
    if(responseId!==id)return;
    const match=line.match(/\bdepth\s+(\d+).*?\bscore\s+(cp|mate)\s+(-?\d+)/);
    if(!match)return;
    const raw=Number(match[3]),cp=match[2]==='mate'?(raw>0?20000:-20000):raw;
    latest={depth:Number(match[1]),scoreCp:cp,mate:match[2]==='mate'?raw:null};
   };
   window.xmateBestMoveHandler=(responseId,uci)=>{
    if(responseId!==id)return;
    stockfishBusy=false;window.xmateBestMoveHandler=null;window.xmateInfoHandler=null;
    resolve({bestmove:uci,scoreCp:latest?.scoreCp??null,mate:latest?.mate??null,depth:latest?.depth??0});
    const next=stockfishQueue.shift();if(next)next();
   };
   stockfishWorker.postMessage('setoption name Skill Level value 20');
   stockfishWorker.postMessage('position fen '+fen);
   stockfishWorker.postMessage('go movetime 650');
  };
  if(stockfishBusy)stockfishQueue.push(start);else start();
 }));
}
function uciToSan(fen,uci){
 if(!uci||uci==='(none)')return '';
 try{const probe=new Chess(fen),m=probe.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci.length>4?uci[4]:'q'});return m?.san||''}catch(e){return ''}
}
function openingRating(loss){
 if(loss<=18)return {label:'MUY BUENA',color:'good',reason:'Has encontrado una continuación muy cercana a la mejor opción del motor.'};
 if(loss<=55)return {label:'BUENA JUGADA',color:'good',reason:'Tu jugada mantiene prácticamente la evaluación de la posición.'};
 if(loss<=110)return {label:'IMPRECISIÓN',color:'warn',reason:'La posición sigue siendo jugable, pero has cedido parte de tu ventaja o has permitido más actividad al rival.'};
 if(loss<=230)return {label:'ERROR',color:'bad',reason:'Había una alternativa claramente más precisa. Revisa las amenazas y la seguridad de tus piezas.'};
 return {label:'ERROR GRAVE',color:'bad',reason:'La jugada cambia mucho la evaluación. Probablemente has permitido una amenaza, una pérdida de material o un problema serio para tu rey.'};
}
async function openingEngineStarts(task){
 const coach=task?.openingCoach;if(!coach)return;
 coach.thinking=true;
 try{
  let move=null;
  const first=coach.openingLine?.[0];
  if(first){try{move=game.move(first)}catch(error){move=null}}
  if(!move){
   const result=await requestOpeningAnalysis(game.fen());
   if(modeTask!==task||coach.finished)return;
   if(!result.bestmove||result.bestmove==='(none)')throw new Error('Stockfish no ha encontrado una jugada inicial.');
   move=game.move({from:result.bestmove.slice(0,2),to:result.bestmove.slice(2,4),promotion:result.bestmove[4]||'q'});
  }
  if(!move)throw new Error('No se pudo ejecutar la primera jugada de la apertura.');
  lastMove={from:move.from,to:move.to};coach.thinking=false;ensureClockStarted();renderBoard();
  document.getElementById('feedback').textContent='La apertura comienza con '+move.san+'. Ahora juegas con negras. Tu objetivo es responder con el plan defensivo y de contrajuego de '+coach.title+'.';
  document.getElementById('taskText').textContent='TU TURNO · NEGRAS\\n\\n'+coach.roleText+'\\n\\nIDEA CLAVE · '+coach.concept+'\\n\\nEl rival seguirá la línea de referencia de esta apertura. Si eliges otra continuación, Stockfish responderá a la posición.';
 }catch(error){coach.thinking=false;document.getElementById('feedback').textContent='No se ha podido iniciar el entrenador: '+error.message}
}
async function openingCoachAfterMove(move,task){
 const coach=task?.openingCoach;if(!coach||coach.thinking||coach.finished)return;
 coach.thinking=true;
 const beforeFen=coach.beforeFen,afterFen=game.fen(),playedSan=move.san,playedUci=move.from+move.to+(move.promotion||'');
 document.getElementById('feedback').textContent='Stockfish está comparando tu jugada con la mejor alternativa…';
 document.getElementById('taskText').textContent='ANALIZANDO TU DECISIÓN\\n\\nEl motor compara la posición anterior y la posición resultante. No se te penaliza por explorar; el objetivo es entender las consecuencias.';
 try{
  const before=await requestOpeningAnalysis(beforeFen);
  const after=await requestOpeningAnalysis(afterFen);
  if(modeTask!==task||coach.finished)return;
  const bestSan=uciToSan(beforeFen,before.bestmove);
  let rating;
  if(game.isCheckmate()&&game.turn()!==coach.side)rating={label:'JUGADA DECISIVA',color:'good',reason:'Has conseguido dar jaque mate.'};
  else if(before.scoreCp===null||after.scoreCp===null)rating={label:'SIN EVALUACIÓN',color:'warn',reason:'El motor no ha devuelto una evaluación completa. No voy a inventar una nota para esta jugada.'};
  else rating=openingRating(Math.max(0,before.scoreCp+after.scoreCp));
  const loss=before.scoreCp===null||after.scoreCp===null?null:Math.max(0,before.scoreCp+after.scoreCp);
  const plan=openingMoveExplanation(coach,playedSan,bestSan);
  const record={san:playedSan,rating:rating.label,loss,bestSan,reason:rating.reason,plan};
  coach.records.push(record);
  let detail=rating.reason;
  if(bestSan&&bestSan!==playedSan)detail+=' La alternativa preferida por Stockfish era '+bestSan+'.';
  else if(bestSan)detail+=' Coincide con la primera opción del motor ('+bestSan+').';
  if(loss!==null)detail+=' Pérdida estimada: '+Math.round(loss)+' centipeones.';
  detail+=' '+plan;
  document.getElementById('feedback').textContent=rating.label+' · '+detail;
  if(game.isGameOver()){coach.thinking=false;finishOpeningCoach();return}
  const bookSan=openingBookReply(coach);
  let reply=null,replySource='Stockfish';
  if(bookSan){reply=game.move(bookSan);replySource='línea de referencia';}
  else{
   const replyUci=after.bestmove;
   if(!replyUci||replyUci==='(none)')throw new Error('Stockfish no ha encontrado respuesta.');
   reply=game.move({from:replyUci.slice(0,2),to:replyUci.slice(2,4),promotion:replyUci[4]||'q'});
  }
  if(!reply)throw new Error('No se pudo ejecutar una respuesta legal del rival.');
  lastMove={from:reply.from,to:reply.to};coach.thinking=false;renderBoard();
  const number=coach.records.length,historyNow=game.history(),stillInBook=!!openingRepertoires[coach.id]&&historyNow.every((san,i)=>san===openingRepertoires[coach.id][i]);
  const bookNote=replySource==='línea de referencia'?' La respuesta sigue la línea de referencia de '+coach.title+'.':(stillInBook?'':' Te has apartado de la línea principal; desde aquí Stockfish elige la respuesta más fuerte para la posición.');
  document.getElementById('taskText').textContent='MOVIMIENTO '+number+' · '+rating.label+'\\n\\nTu jugada: '+playedSan+'\\nMejor alternativa del motor: '+(bestSan||'No disponible')+'\\n\\n'+detail+'\\n\\nRESPUESTA DEL RIVAL · '+reply.san+' ('+replySource+')'+bookNote+'\\n\\nPLAN PARA LAS PRÓXIMAS JUGADAS · Desarrolla las piezas que siguen en casa, controla las rupturas centrales del rival y prepara la seguridad del rey. No repitas movimientos sin un motivo concreto.';
  if(game.isGameOver())finishOpeningCoach();
  else document.getElementById('feedback').textContent=rating.label+'. El rival responde '+reply.san+(replySource==='línea de referencia'?' siguiendo la apertura.':' con Stockfish.');
 }catch(error){
  coach.thinking=false;
  document.getElementById('feedback').textContent='No se ha podido completar el análisis: '+error.message+'. Puedes terminar la sesión y revisar el resumen parcial.';
 }
}
function finishOpeningCoach(){
 const task=modeTask,coach=task?.openingCoach;if(!coach||coach.finished)return;
 coach.finished=true;coach.thinking=false;
 const records=coach.records||[],counts={};
 records.forEach(r=>counts[r.rating]=(counts[r.rating]||0)+1);
 modeTask=null;taskDone=true;gameMode='ai';human=coach.side;
 const stop=document.getElementById('openingCoachStop');if(stop)stop.hidden=true;
 const modal=document.createElement('div');modal.className='opening-coach-modal';modal.id='openingCoachSummary';
 const card=document.createElement('div');card.className='opening-coach-card';
 const kicker=document.createElement('div');kicker.className='opening-coach-kicker';kicker.textContent='RESUMEN DE ENTRENAMIENTO';
 const heading=document.createElement('h2');heading.textContent=coach.title;
 const intro=document.createElement('p');intro.textContent='Has realizado '+records.length+' movimiento(s) analizado(s). La evaluación de Stockfish es orientativa y depende de la profundidad de búsqueda.';
 const stats=document.createElement('div');stats.className='opening-coach-summary-list';
 const labels=['MUY BUENA','BUENA JUGADA','IMPRECISIÓN','ERROR','ERROR GRAVE','SIN EVALUACIÓN','JUGADA DECISIVA'];
 labels.forEach(label=>{if(counts[label]){const item=document.createElement('div');item.className='opening-coach-summary-item';const b=document.createElement('b');b.textContent=label+' · '+counts[label];item.appendChild(b);stats.appendChild(item)}});
 const recent=document.createElement('div');recent.className='opening-coach-summary-list';
 records.slice(-5).reverse().forEach(r=>{const item=document.createElement('div');item.className='opening-coach-summary-item';const b=document.createElement('b');b.textContent=r.san+' · '+r.rating;const p=document.createElement('span');p.textContent=r.reason+(r.bestSan&&r.bestSan!==r.san?' Alternativa: '+r.bestSan+'.':'')+(r.plan?' '+r.plan:'');item.append(b,p);recent.appendChild(item)});
 const dismiss=document.createElement('button');dismiss.type='button';dismiss.className='opening-coach-summary-dismiss';dismiss.setAttribute('aria-label','Cerrar resumen y volver a la academia');dismiss.title='Cerrar';dismiss.textContent='×';dismiss.addEventListener('click',()=>window.closeOpeningCoachSummary());
 const close=document.createElement('button');close.type='button';close.className='primary opening-coach-close';close.textContent='CERRAR Y VOLVER A LA ACADEMIA';close.addEventListener('click',()=>window.closeOpeningCoachSummary());
 card.append(dismiss,kicker,heading,intro,stats);
 if(records.length){const sub=document.createElement('h3');sub.textContent='Últimas decisiones';card.append(sub,recent)}
 card.appendChild(close);modal.appendChild(card);document.body.appendChild(modal);
}
window.closeOpeningCoachSummary=()=>{const modal=document.getElementById('openingCoachSummary');if(modal)modal.remove();const stopBtn=document.getElementById('openingCoachStop');if(stopBtn)stopBtn.hidden=true;showView('lessons')};
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.getElementById('openingCoachSummary'))window.closeOpeningCoachSummary()});

function learningPrompt(kind,item){
 const c=lessonContent[item.id];if(c)return 'PIENSA ANTES DE MOVER\n'+c.think;
 const skill=(kind==='weekly'?weeklySkills[item.id]:puzzleSkills[item.id])||'tactics';
 const prompts={
  openings:'Antes de mover: ¿qué casillas centrales controlas, qué pieza desarrollas y qué respuesta puede tener el rival?',
  'piece-safety':'Antes de capturar: ¿cuántos atacantes y defensores hay? ¿Qué queda atacado después de tu jugada?',
  tactics:'Antes de mover: busca primero jaques, después capturas y después amenazas. Calcula la mejor respuesta del rival.'
 };
 return 'PIENSA ANTES DE MOVER\n'+(prompts[skill]||'¿Qué amenaza existe y cuál sería la respuesta más fuerte del rival?');
}
function renderWeekly(){
 const host=document.getElementById('weeklyCards');if(!host)return;
 const completedPuzzles=mergedPuzzles(),completedWeekly=new Set([...(data.weeklyDone||[]),...completedPuzzles]),day=window.weeklyDayNumber(),done=weeklyChallenges.filter(x=>completedWeekly.has(x.id)).length;
 document.getElementById('weeklyCount').textContent=done+'/7 DÍAS';
 host.innerHTML=weeklyChallenges.map((x,i)=>{
  const completed=completedWeekly.has(x.id),available=i+1<=day&&!completed,skill=weeklySkills[x.id]||'tactics';
  return '<article class="week-day '+(completed?'done':i+1===day?'current':'')+'"><small>'+esc(x.day)+' · '+esc(skillNames[skill])+(completed?' · COMPLETADO':i+1>day?' · BLOQUEADO':'')+'</small><b>'+esc(x.icon)+' '+esc(x.title)+'</b><span class="muted">'+esc(x.desc)+'</span><p class="week-thinking">'+esc(learningPrompt('weekly',x).replace('PIENSA ANTES DE MOVER\n',''))+'</p><button class="'+(available?'primary':'soft')+'" '+(available?'':'disabled')+' onclick="startTask(\'weekly\',weeklyChallenges['+i+'])">'+(completed?'Completado':available?'Entrenar este concepto':'Disponible en su día')+'</button></article>';
 }).join('');
 if(done===7&&!data.weeklyBonus){data.weeklyBonus=true;addXP(205,'Semana de entrenamiento completada')}
}
function renderPuzzles(){
 const today=window.dateStamp(),daily=puzzles[Math.floor(new Date(today+'T00:00:00').getTime()/86400000)%puzzles.length],dailyDone=data.dailyDone===today;
 document.getElementById('dailyChallenge').innerHTML='<div class="daily-label">⚡ ENTRENAMIENTO DE HOY · TÁCTICA</div><h3 class="daily-title">PROBLEMA DIARIO · '+esc(daily.icon)+' '+esc(daily.title)+'</h3><p class="daily-desc">'+esc(daily.desc)+'</p><div class="learning-think"><b>Rutina de pensamiento</b><p>Busca jaques, capturas y amenazas. Después calcula la respuesta más fuerte del rival antes de elegir.</p></div><div class="daily-action"><button class="primary" '+(dailyDone?'disabled':'')+' onclick="startTask(\'daily\',puzzles.find(x=>x.id===\''+daily.id+'\'))">'+(dailyDone?'✓ Problema completado':'▶ Resolver pensando')+'</button><span class="daily-reward">'+(dailyDone?'RESUELTO HOY · VUELVE MAÑANA':'+40 XP · +10 XP EXTRA SI ACIERTAS A LA PRIMERA')+'</span></div>';
 renderWeekly();
 document.getElementById('puzzleCards').innerHTML=puzzles.map(x=>{
  const skill=puzzleSkills[x.id]||'tactics',complete=mergedPuzzles().includes(x.id);
  return '<article class="lesson-card"><div class="big">'+esc(x.icon)+'</div><span class="pill">'+esc(skillNames[skill])+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.desc)+'</p><div class="learning-card-key">'+esc(learningPrompt('puzzle',x).replace('PIENSA ANTES DE MOVER\n',''))+'</div><span class="pill">'+(complete?'PRACTICADO':'PRÁCTICA TÁCTICA')+'</span><br><button class="primary" onclick="startTask(\'puzzle\',puzzles.find(x=>x.id===\''+x.id+'\'))">'+(complete?'Volver a practicar':'Resolver y razonar')+'</button></article>';
 }).join('');
}
async function loadCloudLearning(){
 if(!supabaseClient||!currentAuthUser)return;
 const uid=currentAuthUser.id;if(cloudLoadFor===uid)return;cloudLoadFor=uid;
 try{
  const {data:row,error}=await supabaseClient.from('player_learning_progress').select('lessons_completed,puzzles_completed,skill_mastery').eq('user_id',uid).maybeSingle();
  if(error)throw error;cloudLearning=row||{lessons_completed:[],puzzles_completed:[],skill_mastery:{}};
  renderLessons();renderPuzzles();
 }catch(error){console.warn('+MATE: no se pudo cargar el progreso académico de la cuenta',error);cloudLoadFor=''}
}
async function saveCloudLearning(kind,item,skill){
 if(!supabaseClient||!currentAuthUser)return;
 const uid=currentAuthUser.id;
 try{
  const {data:row,error:readError}=await supabaseClient.from('player_learning_progress').select('xp,lessons_completed,puzzles_completed,skill_mastery,study_streak').eq('user_id',uid).maybeSingle();
  if(readError)throw readError;
  const lessonsDone=new Set(row?.lessons_completed||[]),puzzlesDone=new Set(row?.puzzles_completed||[]);
  if(kind==='lesson')lessonsDone.add(item.id);else puzzlesDone.add(item.id);
  const mastery={...(row?.skill_mastery||{})},old=mastery[skill]||{attempts:0,correct:0,topics:[],correct_topics:0};
  const topics=new Set(old.topics||[]);topics.add(item.id);
  mastery[skill]={attempts:(Number(old.attempts)||0)+1,correct:(Number(old.correct)||0)+1,topics:[...topics],correct_topics:topics.size,last_practiced:new Date().toISOString()};
  const payload={user_id:uid,xp:Number(row?.xp)||0,lessons_completed:[...lessonsDone],puzzles_completed:[...puzzlesDone],skill_mastery:mastery,study_streak:Number(row?.study_streak)||0,updated_at:new Date().toISOString()};
  const {error}=await supabaseClient.from('player_learning_progress').upsert(payload,{onConflict:'user_id'});if(error)throw error;
  cloudLearning={lessons_completed:payload.lessons_completed,puzzles_completed:payload.puzzles_completed,skill_mastery:payload.skill_mastery};renderCompetencyPanel();
 }catch(error){console.warn('+MATE: no se pudo sincronizar la competencia académica',error)}
}
function recordLearningSuccess(kind,item){
 const c=lessonContent[item.id],skill=c?.skill||(kind==='weekly'?weeklySkills[item.id]:puzzleSkills[item.id])||'tactics';
 ensureStats();const old=data.skillMastery[skill]||{attempts:0,correct:0,topics:[]};const topics=new Set(old.topics||[]);topics.add(item.id);
 data.skillMastery[skill]={attempts:(Number(old.attempts)||0)+1,correct:(Number(old.correct)||0)+1,topics:[...topics],correct_topics:topics.size,last_practiced:new Date().toISOString()};
 if(typeof window.save==='function')window.save();
 saveCloudLearning(kind,item,skill);
 renderCompetencyPanel();
}
const originalMakeMove=window.makeMove;
const originalClickSquare=window.clickSquare;
const originalReturnFromTask=window.returnFromTask;
window.makeMove=function(from,to,promotion){
 if(modeTask?.openingCoach)modeTask.openingCoach.beforeFen=game.fen();
 return originalMakeMove(from,to,promotion);
};
window.clickSquare=function(square){
 const coach=modeTask?.openingCoach;
 if(coach&&(coach.thinking||game.turn()!==coach.side)){
  const feedback=document.getElementById('feedback');
  if(feedback)feedback.textContent=coach.thinking?'Espera: Stockfish está analizando la jugada.':'Ahora mueve '+modeColorName(coach.side).toLowerCase()+'.';
  return;
 }
 return originalClickSquare(square);
};
window.returnFromTask=function(){
 if(modeTask?.openingCoach){finishOpeningCoach();return}
 if(typeof originalReturnFromTask==='function')originalReturnFromTask();
};
const originalRestartActivity=window.restartActivity;
const originalShowHint=window.showHint;
window.restartActivity=function(){
 const coach=modeTask?.openingCoach;
 if(coach){startOpeningCoach(coach.id,coach.side);return}
 if(typeof originalRestartActivity==='function')originalRestartActivity();
};
window.showHint=function(){
 const coach=modeTask?.openingCoach;
 if(coach){
  document.getElementById('feedback').textContent='Pista: revisa primero los jaques, después las capturas y las amenazas. '+coach.concept;
  return;
 }
 if(typeof originalShowHint==='function')originalShowHint();
};
const originalStartTask=window.startTask;
const originalValidateTask=window.validateTask;
window.__plusmateOriginalStartTask=originalStartTask;
window.startTask=function(kind,item){
 if(typeof originalStartTask!=='function'||!item){console.error('+MATE: no se pudo iniciar la actividad',kind,item);return}
 originalStartTask(kind,item);
 const prompt=learningPrompt(kind,item),c=lessonContent[item.id],sequence=guidedSequences[item.id];
 if(sequence&&modeTask){modeTask.guidedSequence=sequence;modeTask.guidedIndex=0}
 if(document.getElementById('taskText'))document.getElementById('taskText').textContent=(c?'PRÁCTICA GUIADA · ':'RETO DE ENTRENAMIENTO · ')+item.objective+'\n\n'+prompt+(sequence?'\n\nLa práctica tiene '+sequence.filter(step=>step.side==='w').length+' decisiones. El rival responderá automáticamente.':'');
 if(document.getElementById('feedback'))document.getElementById('feedback').textContent='No busques solo la jugada. Explica mentalmente qué amenaza, captura o plan estás viendo.';
};
function ensureWrongMoveModal(){
 if(document.getElementById('wrongMoveModal'))return;
 const modal=document.createElement('div');modal.id='wrongMoveModal';modal.className='wrong-move-modal';modal.hidden=true;
 modal.innerHTML='<div class="wrong-move-card" role="dialog" aria-modal="true" aria-labelledby="wrongMoveTitle"><div class="wrong-move-icon">↺</div><div class="wrong-move-kicker">APRENDE DEL ERROR</div><h2 id="wrongMoveTitle">Esa jugada no es la mejor</h2><p id="wrongMoveReason"></p><button type="button" class="wrong-move-continue" onclick="closeWrongMoveModal()">ENTENDIDO · VOLVER A INTENTAR</button></div>';
 modal.addEventListener('click',e=>{if(e.target===modal)closeWrongMoveModal()});document.body.appendChild(modal);
}
function showWrongMoveModal(reason){
 ensureWrongMoveModal();const modal=document.getElementById('wrongMoveModal'),body=document.getElementById('wrongMoveReason');
 if(body)body.textContent=reason;
 modal.hidden=false;document.body.classList.add('wrong-move-open');
 const btn=modal.querySelector('button');if(btn)btn.focus();
}
window.closeWrongMoveModal=function(){
 const modal=document.getElementById('wrongMoveModal');if(modal)modal.hidden=true;
 document.body.classList.remove('wrong-move-open');
};
function explainWrongMove(item,expected){
 const id=item?.id||'',kind=modeTask?.kind;
 const reasons={
  first:'En la apertura conviene desarrollar piezas y disputar el centro. Esta jugada no ayuda a controlar las casillas centrales ni a sacar tus piezas.',
  develop:'Desarrollar los caballos y alfiles pronto permite controlar el centro y preparar el enroque. Esta jugada retrasa ese desarrollo.',
  bishop:'El alfil debe salir a una diagonal útil y colaborar en el control del centro. Esta alternativa no desarrolla la pieza con el mismo propósito.',
  center:'El centro es clave: si el rival captura tu peón, debes valorar si puedes recuperarlo sin perder tiempos ni material.',
  'week1-center':'Desarrollar el caballo ataca el peón central negro y ayuda a controlar el centro. La jugada elegida no crea esa presión.',
  'week1-knight':'Necesitas disputar el centro con peones y piezas. Avanzar d4 sostiene tu espacio y evita dejar todo el centro al rival.',
  'week1-bishop':'El caballo negro amenaza el peón de e4. d3 lo protege y mantiene una posición central sólida.',
  'week1-castle':'Después de enrocar, activa las torres conectándolas y llevándolas a columnas útiles. La torre de a1 necesita incorporarse al juego.',
  'week1-break':'Cuando el rival captura en d4, comprueba si puedes recuperar el peón con una pieza. Dejarlo sin respuesta supone perder material.',
  'week1-tactic':'Primero aprovecha la pieza indefensa o la dama expuesta; después busca jaques útiles. No des un jaque que permita al rival escapar sin ganar material.',
  queen:'La dama negra está expuesta en la columna e. Capturarla gana material; una jugada tranquila dejaría pasar esa oportunidad.',
  'bishop-prize':'El alfil negro está atacable por tu torre. Capturarlo gana una pieza; no ignores una pieza rival que puedes tomar sin peligro.',
  'rook-prize':'La torre negra está en la misma columna que tu torre. Capturarla gana material; no dejes pasar una captura clara.',
  'mate-patterns':'Busca primero los jaques. La dama en b7 da mate porque el rey blanco protege la casilla y el rey negro no tiene escapatoria.',
  'material-count':'La dama está en la misma columna que tu torre. Antes de capturarla, calcula si el rey rival puede recuperar la torre.',
  'candidateMoves':'No elijas la primera jugada que parece activa. Compara jaques, capturas y amenazas, y calcula la respuesta más fuerte.',
  'mate-corner':'La dama puede dar mate en b7: está protegida por tu rey y el rey rival no tiene casillas de escape.',
  'queen-file':'La dama negra está expuesta en la columna d. Calcula la respuesta rival antes de capturarla.',
  'bishop-file':'El alfil de d2 está en la columna de tu torre. Comprueba que la captura no deja tu rey en peligro.',
  'rook-file':'La torre negra está en la columna abierta. Captúrala y comprueba si existe una respuesta táctica.'
 };
 if(reasons[id])return reasons[id];
 const prompt=expected?.prompt;
 if(prompt)return 'La idea de este ejercicio es: '+prompt+' La jugada elegida no cumple ese objetivo. Antes de mover, revisa jaques, capturas y amenazas.';
 return 'La jugada no cumple el objetivo de la posición. Antes de mover, comprueba qué amenaza el rival, qué piezas están indefensas y si existe una captura o jaque mejor.';
}
function sequenceError(message,reason){
 if(typeof game!=='undefined'&&game)game.undo();
 lastMove=null;selected=null;legalTargets=[];firstTry=false;attempts++;data.attempts++;data.streak=0;
 save();renderBoard();
 const feedback=document.getElementById('feedback');if(feedback)feedback.textContent=message;
 if(reason)showWrongMoveModal(reason);
}
window.validateTask=function(move){
 const task=modeTask,kind=task?.kind,item=task?.item;
 if(task?.openingCoach){openingCoachAfterMove(move,task);return}
 if(!task||!item||!task.guidedSequence){
  const expected=task?.item?.uci,played=move.from+move.to+(move.promotion||'');
  originalValidateTask(move);
  if(taskDone&&item&&kind)recordLearningSuccess(kind,item);
  else if(expected&&played!==expected)showWrongMoveModal(explainWrongMove(item,null));
  return;
 }
 const steps=task.guidedSequence,index=task.guidedIndex||0,expected=steps[index],played=move.from+move.to+(move.promotion||'');
 if(!expected||expected.side!=='w'){sequenceError('Se ha desajustado la secuencia de práctica. Reinicia la actividad para continuar.','La secuencia de movimientos no está en el paso esperado. Reinicia el ejercicio para recuperar la posición inicial.');return}
 if(played!==expected.uci){sequenceError('La posición se ha restaurado. Revisa la explicación y vuelve a intentarlo.',explainWrongMove(item,expected));return}
 task.guidedIndex=index+1;
 attempts++;data.attempts++;data.correct++;
 while(task.guidedIndex<steps.length&&steps[task.guidedIndex].side==='b'){
  const answer=steps[task.guidedIndex].uci;
  let reply=null;
  try{reply=game.move({from:answer.slice(0,2),to:answer.slice(2,4),promotion:answer.length>4?answer[4]:'q'})}catch(error){reply=null}
  if(!reply){task.guidedIndex=index;console.error('+MATE: respuesta de secuencia ilegal',item.id,answer,game.fen());sequenceError('No se pudo ejecutar la respuesta prevista del rival. Reinicia esta práctica.','La respuesta automática del rival no era legal en esta posición. Reinicia el ejercicio; no se ha registrado como error tuyo.');return}
  lastMove={from:reply.from,to:reply.to};task.guidedIndex++;
 }
 if(task.guidedIndex>=steps.length){
  const originalUci=item.uci;item.uci=expected.uci;
  originalValidateTask(move);
  item.uci=originalUci;
  if(taskDone&&item&&kind)recordLearningSuccess(kind,item);
  return;
 }
 save();renderBoard();
 const nextNumber=steps.slice(0,task.guidedIndex).filter(step=>step.side==='w').length+1;
 const nextStep=steps[task.guidedIndex],taskText=document.getElementById('taskText');
 if(taskText)taskText.textContent='PASO '+nextNumber+' · '+(nextStep?.prompt||'Analiza la nueva posición y elige una continuación segura.')+'\n\nEl rival ha respondido. Calcula antes de mover.';
 const feedback=document.getElementById('feedback');
 if(feedback)feedback.textContent='Buena decisión. El rival ha respondido; vuelve a calcular antes de mover.';
};

const originalRenderAuthState=window.renderAuthState;
if(originalRenderAuthState)window.renderAuthState=function(user){originalRenderAuthState(user);cloudLoadFor='';cloudLearning=null;if(user)loadCloudLearning();else{cloudLearning=null;renderCompetencyPanel()}};
window.openLearningLesson=openLearningLesson;window.closeLearningLesson=closeLearningLesson;window.renderLessons=renderLessons;window.renderPuzzles=renderPuzzles;window.renderWeekly=renderWeekly;
document.addEventListener('DOMContentLoaded',()=>{ensureLearningModal();renderCompetencyPanel()});
window.addEventListener('load',()=>{ensureLearningModal();renderLessons();renderPuzzles();if(currentAuthUser)loadCloudLearning()});
})();