/**
 * News & Views - Carga el pie de página común en todas las páginas.
 */
(function () {
    const script = document.currentScript;
    const RAIZ = window.RAIZ_SITIO || new URL('../', script ? script.src : window.location.href).href;
    const SELECTOR = '.pie-pagina-placeholder';

    function inyectarFooterFallback(contenedor) {
        contenedor.outerHTML = `
            <footer class="pie-pagina" role="contentinfo">
                <div class="contenedor">
                    <div class="recuadro-pie pie-minimo">
                        <div class="pie-seccion pie-seccion--principal">
                            <h3 class="pie-titulo">News <em>&</em> Views</h3>
                            <p class="pie-texto">Un espacio personal donde comparto noticias que me hacen pensar y reflexiones que surgen al procesarlas. Sin agenda, sin clickbait.</p>
                        </div>
                        <div class="pie-seccion pie-github">
                            <a href="https://github.com/tu-usuario" class="enlace-github" target="_blank" rel="noopener" aria-label="Mi GitHub">
                                <i class="bi bi-github" aria-hidden="true"></i>
                                <span>GitHub</span>
                            </a>
                        </div>
                    </div>
                    <div class="pie-copyright">
                        <p>© 2026 News & Views por Copete. Hecho con curiosidad y café.</p>
                        <p class="pie-licencia">Contenido bajo <a href="#" class="enlace-pie">CC BY-NC 4.0</a> · Código bajo <a href="#" class="enlace-pie">MIT</a></p>
                    </div>
                </div>
            </footer>
        `;
    }

    async function cargarFooter() {
        const contenedor = document.querySelector(SELECTOR);
        if (!contenedor) return;

        try {
            const respuesta = await fetch(new URL('partials/footer.html', RAIZ));
            if (!respuesta.ok) {
                throw new Error(`Error cargando footer: ${respuesta.status}`);
            }
            contenedor.outerHTML = await respuesta.text();
        } catch (error) {
            console.error('[Footer] Error:', error);
            inyectarFooterFallback(contenedor);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', cargarFooter);
    } else {
        cargarFooter();
    }

    window.FooterLoader = { cargarFooter };
})();
