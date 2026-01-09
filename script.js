// Estado de la aplicación
let currentLanguage = 'en';
let currentTab = 'intro';
let allItems = {}; // Almacenar todos los items para búsqueda rápida

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupLanguageToggle();
    setupTabs();
    setupModal();
    setupMetricsPillar();
});

// Inicializar aplicación
function initializeApp() {
    buildItemsIndex();
    renderAllTabs();
    updateLanguageElements();
    setupMetricsPillar();
    
    // Si el tab activo es templates, renderizarlo
    if (currentTab === 'templates') {
        setTimeout(() => renderTemplates(), 100);
    }
}

// Construir índice de todos los items para búsqueda rápida
function buildItemsIndex() {
    allItems = {};
    const data = pmData[currentLanguage];
    
    data.sections.forEach(section => {
        section.items.forEach(category => {
            if (category.items) {
                category.items.forEach(item => {
                    if (item.detail) {
                        allItems[item.id] = item;
                    }
                    // Si tiene sub-items
                    if (item.items) {
                        item.items.forEach(subItem => {
                            if (subItem.detail) {
                                allItems[subItem.id] = subItem;
                            }
                        });
                    }
                });
            }
        });
    });
}

// Renderizar contenido de una sección
function renderSection(section, showTitle = false) {
    let html = '';
    
    if (showTitle) {
        html += `<h2 class="section-title-main">${section.title}</h2>`;
        html += `<p class="section-description">${section.description}</p>`;
    }
    
    section.items.forEach(category => {
        html += `
            <div class="category-block">
                <h3 class="category-title">${category.title}</h3>
                <ul class="items-list">
        `;
        
        if (category.items) {
            category.items.forEach(item => {
                if (item.detail) {
                    // Item simple con detalle
                    html += `
                        <li class="clickable-item" data-item-id="${item.id}">
                            <span class="item-name">${item.name}</span>
                            <span class="item-icon">ℹ️</span>
                        </li>
                    `;
                } else if (item.items) {
                    // Item con sub-items
                    html += `
                        <li class="parent-item">
                            <span class="item-name">${item.title || item.name}</span>
                            <ul class="sub-items-list">
                    `;
                    item.items.forEach(subItem => {
                        html += `
                            <li class="clickable-item" data-item-id="${subItem.id}">
                                <span class="item-name">${subItem.name}</span>
                                <span class="item-icon">ℹ️</span>
                            </li>
                        `;
                    });
                    html += `</ul></li>`;
                } else {
                    // Item sin detalle (solo nombre)
                    html += `<li class="item-name">${item.name}</li>`;
                }
            });
        }
        
        html += `</ul></div>`;
    });
    
    return html;
}

// Renderizar todos los tabs
function renderAllTabs() {
    const data = pmData[currentLanguage];
    
    // Encontrar cada sección
    const strategicSection = data.sections.find(s => s.id === 'strategic');
    const tacticalSection = data.sections.find(s => s.id === 'tactical');
    const meetingsSection = data.sections.find(s => s.id === 'meetings');
    const knowledgeSection = data.sections.find(s => s.id === 'knowledge');
    
    // Renderizar tab Estratégico
    if (strategicSection) {
        const strategicContent = document.getElementById('strategicContent');
        strategicContent.innerHTML = renderSection(strategicSection, true);
    }
    
    // Renderizar tab Táctico
    if (tacticalSection) {
        const tacticalContent = document.getElementById('tacticalContent');
        tacticalContent.innerHTML = renderSection(tacticalSection, true);
    }
    
    // Renderizar tab Reuniones
    if (meetingsSection) {
        const meetingsContent = document.getElementById('meetingsContent');
        meetingsContent.innerHTML = renderSection(meetingsSection, true);
    }
    
    // Agregar event listeners a los items clickeables en todos los tabs
    attachClickListeners();
}

// Agregar event listeners a items clickeables
function attachClickListeners() {
    document.querySelectorAll('.clickable-item').forEach(item => {
        // Remover listeners anteriores si existen
        item.replaceWith(item.cloneNode(true));
    });
    
    // Agregar nuevos listeners
    document.querySelectorAll('.clickable-item').forEach(item => {
        item.addEventListener('click', function() {
            const itemId = this.getAttribute('data-item-id');
            showModal(itemId);
        });
    });
    
    // Setup clickable tools
    document.querySelectorAll('.clickable-tool').forEach(tool => {
        tool.addEventListener('click', function() {
            const toolId = this.getAttribute('data-tool');
            if (toolId === 'jira') {
                showModal('jira-tool');
            }
        });
    });
}

