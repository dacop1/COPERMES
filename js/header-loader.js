/**
 * News & Views - Carga la cabecera común en todas las páginas.
 */
(function () {
    const script = document.currentScript;
    const RAIZ = window.RAIZ_SITIO || new URL('../', script ? script.src : window.location.href).href;
    const PAGINA_ACTUAL = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const NAVEGACION = [
        { archivo: 'index.html', texto: 'Inicio' },
        { archivo: 'noticias.html', texto: 'Noticias' },
        { archivo: 'reflexiones.html', texto: 'Reflexiones' }
    ];

    function obtenerPaginaActiva() {
        if (window.location.pathname.includes('/articulos-') || PAGINA_ACTUAL.startsWith('articulo-')) {
            return 'reflexiones.html';
        }
        return NAVEGACION.some(item => item.archivo === PAGINA_ACTUAL) ? PAGINA_ACTUAL : 'index.html';
    }

    function prepararCabecera(cabecera) {
        const activa = obtenerPaginaActiva();
        cabecera.querySelectorAll('a[data-pagina]').forEach(enlace => {
            const archivo = enlace.dataset.pagina;
            enlace.setAttribute('href', new URL(archivo, RAIZ).href);
            if (archivo === activa) {
                enlace.classList.add('activo');
                enlace.setAttribute('aria-current', 'page');
            }
        });
        return cabecera;
    }

    function crearCabeceraFallback() {
        const cabecera = document.createElement('header');
        cabecera.className = 'cabecera-principal';
        cabecera.innerHTML = `
            <div class="contenedor">
                <div class="identidad-sitio">
                    <h1 class="titulo-sitio">News <em>&</em> Views</h1>
                </div>
                <nav class="navegacion-principal" aria-label="Navegación principal">
                    <ul class="lista-navegacion"></ul>
                </nav>
                <div class="acciones-header">
                    <button class="boton-tema" id="toggle-tema" type="button" aria-label="Cambiar tema" aria-pressed="false" title="Cambiar entre modo claro y oscuro">
                        <i class="bi bi-sun-fill icono-sol" aria-hidden="true"></i>
                        <i class="bi bi-moon-fill icono-luna" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        `;
        const lista = cabecera.querySelector('.lista-navegacion');
        NAVEGACION.forEach(item => {
            const li = document.createElement('li');
            const enlace = document.createElement('a');
            enlace.className = 'enlace-navegacion';
            enlace.dataset.pagina = item.archivo;
            enlace.textContent = item.texto;
            enlace.href = new URL(item.archivo, RAIZ).href;
            li.appendChild(enlace);
            lista.appendChild(li);
        });
        return prepararCabecera(cabecera);
    }

    async function cargarCabecera() {
        const contenedor = document.querySelector('.cabecera-placeholder');
        if (!contenedor) return;

        try {
            const respuesta = await fetch(new URL('partials/header.html', RAIZ));
            if (!respuesta.ok) {
                throw new Error(`Error cargando cabecera: ${respuesta.status}`);
            }
            const plantilla = document.createElement('template');
            plantilla.innerHTML = (await respuesta.text()).trim();
            const cabecera = plantilla.content.querySelector('header');
            if (!cabecera) {
                throw new Error('La cabecera parcial no contiene un elemento header');
            }
            contenedor.replaceWith(prepararCabecera(cabecera));
        } catch (error) {
            console.error('[Cabecera] Error:', error);
            contenedor.replaceWith(crearCabeceraFallback());
        }

        if (window.Tema && window.Tema.sincronizarBoton) {
            window.Tema.sincronizarBoton();
        }
        window.dispatchEvent(new Event('cabecera-cargada'));
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', cargarCabecera);
    } else {
        cargarCabecera();
    }

    window.HeaderLoader = { cargarCabecera };
})();
