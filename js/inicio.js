/**
 * News & Views - Arranque
 * Se carga en el <head> para fijar el tema antes de pintar y calcular la raíz del sitio.
 */
(function () {
    const script = document.currentScript;
    window.RAIZ_SITIO = new URL('../', script ? script.src : window.location.href).href;

    const CLAVE_TEMA = 'newsviews-tema';
    const mediaOscuro = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    let temaActual = 'light';
    let temaExplicito = false;

    function obtenerTemaGuardado() {
        try {
            return localStorage.getItem(CLAVE_TEMA);
        } catch (error) {
            return null;
        }
    }

    function guardarTema(tema) {
        try {
            localStorage.setItem(CLAVE_TEMA, tema);
        } catch (error) {
            console.warn('[Tema] No se pudo guardar en localStorage:', error);
        }
    }

    function sincronizarBotones() {
        const oscuro = temaActual === 'dark';
        document.querySelectorAll('#toggle-tema, .boton-tema').forEach((boton) => {
            boton.setAttribute('aria-pressed', String(oscuro));
            boton.setAttribute('title', oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
        });
    }

    function aplicarTema(tema) {
        temaActual = tema === 'dark' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', temaActual);
        sincronizarBotones();
    }

    function alternarTema() {
        aplicarTema(temaActual === 'dark' ? 'light' : 'dark');
        temaExplicito = true;
        guardarTema(temaActual);
    }

    const temaGuardado = obtenerTemaGuardado();
    if (temaGuardado === 'light' || temaGuardado === 'dark') {
        temaExplicito = true;
        aplicarTema(temaGuardado);
    } else {
        aplicarTema(mediaOscuro && mediaOscuro.matches ? 'dark' : 'light');
    }

    if (mediaOscuro) {
        const alCambiarSistema = (evento) => {
            if (!temaExplicito) {
                aplicarTema(evento.matches ? 'dark' : 'light');
            }
        };
        if (mediaOscuro.addEventListener) {
            mediaOscuro.addEventListener('change', alCambiarSistema);
        } else if (mediaOscuro.addListener) {
            mediaOscuro.addListener(alCambiarSistema);
        }
    }

    document.addEventListener('click', (evento) => {
        if (!(evento.target instanceof Element)) return;
        const boton = evento.target.closest('#toggle-tema, .boton-tema');
        if (!boton) return;
        alternarTema();
        if (navigator.vibrate) {
            navigator.vibrate(10);
        }
    });

    window.Tema = {
        sincronizarBoton: sincronizarBotones
    };
})();