// Configurar tabs
function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remover active de todos los botones y contenidos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Agregar active al botón y contenido seleccionado
            this.classList.add('active');
            const targetContent = document.getElementById(`${targetTab}Tab`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
            
            currentTab = targetTab;
            
            // Re-attach listeners después de cambiar tab (solo si no es intro)
            if (targetTab !== 'intro') {
                setTimeout(() => attachClickListeners(), 100);
            }
            
            // Renderizar templates si es el tab de templates
            if (targetTab === 'templates') {
                setTimeout(() => renderTemplates(), 150);
            }
        });
    });
}

// Configurar toggle de idioma
function setupLanguageToggle() {
    const langBtn = document.getElementById('languageBtn');
    // Inicializar el texto del botón según el idioma actual
    langBtn.textContent = currentLanguage === 'es' ? 'EN' : 'ES';
    
    langBtn.addEventListener('click', function() {
        currentLanguage = currentLanguage === 'es' ? 'en' : 'es';
        langBtn.textContent = currentLanguage === 'es' ? 'EN' : 'ES';
        initializeApp();
        
        // Si estamos en el tab de templates, re-renderizar
        if (currentTab === 'templates') {
            renderTemplates();
        }
    });
}

// Actualizar elementos con traducción
function updateLanguageElements() {
    document.querySelectorAll('[data-es][data-en]').forEach(element => {
        element.textContent = element.getAttribute(`data-${currentLanguage}`);
    });
}

// Configurar modal
function setupModal() {
    const modal = document.getElementById('detailModal');
    const closeBtn = document.querySelector('.modal-close');
    
    function closeModal() {
        modal.style.display = 'none';
        const scrollY = document.body.dataset.scrollY || '0';
        
        // Restaurar estilos del body
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.height = '';
        document.body.classList.remove('modal-open');
        
        // Restaurar scroll después de un pequeño delay para asegurar que los estilos se aplicaron
        setTimeout(() => {
            window.scrollTo(0, parseInt(scrollY, 10));
        }, 10);
    }
    
    function openModal() {
        // Guardar la posición del scroll antes de bloquear
        const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
        document.body.dataset.scrollY = scrollY;
        
        // Bloquear scroll
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollY}px`;
        document.body.style.width = '100%';
        document.body.style.overflow = 'hidden';
        document.body.classList.add('modal-open');
        
        modal.style.display = 'block';
    }
    
    closeBtn.addEventListener('click', closeModal);
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Cerrar con ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
    
    // Guardar funciones para uso global
    window.closeModal = closeModal;
    window.openModal = openModal;
}

// Mostrar modal con detalles
function showModal(itemId) {
    const item = allItems[itemId];
    if (!item) return;
    
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    // Verificar si hay información enriquecida para este item
    const enriched = enrichedData[currentLanguage] && enrichedData[currentLanguage][itemId];
    
    if (enriched) {
        // Mostrar información enriquecida
        modalTitle.textContent = enriched.title;
        modalBody.innerHTML = `
            <p class="basic-detail">${item.detail}</p>
            ${enriched.content}
        `;
    } else {
        // Mostrar solo el detalle básico
        modalTitle.textContent = item.name;
        modalBody.innerHTML = `<p>${item.detail}</p>`;
    }
    
    // Bloquear scroll del body
    const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
    document.body.dataset.scrollY = scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    
    modal.style.display = 'block';
}

// Configurar el click en el pilar de Métricas
function setupMetricsPillar() {
    const metricsPillar = document.getElementById('metricsPillar');
    if (metricsPillar) {
        metricsPillar.addEventListener('click', function() {
            showMetricsModal();
        });
    }
}

// Mostrar modal de métricas
function showMetricsModal() {
    const data = metricsData[currentLanguage];
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = data.title;
    
    let html = `<p class="metrics-description">${data.description}</p>`;
    
    // Mostrar métricas básicas
    const basicMetricsTitle = currentLanguage === 'es' ? 'Métricas Básicas' : 'Basic Metrics';
    html += `<h3 class="metrics-category-title">${basicMetricsTitle}</h3>`;
    html += '<div class="metrics-list">';
    
    data.metrics.forEach((metric, index) => {
        html += `
            <div class="metric-item">
                <h3 class="metric-name">${index + 1}. ${metric.name}</h3>
                <div class="metric-detail">
                    <p><strong>${currentLanguage === 'es' ? 'Qué mide' : 'What it measures'}:</strong> ${metric.what}</p>
                    <p><strong>${currentLanguage === 'es' ? 'Cómo se mide' : 'How it\'s measured'}:</strong> ${metric.how}</p>
                    <p><strong>${currentLanguage === 'es' ? 'Por qué es importante' : 'Why it\'s important'}:</strong> ${metric.why}</p>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    
    // Mostrar categorías de métricas
    if (data.categories) {
        data.categories.forEach(category => {
            html += `<h3 class="metrics-category-title">${category.name}</h3>`;
            html += `<p class="category-description">${category.description}</p>`;
            
            if (category.metrics && category.metrics.length > 0) {
                html += '<div class="metrics-list">';
            
                category.metrics.forEach(metric => {
                html += `
                    <div class="metric-item">
                        <h3 class="metric-name">${metric.name}</h3>
                        <div class="metric-detail">
                            <p><strong>${currentLanguage === 'es' ? 'Qué mide' : 'What it measures'}:</strong> ${metric.what}</p>
                            <p><strong>${currentLanguage === 'es' ? 'Cómo se mide' : 'How it\'s measured'}:</strong> ${metric.how}</p>
                            <p><strong>${currentLanguage === 'es' ? 'Por qué es importante' : 'Why it\'s important'}:</strong> ${metric.why}</p>
                `;
                
                // Si tiene breakdown (como AARRR)
                if (metric.breakdown) {
                    const breakdownTitle = currentLanguage === 'es' ? 'Desglose:' : 'Breakdown:';
                    html += `<div class="breakdown-section"><h4>${breakdownTitle}</h4><ul>`;
                    for (const [key, value] of Object.entries(metric.breakdown)) {
                        html += `<li><strong>${key}:</strong> ${value}</li>`;
                    }
                    html += '</ul></div>';
                }
                
                html += `</div></div>`;
                });
                
                html += '</div>';
            }
        });
    }
    
    modalBody.innerHTML = html;
    // Bloquear scroll del body
    const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
    document.body.dataset.scrollY = scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    
    modal.style.display = 'block';
}

