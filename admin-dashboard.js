// Admin Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Verificar autenticação
    checkAuthentication();
    
    // Carregar nome do usuário
    loadUserInfo();
    
    // Navegação entre seções
    setupNavigation();
    
    // Funcionalidade de logout
    setupLogout();
    
    // Funcionalidades do modal de serviços
    setupServiceModal();
    
    // Funcionalidades da tabela de serviços
    setupServicesTable();
    
    // Funcionalidades das mensagens
    setupMessages();
    
    // Funcionalidades das configurações
    setupSettings();
    
    console.log('Admin Dashboard loaded');
});

function checkAuthentication() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = 'admin-login.html';
    }
}

function loadUserInfo() {
    const username = sessionStorage.getItem('adminUsername') || 'Admin';
    const usernameElement = document.getElementById('adminUsername');
    if (usernameElement) {
        usernameElement.textContent = username;
    }
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const pageTitle = document.getElementById('pageTitle');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover classe active de todos os links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Adicionar classe active ao link clicado
            this.classList.add('active');
            
            // Obter a seção alvo
            const targetSection = this.getAttribute('data-section');
            
            // Atualizar título da página
            const sectionNames = {
                'dashboard': 'Dashboard',
                'services': 'Serviços',
                'messages': 'Mensagens',
                'settings': 'Configurações'
            };
            if (pageTitle) {
                pageTitle.textContent = sectionNames[targetSection] || 'Dashboard';
            }
            
            // Mostrar seção correspondente
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === `${targetSection}-section`) {
                    section.classList.add('active');
                }
            });
        });
    });
}

function setupLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Tem certeza que deseja sair?')) {
                // Limpar sessão
                sessionStorage.removeItem('adminLoggedIn');
                sessionStorage.removeItem('adminUsername');
                
                // Redirecionar para login
                window.location.href = 'admin-login.html';
            }
        });
    }
}

function setupServiceModal() {
    const modal = document.getElementById('serviceModal');
    const addServiceBtn = document.getElementById('addServiceBtn');
    const closeModalBtn = document.getElementById('closeModal');
    const cancelModalBtn = document.getElementById('cancelModal');
    const serviceForm = document.getElementById('serviceForm');
    const modalTitle = document.getElementById('modalTitle');
    
    // Abrir modal para adicionar
    if (addServiceBtn) {
        addServiceBtn.addEventListener('click', function() {
            modalTitle.textContent = 'Adicionar Serviço';
            serviceForm.reset();
            modal.classList.add('active');
        });
    }
    
    // Fechar modal
    function closeModal() {
        modal.classList.remove('active');
        serviceForm.reset();
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    if (cancelModalBtn) {
        cancelModalBtn.addEventListener('click', closeModal);
    }
    
    // Fechar ao clicar fora
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Submeter formulário
    if (serviceForm) {
        serviceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const serviceName = document.getElementById('serviceName').value;
            const serviceDescription = document.getElementById('serviceDescription').value;
            const serviceStatus = document.getElementById('serviceStatus').value;
            
            // Adicionar nova linha à tabela
            addServiceToTable(serviceName, serviceDescription, serviceStatus);
            
            // Fechar modal
            closeModal();
            
            // Mostrar mensagem de sucesso
            showNotification('Serviço adicionado com sucesso!');
        });
    }
}

function addServiceToTable(name, description, status) {
    const tableBody = document.getElementById('servicesTableBody');
    if (!tableBody) return;
    
    const newRow = document.createElement('tr');
    
    const statusClass = status === 'active' ? 'active' : 'inactive';
    const statusText = status === 'active' ? 'Ativo' : 'Inativo';
    
    newRow.innerHTML = `
        <td>${name}</td>
        <td>${description}</td>
        <td><span class="status ${statusClass}">${statusText}</span></td>
        <td>
            <button class="action-button edit" title="Editar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
            </button>
            <button class="action-button delete" title="Excluir">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
            </button>
        </td>
    `;
    
    tableBody.appendChild(newRow);
    
    // Adicionar event listeners aos novos botões
    setupRowButtons(newRow);
}

function setupServicesTable() {
    const tableBody = document.getElementById('servicesTableBody');
    if (!tableBody) return;
    
    // Configurar botões existentes
    const rows = tableBody.querySelectorAll('tr');
    rows.forEach(row => setupRowButtons(row));
}

function setupRowButtons(row) {
    const editBtn = row.querySelector('.action-button.edit');
    const deleteBtn = row.querySelector('.action-button.delete');
    
    if (editBtn) {
        editBtn.addEventListener('click', function() {
            // Em uma implementação real, abriria o modal com os dados do serviço
            showNotification('Funcionalidade de edição em desenvolvimento');
        });
    }
    
    if (deleteBtn) {
        deleteBtn.addEventListener('click', function() {
            if (confirm('Tem certeza que deseja excluir este serviço?')) {
                row.remove();
                showNotification('Serviço excluído com sucesso!');
            }
        });
    }
}

