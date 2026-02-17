// Cargar el post individual basado en el parámetro de la URL
document.addEventListener('DOMContentLoaded', function() {
    loadIndividualPost();
});

async function loadIndividualPost() {
    // Obtener el slug del post de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const postSlug = urlParams.get('slug');
    
    const container = document.getElementById('post-container');
    
    if (!postSlug) {
        container.innerHTML = `
            <div class="post-error">
                <h2>Error</h2>
                <p>No se especificó ninguna entrada para mostrar.</p>
                <a href="../index.html" class="btn-back">Volver al inicio</a>
            </div>
        `;
        return;
    }
    
    try {
        // Cargar todos los posts
        const response = await fetch('../posts.json');
        if (!response.ok) {
            throw new Error('No se pudo cargar el archivo');
        }
        
        const posts = await response.json();
        const post = posts.find(p => p.slug === postSlug);
        
        if (!post) {
            container.innerHTML = `
                <div class="post-error">
                    <h2>Entrada no encontrada</h2>
                    <p>Lo sentimos, la entrada que buscas no existe.</p>
                    <a href="../index.html" class="btn-back">Volver al inicio</a>
                </div>
            `;
            return;
        }
        
        // Actualizar el título de la página
        document.getElementById('post-title').textContent = `${post.title} - Mi Blog Personal`;
        document.getElementById('breadcrumb-title').textContent = post.title;
        
        // Renderizar el post completo
        renderFullPost(post);
        
    } catch (error) {
        console.error('Error al cargar la entrada:', error);
        container.innerHTML = `
            <div class="post-error">
                <h2>Error al cargar</h2>
                <p>Hubo un problema al cargar la entrada. Por favor, intenta de nuevo más tarde.</p>
                <a href="../index.html" class="btn-back">Volver al inicio</a>
            </div>
        `;
    }
}

function renderFullPost(post) {
    const container = document.getElementById('post-container');
    
    container.innerHTML = `
        <header class="post-header">
            <div class="post-meta-info">
                <time class="post-date-full">${formatDate(post.date)}</time>
                <div class="post-tags-full">
                    ${post.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
                </div>
            </div>
            <h1 class="post-title-full">${post.title}</h1>
        </header>
        
        <div class="post-featured-image">
            <img src="../${post.image}" 
                 alt="${post.title}" 
                 onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, var(--primary-color), var(--secondary-color))'; this.parentElement.style.minHeight='400px';">
        </div>
        
        <div class="post-content-full">
            ${post.content}
        </div>
        
        <footer class="post-footer">
            <a href="../index.html" class="btn-back">← Volver a todas las entradas</a>
        </footer>
    `;
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', options);
}
