/**
 * News & Views - Script principal
 * Funcionalidades:
 *  - Toggle tema (claro/oscuro) con persistencia en localStorage
 *  - Header con sombra al scroll
 *  - Animaciones de entrada al scroll (IntersectionObserver)
 *  - Lazy loading nativo (fallback para navegadores antiguos)
 */

// ============================================
// ESTADO GLOBAL
// ============================================
const estado = {
    headerAnterior: 0,
    temaActual: 'light' // 'light' | 'dark' | 'system'
};

// ============================================
// SELECCIÓN DE ELEMENTOS DEL DOM
// ============================================
const elementos = {
    cabecera: document.querySelector('.cabecera-principal'),
    tarjetas: document.querySelectorAll('.tarjeta-noticia, .tarjeta-reflexion, .estado-vacio'),
    botonTema: document.querySelector('#toggle-tema'),
    html: document.documentElement
};

// ============================================
// GESTIÓN DE TEMA
// ============================================

/**
 * Obtiene el tema preferido del sistema
 * @returns {'light' | 'dark'}
 */
function obtenerTemaSistema() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Obtiene el tema guardado en localStorage
 * @returns {'light' | 'dark' | 'system' | null}
 */
function obtenerTemaGuardado() {
    try {
        return localStorage.getItem('newsviews-tema');
    } catch (e) {
        return null;
    }
}

/**
 * Guarda el tema en localStorage
 * @param {'light' | 'dark' | 'system'} tema
 */
function guardarTema(tema) {
    try {
        localStorage.setItem('newsviews-tema', tema);
    } catch (e) {
        console.warn('[Tema] No se pudo guardar en localStorage:', e);
    }
}

/**
 * Aplica el tema al documento
 * @param {'light' | 'dark'} tema
 */
function aplicarTema(tema) {
    const temaAnterior = estado.temaActual;
    estado.temaActual = tema;
    
    // Actualizar atributo en <html> para CSS
    elementos.html.setAttribute('data-theme', tema);
    
    // Actualizar botón
    if (elementos.botonTema) {
        elementos.botonTema.setAttribute('aria-pressed', tema === 'dark');
        elementos.botonTema.setAttribute('title', 
            tema === 'dark' 
                ? 'Cambiar a modo claro (Click para cambiar)' 
                : 'Cambiar a modo oscuro (Click para cambiar)'
        );
    }
    
    // Disparar evento personalizado para otros scripts
    document.dispatchEvent(new CustomEvent('tema-cambiado', { 
        detail: { tema, temaAnterior } 
    }));
    
    console.log('[Tema] Aplicado:', tema);
}

/**
 * Inicializa el sistema de temas
 * Prioridad: localStorage > prefers-color-scheme > light (default)
 */
function inicializarTema() {
    const temaGuardado = obtenerTemaGuardado();
    
    if (temaGuardado === 'system' || temaGuardado === null) {
        // Usar preferencia del sistema
        const temaSistema = obtenerTemaSistema();
        aplicarTema(temaSistema);
        // Guardar como 'system' para que siga los cambios del SO
        if (temaGuardado === null) {
            guardarTema('system');
        }
    } else {
        // Usar preferencia guardada explícita
        aplicarTema(temaGuardado);
    }
    
    // Escuchar cambios en la preferencia del sistema
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        const temaGuardado = obtenerTemaGuardado();
        // Solo cambiar automáticamente si el usuario no ha elegido explícitamente
        if (temaGuardado === 'system' || temaGuardado === null) {
            aplicarTema(e.matches ? 'dark' : 'light');
        }
    });
}

/**
 * Alterna el tema (para el botón)
 * Ciclo: light -> dark -> system -> light...
 * Pero para simplicidad UX: light <-> dark, y system se usa solo al inicio
 */
function alternarTema() {
    const nuevoTema = estado.temaActual === 'dark' ? 'light' : 'dark';
    aplicarTema(nuevoTema);
    guardarTema(nuevoTema); // Guardar elección explícita
}

/**
 * Maneja click en botón de tema con prevención de clics accidentales
 * Requiere: click + tecla modificadora (Ctrl/Cmd) O doble click rápido O click largo
 * Para simplicidad y accesibilidad: click normal pero con feedback visual claro
 */
function manejarClickTema(evento) {
    // Prevenir clics accidentales: requerir intención clara
    // Opción A: Click normal (estándar, accesible)
    // Opción B: Click + Shift (más seguro)
    // Opción C: Doble click
    
    // Usamos click normal PERO con confirmación visual en el botón
    // El botón tiene aria-pressed y title que cambian, dando feedback
    
    alternarTema();
    
    // Feedback háptico si está disponible (móvil)
    if (navigator.vibrate) {
        navigator.vibrate(10);
    }
}

// ============================================
// FUNCIONES DE UTILIDAD
// ============================================

/**
 * Maneja el scroll del header (sombra dinámica)
 */
function manejarScrollHeader() {
    const scrollActual = window.scrollY;
    
    if (scrollActual > 10) {
        elementos.cabecera.classList.add('con-sombra');
    } else {
        elementos.cabecera.classList.remove('con-sombra');
    }
    
    estado.headerAnterior = scrollActual;
}

/**
 * Lazy loading fallback para navegadores antiguos
 */
function inicializarLazyLoading() {
    if (!('loading' in HTMLImageElement.prototype)) {
        const imagenes = document.querySelectorAll('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const observador = new IntersectionObserver((entradas) => {
                entradas.forEach(entrada => {
                    if (entrada.isIntersecting) {
                        const img = entrada.target;
                        img.src = img.dataset.src || img.src;
                        img.removeAttribute('loading');
                        observador.unobserve(img);
                    }
                });
            }, { rootMargin: '100px' });
            
            imagenes.forEach(img => observador.observe(img));
        } else {
            imagenes.forEach(img => img.removeAttribute('loading'));
        }
    }
}

/**
 * Animación de entrada al scroll
 */
function inicializarAnimacionScroll() {
    if (!('IntersectionObserver' in window)) return;
    
    // Respetar prefers-reduced-motion
    const prefiereReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefiereReducido) return;
    
    const elementosAnimar = document.querySelectorAll(
        '.tarjeta-noticia, .tarjeta-reflexion, .estado-vacio, .seccion-hero, .cabecera-seccion'
    );
    
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.style.opacity = '1';
                entrada.target.style.transform = 'translateY(0)';
                observador.unobserve(entrada.target);
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elementosAnimar.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observador.observe(el);
    });
}

// ============================================
// INICIALIZACIÓN
// ============================================

function inicializar() {
    console.log('[News & Views] Inicializando...');
    
    if (!elementos.cabecera) {
        console.warn('[News & Views] Cabecera no encontrada');
    }
    
    // 1. Inicializar tema (lo primero para evitar flash)
    inicializarTema();
    
    // 2. Event listener botón tema
    if (elementos.botonTema) {
        elementos.botonTema.addEventListener('click', manejarClickTema);
        
        // Soporte teclado: Enter/Space
        elementos.botonTema.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                manejarClickTema(e);
            }
        });
    }
    
    // 3. Resto de módulos
    inicializarLazyLoading();
    inicializarAnimacionScroll();
    
    // Header scroll (passive para rendimiento)
    window.addEventListener('scroll', manejarScrollHeader, { passive: true });
    
    console.log('[News & Views] Listo');
}

// Punto de entrada
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializar);
} else {
    inicializar();
}