// Animaciones de entrada
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animación
setTimeout(() => {
    document.querySelectorAll('.category-block').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}, 100);

// Renderizar templates
function renderTemplates() {
    const templatesContent = document.getElementById('templatesContent');
    if (!templatesContent) {
        console.error('templatesContent not found');
        return;
    }
    
    if (typeof templatesData === 'undefined') {
        console.error('templatesData is not defined. Make sure templates-data.js is loaded.');
        templatesContent.innerHTML = '<p>Error: Templates data not loaded. Please refresh the page.</p>';
        return;
    }
    
    const data = templatesData[currentLanguage];
    if (!data) {
        console.error('No templates data for language:', currentLanguage);
        return;
    }
    
    // Ordenar templates por orden de ejecución
    const sortedTemplates = [...data.templates].sort((a, b) => a.order - b.order);
    
    let html = `
        <div class="templates-container">
            <h2 class="templates-title">${data.title}</h2>
            <p class="templates-description">${data.description}</p>
            
            <div class="templates-list">
    `;
    
    sortedTemplates.forEach((template, index) => {
        html += `
            <div class="template-accordion">
                <div class="template-accordion-header" data-template-id="${template.id}">
                    <div class="template-header-content">
                        <span class="template-order">${template.order}</span>
                        <h3 class="template-name">${template.name}</h3>
                    </div>
                    <span class="accordion-icon">▼</span>
                </div>
                <div class="template-accordion-content">
                    <div class="template-info">
                        <p class="template-description">${template.description}</p>
                        <div class="template-meta">
                            <div class="meta-item">
                                <strong>${currentLanguage === 'es' ? 'Cuándo:' : 'When:'}</strong>
                                <span>${template.when}</span>
                            </div>
                            <div class="meta-item">
                                <strong>${currentLanguage === 'es' ? 'Cómo:' : 'How:'}</strong>
                                <span>${template.how}</span>
                            </div>
                        </div>
                    </div>
                    <div class="template-example">
                        <h4>${currentLanguage === 'es' ? 'Ejemplo:' : 'Example:'}</h4>
                        <div class="example-content">
                            ${formatExample(template.example)}
                        </div>
                    </div>
                    <button class="template-view-btn" data-template-id="${template.id}">
                        ${currentLanguage === 'es' ? 'Ver Plantilla' : 'View Template'}
                    </button>
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
    `;
    
    templatesContent.innerHTML = html;
    
    // Agregar event listeners a los headers del acordeón
    document.querySelectorAll('.template-accordion-header').forEach(header => {
        header.addEventListener('click', function(e) {
            // Si el clic fue en el botón, no hacer toggle
            if (e.target.closest('.template-view-btn')) {
                return;
            }
            
            const accordion = this.parentElement;
            const content = accordion.querySelector('.template-accordion-content');
            const icon = this.querySelector('.accordion-icon');
            
            // Verificar si está abierto usando la clase active (más confiable)
            const isOpen = accordion.classList.contains('active');
            
            // Toggle del acordeón
            if (isOpen) {
                content.style.display = 'none';
                icon.textContent = '▶';
                accordion.classList.remove('active');
            } else {
                content.style.display = 'block';
                icon.textContent = '▼';
                accordion.classList.add('active');
            }
        });
    });
    
    // Agregar event listeners a los botones (evitar propagación)
    document.querySelectorAll('.template-view-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Evitar que se active el toggle del acordeón
            const templateId = this.getAttribute('data-template-id');
            showTemplateModal(templateId);
        });
    });
}

