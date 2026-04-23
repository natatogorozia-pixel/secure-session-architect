/* =========================================================
   SECURE SESSION ARCHITECT - სრული ლოგიკა
   ========================================================= */

// 0. DOM ელემენტების ამოღება
const elements = {
    authSection: document.getElementById('authSection'),
    dashboardSection: document.getElementById('dashboardSection'),
    loginForm: document.getElementById('loginForm'),
    registerForm: document.getElementById('registerForm'),
    loginTab: document.getElementById('loginTab'),
    registerTab: document.getElementById('registerTab'),
    logoutBtn: document.getElementById('logoutBtn'),
    sessionStatus: document.getElementById('sessionStatus'),
    dashboardUsername: document.getElementById('dashboardUsername'),
    dashboardEmail: document.getElementById('dashboardEmail'),
    loginMessage: document.getElementById('loginMessage'),
    registerMessage: document.getElementById('registerMessage')
};

// 1. checkSession() - მოწმდება ყოველ დარეფრეშებაზე
function checkSession() {
    const activeUser = JSON.parse(sessionStorage.getItem('currentUser'));

    if (activeUser) {
        elements.authSection.hidden = true;
        elements.dashboardSection.hidden = false;
        elements.logoutBtn.hidden = false;
        elements.sessionStatus.textContent = activeUser.name;
        elements.dashboardUsername.textContent = activeUser.name;
        elements.dashboardEmail.textContent = activeUser.email;
    } else {
        elements.authSection.hidden = false;
        elements.dashboardSection.hidden = true;
        elements.logoutBtn.hidden = true;
        elements.sessionStatus.textContent = 'Guest';
    }
}

// 2. handleRegister(event) - რეგისტრაციის ვალიდაცია და შენახვა
function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;

    // ვალიდაციის Regex-ები
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    // ვალიდაციის შემოწმება
    if (name.length < 2) {
        return showMessage(elements.registerMessage, "სახელი ძალიან მოკლეა", "error");
    }
    if (!emailRegex.test(email)) {
        return showMessage(elements.registerMessage, "Email-ის ფორმატი არასწორია", "error");
    }
    if (!passwordRegex.test(password)) {
        return showMessage(elements.registerMessage, "პაროლი: 8+ სიმბოლო, დიდი ასო, ციფრი, სიმბოლო", "error");
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some(u => u.email === email)) {
        return showMessage(elements.registerMessage, "Email უკვე გამოყენებულია", "error");
    }

    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    
    showMessage(elements.registerMessage, "რეგისტრაცია წარმატებულია! შედით სისტემაში", "success");
    elements.registerForm.reset();
}

// 3. handleLogin(event) - ავტორიზაცია
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
        return showMessage(elements.loginMessage, "შეავსეთ ყველა ველი", "error");
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        sessionStorage.setItem('currentUser', JSON.stringify({ name: user.name, email: user.email }));
        checkSession();
        elements.loginForm.reset();
    } else {
        showMessage(elements.loginMessage, "არასწორი მეილი ან პაროლი", "error");
    }
}

// 4. logout() - გამოსვლა
function logout() {
    sessionStorage.removeItem('currentUser');
    checkSession();
}

// 5. uiToggle(target) - ტაბების გადართვა
function uiToggle(target) {
    const isLogin = target === 'login';
    
    elements.loginForm.hidden = !isLogin;
    elements.registerForm.hidden = isLogin;
    
    elements.loginTab.classList.toggle('auth__tab--active', isLogin);
    elements.registerTab.classList.toggle('auth__tab--active', !isLogin);
    
    elements.loginTab.setAttribute('aria-selected', isLogin);
    elements.registerTab.setAttribute('aria-selected', !isLogin);
}

// 6. togglePasswordVisibility(button) - პაროლის გამოჩენა
function togglePasswordVisibility(btn) {
    const targetId = btn.getAttribute('data-target');
    const input = document.getElementById(targetId);
    const icon = btn.querySelector('.form__toggle-icon');
    
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    icon.textContent = isPassword ? 'Hide' : 'Show';
    btn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
}

// დამხმარე ფუნქცია მესიჯებისთვის
function showMessage(container, text, type) {
    container.textContent = text;
    container.className = `form__message form__message--${type}`;
}

// --- Event Listeners ---
elements.loginForm.addEventListener('submit', handleLogin);
elements.registerForm.addEventListener('submit', handleRegister);
elements.logoutBtn.addEventListener('click', logout);
elements.loginTab.addEventListener('click', () => uiToggle('login'));
elements.registerTab.addEventListener('click', () => uiToggle('register'));

document.querySelectorAll('.form__toggle-password').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        togglePasswordVisibility(btn);
    });
});

// სტარტი
checkSession();