// Cada fila: pregunta, respuesta correcta, y tres incorrectas
const Q=[
["¿Quién escribió la letra de «Noche de paz»?","Joseph Mohr","Franz Schubert","Johannes Brahms","Martín Lutero"],
["¿Quién compuso la música de «Noche de paz»?","Franz Xaver Gruber","Joseph Haydn","Robert Schumann","Félix Mendelssohn"],
["¿En qué año se cantó por primera vez «Noche de paz»?","1818","1745","1871","1902"],
["¿En qué pueblo austriaco se estrenó «Noche de paz»?","Oberndorf","Hallstatt","Innsbruck","Graz"],
["¿En qué año se publicó «Cuento de Navidad» de Dickens?","1843","1812","1870","1901"],
["¿En qué ciudad se estrenó el ballet «El cascanueces»?","San Petersburgo","Moscú","Viena","París"],
["¿Quién escribió el cuento original en que se basa «El cascanueces»?","E. T. A. Hoffmann","Hans Christian Andersen","Charles Perrault","León Tolstói"],
["¿Qué instrumento suena en la «Danza del Hada de Azúcar»?","La celesta","El arpa","El clavecín","El xilófono"],
["¿Quién creó al reno Rodolfo en 1939?","Robert L. May","Dr. Seuss","Walt Disney","Charles Schulz"],
["¿Para qué tienda se creó el cuento de Rodolfo?","Montgomery Ward","Macy's","Sears","Harrods"],
["¿Qué significan los nombres de los renos Donner y Blitzen?","Trueno y relámpago","Viento y lluvia","Fuego y hielo","Sol y luna"],
["¿Quién encargó la primera tarjeta de Navidad comercial, en 1843?","Henry Cole","Charles Dickens","Lewis Carroll","Thomas Edison"],
["¿Qué artista pintó al Papá Noel de Coca-Cola desde 1931?","Haddon Sundblom","Norman Rockwell","Andy Warhol","Thomas Nast"],
["¿En qué pueblo italiano hizo San Francisco el nacimiento de 1223?","Greccio","Asís","Siena","Perugia"],
["¿Qué papa inició la tradición del árbol en la Plaza de San Pedro?","Juan Pablo II","Pablo VI","Juan XXIII","Benedicto XVI"],
["¿Quién compuso «White Christmas»?","Irving Berlin","Cole Porter","George Gershwin","Bing Crosby"],
["¿Quién compuso «Jingle Bells»?","James Lord Pierpont","Stephen Foster","Irving Berlin","John Philip Sousa"],
["¿Quién compuso «El burrito sabanero»?","Hugo Blanco","Simón Díaz","José Feliciano","Juan Luis Guerra"],
["¿De qué país es «El burrito sabanero»?","Venezuela","Colombia","México","Puerto Rico"],
["¿Dónde nació José Feliciano, autor de «Feliz Navidad»?","Puerto Rico","Cuba","República Dominicana","Panamá"],
["¿Quién puso en 1882 las primeras luces eléctricas en un árbol de Navidad?","Edward H. Johnson","Nikola Tesla","Alexander Graham Bell","George Westinghouse"],
["¿Cuántos son los «Yule Lads», los duendes navideños de Islandia?","13","7","9","24"],
["¿Cómo se llama la ogra madre de los duendes navideños islandeses?","Grýla","Befana","Freya","Baba Yagá"],
["¿Qué animal gigante de Islandia se come a quien no estrena ropa en Navidad?","Un gato","Un lobo","Un oso","Un cuervo"],
["¿Cómo se llama la nieta de Ded Moroz, el Papá Noel ruso?","Snegúrochka","Matrioshka","Vasilisa","Anastasia"],
["¿Qué día celebra la Navidad la Iglesia ortodoxa etíope?","7 de enero","25 de diciembre","13 de enero","19 de diciembre"],
["¿Cómo se llama la Navidad en Etiopía?","Ganna","Kwanzaa","Timkat","Meskel"],
["¿Cómo se llama el tronco catalán al que los niños golpean para que dé regalos?","Tió de Nadal","Olentzero","Caganer","Apalpador"],
["¿A qué país pertenece la Isla de Navidad del océano Índico?","Australia","Indonesia","Reino Unido","India"],
["¿En qué país está el atolón Kiritimati, cuyo nombre significa «Navidad»?","Kiribati","Fiyi","Samoa","Tonga"],
["¿En qué año fue la famosa tregua de Navidad de la Primera Guerra Mundial?","1914","1916","1917","1918"],
["¿Qué misión espacial orbitó la Luna en la Nochebuena de 1968?","Apolo 8","Apolo 11","Apolo 13","Gemini 7"],
["¿En qué catedral se guardan las supuestas reliquias de los Reyes Magos?","Colonia","Notre Dame","Sevilla","Milán"],
["¿Qué evangelio cuenta la visita de los Reyes Magos?","Mateo","Marcos","Lucas","Juan"],
["¿Qué evangelio cuenta la visita de los pastores al Niño Jesús?","Lucas","Mateo","Marcos","Juan"],
["¿Cuál es el nombre náhuatl de la flor de Pascua?","Cuetlaxóchitl","Cempasúchil","Ahuehuete","Xoloitzcuintle"],
["¿En qué ciudad italiana están las reliquias de San Nicolás desde 1087?","Bari","Roma","Venecia","Nápoles"],
["¿En qué ciudad alemana está el mercado navideño Striezelmarkt?","Dresde","Múnich","Núremberg","Hamburgo"],
["¿En qué ciudad mexicana se celebra la Noche de Rábanos?","Oaxaca","Puebla","Guadalajara","Mérida"],
["¿En qué país se celebran las Parrandas de Remedios?","Cuba","Venezuela","Colombia","Honduras"],
["¿Quién dirigió la película «¡Qué bello es vivir!», de 1946?","Frank Capra","Alfred Hitchcock","John Ford","Billy Wilder"],
["¿Cómo se llama el ángel de «¡Qué bello es vivir!»?","Clarence","George","Gabriel","Harry"],
["¿En qué año se publicó el libro original del Grinch?","1957","1939","1966","1974"],
["¿En qué ciudad se estrenó «El Mesías» de Händel?","Dublín","Londres","Berlín","Viena"],
["¿De qué ciudad italiana es típico el pandoro?","Verona","Milán","Turín","Bolonia"],
["¿De qué material es la cabra gigante navideña de Gävle, en Suecia?","Paja","Hielo","Madera","Piedra"],
["¿Qué emperador fue coronado el 25 de diciembre del año 800?","Carlomagno","Napoleón","Justiniano","Constantino"],
["¿Qué río cruzó George Washington la noche del 25 de diciembre de 1776?","El Delaware","El Misisipi","El Hudson","El Potomac"],
["¿Qué día se celebra Santa Lucía, la fiesta de la luz en Suecia?","13 de diciembre","6 de diciembre","21 de diciembre","24 de diciembre"],
["¿Qué grupo grabó «Do They Know It's Christmas?» en 1984?","Band Aid","Wham!","Queen","The Pogues"]
];
const META=4,VIDAS=2,$=i=>document.getElementById(i);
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
