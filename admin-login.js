// Admin Login Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginButton = document.querySelector('.login-button');
    const togglePasswordBtn = document.getElementById('togglePassword');
    
    // Credenciais de demonstração (em produção, usar autenticação real)
    const DEMO_CREDENTIALS = {
        username: 'admin',
        password: 'admin123'
    };
    
    // Verificar se já está logado
    checkExistingSession();
    
    function checkExistingSession() {
        const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
        if (isLoggedIn === 'true') {
            window.location.href = 'admin-dashboard.html';
        }
    }
    
    // Toggle password visibility
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.classList.toggle('show-password');
        });
    }
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        
        // Reset error states
        clearErrors();
        
        // Validação básica
        if (!username) {
            showError(usernameInput, 'Por favor, digite seu usuário');
            return;
        }
        
        if (!password) {
            showError(passwordInput, 'Por favor, digite sua senha');
            return;
        }
        
        // Mostrar loading state
        setLoading(true);
        
        // Simular verificação de credenciais
        setTimeout(() => {
            setLoading(false);
            
            if (username === DEMO_CREDENTIALS.username && password === DEMO_CREDENTIALS.password) {
                // Login bem-sucedido
                loginSuccess();
            } else {
                // Login falhou
                showError(passwordInput, 'Usuário ou senha incorretos');
                passwordInput.value = '';
                passwordInput.focus();
            }
        }, 1500);
    });
    
    function showError(input, message) {
        input.classList.add('error');
        
        // Criar ou atualizar mensagem de erro
        let errorElement = input.parentElement.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            input.parentElement.appendChild(errorElement);
        }
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    function clearErrors() {
        const inputs = loginForm.querySelectorAll('input');
        inputs.forEach(input => {
            input.classList.remove('error');
        });
        
        const errorMessages = loginForm.querySelectorAll('.error-message');
        errorMessages.forEach(msg => {
            msg.classList.remove('show');
        });
    }
    
    function setLoading(isLoading) {
        if (isLoading) {
            loginButton.classList.add('loading');
            loginButton.disabled = true;
        } else {
            loginButton.classList.remove('loading');
            loginButton.disabled = false;
        }
    }
    
    function loginSuccess() {
        // Salvar sessão
        sessionStorage.setItem('adminLoggedIn', 'true');
        sessionStorage.setItem('adminUsername', usernameInput.value);
        
        // Mostrar mensagem de sucesso
        const buttonText = loginButton.querySelector('.button-text');
        if (buttonText) {
            buttonText.textContent = 'Login realizado!';
        }
        loginButton.style.backgroundColor = '#000000';
        
        setTimeout(() => {
            window.location.href = 'admin-dashboard.html';
        }, 1000);
    }
    
    // Remover erro ao digitar
    [usernameInput, passwordInput].forEach(input => {
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                this.classList.remove('error');
                const errorMessage = this.parentElement.querySelector('.error-message');
                if (errorMessage) {
                    errorMessage.classList.remove('show');
                }
            }
        });
    });
    
    // Enter key para submeter
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            loginForm.dispatchEvent(new Event('submit'));
        }
    });
    
    // Checkbox "Lembrar-me"
    const rememberCheckbox = document.getElementById('remember');
    rememberCheckbox.addEventListener('change', function() {
        if (this.checked) {
            localStorage.setItem('rememberAdmin', 'true');
        } else {
            localStorage.removeItem('rememberAdmin');
        }
    });
    
    // Restaurar "Lembrar-me" se foi salvo
    if (localStorage.getItem('rememberAdmin') === 'true') {
        rememberCheckbox.checked = true;
    }
    
    console.log('Admin Login page loaded');
    console.log('Demo credentials: username="admin", password="admin123"');
});