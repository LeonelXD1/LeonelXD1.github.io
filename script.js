/* --- LÓGICA DE LAS VENTANAS MODALES --- */

function abrirModal(id) {
    // Busca el elemento por su ID y cambia su estilo para mostrarlo
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = "flex";
    }
}

function cerrarModal(id) {
    // Oculta el modal nuevamente
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = "none";
    }
}

// Cierra el modal si el usuario hace clic fuera de la tarjeta blanca (en el fondo oscuro)
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }
}