const $ = id => document.getElementById(id);
const ids=['color','color2','sombra','radio','giro','escala','transicion','velocidad','vista','tema'];
const defaults=Object.fromEntries(ids.map(id=>[id,$(id).value]));
let pausada=matchMedia('(prefers-reduced-motion: reduce)').matches;
function actualizar(){
 const v=Object.fromEntries(ids.map(id=>[id,$(id).value]));
 for(const id of ids){if($('v-'+id)) $('v-'+id).textContent=v[id];}
 const fondo=`linear-gradient(135deg, ${v.color}, ${v.color2})`, sombra=`0 8px ${v.sombra}px #0003`, transform=`rotate(${v.giro}deg) scale(${v.escala})`;
 Object.assign($('degradado').style,{background:fondo,boxShadow:sombra});
 $('redondeado').style.borderRadius=v.radio+'px'; $('transformado').style.transform=transform;
 document.documentElement.style.setProperty('--duracion',v.transicion+'s');
 $('pelota').style.animationDuration=v.velocidad+'s'; $('pelota').style.animationPlayState=pausada?'paused':'running';
 $('pausa').textContent=pausada?'Reanudar animación':'Pausar animación'; $('pausa').setAttribute('aria-pressed',pausada);
 $('rejilla').classList.toggle('c2',v.vista==='2'); $('rejilla').classList.toggle('c4',v.vista==='4');
 document.body.classList.toggle('dark',v.tema==='dark'); document.querySelector('.estado').textContent=v.tema==='dark'?'Tema oscuro':'☀ Light Layer';
 $('codigoColor').textContent=`.degradado {\n  background: ${fondo};\n  box-shadow: ${sombra};\n}`;
 $('codigoRadio').textContent=`.redondeado {\n  border-radius: ${v.radio}px;\n}`;
 $('codigoGiro').textContent=`.transformado {\n  transform: ${transform};\n}`;
 $('codigoHover').textContent=`.efecto {\n  transition: transform ${v.transicion}s, background ${v.transicion}s;\n}\n.efecto:hover, .efecto:focus-visible, .efecto:active {\n  transform: scale(1.15);\n  background: #0f766e;\n}`;
 $('codigoAnim').textContent=`@keyframes salto {\n  from { transform: translateY(0); }\n  to { transform: translateY(-45px); }\n}\n.pelota {\n  animation: salto ${v.velocidad}s infinite alternate ease-in-out;\n  animation-play-state: ${pausada?'paused':'running'};\n}`;
 $('codigoGrid').textContent=`.rejilla {\n  display: grid;\n  grid-template-columns: repeat(${v.vista==='auto'?4:v.vista}, 1fr);\n  gap: 8px;\n}`+(v.vista==='auto'?'\n@media (max-width: 600px) {\n  .rejilla { grid-template-columns: repeat(2, 1fr); }\n}':'');
}
ids.forEach(id=>$(id).addEventListener('input',actualizar));
$('pausa').addEventListener('click',()=>{pausada=!pausada;actualizar()});
$('reset').addEventListener('click',()=>{ids.forEach(id=>$(id).value=defaults[id]);pausada=matchMedia('(prefers-reduced-motion: reduce)').matches;actualizar()});actualizar();