// Formatear ejemplo
function formatExample(example) {
    if (!example) return '<p>No example available</p>';
    
    if (typeof example === 'string') {
        return `<p>${example}</p>`;
    }
    
    if (Array.isArray(example)) {
        return `<ul>${example.map(item => `<li>${item}</li>`).join('')}</ul>`;
    }
    
    if (typeof example === 'object') {
        let html = '<ul>';
        for (const [key, value] of Object.entries(example)) {
            if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
                html += `<li><strong>${key}:</strong> ${formatExample(value)}</li>`;
            } else if (Array.isArray(value)) {
                html += `<li><strong>${key}:</strong> <ul>${value.map(item => `<li>${item}</li>`).join('')}</ul></li>`;
            } else {
                html += `<li><strong>${key}:</strong> ${value}</li>`;
            }
        }
        html += '</ul>';
        return html;
    }
    
    return `<p>${example}</p>`;
}

// Mostrar modal de template
function showTemplateModal(templateId) {
    if (typeof templatesData === 'undefined') {
        console.error('templatesData is not defined');
        return;
    }
    
    const data = templatesData[currentLanguage];
    if (!data) {
        console.error('No templates data for language:', currentLanguage);
        return;
    }
    
    const template = data.templates.find(t => t.id === templateId);
    
    if (!template) {
        console.error('Template not found:', templateId);
        return;
    }
    
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalTitle || !modalBody) {
        console.error('Modal elements not found');
        return;
    }
    
    modalTitle.textContent = template.name;
    
    let html = `
        <div class="template-modal-content">
            <div class="template-info-section">
                <p><strong>${currentLanguage === 'es' ? 'Descripción:' : 'Description:'}</strong> ${template.description}</p>
                <p><strong>${currentLanguage === 'es' ? 'Cuándo usar:' : 'When to use:'}</strong> ${template.when}</p>
                <p><strong>${currentLanguage === 'es' ? 'Cómo hacerlo:' : 'How to do it:'}</strong> ${template.how}</p>
            </div>
            
            <div class="template-example-section">
                <h3>${currentLanguage === 'es' ? 'Ejemplo:' : 'Example:'}</h3>
                <div class="example-box">
                    ${formatExample(template.example)}
                </div>
            </div>
            
            <div class="template-template-section">
                <h3>${currentLanguage === 'es' ? 'Plantilla:' : 'Template:'}</h3>
                <div class="template-box">
                    ${template.template}
                </div>
            </div>
        </div>
    `;
    
    modalBody.innerHTML = html;
    modal.style.display = 'block';
}
