// APLICAR TEMA ANTES DE QUE LA PÁGINA SE RENDERICE (evita parpadeo)
(function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark-mode');
    }
})();

// Variable global para almacenar todos los posts
let allPosts = [];

// Inicializar funcionalidades del header cuando la página carga
document.addEventListener('DOMContentLoaded', function() {
    initializeHeader();
    
    // Solo cargar posts si estamos en la página de inicio
    if (document.getElementById('posts-container')) {
        loadPosts();
        initializeSearch();
    }
});

// Inicializar funcionalidades del header
function initializeHeader() {
    // Configurar el botón de cambio de tema
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        // Actualizar el icono según el tema actual
        const themeIcon = document.querySelector('.theme-icon');
        const themeText = document.querySelector('.theme-text');
        
        if (document.documentElement.classList.contains('dark-mode')) {
            if (themeIcon) themeIcon.textContent = '☀️';
            if (themeText) themeText.textContent = 'Modo Claro';
        }
        
        // Evento para cambiar tema
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Configurar el botón del dropdown
    const dropdownToggle = document.getElementById('dropdown-toggle');
    const dropdownContent = document.querySelector('.dropdown-content');
    
    if (dropdownToggle && dropdownContent) {
        // Toggle dropdown al hacer clic en el botón
        dropdownToggle.addEventListener('click', function(event) {
            event.stopPropagation();
            dropdownContent.classList.toggle('show');
        });
    }
    
    // Cerrar dropdown al hacer clic fuera
    document.addEventListener('click', function(event) {
        const dropdown = document.querySelector('.dropdown');
        
        if (dropdown && dropdownContent && !dropdown.contains(event.target)) {
            dropdownContent.classList.remove('show');
        }
    });
}

// Función para cambiar entre modo claro y oscuro
function toggleTheme() {
    document.documentElement.classList.toggle('dark-mode');
    
    // Actualizar el icono y texto del botón
    const themeIcon = document.querySelector('.theme-icon');
    const themeText = document.querySelector('.theme-text');
    
    if (document.documentElement.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        if (themeIcon) themeIcon.textContent = '☀️';
        if (themeText) themeText.textContent = 'Modo Claro';
    } else {
        localStorage.setItem('theme', 'light');
        if (themeIcon) themeIcon.textContent = '🌙';
        if (themeText) themeText.textContent = 'Modo Oscuro';
    }
}

// Cargar y mostrar las entradas del blog
async function loadPosts() {
    const container = document.getElementById('posts-container');
    
    // Mostrar indicador de carga
    container.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">Cargando entradas...</p>';
    
    try {
        const response = await fetch('posts.json');
        if (!response.ok) {
            throw new Error('No se pudo cargar el archivo');
        }
        allPosts = await response.json();
        displayPosts(allPosts);
    } catch (error) {
        console.error('Error al cargar las entradas:', error);
        container.innerHTML = 
            '<p style="text-align: center; color: var(--text-light);">No hay entradas disponibles por el momento.</p>';
    }
}

function displayPosts(posts) {
    const container = document.getElementById('posts-container');
    
    if (!posts || posts.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light);">No hay entradas disponibles.</p>';
        return;
    }

    // Ordenar posts por fecha (más reciente primero)
    posts.sort((a, b) => new Date(b.date) - new Date(a.date));

    container.innerHTML = posts.map(post => `
        <article class="post-card" onclick="window.location.href='posts/post.html?slug=${post.slug}'" style="cursor: pointer;">
            <div class="post-image-container">
                <img src="${post.image}" 
                     alt="${post.title}" 
                     class="post-image" 
                     onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, var(--primary-color), var(--secondary-color))'; this.parentElement.style.minHeight='250px';">
            </div>
            <div class="post-content">
                <p class="post-date">${formatDate(post.date)}</p>
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-tags">
                    ${post.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
                </div>
            </div>
        </article>
    `).join('');
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', options);
}

