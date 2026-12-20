/**
 * News & Views - Lightbox para imágenes
 * Permite ampliar imágenes al hacer click y cerrar con botón, Escape o click fuera.
 */
(function () {
    let overlay = null;
    let imagenLightbox = null;
    let captionLightbox = null;
    let botonCerrar = null;
    let abierto = false;

    /**
     * Crea la estructura HTML del lightbox
     */
    function crearEstructuraLightbox() {
        if (document.getElementById('lightbox-overlay')) return;

        overlay = document.createElement('div');
        overlay.id = 'lightbox-overlay';
        overlay.className = 'lightbox-overlay';
        overlay.innerHTML = `
            <div class="lightbox-contenedor" role="dialog" aria-modal="true" aria-label="Imagen ampliada">
                <figure class="lightbox-figura">
                    <button class="lightbox-cerrar" aria-label="Cerrar imagen" type="button">
                        <i class="bi bi-x-lg" aria-hidden="true"></i>
                    </button>
                    <img id="lightbox-imagen" src="" alt="" loading="eager">
                    <figcaption id="lightbox-caption" class="lightbox-caption"></figcaption>
                </figure>
            </div>
        `;
        document.body.appendChild(overlay);

        imagenLightbox = document.getElementById('lightbox-imagen');
        captionLightbox = document.getElementById('lightbox-caption');
        botonCerrar = overlay.querySelector('.lightbox-cerrar');

        botonCerrar.addEventListener('click', cerrarLightbox);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                cerrarLightbox();
            }
        });
    }

    /**
     * Determina si una imagen debe ser ampliable
     * @param {HTMLImageElement} imagen
     * @returns {boolean}
     */
    function esImagenAmpliable(imagen) {
        const clasesExcluidas = ['bi-', 'skeleton', 'avatar', 'logo', 'icon', 'icono-'];
        const classList = imagen.className || '';

        if (clasesExcluidas.some(clase => classList.includes(clase))) return false;

        // No ampliar si es muy pequeña (iconos)
        if (imagen.width && imagen.width < 100) return false;
        if (imagen.height && imagen.height < 100) return false;

        // Solo ampliar si está dentro de un artículo, figura o tarjeta
        const contenedor = imagen.closest('article, figure, .articulo-contenido, .articulo-imagen-principal, .articulo-imagen-contenido, .tarjeta-reflexion-imagen, .tarjeta-imagen');
        return Boolean(contenedor);
    }

    /**
     * Obtiene el pie de foto de la imagen
     * @param {HTMLImageElement} imagen
     * @returns {string|null}
     */
    function obtenerCaption(imagen) {
        // 1. Buscar figcaption padre
        const figura = imagen.closest('figure');
        if (figura) {
            const figcaption = figura.querySelector('figcaption');
            if (figcaption && figcaption.textContent.trim()) {
                return figcaption.textContent.trim();
            }
        }

        // 2. Buscar data-caption
        if (imagen.dataset.caption) {
            return imagen.dataset.caption;
        }

        // 3. Usar alt si es descriptivo
        if (imagen.alt && imagen.alt.length > 10) {
            return imagen.alt;
        }

        return null;
    }

    /**
     * Abre el lightbox con la imagen
     * @param {HTMLImageElement} imagen
     */
    function abrirLightbox(imagen) {
        if (!overlay) return;

        const caption = obtenerCaption(imagen);
        imagenLightbox.src = imagen.src;
        imagenLightbox.alt = imagen.alt || '';
        captionLightbox.textContent = caption || '';
        captionLightbox.style.display = caption ? 'block' : 'none';

        overlay.classList.add('activo');
        abierto = true;
        document.body.style.overflow = 'hidden';

        // Focus en botón cerrar para accesibilidad
        setTimeout(() => botonCerrar.focus(), 100);

        // Animar entrada
        requestAnimationFrame(() => {
            overlay.classList.add('visible');
        });
    }

    /**
     * Cierra el lightbox
     */
    function cerrarLightbox() {
        if (!overlay || !abierto) return;

        overlay.classList.remove('visible');

        // Esperar animación antes de ocultar completamente
        setTimeout(() => {
            overlay.classList.remove('activo');
            abierto = false;
            document.body.style.overflow = '';
        }, 300);
    }

    function manejarClickImagen(e) {
        const imagen = e.target.closest('img');
        if (!imagen || !esImagenAmpliable(imagen)) return;

        e.preventDefault();
        abrirLightbox(imagen);
    }

    function inicializarLightbox() {
        crearEstructuraLightbox();
        if (!overlay) return;

        // Delegación de eventos para todas las imágenes
        document.addEventListener('click', manejarClickImagen);

        // Teclado: Escape para cerrar
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && abierto) {
                cerrarLightbox();
            }
        });

        window.Lightbox = { abrirLightbox, cerrarLightbox };
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', inicializarLightbox);
    } else {
        inicializarLightbox();
    }
})();
