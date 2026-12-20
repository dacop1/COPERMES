# News & Views

> Un espacio personal de noticias que hacen pensar y reflexiones que inspiran.  
> Proyecto educativo para alumnado de **2º DAW** (Desarrollo de Aplicaciones Web).

---

## 🎨 Identidad visual

| Elemento | Elección | Por qué |
|----------|----------|---------|
| **Fuente títulos** | `Playfair Display` | Serif elegante, literaria, con cursivas bonitas; ideal para blog personal |
| **Fuente cuerpo** | `Inter` | Sans-serif moderna, muy legible en pantalla, pesos variables |
| **Paleta** | Personalizada (azul acento + neutros cálidos) | Profesional, accesible, modo claro/oscuro nativo |
| **Modo** | Claro + Oscuro (auto `prefers-color-scheme` + toggle manual) | Respeta preferencia del sistema y permite override |

### Paleta - Modo Claro
| Uso | Hex | Variable CSS |
|-----|-----|--------------|
| Fondo | `#FAF8F5` | `--color-fondo` |
| Fondo alterno | `#F0EDE8` | `--color-fondo-alt` |
| Tarjetas/Superficies | `#FFFFFF` | `--color-superficie` |
| Texto principal | `#1F2328` | `--color-texto` |
| Texto secundario | `#6B7280` | `--color-texto-claro` |
| Texto suave | `#9CA3AF` | `--color-texto-suave` |
| Bordes | `#E5E1DA` | `--color-borde` |
| Bordes fuertes | `#D4D0C8` | `--color-borde-fuerte` |
| **Acento (enlaces, botones)** | `#2F5BEA` | `--color-primario` |
| Acento hover | `#254DD8` | `--color-primario-hover` |
| Acento fondo | `#E8EEFA` | `--color-primario-claro` |

### Paleta - Modo Oscuro
| Uso | Hex | Variable CSS |
|-----|-----|--------------|
| Fondo | `#0F1115` | `--color-fondo` |
| Fondo alterno | `#0A0C0F` | `--color-fondo-alt` |
| Tarjetas/Superficies | `#171A21` | `--color-superficie` |
| Superficies elevadas | `#1E222A` | `--color-superficie-alt` |
| Texto principal | `#E8EAED` | `--color-texto` |
| Texto secundario | `#9AA0AA` | `--color-texto-claro` |
| Texto suave | `#6B7280` | `--color-texto-suave` |
| Bordes | `#2A2F3A` | `--color-borde` |
| Bordes fuertes | `#3A4150` | `--color-borde-fuerte` |
| **Acento** | `#8AA4FF` | `--color-primario` |
| Acento hover | `#A3B8FF` | `--color-primario-hover` |
| Acento fondo | `#1E2A4A` | `--color-primario-claro` |

### Etiquetas de categoría (adaptadas a ambos modos)

| Categoría | Claro (bg/text) | Oscuro (bg/text) |
|-----------|-----------------|------------------|
| Tecnología | `#FFF1C9` / `#8A5A00` | `#3A2E0D` / `#F5C451` |
| Ciencia | `#E8F5E9` / `#2E7D32` | `#0D3A1E` / `#6EE7B7` |
| Sociedad | `#E3F2FD` / `#1565C0` | `#0D2A3A` / `#93C5FD` |
| Filosofía | `#F3E8FF` / `#7B2FF7` | `#2A0D3A` / `#D8B4FE` |
| Salud | `#FCE4EC` / `#C2185B` | `#3A0D22` / `#F9A8D4` |
| Creatividad | `#FFF3E0` / `#E65100` | `#3A220D` / `#FDBA74` |

---

## 🌗 Toggle de tema (botón en header)

### Comportamiento
1. **Al cargar**: Lee `localStorage['newsviews-tema']`
   - Si no existe → usa `prefers-color-scheme` del SO
   - Si existe `light`/`dark` → usa ese (elección explícita del usuario)
   - Si existe `system` → sigue al SO
