# Sitio Web: Todo lo que hace un Product Manager

Este sitio web muestra de manera visual y estructurada todas las responsabilidades y actividades de un Product Manager, basado en el diagrama del PDF proporcionado.

## 🚀 Características

- **Diseño Moderno**: Interfaz limpia y profesional con gradientes y animaciones suaves
- **Responsive**: Se adapta perfectamente a dispositivos móviles, tablets y escritorio
- **Interactivo**: Animaciones y efectos hover para mejorar la experiencia del usuario
- **Estructurado**: Organizado en secciones claras y fáciles de navegar

## 📁 Estructura del Proyecto

```
Product management/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # JavaScript para interactividad
├── README.md           # Este archivo
└── diagram.png         # Imagen del diagrama (opcional)
```

## 🛠️ Cómo Usar

### Opción 1: Abrir directamente
1. Simplemente abre el archivo `index.html` en tu navegador
2. El sitio funcionará completamente sin necesidad de servidor

### Opción 2: Servidor local (recomendado)
1. Si tienes Python instalado:
   ```bash
   python -m http.server 8000
   ```
2. Abre tu navegador en: `http://localhost:8000`

3. Si tienes Node.js instalado:
   ```bash
   npx http-server
   ```

## 📝 Personalización

### Agregar el Diagrama del PDF

Para mostrar el diagrama del PDF en el sitio:

1. **Opción A - Convertir PDF a imagen:**
   - Abre el PDF en un visor
   - Exporta o captura la página del diagrama como imagen (PNG o JPG)
   - Guarda la imagen como `diagram.png` en la misma carpeta
   - El sitio la cargará automáticamente

2. **Opción B - Insertar manualmente:**
   - Edita `index.html`
   - Encuentra la sección `<div class="diagram-container">`
   - Reemplaza el placeholder con:
     ```html
     <img src="diagram.png" alt="Diagrama de Product Manager" class="diagram-image">
     ```

### Modificar el Contenido

1. **Editar las tarjetas de responsabilidades:**
   - Abre `index.html`
   - Busca la sección con clase `cards-grid`
   - Modifica los elementos dentro de cada `.card` según el contenido de tu PDF

2. **Editar el timeline:**
   - Busca la sección con clase `timeline-section`
   - Modifica los elementos `.timeline-item` según tu diagrama

3. **Personalizar colores:**
   - Abre `styles.css`
   - Modifica las variables CSS en `:root` al inicio del archivo

## 🎨 Personalización de Colores

En `styles.css`, puedes cambiar los colores principales modificando estas variables:

```css
:root {
    --primary-color: #6366f1;      /* Color principal */
    --primary-dark: #4f46e5;       /* Color principal oscuro */
    --secondary-color: #8b5cf6;    /* Color secundario */
    --accent-color: #ec4899;       /* Color de acento */
    /* ... más variables */
}
```

## 📱 Compatibilidad

- ✅ Chrome/Edge (últimas versiones)
- ✅ Firefox (últimas versiones)
- ✅ Safari (últimas versiones)
- ✅ Dispositivos móviles (iOS y Android)

## 🔧 Próximos Pasos

1. Extrae el contenido específico del PDF
2. Reemplaza el contenido de ejemplo con la información real del diagrama
3. Agrega la imagen del diagrama si lo deseas
4. Personaliza los colores y estilos según tus preferencias
5. Agrega más secciones si es necesario

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y comercial.

---

**Nota**: Si necesitas ayuda para extraer el contenido específico del PDF o personalizar el sitio con la información exacta del diagrama, por favor comparte los detalles y te ayudaré a actualizarlo.
