/**
 * News & Views - Lightbox para imágenes
 * Permite ampliar imágenes al hacer click y cerrar con botón o click fuera
 */

// ============================================
// ESTADO
// ============================================
const lightboxState = {
    isOpen: false,
    currentImage: null,
    currentCaption: null
};

// ============================================
// ELEMENTOS DEL DOM
// ============================================
let lightboxOverlay = null;
let lightboxImage = null;
let lightboxCaption = null;
let lightboxCloseBtn = null;

// ============================================
// INICIALIZACIÓN
// ============================================

/**
 * Inicializa el lightbox
 */
function inicializarLightbox() {
    // Crear estructura del lightbox si no existe
    crearEstructuraLightbox();
    
    // Delegación de eventos para todas las imágenes en artículos
    document.addEventListener('click', manejarClickImagen);
    
    // Eventos de cierre
    if (lightboxCloseBtn) {
        lightboxCloseBtn.addEventListener('click', cerrarLightbox);
    }
    
    if (lightboxOverlay) {
        lightboxOverlay.addEventListener('click', (e) => {
            if (e.target === lightboxOverlay) {
                cerrarLightbox();
            }
        });
    }
    
    // Teclado: Escape para cerrar
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxState.isOpen) {
            cerrarLightbox();
        }
    });
    
    console.log('[Lightbox] Inicializado');
}

/**
 * Crea la estructura HTML del lightbox
 */
function crearEstructuraLightbox() {
    // Verificar si ya existe
    if (document.getElementById('lightbox-overlay')) return;
    
    const overlay = document.createElement('div');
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
    
    // Cachear elementos
    lightboxOverlay = overlay;
    lightboxImage = document.getElementById('lightbox-imagen');
    lightboxCaption = document.getElementById('lightbox-caption');
    lightboxCloseBtn = overlay.querySelector('.lightbox-cerrar');
}

/**
 * Maneja click en imágenes
 * @param {Event} e 
 */
function manejarClickImagen(e) {
    // Buscar imagen clickeada (delegación)
    const imagen = e.target.closest('img');
    if (!imagen) return;
    
    // Solo imágenes dentro de artículos (no iconos, no logos, no skeletons)
    if (!esImagenAmpliable(imagen)) return;
    
    e.preventDefault();
    abrirLightbox(imagen);
}

/**
 * Determina si una imagen debe ser ampliable
 * @param {HTMLImageElement} imagen 
 * @returns {boolean}
 */
function esImagenAmpliable(imagen) {
    // No ampliar si es un icono, logo, skeleton, avatar, etc.
    const clasesExcluidas = ['bi-', 'skeleton', 'avatar', 'logo', 'icon', 'icono-'];
    const classList = imagen.className || '';
    
    if (clasesExcluidas.some(clase => classList.includes(clase))) return false;
    
    // No ampliar si es muy pequeña (iconos)
    if (imagen.width && imagen.width < 100) return false;
    if (imagen.height && imagen.height < 100) return false;
    
    // Solo ampliar si está dentro de un artículo o figura
    const contenedor = imagen.closest('article, figure, .articulo-contenido, .articulo-imagen-principal, .articulo-imagen-contenido, .tarjeta-reflexion-imagen, .tarjeta-imagen');
    if (!contenedor) return false;
    
    return true;
}

/**
 * Abre el lightbox con la imagen
 * @param {HTMLImageElement} imagen 
 */
function abrirLightbox(imagen) {
    if (!lightboxOverlay || !lightboxImage || !lightboxCaption) return;
    
    // Guardar estado
    lightboxState.currentImage = imagen.src;
    lightboxState.currentCaption = obtenerCaption(imagen);
    
    // Configurar imagen
    lightboxImage.src = imagen.src;
    lightboxImage.alt = imagen.alt || '';
    
    // Configurar caption
    if (lightboxState.currentCaption) {
        lightboxCaption.textContent = lightboxState.currentCaption;
        lightboxCaption.style.display = 'block';
    } else {
        lightboxCaption.style.display = 'none';
    }
    
    // Mostrar lightbox
    lightboxOverlay.classList.add('activo');
    lightboxState.isOpen = true;
    
    // Prevenir scroll del body
    document.body.style.overflow = 'hidden';
    
    // Focus en botón cerrar para accesibilidad
    setTimeout(() => {
        const btnCerrar = lightboxOverlay.querySelector('.lightbox-cerrar');
        if (btnCerrar) btnCerrar.focus();
    }, 100);
    
    // Animar entrada
    requestAnimationFrame(() => {
        lightboxOverlay.classList.add('visible');
    });
}

/**
 * Obtiene el caption de la imagen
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
 * Cierra el lightbox
 */
function cerrarLightbox() {
    if (!lightboxOverlay || !lightboxState.isOpen) return;
    
    lightboxOverlay.classList.remove('visible');
    
    // Esperar animación antes de ocultar completamente
    setTimeout(() => {
        lightboxOverlay.classList.remove('activo');
        lightboxState.isOpen = false;
        lightboxState.currentImage = null;
        lightboxState.currentCaption = null;
        
        // Restaurar scroll
        document.body.style.overflow = '';
    }, 300);
}

// ============================================
// INICIALIZACIÓN AUTOMÁTICA
// ============================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarLightbox);
} else {
    inicializarLightbox();
}

// Exportar para uso manual
window.Lightbox = { abrirLightbox, cerrarLightbox };