/**
 * News & Views - Footer Loader
 * Carga el footer parcial dinámicamente en todas las páginas
 * Usa Bootstrap Icons
 */

// ============================================
// CONFIGURACIÓN
// ============================================
const FOOTER_CONFIG = {
    partialPath: 'partials/footer.html',
    selector: '.pie-pagina-placeholder', // Donde inyectar el footer
    fallbackSelector: 'footer.pie-pagina' // Fallback si ya existe footer estático
};

// ============================================
// FUNCIÓN PRINCIPAL
// ============================================

/**
 * Carga el footer parcial e inyecta en la página
 * @returns {Promise<void>}
 */
async function cargarFooter() {
    try {
        // Buscar contenedor placeholder
        let contenedor = document.querySelector(FOOTER_CONFIG.selector);
        
        // Si no hay placeholder, buscar footer estático existente para reemplazar
        if (!contenedor) {
            const footerExistente = document.querySelector(FOOTER_CONFIG.fallbackSelector);
            if (footerExistente) {
                footerExistente.outerHTML = '<div class="pie-pagina-placeholder"></div>';
                contenedor = document.querySelector(FOOTER_CONFIG.selector);
            } else {
                // Crear placeholder al final del body si no existe nada
                const placeholder = document.createElement('div');
                placeholder.className = 'pie-pagina-placeholder';
                document.body.appendChild(placeholder);
                contenedor = placeholder;
            }
        }
        
        // Calcular ruta relativa al partial según profundidad
        const rutaPartial = calcularRutaPartial();
        
        // Fetch del partial
        const response = await fetch(rutaPartial);
        if (!response.ok) {
            throw new Error(`Error cargando footer: ${response.status}`);
        }
        
        const html = await response.text();
        contenedor.outerHTML = html;
        
        console.log('[Footer] Cargado correctamente desde:', rutaPartial);
        
    } catch (error) {
        console.error('[Footer] Error:', error);
        // Fallback: footer mínimo inline si falla la carga
        inyectarFooterFallback();
    }
}

/**
 * Calcula la ruta correcta al partial según la profundidad de la página
 * @returns {string}
 */
function calcularRutaPartial() {
    const path = window.location.pathname;
    const profundidad = path.split('/').filter(Boolean).length;
    
    if (profundidad === 0 || path === '/' || path.endsWith('index.html')) {
        return 'partials/footer.html';
    } else if (profundidad === 1) {
        // páginas en raíz: noticias.html, reflexiones.html
        return 'partials/footer.html';
    } else {
        // páginas en subcarpetas: articulos-reflexiones/articulo-reflexion-1.html
        return '../partials/footer.html';
    }
}

/**
 * Footer fallback mínimo si falla la carga dinámica
 */
function inyectarFooterFallback() {
    const fallbackHTML = `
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
                    <p>&copy; 2026 News & Views por Copete. Hecho con curiosidad y café.</p>
                    <p class="pie-licencia">Contenido bajo <a href="#" class="enlace-pie">CC BY-NC 4.0</a> · Código bajo <a href="#" class="enlace-pie">MIT</a></p>
                </div>
            </div>
        </footer>
    `;
    
    const contenedor = document.querySelector(FOOTER_CONFIG.selector) || document.body;
    contenedor.insertAdjacentHTML('beforeend', fallbackHTML);
}

// ============================================
// INICIALIZACIÓN AUTOMÁTICA
// ============================================

// Cargar footer cuando DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', cargarFooter);
} else {
    cargarFooter();
}

// Exportar para uso manual si se necesita
window.FooterLoader = { cargarFooter, calcularRutaPartial };