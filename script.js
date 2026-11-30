// Actualiza los ejemplos y su código al modificar los controles.
const $ = id => document.getElementById(id);
$('color').addEventListener('input', e => {
  const fondo = `linear-gradient(135deg, ${e.target.value}, #14b8a6)`;
  $('degradado').style.background = fondo;
  $('codigoColor').textContent = `.degradado {\n  background: ${fondo};\n  box-shadow: 0 8px 20px #0003;\n}`;
});
$('radio').addEventListener('input', e => {
  const valor = e.target.value;
  $('valorRadio').textContent = valor;
  $('redondeado').style.borderRadius = `${valor}px`;
  $('codigoRadio').textContent = `.redondeado {\n  border-radius: ${valor}px;\n}`;
});
$('giro').addEventListener('input', e => {
  const valor = e.target.value;
  $('valorGiro').textContent = valor;
  $('transformado').style.transform = `rotate(${valor}deg)`;
  $('codigoGiro').textContent = `.transformado {\n  transform: rotate(${valor}deg);\n}`;
});
let pausada = matchMedia('(prefers-reduced-motion: reduce)').matches;
function actualizarPausa() {
  $('pelota').style.animationPlayState = pausada ? 'paused' : 'running';
  $('pausa').textContent = pausada ? 'Reanudar animación' : 'Pausar animación';
  $('pausa').setAttribute('aria-pressed', pausada);
}
actualizarPausa();
$('pausa').addEventListener('click', () => { pausada = !pausada; actualizarPausa(); });
$('columnas').addEventListener('click', () => {
  const movil = $('rejilla').classList.toggle('movil');
  $('columnas').textContent = movil ? 'Restaurar distribución' : 'Simular móvil';
  $('columnas').setAttribute('aria-pressed', movil);
});
