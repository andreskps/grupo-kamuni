# Kamuni Product Cards - Documentación

## Descripción

Las **Kamuni Product Cards** son tarjetas de producto modernas y minimalistas diseñadas siguiendo los principios de UX/UI más actuales. Están optimizadas para e-commerce y perfectamente integradas con Shopify.

## Características Principales

### 🎨 **Diseño Moderno y Minimalista**
- Tarjetas limpias con esquinas redondeadas
- Animaciones suaves y transiciones fluidas
- Soporte para modo oscuro automático
- Diseño responsive para todos los dispositivos

### 🔧 **Totalmente Personalizable**
- 3 estilos de tarjeta: Minimalista, Elevada, Con borde
- 3 proporciones de imagen: Cuadrada, Vertical, Horizontal
- Colores y tipografías personalizables
- Opciones de mostrar/ocultar elementos

### ⚡ **Optimizado para Rendimiento**
- Lazy loading de imágenes
- CSS modular y optimizado
- Soporte para imágenes responsivas
- Accesibilidad completa (WCAG)

### 🛒 **Funciones de E-commerce**
- Botón de compra rápida
- Badges de descuento y agotado
- Imagen secundaria en hover
- Calificaciones y reviews
- Soporte para precios comparativos

## Archivos Incluidos

```
snippets/
├── kamuni-product-card.liquid     # Tarjeta de producto principal

sections/
├── kamuni-featured-products.liquid # Sección de productos destacados

assets/
├── component-kamuni-product-card.css # Estilos CSS modulares
```

## Uso Básico

### Como Snippet Individual

```liquid
{% render 'kamuni-product-card', 
   product: product,
   show_vendor: true,
   show_rating: true,
   card_style: 'minimal'
%}
```

### Como Sección Completa

1. Agregar la sección `kamuni-featured-products.liquid` al tema
2. Configurar desde el editor de Shopify:
   - Seleccionar colección de productos
   - Ajustar número de columnas
   - Personalizar colores y tipografías
   - Activar/desactivar elementos

## Parámetros Disponibles

### Tarjeta de Producto (`kamuni-product-card`)

| Parámetro | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `product` | Object | - | **Requerido.** Objeto de producto de Shopify |
| `show_vendor` | Boolean | `false` | Mostrar marca/vendedor |
| `show_rating` | Boolean | `false` | Mostrar calificaciones |
| `show_quick_add` | Boolean | `true` | Mostrar botón de compra |
| `show_secondary_image` | Boolean | `true` | Imagen secundaria en hover |
| `card_style` | String | `'minimal'` | Estilo: `minimal`, `elevated`, `outlined` |
| `image_ratio` | String | `'square'` | Proporción: `square`, `portrait`, `landscape` |
| `lazy_load` | Boolean | `true` | Carga perezosa de imágenes |
| `skip_styles` | Boolean | `false` | Omitir carga de CSS |
| `section_id` | String | `'product-card'` | ID de la sección contenedora |

## Estilos de Tarjeta

### 1. **Minimal** (`minimal`)
- Sombra ligera y sutil
- Diseño limpio y espacioso
- Ideal para tiendas minimalistas

### 2. **Elevated** (`elevated`)
- Sombra más pronunciada
- Efecto de elevación
- Perfecto para destacar productos

### 3. **Outlined** (`outlined`)
- Sin sombra, solo borde
- Aspecto más formal
- Ideal para catálogos profesionales

## Proporciones de Imagen

### 1. **Square** (`square`)
- Ratio 1:1
- Ideal para productos simétricos
- Máxima consistencia visual

### 2. **Portrait** (`portrait`)
- Ratio 3:4 (vertical)
- Perfecto para ropa y moda
- Muestra más detalle del producto

### 3. **Landscape** (`landscape`)
- Ratio 4:3 (horizontal)
- Ideal para electrónicos
- Enfoque en características

## Personalización Avanzada

### Colores CSS Variables

```css
:root {
  --kamuni-card-bg: #ffffff;
  --kamuni-card-shadow: rgba(0, 0, 0, 0.1);
  --kamuni-card-border: #e5e7eb;
  --kamuni-card-hover-shadow: rgba(0, 0, 0, 0.15);
  --kamuni-accent-color: #f97316;
  --kamuni-text-primary: #1f2937;
  --kamuni-text-secondary: #6b7280;
}
```

### Tipografías Disponibles

- `font-cabo-rounded` - Títulos y elementos destacados
- `font-helvetica` - Texto general y precios
- `font-mermaid` - Alternativa decorativa
- `font-rounded-elegance` - Elegante y moderna

## Buenas Prácticas

### 📱 **Responsive Design**
- Las tarjetas se adaptan automáticamente
- Optimizadas para móviles primero
- Prueba en diferentes dispositivos

### 🚀 **Rendimiento**
- Usa `lazy_load: true` para imágenes
- Activa `skip_styles: true` en loops grandes
- Optimiza imágenes antes de subir

### ♿ **Accesibilidad**
- Alt texts descriptivos en imágenes
- Contraste adecuado de colores
- Navegación por teclado funcional

### 🎯 **UX/UI**
- Mantén consistencia en toda la tienda
- No sobrecargues con información
- Prioriza la claridad sobre la creatividad

## Integración con Shopify

### Metafields Soportados

```liquid
product.metafields.reviews.rating.value      # Calificación promedio
product.metafields.reviews.rating_count      # Número de reseñas
product.metafields.custom.badge              # Badge personalizado
```

### Configuración Recomendada

1. **Configurar metafields** para reviews en Shopify Admin
2. **Optimizar imágenes** de productos (WebP recomendado)
3. **Configurar colecciones** para productos destacados
4. **Testear en móvil** antes de publicar

## Solución de Problemas

### Las imágenes no cargan
- Verificar que el producto tenga imágenes asignadas
- Comprobar URLs de imágenes en Shopify
- Revisar configuración de lazy loading

### Estilos no se aplican
- Asegurar que `skip_styles: false`
- Verificar que el CSS esté en `/assets/`
- Comprobar orden de carga de stylesheets

### Problemas de responsive
- Verificar configuración de columnas
- Revisar breakpoints en CSS
- Testear en dispositivos reales

## Soporte y Actualizaciones

Para soporte técnico o mejoras:
1. Revisar la documentación completa
2. Verificar configuración paso a paso
3. Testear en entorno de desarrollo primero

---

**¡Disfruta creando una experiencia de compra excepcional con las Kamuni Product Cards!** 🛍️✨
