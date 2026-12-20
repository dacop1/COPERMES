/**
 * News & Views - Botón de compartir artículos
 * Funcionalidades:
 *  - Menú nativo de compartir (Web Share API) si está disponible
 *  - Panel alternativo con redes sociales, correo y copiar enlace
 */
(function () {
    function copiarConSeleccion(texto) {
        const area = document.createElement('textarea');
        area.value = texto;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        let copiado = false;
        try {
            copiado = document.execCommand('copy');
        } finally {
            area.remove();
        }
        if (!copiado) {
            throw new Error('No se pudo copiar el texto');
        }
    }

    function inicializarCompartir() {
        const seccion = document.querySelector('.articulo-compartir');
        if (!seccion) return;

        const boton = seccion.querySelector('[data-compartir]');
        const panel = seccion.querySelector('.compartir-panel');
        const estado = seccion.querySelector('[data-compartir-estado]');
        if (!boton || !panel) return;

        const url = window.location.href.split('#')[0];
        const metaTitulo = document.querySelector('meta[property="og:title"]');
        const metaDescripcion = document.querySelector('meta[property="og:description"]') ||
            document.querySelector('meta[name="description"]');
        const titulo = (metaTitulo && metaTitulo.content) || document.title;
        const descripcion = (metaDescripcion && metaDescripcion.content) || '';

        const destinos = {
            whatsapp: `https://wa.me/?text=${encodeURIComponent(`${titulo} ${url}`)}`,
            x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(titulo)}&url=${encodeURIComponent(url)}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
            telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(titulo)}`,
            email: `mailto:?subject=${encodeURIComponent(titulo)}&body=${encodeURIComponent(`${descripcion ? descripcion + '\n\n' : ''}${url}`)}`
        };

        seccion.querySelectorAll('[data-red]').forEach((enlace) => {
            const destino = destinos[enlace.dataset.red];
            if (destino) {
                enlace.setAttribute('href', destino);
            }
        });

        let temporizadorEstado = null;
        function mostrarEstado(mensaje) {
            if (!estado) return;
            estado.textContent = mensaje;
            window.clearTimeout(temporizadorEstado);
            temporizadorEstado = window.setTimeout(() => {
                estado.textContent = '';
            }, 3000);
        }

        function abrirPanel() {
            panel.hidden = false;
            boton.setAttribute('aria-expanded', 'true');
        }

        function cerrarPanel() {
            panel.hidden = true;
            boton.setAttribute('aria-expanded', 'false');
        }

        function alternarPanel() {
            if (panel.hidden) {
                abrirPanel();
            } else {
                cerrarPanel();
            }
        }

        async function copiarEnlace() {
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(url);
                } else {
                    copiarConSeleccion(url);
                }
                mostrarEstado('¡Enlace copiado al portapapeles!');
            } catch (error) {
                try {
                    copiarConSeleccion(url);
                    mostrarEstado('¡Enlace copiado al portapapeles!');
                } catch (errorFallback) {
                    mostrarEstado('No se pudo copiar el enlace. Copia la URL desde la barra de direcciones.');
                }
            }
        }

        boton.addEventListener('click', async () => {
            if (typeof navigator.share === 'function') {
                try {
                    await navigator.share({
                        title: titulo,
                        text: descripcion || titulo,
                        url
                    });
                    cerrarPanel();
                    return;
                } catch (error) {
                    if (error && error.name === 'AbortError') return;
                    // Si el menú nativo falla, mostramos el panel alternativo.
                }
            }
            alternarPanel();
        });

        seccion.querySelectorAll('[data-accion="copiar"]').forEach((control) => {
            control.addEventListener('click', copiarEnlace);
        });

        document.addEventListener('click', (evento) => {
            if (panel.hidden) return;
            if (!seccion.contains(evento.target)) {
                cerrarPanel();
            }
        });

        document.addEventListener('keydown', (evento) => {
            if (evento.key === 'Escape' && !panel.hidden) {
                cerrarPanel();
                boton.focus();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', inicializarCompartir);
    } else {
        inicializarCompartir();
    }
})();