2. **Click en botón**: Alterna `light` ↔ `dark` y guarda elección explícita
3. **Cambio en SO**: Si el usuario no eligió explícitamente, sigue al SO automáticamente

### Prevención de clics accidentales
- El botón tiene **feedback visual claro**: icono animado (sol ↔ luna), cambio de color, tooltip actualizado
- `aria-pressed` indica estado actual para lectores de pantalla
- `title` actualizado dinámicamente ("Cambiar a modo oscuro/claro")
- Vibración háptica en móvil (10ms) si está disponible
- Accesible por teclado: `Enter` / `Space`

### Estructura del botón
```html
<button class="boton-tema" id="toggle-tema" aria-label="Cambiar tema" aria-pressed="false">
  <svg class="icono-sol">...</svg>   <!-- visible en modo claro -->
  <svg class="icono-luna">...</svg>  <!-- visible en modo oscuro -->
</button>
```

---

## 📁 Estructura del proyecto

```
News-Views-by-Copete/
├── index.html           # Página principal
├── noticias.html        # Listado de noticias
├── reflexiones.html     # Listado de reflexiones
├── articulos-reflexiones/
│   ├── articulo-reflexion-1.html
│   └── articulo-reflexion-2.html
├── partials/
│   ├── header.html      # Cabecera común (la inyecta header-loader.js)
│   └── footer.html      # Pie común (lo inyecta footer-loader.js)
├── README.md            # Este archivo
├── assets/              # Recursos estáticos
│   ├── favicon.svg
│   ├── noticia-1.svg    # Placeholders SVG con la paleta
│   ├── noticia-2.svg
│   └── noticia-3.svg
├── css/
│   └── estilos.css      # Estilos completos (reset, variables, componentes, responsive)
└── js/
    ├── inicio.js        # Tema inicial y raíz del sitio (se carga en <head>)
    ├── header-loader.js # Carga la cabecera común y marca el enlace activo
    ├── footer-loader.js # Carga el pie común
    ├── main.js          # Plantillas, header scroll, lazy loading, animaciones
    └── lightbox.js      # Ampliación de imágenes
```

---

## 🚀 Cómo ejecutarlo

