# Guía de Diseño Integral para CubaChop

## Enfoque de Diseño

**Estrategia**: Diseño basado en referencias de plataformas líderes de e-commerce (Shopify, Etsy) combinado con la modernidad visual de productos SaaS como Linear y Stripe. El objetivo es crear una experiencia visualmente superior a BizneCubano, con énfasis en gradientes modernos, espaciado generoso y jerarquía tipográfica clara.

## Principios de Diseño Fundamentales

1. **Modernidad Visual**: Gradientes sutiles, sombras suaves (shadow-lg, shadow-xl), bordes redondeados (rounded-xl, rounded-2xl)
2. **Espaciado Generoso**: Respiración visual que comunique profesionalismo
3. **Jerarquía Clara**: Diferenciación visual inmediata entre secciones principales y secundarias

## Sistema Tipográfico

**Fuentes**: 
- **Display/Títulos**: Inter (weights: 700, 800, 900) - Para héroes y títulos principales
- **Cuerpo**: Inter (weights: 400, 500, 600) - Para contenido y subtítulos

**Escala Tipográfica**:
- Hero Principal: text-6xl md:text-7xl lg:text-8xl (font-black)
- Títulos de Sección: text-4xl md:text-5xl (font-bold)
- Subtítulos: text-2xl md:text-3xl (font-semibold)
- Cuerpo Grande: text-lg md:text-xl (font-medium)
- Cuerpo Normal: text-base (font-normal)
- Texto Pequeño: text-sm (font-normal)

## Sistema de Espaciado

**Unidades Tailwind Principales**: 4, 6, 8, 12, 16, 20, 24, 32
- Espaciado interno de componentes: p-6, p-8
- Espaciado entre secciones: py-20 (móvil: py-12)
- Espaciado de contenedores: max-w-7xl mx-auto px-4 md:px-6 lg:px-8
- Gaps en grids: gap-6, gap-8, gap-12

## Estructura de Página de Inicio

### 1. Hero Section (100vh en desktop)
- **Layout**: Centrado con imagen de fondo difuminada (backdrop-blur-sm con overlay de gradiente)
- **Contenido**: 
  - Logo CubaChop (h-12 md:h-16)
  - Titular principal en 2 líneas máximo con gradient text effect
  - Subtítulo descriptivo (max-w-3xl)
  - 2 CTAs horizontales: Primario (bg con gradiente + sombra) + Secundario (outline con backdrop-blur)
  - Indicador de scroll animado en la parte inferior
- **Imagen Hero**: Imagen vibrante de emprendedores cubanos o productos cubanos con overlay de gradiente

### 2. Sección "Múltiples Oportunidades" (3 columnas)
- Grid de 3 tarjetas (grid-cols-1 md:grid-cols-3)
- Cada tarjeta: Icono grande superior, título, descripción, botón CTA
- Hover effect: transform scale-105, sombra expandida
- Bordes con gradiente sutil

### 3. Características Principales (Grid 3x2)
- 6 características en grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Iconos de Heroicons a la izquierda
- Texto a la derecha con título bold + descripción
- Background con gradiente muy sutil en hover

### 4. Tipos de Productos (Horizontal showcase)
- 3 tarjetas grandes side-by-side
- Imágenes ilustrativas de productos físicos, digitales, servicios
- Overlay con título y descripción corta

### 5. CTA Intermedio (Full-width con gradiente de fondo)
- Centrado, max-w-4xl
- Título grande + botón prominente
- Padding generoso (py-24)

### 6. Categorías de Tiendas
- Introducción centrada
- Grid masonry-style de 4-5 columnas (grid-cols-2 md:grid-cols-4 lg:grid-cols-5)
- Pills/badges con iconos + nombre categoría
- Efecto hover con elevación

### 7. Testimonios (Carrusel horizontal)
- 3 testimonios visibles simultáneamente en desktop
- Tarjetas con: Logo tienda, nombre, testimonio, rating visual
- Navegación con flechas laterales
- Auto-scroll suave

### 8. Estadísticas (4 columnas centradas)
- Números grandes (text-5xl font-black) con animación count-up
- Labels descriptivos debajo
- Background con gradiente radial sutil

### 9. Tiendas Demo (3 tarjetas grandes)
- Screenshots de tiendas demo con marco de navegador
- Título + descripción + botón "Ver Demo"
- Sombra pronunciada (shadow-2xl)

### 10. FAQ Accordion
- max-w-3xl centrado
- Preguntas con iconos + / - animados
- Respuestas con slide-down animation

### 11. Newsletter Section
- Background con gradiente
- Formulario inline (email + botón submit)
- Título llamativo + beneficios en bullets

## Biblioteca de Componentes

### Botones
- **Primario**: px-8 py-4, rounded-full, text-lg font-semibold, con gradiente background, sombra, transform en hover
- **Secundario**: px-8 py-4, rounded-full, border-2, backdrop-blur, transparente
- **Tamaño estándar**: px-6 py-3, rounded-lg

### Tarjetas
- rounded-2xl, p-8, border o sombra sutil
- Hover: transform scale-105 transition-transform duration-300
- Background: white con backdrop-blur en algunas

### Navegación
- Sticky top-0 con backdrop-blur-lg
- Logo izquierda + menú centro + CTA derecha
- Mobile: Hamburger menu con slide-in panel

### Footer (Rico y completo)
- 4 columnas: Sobre CubaChop, Enlaces rápidos, Categorías populares, Newsletter
- Logos redes sociales con hover effects
- Copyright bar inferior
- Background con gradiente sutil

## Sistema de Iconos
**Librería**: Heroicons (outline para navegación, solid para features)
- Tamaños: h-6 w-6 (estándar), h-8 w-8 (features), h-12 w-12 (iconos destacados)

## Imágenes

### Imágenes Requeridas:
1. **Hero Background**: Imagen vibrante de emprendedores cubanos felices o collage de productos típicos cubanos (comida, artesanías, tecnología). Aspect ratio 16:9, optimizada para 1920px de ancho
2. **Tipos de Productos**: 3 imágenes representando productos físicos (paquetes, ropa), digitales (laptop con ebooks), servicios (persona en videollamada)
3. **Tiendas Demo**: Screenshots reales de las 3 tiendas demo con navegador frame
4. **Logos de Testimonios**: 6 logos de tiendas cubanas reales o placeholder
5. **Categorías**: Iconos/imágenes pequeñas para cada categoría (opcional, pueden ser solo iconos)

## Responsive Breakpoints
- Mobile: base (< 768px) - Stack todo verticalmente
- Tablet: md (768px - 1024px) - 2 columnas máximo
- Desktop: lg (> 1024px) - Layout completo multi-columna

## Animaciones (Uso Mínimo)
- Scroll fade-in para secciones (opacity + translateY)
- Count-up para estadísticas al entrar viewport
- Hover effects suaves (scale, shadow)
- **NO** animaciones complejas o distractivas

## Directrices de Accesibilidad
- Contraste mínimo 4.5:1 para texto
- Focus states visibles en todos los elementos interactivos
- Labels en formularios siempre presentes

Esta es una plataforma para emprendedores cubanos - el diseño debe transmitir **profesionalismo, modernidad y confianza** mientras celebra la identidad cubana.