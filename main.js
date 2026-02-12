// Función para abrir cada práctica
function abrirPractica(nombreCarpeta) {
    // Redirige a la carpeta correspondiente
    window.location.href = `./${nombreCarpeta}/index.html`;
}

// Efecto de hover adicional (opcional)
document.addEventListener('DOMContentLoaded', () => {
    const tarjetas = document.querySelectorAll('.tarjeta-practica');
    
    tarjetas.forEach(tarjeta => {
        tarjeta.addEventListener('mouseenter', () => {
            tarjeta.style.background = 'linear-gradient(145deg, #ffffff, #f0f0f0)';
        });
        
        tarjeta.addEventListener('mouseleave', () => {
            tarjeta.style.background = 'white';
        });
    });
});