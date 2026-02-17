# Sistema de Posts del Blog

## Estructura de archivos

```
WEEB/
├── index.html          # Página principal con vista previa de posts
├── about.html          # Página sobre mí
├── posts.json          # Base de datos de posts
├── styles.css          # Estilos globales
├── script.js           # JavaScript principal
├── posts/
│   ├── post.html      # Plantilla para posts individuales
│   └── post.js        # JavaScript para cargar posts individuales
└── images/            # Imágenes del blog
```

## Cómo añadir un nuevo post

1. **Añade la entrada en `posts.json`:**

```json
{
    "id": 4,
    "slug": "mi-nuevo-post",
    "title": "Mi Nuevo Post",
    "date": "2026-01-04",
    "excerpt": "Breve descripción del post...",
    "image": "images/post4.jpg",
    "tags": ["etiqueta1", "etiqueta2"],
    "content": "<h2>Título</h2><p>Contenido del post en HTML...</p>"
}
```

2. **Campos obligatorios:**
   - `id`: Número único e incremental
   - `slug`: Identificador único (sin espacios, usa guiones)
   - `title`: Título del post
   - `date`: Fecha en formato YYYY-MM-DD
   - `excerpt`: Resumen corto (mostrado en la página principal)
   - `image`: Ruta de la imagen destacada
   - `tags`: Array de etiquetas
   - `content`: Contenido completo en HTML

3. **El contenido puede incluir:**
   - `<h2>`, `<h3>`: Subtítulos
   - `<p>`: Párrafos
   - `<ul>` y `<ol>`: Listas
   - `<strong>`: Texto en negrita
   - `<a href="">`: Enlaces

## Funcionalidades

- ✅ Posts clicables que abren página completa
- ✅ Buscador por texto (título, contenido, etiquetas)
- ✅ Filtro por rango de fechas
- ✅ Diseño responsive
- ✅ Modo oscuro/claro
- ✅ Breadcrumb de navegación
- ✅ URLs amigables con slugs
