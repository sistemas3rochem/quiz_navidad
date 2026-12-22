// Cada fila: pregunta, respuesta correcta, y dos incorrectas
const Q=[
["¿De qué color es la nariz de Rodolfo?","Roja","Azul","Verde"],
["¿Qué animal es Rodolfo?","Un reno","Un gato","Un pez"],
["¿Qué hace la nariz de Rodolfo?","Brilla","Canta","Salta"],
["¿A quién ayuda Rodolfo?","A Papá Noel","A un pirata","A un dragón"],
["¿Qué jala Rodolfo?","El trineo","Un barco","Un tren"],
["¿Qué tiene Rodolfo en la cabeza?","Cuernos","Una corona","Una flor"],
["¿Cuántas patas tiene Rodolfo?","4","2","8"],
["¿De qué color es el traje de Papá Noel?","Rojo","Morado","Celeste"],
["¿De qué color es la barba de Papá Noel?","Blanca","Verde","Rosada"],
["¿Qué trae Papá Noel?","Regalos","Tareas","Zapatos viejos"],
["¿Cómo se ríe Papá Noel?","¡Jo, jo, jo!","¡Miau, miau!","¡Cua, cua!"],
["¿En qué viaja Papá Noel?","En trineo","En bicicleta","En patines"],
["¿Dónde lleva los regalos Papá Noel?","En un saco","En una olla","En un zapato"],
["¿Por dónde entra Papá Noel?","Por la chimenea","Por la ducha","Por el caño"],
["¿Qué se pone Papá Noel en la cabeza?","Un gorro","Una olla","Un plátano"],
["¿Quiénes ayudan a Papá Noel?","Los duendes","Los tiburones","Los piratas"],
["¿Qué hacen los duendes?","Juguetes","Tareas","Zapatos"],
["¿Qué le escribimos a Papá Noel?","Una carta","Un examen","Una receta"],
["¿De qué color es el árbol de Navidad?","Verde","Morado","Celeste"],
["¿Qué va en la punta del árbol?","Una estrella","Un zapato","Una pelota"],
["¿Qué ponemos debajo del árbol?","Regalos","Piedras","Platos"],
["¿Qué le colgamos al árbol?","Bolitas de colores","Medias sucias","Cucharas"],
["¿Qué brilla en el árbol de noche?","Las lucecitas","Las hojas","La maceta"],
["¿En qué mes es Navidad?","Diciembre","Marzo","Agosto"],
["¿Quién nació en Navidad?","El Niño Jesús","Papá Noel","Rodolfo"],
["¿Cómo se llama la mamá de Jesús?","María","Rosa","Lola"],
["¿Cómo se llama el papá de Jesús en el nacimiento?","José","Pepito","Carlos"],
["¿Cuántos son los Reyes Magos?","3","1","10"],
["¿En qué animal van los Reyes Magos?","En camello","En pato","En ballena"],
["¿Qué comemos en Navidad con chocolate caliente?","Panetón","Ceviche","Sopa"],
["¿Cómo es el chocolate caliente?","Calentito y dulce","Frío y salado","Verde y picante"],
["¿Qué nos damos a la medianoche en Navidad?","Abrazos","Empujones","Tareas"],
["¿Qué decimos en Navidad?","¡Feliz Navidad!","¡Feliz cumpleaños!","¡Buenos días!"],
["¿Qué cantamos en Navidad?","Villancicos","El abecedario","El himno"],
["¿Cómo suena la campana?","Din, don","Guau, guau","Muu, muu"],
["¿Qué rompemos para que caigan dulces?","Una piñata","Un vaso","Una ventana"],
["¿De qué está hecho un muñeco de nieve?","De nieve","De arena","De pan"],
["¿Qué nariz tiene el muñeco de nieve?","Una zanahoria","Un limón","Una uva"],
["¿Cómo es la nieve?","Fría","Caliente","Picante"],
["¿De qué color es la nieve?","Blanca","Negra","Roja"],
["¿Cómo se llama el muñeco de nieve de Frozen?","Olaf","Simba","Nemo"],
["¿Qué hace Elsa con sus manos?","Hielo","Pizza","Fuego"],
["¿Cómo se llama la hermana de Elsa?","Anna","Dora","Peppa"],
["¿Qué le gusta dar a Olaf?","Abrazos","Patadas","Sustos"],
["¿Qué animal es Mickey?","Un ratón","Un león","Un pez"],
["¿Quién es la novia de Mickey?","Minnie","Elsa","Dora"],
["¿Qué animal es el pato Donald?","Un pato","Un perro","Una vaca"],
["¿Qué animal es Pluto?","Un perro","Un gato","Un pollito"],
["¿De qué color es el Grinch?","Verde","Rojo","Azul"],
["¿Qué quería robarse el Grinch?","La Navidad","El sol","Una vaca"]
];
const META=4,$=i=>document.getElementById(i);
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
 const won=s.view==='win';
 $('app').classList.toggle('won',s.hits>=META);
 document.querySelectorAll('.ball').forEach((b,i)=>b.classList.toggle('lit',i<s.hits));
 $('quiz').hidden=won;$('win').hidden=!won;
 if(won){$('sum').textContent=`Acertaste ${META} de ${s.n} preguntas. ¡Feliz Navidad!`;if(focus)$('wt').focus();return}
 const good=Q[s.i][1],done=s.pick!==null;
 $('count').textContent=`Aciertos: ${s.hits} de ${META}`;
 $('q').textContent=Q[s.i][0];
 $('opts').replaceChildren(...s.opts.map(o=>{
  const b=document.createElement('button');b.textContent=o;b.disabled=done;
  if(done&&o===good)b.className='ok';else if(done&&o===s.pick)b.className='bad';
  b.onclick=()=>{if(s.pick!==null)return;s.pick=o;if(o===good)s.hits++;draw();$('next').focus()};return b}));
 $('msg').textContent=!done?'':s.pick===good?'¡Correcto! Se encendió una esfera.':`Casi. La respuesta era: ${good}.`;
 $('next').hidden=!done;$('next').textContent=s.hits>=META?'Abrir mi regalo':'Siguiente';
 if(focus)$('q').focus();
}
function fresh(){s={deck:s?s.deck:mix(Q.keys()),hits:0,n:0,view:'quiz'};ask()}
$('next').onclick=()=>{if(s.hits>=META)s.view='win';else ask();draw(true)};
$('again').onclick=()=>{fresh();draw(true)};
fresh();
draw();
