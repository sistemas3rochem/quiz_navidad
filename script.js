// Cada fila: pregunta, respuesta correcta, y tres incorrectas
const Q=[
["¿Cuántos renos tiran del trineo de Papá Noel, contando a Rodolfo?","9","6","8","12"],
["¿De qué color es la nariz de Rodolfo?","Roja","Azul","Verde","Dorada"],
["¿Qué regalos llevaron los Reyes Magos?","Oro, incienso y mirra","Oro, plata y bronce","Miel, pan y vino","Seda, perlas y especias"],
["¿De qué país es originaria la flor de Pascua?","México","España","Italia","Holanda"],
["¿En qué ciudad nació el panetón?","Milán","París","Lima","Madrid"],
["¿Quién organizó el primer nacimiento viviente, en 1223?","San Francisco de Asís","San Nicolás","San Agustín","Marco Polo"],
["¿En qué idioma se escribió originalmente «Noche de paz»?","Alemán","Inglés","Latín","Francés"],
["¿Qué día se celebra la llegada de los Reyes Magos?","6 de enero","1 de enero","28 de diciembre","31 de diciembre"],
["¿Quién escribió «Cuento de Navidad», la historia de Scrooge?","Charles Dickens","Mark Twain","Julio Verne","Oscar Wilde"],
["¿Quién compuso el ballet «El cascanueces»?","Chaikovski","Mozart","Beethoven","Vivaldi"],
["Según la Biblia, ¿en qué ciudad nació Jesús?","Belén","Nazaret","Jerusalén","Jericó"],
["San Nicolás fue obispo de Myra. ¿En qué país actual queda?","Turquía","Finlandia","Rusia","Alemania"],
["¿En qué ciudad se hace la feria Santurantikuy cada 24 de diciembre?","Cusco","Arequipa","Quito","La Paz"],
["¿En qué estación cae la Navidad en Australia?","Verano","Invierno","Otoño","Primavera"],
["¿En qué país está Rovaniemi, el pueblo de Papá Noel?","Finlandia","Canadá","Islandia","Suiza"],
["¿Cuántas puntas suele tener un copo de nieve?","6","4","5","10"],
["¿Bajo qué planta es tradición darse un beso en Navidad?","Muérdago","Acebo","Laurel","Romero"],
["¿Quién creó al Grinch?","Dr. Seuss","Walt Disney","Roald Dahl","Tim Burton"],
["¿Cuál de estos no es un Rey Mago?","Nicolás","Melchor","Gaspar","Baltasar"],
["¿Qué país regala cada año un árbol de Navidad a Londres?","Noruega","Alemania","Canadá","Dinamarca"],
["¿Cuántas uvas se comen en la medianoche de Año Nuevo?","12","7","10","24"],
["¿Cuántos domingos tiene el Adviento?","4","3","5","6"],
["¿Qué ángel le anunció a María que tendría a Jesús?","Gabriel","Miguel","Rafael","Uriel"],
["¿Cómo se llama la noche del 24 de diciembre?","Nochebuena","Nochevieja","Noche de Reyes","Noche de San Juan"],
["¿Por dónde entra Papá Noel a las casas, según la tradición?","Por la chimenea","Por la ventana","Por el balcón","Por el sótano"],
["¿Dónde vive Papá Noel, según la tradición popular?","En el Polo Norte","En el Polo Sur","En los Alpes","En el Himalaya"],
["¿Qué animales acompañan a Jesús en el pesebre tradicional?","El buey y la mula","El perro y el gato","El caballo y el gallo","El camello y la cabra"],
["¿Cómo se llamaba el esposo de María?","José","Pedro","Juan","Zacarías"],
["¿Qué guio a los Reyes Magos hasta Jesús?","Una estrella","La luna","Un mapa","Un río"],
["¿Cómo se llama la bruja que reparte regalos en Italia?","La Befana","La Strega","La Mamma","La Colombina"],
["¿Cómo se dice «Feliz Navidad» en inglés?","Merry Christmas","Happy Birthday","Happy New Year","Good Night"],
["¿Cómo se dice «Feliz Navidad» en francés?","Joyeux Noël","Bonne nuit","Bon voyage","Bonne année"],
["¿Cómo se dice «Feliz Navidad» en italiano?","Buon Natale","Buongiorno","Buon viaggio","Buona notte"],
["¿Qué sabor tienen los bastones de caramelo clásicos?","Menta","Limón","Uva","Naranja"],
["¿Qué bebida caliente es típica de la Nochebuena en el Perú?","Chocolate caliente","Té verde","Mate de coca","Café helado"],
["¿Qué reciben los niños que se portan mal, según la tradición?","Carbón","Piedras","Cebollas","Arena"],
["¿Con qué se hace la nariz de un muñeco de nieve?","Con una zanahoria","Con un botón","Con una papa","Con una nuez"],
["¿Cómo se llama el muñeco de nieve de «Frozen»?","Olaf","Sven","Kristoff","Hans"],
["¿Cómo se llama el niño de «Mi pobre angelito»?","Kevin","Marv","Harry","Buzz"],
["¿En qué ciudad se pierde Kevin en «Mi pobre angelito 2»?","Nueva York","Chicago","Miami","París"],
["¿Qué día es el Día de los Santos Inocentes en el Perú?","28 de diciembre","26 de diciembre","30 de diciembre","2 de enero"],
["¿Qué se celebra el 25 de diciembre?","El nacimiento de Jesús","La llegada de los Reyes Magos","El bautismo de Jesús","La resurrección de Jesús"],
["¿Cómo se llama la misa de la medianoche del 24 de diciembre?","Misa de Gallo","Misa de Ramos","Misa de Ceniza","Misa de Gloria"],
["¿De qué país son típicas las posadas navideñas con piñatas?","México","Argentina","Chile","Uruguay"],
["¿Quién es el enemigo del Cascanueces en el ballet?","El Rey de los Ratones","El Rey de los Lobos","La Reina de Hielo","El Gigante de Piedra"],
["¿En qué ciudad está el árbol del Rockefeller Center?","Nueva York","Londres","Los Ángeles","Toronto"],
["¿De qué color es el Grinch?","Verde","Azul","Morado","Rojo"],
["¿Qué se suele poner en la punta del árbol de Navidad?","Una estrella","Una campana","Una bota","Una vela"],
["¿De qué país es el postre «bûche de Noël», o tronco de Navidad?","Francia","Alemania","Portugal","Grecia"],
["¿Qué comida rápida es popular en Navidad en Japón?","Pollo frito","Pizza","Tacos","Hot dogs"]
];
const META=10,VIDAS=3,$=i=>document.getElementById(i);
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let s;

