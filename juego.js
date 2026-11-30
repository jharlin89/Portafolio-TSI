const MAX_INTENTOS = 3;
const formulario = document.querySelector('#formulario');
const campo = document.querySelector('#numero');
const botonAdivinar = document.querySelector('#adivinar');
const botonReiniciar = document.querySelector('#reiniciar');
const mensaje = document.querySelector('#mensaje');
const contador = document.querySelector('#restantes');
const historial = document.querySelector('#historial');

let secreto;
let intentos;

function mostrarMensaje(texto, estado = '') {
  mensaje.textContent = texto;
  mensaje.dataset.estado = estado;
}

function actualizarMarcador() {
  contador.textContent = MAX_INTENTOS - intentos.length;
  historial.textContent = intentos.join(' · ') || 'Aún no hay intentos.';
}

function nuevaPartida() {
  secreto = Math.floor(Math.random() * 10) + 1;
  intentos = [];
  formulario.reset();
  campo.disabled = false;
  botonAdivinar.disabled = false;
  campo.removeAttribute('aria-invalid');
  mostrarMensaje('');
  actualizarMarcador();
}

function terminarPartida(texto, estado) {
  mostrarMensaje(texto, estado);
  campo.disabled = true;
  botonAdivinar.disabled = true;
  botonReiniciar.focus();
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  if (botonAdivinar.disabled) return;

  const numero = campo.valueAsNumber;
  if (!Number.isInteger(numero) || numero < 1 || numero > 10) {
    const vacio = campo.value === '' && !campo.validity.badInput;
    campo.setAttribute('aria-invalid', 'true');
    mostrarMensaje(vacio ? 'Debes ingresar un número' : 'Ingresa un número entero del 1 al 10.', 'aviso');
    campo.focus();
    return;
  }

  intentos.push(numero);
  campo.value = '';
  campo.removeAttribute('aria-invalid');
  actualizarMarcador();

  if (numero === secreto) {
    terminarPartida('¡Felicidades! Adivinaste el número secreto.', 'victoria');
  } else if (intentos.length === MAX_INTENTOS) {
    terminarPartida(`Has perdido. El número secreto era ${secreto}.`, 'derrota');
  } else {
    const pista = numero < secreto ? 'mayor' : 'menor';
    mostrarMensaje(`El número secreto es ${pista}.`, 'pista');
    campo.focus();
  }
});

botonReiniciar.addEventListener('click', () => {
  nuevaPartida();
  campo.focus();
});

nuevaPartida();