// Inicializar funcionalidad de búsqueda
function initializeSearch() {
    const filterType = document.getElementById('filter-type');
    const searchInput = document.getElementById('search-input');
    const clearSearchBtn = document.getElementById('clear-search');
    const dateFrom = document.getElementById('date-from');
    const dateTo = document.getElementById('date-to');
    const clearDatesBtn = document.getElementById('clear-dates');
    const textFilterGroup = document.getElementById('text-filter-group');
    const dateFilterGroup = document.getElementById('date-filter-group');
    
    // Cambiar entre filtro de texto y fecha
    filterType.addEventListener('change', function() {
        if (this.value === 'text') {
            textFilterGroup.classList.remove('hidden');
            dateFilterGroup.classList.add('hidden');
            // Limpiar filtros de fecha y mostrar todos los posts
            dateFrom.value = '';
            dateTo.value = '';
            filterPosts();
        } else {
            textFilterGroup.classList.add('hidden');
            dateFilterGroup.classList.remove('hidden');
            // Limpiar búsqueda de texto y mostrar todos los posts
            searchInput.value = '';
            filterPosts();
        }
    });
    
    // Búsqueda de texto
    searchInput.addEventListener('input', filterPosts);
    
    // Limpiar búsqueda de texto
    clearSearchBtn.addEventListener('click', function() {
        searchInput.value = '';
        filterPosts();
    });
    
    // Filtrar por fechas
    dateFrom.addEventListener('change', filterPosts);
    dateTo.addEventListener('change', filterPosts);
    
    // Limpiar fechas
    clearDatesBtn.addEventListener('click', function() {
        dateFrom.value = '';
        dateTo.value = '';
        filterPosts();
    });
}

// Filtrar posts según el criterio seleccionado
function filterPosts() {
    const filterType = document.getElementById('filter-type').value;
    const searchInfo = document.getElementById('search-results-info');
    let filteredPosts = [...allPosts];
    
    if (filterType === 'text') {
        const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();
        
        if (searchTerm) {
            filteredPosts = allPosts.filter(post => {
                const titleMatch = post.title.toLowerCase().includes(searchTerm);
                const excerptMatch = post.excerpt.toLowerCase().includes(searchTerm);
                const tagsMatch = post.tags.some(tag => tag.toLowerCase().includes(searchTerm));
                return titleMatch || excerptMatch || tagsMatch;
            });
            
            // Mostrar información de resultados
            searchInfo.classList.remove('hidden');
            searchInfo.textContent = `Se encontraron ${filteredPosts.length} resultado(s) para "${searchTerm}"`;
        } else {
            searchInfo.classList.add('hidden');
        }
    } else {
        const dateFromValue = document.getElementById('date-from').value;
        const dateToValue = document.getElementById('date-to').value;
        
        if (dateFromValue || dateToValue) {
            filteredPosts = allPosts.filter(post => {
                const postDate = new Date(post.date);
                
                if (dateFromValue && dateToValue) {
                    const fromDate = new Date(dateFromValue);
                    const toDate = new Date(dateToValue);
                    return postDate >= fromDate && postDate <= toDate;
                } else if (dateFromValue) {
                    const fromDate = new Date(dateFromValue);
                    return postDate >= fromDate;
                } else if (dateToValue) {
                    const toDate = new Date(dateToValue);
                    return postDate <= toDate;
                }
                return true;
            });
            
            // Mostrar información de resultados
            searchInfo.classList.remove('hidden');
            let dateInfo = '';
            if (dateFromValue && dateToValue) {
                dateInfo = `entre ${formatDate(dateFromValue)} y ${formatDate(dateToValue)}`;
            } else if (dateFromValue) {
                dateInfo = `desde ${formatDate(dateFromValue)}`;
            } else {
                dateInfo = `hasta ${formatDate(dateToValue)}`;
            }
            searchInfo.textContent = `Se encontraron ${filteredPosts.length} entrada(s) ${dateInfo}`;
        } else {
            searchInfo.classList.add('hidden');
        }
    }
    
    displayPosts(filteredPosts);
}