$('layers').innerHTML=[[300,440,178],[205,345,142],[110,245,104],[45,150,66]].map(([t,b,w])=>{
 const l=200-w,r=200+w,p=`M200 ${t}Q${200+w*.35} ${b-45} ${r} ${b-12}Q${200+w*.75} ${b+14} ${200+w*.5} ${b}Q${200+w*.25} ${b+20} 200 ${b+4}Q${200-w*.25} ${b+20} ${200-w*.5} ${b}Q${200-w*.75} ${b+14} ${l} ${b-12}Q${200-w*.35} ${b-45} 200 ${t}Z`;
 return `<path d="${p}" fill="#17754d"/><path d="M200 ${t}Q${200+w*.35} ${b-45} ${r} ${b-12}Q${200+w*.75} ${b+14} ${200+w*.5} ${b}Q${200+w*.3} ${b-50} 200 ${t}Z" fill="#0d4e33"/><path d="M200 ${t}Q${200-w*.35} ${b-45} ${l} ${b-12}Q${200-w*.4} ${b-28} 200 ${t}Z" fill="#fff8f2"/>`}).join('');
$('balls').innerHTML=[[186,196],[232,290],[142,318],[214,392]].map(([x,y])=>`<g class="ball"><path d="M${x-6} ${y-30}h12v10h-12z" fill="#e5a51d"/><circle cx="${x}" cy="${y}" r="22" fill="#083a25" stroke="#4f9a78" stroke-width="2"/><g class="on"><circle cx="${x}" cy="${y}" r="32" fill="#ffc93c" opacity=".3"/><circle cx="${x}" cy="${y}" r="23" fill="#ffc93c"/><path d="M${x+8} ${y-21}a23 23 0 0 1-22 40a28 28 0 0 0 22-40" fill="#e5941d"/><circle cx="${x-8}" cy="${y-9}" r="5" fill="#fff"/></g></g>`).join('');
$('flakes').innerHTML=Array.from({length:46},(_,i)=>`<circle cx="${i*61.8%100}%" cy="${i*37.3%78}%" r="${1.5+i%4}" fill="#fff" opacity="${.25+i%3*.2}"/>`).join('');
$('bits').innerHTML=Array.from({length:18},(_,i)=>{const a=Math.PI*(1.05+i*.9/17),d=100+i%3*22;return `<rect x="${120+Math.cos(a)*d}" y="${130+Math.sin(a)*d}" width="9" height="14" rx="2" fill="${['#e0384f','#ffc93c','#17754d'][i%3]}" transform="rotate(${i*47} ${120+Math.cos(a)*d} ${130+Math.sin(a)*d})"/>`}).join('');

