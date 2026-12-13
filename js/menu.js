// Menú desplegable para celulares
document.addEventListener('DOMContentLoaded', function () {
    var boton = document.getElementById('menu-btn');
    var menu = document.getElementById('mobile-menu');
    if (!boton || !menu) return;

    function cerrar() {
        menu.classList.add('hidden');
        boton.setAttribute('aria-expanded', 'false');
        boton.setAttribute('aria-label', 'Abrir menú');
        document.getElementById('icono-abrir').classList.remove('hidden');
        document.getElementById('icono-cerrar').classList.add('hidden');
    }

    boton.addEventListener('click', function () {
        var abierto = !menu.classList.toggle('hidden');
        boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
        boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
        document.getElementById('icono-abrir').classList.toggle('hidden', abierto);
        document.getElementById('icono-cerrar').classList.toggle('hidden', !abierto);
    });

    // Cerrar el menú al tocar un enlace
    menu.querySelectorAll('a').forEach(function (enlace) {
        enlace.addEventListener('click', cerrar);
    });
});
