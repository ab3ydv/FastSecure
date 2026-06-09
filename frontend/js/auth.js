const authForm = document.getElementById('auth-form');
const authTitle = document.getElementById('auth-title');
const submitBtn = document.getElementById('submit-btn');
const toggleLink = document.getElementById('toggle-link');
const roleGroup = document.getElementById('role-group');

let isLogin = true;

toggleLink.addEventListener('click', (e) => {
    e.preventDefault();
    isLogin = !isLogin;
    authTitle.innerText = isLogin ? 'Login' : 'Register';
    submitBtn.innerText = isLogin ? 'Login' : 'Register';
    document.getElementById('toggle-auth').innerHTML = isLogin 
        ? "Don't have an account? <a href='#' id='toggle-link'>Register</a>" 
        : "Already have an account? <a href='#' id='toggle-link'>Login</a>";
    roleGroup.style.display = isLogin ? 'none' : 'block';
    
    document.getElementById('toggle-link').addEventListener('click', (e) => {
        toggleLink.click();
    });
});

authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    const originalText = submitBtn.innerText;

    try {
        setBtnLoading(submitBtn, true, originalText);
        if (isLogin) {
            const data = await apiRequest('/auth/login', 'POST', { username: email, password }, false);
            localStorage.setItem('token', data.access_token);
            localStorage.setItem('userEmail', email);
            showToast('Login successful!', 'success');
            setTimeout(() => window.location.href = 'dashboard.html', 1000);
        } else {
            await apiRequest('/auth/register', 'POST', { email, password, role }, false);
            showToast('Registration successful! Please login.', 'success');
            isLogin = true;
            authTitle.innerText = 'Login';
            submitBtn.innerText = 'Login';
            roleGroup.style.display = 'none';
        }
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        setBtnLoading(submitBtn, false, isLogin ? 'Login' : 'Register');
    }
});
