const cajaTiempo = document.getElementById('tiempoInput');
const textoContador = document.getElementById('contador');
const botonIniciar = document.getElementById('botonIniciar');
const botonPausar = document.getElementById('botonPausar');
const botonReset = document.getElementById('botonReset');

let tiempoTotal = 0;
let tiempoRestante = 0;
let temporizador = null;
let estaCorriendo = false;

function mostrarTiempo() {
  const minutos = Math.floor(tiempoRestante / 60);
  const segundos = tiempoRestante % 60;
  textoContador.textContent = `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
}

function prepararTiempo() {
  const valorDelInput = Number(cajaTiempo.value);

  if (Number.isNaN(valorDelInput) || valorDelInput <= 0) {
    alert('Ingresá un número mayor que cero');
    return false;
  }

  tiempoTotal = valorDelInput;
  tiempoRestante = valorDelInput;
  mostrarTiempo();
  return true;
}

function iniciarContador() {
  if (estaCorriendo) {
    return;
  }

  if (!prepararTiempo()) {
    return;
  }

  estaCorriendo = true;

  temporizador = setInterval(function () {
    tiempoRestante = tiempoRestante - 1;
    mostrarTiempo();

    if (tiempoRestante <= 0) {
      clearInterval(temporizador);
      estaCorriendo = false;
      textoContador.textContent = '00:00';
      alert('Se terminó el tiempo');
    }
  }, 1000);
}

function pausarContador() {
  if (!estaCorriendo) {
    return;
  }

  clearInterval(temporizador);
  estaCorriendo = false;
}

function resetContador() {
  clearInterval(temporizador);
  estaCorriendo = false;
  tiempoRestante = tiempoTotal;
  mostrarTiempo();
}

botonIniciar.addEventListener('click', iniciarContador);
botonPausar.addEventListener('click', pausarContador);
botonReset.addEventListener('click', resetContador);

prepararTiempo();