function setupMessages() {
    // Filtros de mensagens
    const filterButtons = document.querySelectorAll('.filter-button');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover classe active de todos
            filterButtons.forEach(b => b.classList.remove('active'));
            
            // Adicionar classe active ao botão clicado
            this.classList.add('active');
            
            // Filtrar mensagens (implementação básica)
            const filter = this.textContent.toLowerCase();
            filterMessages(filter);
        });
    });
    
    // Ações das mensagens
    const messageCards = document.querySelectorAll('.message-card');
    messageCards.forEach(card => {
        const replyBtn = card.querySelector('.action-button.reply');
        const markReadBtn = card.querySelector('.action-button.mark-read');
        const deleteBtn = card.querySelector('.action-button.delete');
        
        if (replyBtn) {
            replyBtn.addEventListener('click', function() {
                showNotification('Funcionalidade de resposta em desenvolvimento');
            });
        }
        
        if (markReadBtn) {
            markReadBtn.addEventListener('click', function() {
                const statusBadge = card.querySelector('.message-status');
                if (statusBadge) {
                    if (statusBadge.classList.contains('unread')) {
                        statusBadge.classList.remove('unread');
                        statusBadge.classList.add('read');
                        statusBadge.textContent = 'Lida';
                        this.textContent = 'Marcar como não lida';
                    } else {
                        statusBadge.classList.remove('read');
                        statusBadge.classList.add('unread');
                        statusBadge.textContent = 'Não lida';
                        this.textContent = 'Marcar como lida';
                    }
                }
            });
        }
        
        if (deleteBtn) {
            deleteBtn.addEventListener('click', function() {
                if (confirm('Tem certeza que deseja excluir esta mensagem?')) {
                    card.remove();
                    showNotification('Mensagem excluída com sucesso!');
                }
            });
        }
    });
}

function filterMessages(filter) {
    const messageCards = document.querySelectorAll('.message-card');
    
    messageCards.forEach(card => {
        const statusBadge = card.querySelector('.message-status');
        
        if (filter === 'todas') {
            card.style.display = 'block';
        } else if (filter === 'não lidas') {
            if (statusBadge && statusBadge.classList.contains('unread')) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        } else if (filter === 'respondidas') {
            if (statusBadge && statusBadge.classList.contains('read')) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

function setupSettings() {
    const settingsForms = document.querySelectorAll('.settings-form');
    
    settingsForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simular salvamento
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Salvando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = 'Salvo!';
                submitBtn.style.backgroundColor = '#000000';
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.disabled = false;
                }, 2000);
            }, 1000);
        });
    });
}

function showNotification(message) {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #000000;
        color: #FFFFFF;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    // Adicionar animação
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Adicionar botão de menu mobile para sidebar
function setupMobileMenu() {
    // Verificar se precisa de menu mobile
    if (window.innerWidth <= 768) {
        const header = document.querySelector('.admin-header');
        const menuButton = document.createElement('button');
        menuButton.className = 'mobile-menu-button';
        menuButton.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
        `;
        
        menuButton.style.cssText = `
            display: none;
            background: none;
            border: none;
            cursor: pointer;
            padding: 5px;
            margin-right: 15px;
        `;
        
        if (header) {
            header.querySelector('.header-left').prepend(menuButton);
        }
        
        // Mostrar botão apenas em mobile
        const mediaQuery = window.matchMedia('(max-width: 768px)');
        
        function handleMediaChange(e) {
            if (e.matches) {
                menuButton.style.display = 'block';
            } else {
                menuButton.style.display = 'none';
                document.querySelector('.sidebar').classList.remove('active');
            }
        }
        
        handleMediaChange(mediaQuery);
        mediaQuery.addListener(handleMediaChange);
        
        // Toggle sidebar
        menuButton.addEventListener('click', function() {
            const sidebar = document.querySelector('.sidebar');
            sidebar.classList.toggle('active');
        });
        
        // Fechar sidebar ao clicar em um link
        const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                const sidebar = document.querySelector('.sidebar');
                sidebar.classList.remove('active');
            });
        });
    }
}

// Inicializar menu mobile
setupMobileMenu();

// Atualizar estatísticas em tempo real (simulado)
function updateStats() {
    // Simular atualização de números
    const statNumbers = document.querySelectorAll('.stat-info h3');
    statNumbers.forEach(stat => {
        const currentValue = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
        if (!isNaN(currentValue)) {
            // Pequena variação aleatória
            const variation = Math.floor(Math.random() * 5) - 2;
            const newValue = Math.max(0, currentValue + variation);
            stat.textContent = newValue + (stat.textContent.includes('+') ? '+' : '');
        }
    });
}

// Atualizar estatísticas a cada 30 segundos
setInterval(updateStats, 30000);