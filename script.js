// Obtenemos los elementos de la página por su ID
const corazon = document.getElementById('corazon');
const mensaje = document.getElementById('mensaje');
const cerrarBtn = document.getElementById('cerrarMensaje');

// Función para mostrar el mensaje
function mostrarMensaje() {
    mensaje.style.display = 'block'; // Cambia el estilo a 'block' para hacerlo visible
}

// Función para ocultar el mensaje
function ocultarMensaje() {
    mensaje.style.display = 'none'; // Cambia el estilo a 'none' para ocultarlo
}

// Agregamos "escuchadores" de eventos a los elementos
// Cuando se hace clic en el corazón, se llama a la función mostrarMensaje
corazon.addEventListener('click', mostrarMensaje);

// Cuando se hace clic en el botón de cerrar, se llama a la función ocultarMensaje
cerrarBtn.addEventListener('click', ocultarMensaje);