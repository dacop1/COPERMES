/**
 * News & Views - Script principal
 * Funcionalidades:
 *  - Clonado de plantillas repetidas
 *  - Header con sombra al scroll
 *  - Animaciones de entrada al scroll (IntersectionObserver)
 *  - Lazy loading nativo (fallback para navegadores antiguos)
 */
(function () {
    const estado = {
        headerAnterior: 0
    };

    function clonarPlantillas() {
        document.querySelectorAll('template[data-repetir]').forEach((plantilla) => {
            const veces = parseInt(plantilla.dataset.repetir, 10) || 1;
            const fragmento = document.createDocumentFragment();
            for (let i = 0; i < veces; i++) {
                fragmento.appendChild(plantilla.content.cloneNode(true));
            }
            plantilla.parentNode.insertBefore(fragmento, plantilla);
            plantilla.remove();
        });
    }

    function manejarScrollHeader() {
        const cabecera = document.querySelector('.cabecera-principal');
        const scrollActual = window.scrollY;
        if (cabecera) {
            cabecera.classList.toggle('con-sombra', scrollActual > 10);
        }
        estado.headerAnterior = scrollActual;
    }

    function inicializarLazyLoading() {
        if ('loading' in HTMLImageElement.prototype) return;

        const imagenes = document.querySelectorAll('img[loading="lazy"]');
        if ('IntersectionObserver' in window) {
            const observador = new IntersectionObserver((entradas) => {
                entradas.forEach((entrada) => {
                    if (entrada.isIntersecting) {
                        const img = entrada.target;
                        img.src = img.dataset.src || img.src;
                        img.removeAttribute('loading');
                        observador.unobserve(img);
                    }
                });
            }, { rootMargin: '100px' });

            imagenes.forEach((img) => observador.observe(img));
        } else {
            imagenes.forEach((img) => img.removeAttribute('loading'));
        }
    }

    function inicializarAnimacionScroll() {
        if (!('IntersectionObserver' in window)) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const elementosAnimar = document.querySelectorAll(
            '.tarjeta-noticia, .tarjeta-reflexion, .estado-vacio, .seccion-hero, .cabecera-seccion'
        );

        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.style.opacity = '1';
                    entrada.target.style.transform = 'translateY(0)';
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        elementosAnimar.forEach((el) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observador.observe(el);
        });
    }

    function inicializar() {
        clonarPlantillas();
        inicializarLazyLoading();
        inicializarAnimacionScroll();
        manejarScrollHeader();

        window.addEventListener('scroll', manejarScrollHeader, { passive: true });
        window.addEventListener('cabecera-cargada', manejarScrollHeader);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', inicializar);
    } else {
        inicializar();
    }
})();