function ask(){
 if(!s.deck.length)s.deck=mix(Q.keys()).filter(i=>i!==s.i);
 s.i=s.deck.pop();s.opts=mix(Q[s.i].slice(1));s.pick=null;s.n++;
}
function draw(focus){
 const won=s.view==='win',lost=s.view==='lose';
 $('app').classList.toggle('won',s.hits>=META);
 document.querySelectorAll('.ball').forEach((b,i)=>b.classList.toggle('lit',i<s.hits));
 $('quiz').hidden=won||lost;$('lose').hidden=!lost;$('win').hidden=!won;
 if(won){$('sum').textContent=`Acertaste ${META} de ${s.n} preguntas. ¡Feliz Navidad!`;if(focus)$('wt').focus();return}
 if(lost){$('lsum').textContent=`Fallaste ${VIDAS} veces, pero acertaste ${s.hits}. ¡Tú puedes!`;if(focus)$('lt').focus();return}
 const left=VIDAS-s.miss;
 $('lives').innerHTML=Array.from({length:VIDAS},(_,i)=>`<svg viewBox="0 0 26 24" class="${i<left?'':'off'}"><path d="M13 23C-8 9 4-4 13 5C22-4 34 9 13 23Z"/></svg>`).join('');
 $('lives').setAttribute('aria-label',`Vidas: ${left} de ${VIDAS}`);
 const good=Q[s.i][1],done=s.pick!==null;
 $('count').textContent=`Aciertos: ${s.hits} de ${META}`;
 $('q').textContent=Q[s.i][0];
 $('opts').replaceChildren(...s.opts.map(o=>{
  const b=document.createElement('button');b.textContent=o;b.disabled=done;
  if(done&&o===good)b.className='ok';else if(done&&o===s.pick)b.className='bad';
  b.onclick=()=>{if(s.pick!==null)return;s.pick=o;if(o===good)s.hits++;else s.miss++;draw();$('next').focus()};return b}));
 $('msg').textContent=!done?'':s.pick===good?'¡Correcto! Se encendió una esfera.':`Casi. La respuesta era: ${good}.`;
 $('next').hidden=!done;$('next').textContent=s.hits>=META?'Abrir mi regalo':!left?'Continuar':'Siguiente';
 if(focus)$('q').focus();
}
function fresh(){s={deck:s?s.deck:mix(Q.keys()),hits:0,miss:0,n:0,view:'quiz'};ask()}
$('next').onclick=()=>{if(s.hits>=META)s.view='win';else if(s.miss>=VIDAS)s.view='lose';else ask();draw(true)};
$('again').onclick=$('retry').onclick=()=>{fresh();draw(true)};
fresh();
draw();
