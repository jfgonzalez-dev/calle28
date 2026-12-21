(() => {
    const botonMenu = document.querySelector('.burguer');
    const menu = document.getElementById('menu-navegacion');
    if (!botonMenu || !menu) return;

    const botonCerrar = menu.querySelector('.cerrar');

    function abrirMenu() {
        menu.hidden = false;
        botonMenu.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-abierto');
        botonCerrar.focus();
    }

    function cerrarMenu() {
        menu.hidden = true;
        botonMenu.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-abierto');
        botonMenu.focus();
    }

    botonMenu.addEventListener('click', abrirMenu);
    botonCerrar.addEventListener('click', cerrarMenu);

    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape' && !menu.hidden) cerrarMenu();
    });
})();