### Opción A: Apertura directa
```bash
# Doble clic en index.html
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

### Opción B: Servidor local (recomendado)
```bash
python -m http.server 8080
# http://localhost:8080
```

---

## ✏️ Cómo añadir TUS noticias

Edita `index.html` → busca `<section id="noticias">` → dentro de `<div class="recuadro-tarjetas">`.

### Pasos:
1. **Borra el `<div class="estado-vacio">`** (mensaje "No hay noticias aún")
2. **Copia el ejemplo** del comentario HTML (`<article class="tarjeta-noticia">...`)
3. **Pégalo tantas veces** como noticias quieras
4. **Modifica cada tarjeta**:
   - `src` → tu imagen en `assets/` (SVG, JPG, WebP)
   - `alt` → descripción real (accesibilidad)
   - `datetime` → fecha real (`YYYY-MM-DD`)
   - Título, extracto, categoría
   - `href` del botón → URL del artículo original
   - `target="_blank" rel="noopener"` si es enlace externo

### Categorías disponibles:
```html
<span class="etiqueta-categoria etiqueta-categoria--tecnologia">Tecnología</span>
<span class="etiqueta-categoria etiqueta-categoria--ciencia">Ciencia</span>
<span class="etiqueta-categoria etiqueta-categoria--sociedad">Sociedad</span>
<span class="etiqueta-categoria etiqueta-categoria--filosofia">Filosofía</span>
<span class="etiqueta-categoria etiqueta-categoria--salud">Salud</span>
<span class="etiqueta-categoria etiqueta-categoria--creatividad">Creatividad</span>
```

> **Nueva categoría**: Añade en `css/estilos.css` → `:root` y `@media (prefers-color-scheme: dark)`:
> ```css
> --color-cat-nueva-bg: #HEX_CLARO;
> --color-cat-nueva-text: #HEX_CLARO_TEXTO;
> ```
> Y en modo oscuro:
> ```css
> --color-cat-nueva-bg: #HEX_OSCURO;
> --color-cat-nueva-text: #HEX_OSCURO_TEXTO;
> ```
> Luego crea la clase `.etiqueta-categoria--nueva`.

---

## 🧱 Qué verás en el código (guía 2º DAW)

### HTML (`index.html`) — Semántica y Accesibilidad
| Concepto | Dónde verlo |
|----------|-------------|
| **Landmarks** (`header`, `main`, `section`, `footer`, `article`) | Estructura completa |
| **ARIA** (`aria-labelledby`, `role="list"`, `role="listitem"`, `aria-pressed`, `aria-label`) | Secciones, grids, botón tema |
| **Jerarquía headings** (`h1` → `h2` → `h3`...) | Cada sección tiene su `h2`, tarjetas `h3` |
| **Imágenes accesibles** (`alt` descriptivo, `loading="lazy"`) | Todas las `<img>` |
| **Meta tags SEO** (`description`, `viewport`, `charset`, `author`) | `<head>` |
| **Favicon SVG** (vectorial) | `<link rel="icon">` |
| **Comentarios educativos** | Guían dónde añadir contenido |

### CSS (`css/estilos.css`) — Arquitectura Moderna
| Concepto | Dónde verlo |
|----------|-------------|
| **Custom Properties** | `:root` — colores, spacing, tipografía, sombras, radios, transiciones |
| **Modo oscuro automático + manual** | `@media (prefers-color-scheme: dark)` + `[data-theme]` override |
| **Reset moderno** | `box-sizing`, `margin:0`, `font-size:62.5%` |
| **BEM en español** | `.tarjeta-noticia`, `.tarjeta-noticia__imagen`, `.boton--principal` |
| **Mobile First** | Media queries `min-width` (768, 1024, 1280) |
| **Clamp() fluido** | `.titulo-hero { font-size: clamp(...) }` |
| **Grid / Flexbox** | `.recuadro-tarjetas`, header, footer |
| **Aspect-ratio** | `.tarjeta-imagen { aspect-ratio: 16/9 }` |
| **Focus visible** | `:focus-visible` en botones, enlaces, toggle tema |
| **Prefers-reduced-motion** | `@media (prefers-reduced-motion: reduce)` |
| **Print styles** | `@media print` |
| **Animaciones escalonadas** | `@keyframes` + `animation-delay` en `:nth-child` |
| **Estado vacío** | `.estado-vacio` para cuando no hay contenido |
| **Decoraciones CSS** | `::before`, `::after` para líneas, gradientes sutiles |
| **Toggle tema animado** | `.boton-tema` con iconos sol/luna rotando |

### JavaScript (`js/main.js`) — Vanilla JS Modular
| Concepto | Dónde verlo |
|----------|-------------|
| **Scope aislado** | Sin contaminar `window` |
| **Estado centralizado** | `const estado = { headerAnterior, temaActual }` |
| **Cacheo de DOM** | `const elementos = { cabecera, tarjetas, botonTema, html }` |
| **Persistencia localStorage** | `guardarTema()` / `obtenerTemaGuardado()` |
| **Detección sistema** | `matchMedia('(prefers-color-scheme: dark)')` |
| **Event listeners pasivos** | `window.addEventListener('scroll', ..., { passive: true })` |
| **IntersectionObserver** | Lazy loading fallback + animaciones on scroll |
| **Eventos personalizados** | `dispatchEvent(new CustomEvent('tema-cambiado'))` |
| **Accesibilidad** | `aria-pressed`, `title` dinámico, focus management |
| **No dependencias** | Cero librerías, solo APIs nativas |

---

## 🎨 Personalización rápida

### Cambiar color de acento principal
Edita `css/estilos.css` → `:root`:
```css
:root {
  --color-primario: #TU_AZUL;        /* Modo claro */
  --color-primario-hover: #TU_HOVER;
  --color-primario-claro: #TU_FONDO_AZUL;
}
```
Y en modo oscuro:
```css
@media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) {
        --color-primario: #TU_AZUL_CLARO;
        --color-primario-hover: #TU_HOVER_CLARO;
        --color-primario-claro: #TU_FONDO_OSCURO_AZUL;
    }
}
```

### Cambiar tipografía
```css
:root {
  --fuente-titulos: 'Tu-Fuente-Serif', Georgia, serif;
  --fuente-cuerpo: 'Tu-Fuente-Sans', system-ui, sans-serif;
}
```

### Forzar modo claro/oscuro (para testing)
En `index.html`:
```html
<html lang="es" data-theme="dark">  <!-- o "light" -->
```

### Enlace GitHub en el footer
```html
<a href="https://github.com/TU-USUARIO" class="enlace-github" target="_blank" rel="noopener">
```

---

## 📦 Despliegue

### Netlify / Vercel / GitHub Pages / Cloudflare Pages
1. Sube la carpeta completa a un repo Git
2. Conecta el repo en el proveedor
3. Build command: *ninguno* (sitio estático)
4. Publish directory: `/` (raíz)

> **Coste**: 0€ en planes gratuitos.

---

## ✅ Checklist de calidad (antes de entregar)

- [ ] HTML valida en [validator.w3.org](https://validator.w3.org/)
- [ ] CSS valida en [jigsaw.w3.org/css-validator](https://jigsaw.w3.org/css-validator/)
- [ ] Lighthouse > 90 en Performance, Accessibility, Best Practices, SEO
- [ ] Navegable **solo con teclado** (Tab, Enter, Escape, Space en botón tema)
- [ ] Funciona con **screen reader** (NVDA, VoiceOver, JAWS) - `aria-pressed` en toggle
- [ ] Responsive en móvil (375px), tablet (768px), desktop (1440px)
- [ ] `prefers-reduced-motion` respeta animaciones
- [ ] `prefers-color-scheme` alterna modo claro/oscuro automáticamente
- [ ] Toggle tema funciona y persiste en localStorage
- [ ] Imágenes tienen `alt` significativo (no "imagen 1")
- [ ] Console sin errores ni warnings
- [ ] **Tus noticias añadidas** y funcionando

---

## 📚 Recursos para seguir aprendiendo

| Tema | Enlace |
|------|--------|
| HTML Semántico | <https://developer.mozilla.org/es/docs/Glossary/Semantics> |
| CSS Custom Properties | <https://developer.mozilla.org/es/docs/Web/CSS/Using_CSS_custom_properties> |
| BEM en español | <https://getbem.com/introduction/> |
| Modo oscuro CSS | <https://web.dev/prefers-color-scheme/> |
| localStorage | <https://developer.mozilla.org/es/docs/Web/API/Window/localStorage> |
| Accesibilidad Web (WCAG) | <https://www.w3.org/WAI/WCAG21/quickref/> |
| IntersectionObserver | <https://developer.mozilla.org/es/docs/Web/API/IntersectionObserver_API> |
| Mobile First | <https://developer.mozilla.org/es/docs/Web/Progressive_web_apps/Responsive/Mobile_first> |
| Variable Fonts / Playfair | <https://fonts.google.com/specimen/Playfair+Display> |
| Vanilla JS Patterns | <https://github.com/mjavascript/mastering-modular-javascript> |

---

## 📄 Licencia

- **Contenido** (textos, imágenes): [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)
- **Código** (HTML, CSS, JS): [MIT](https://opensource.org/licenses/MIT)

---

## 👨‍💻 Autor

**Copete** — Alumno 2º DAW  
¿Preguntas? ¿Sugerencias? → Abre un *issue* o escríbeme.

---

> *"El código se escribe para que lo lean humanos, y solo incidentalmente para que lo ejecuten máquinas."*  
> — Harold Abelson, SICP