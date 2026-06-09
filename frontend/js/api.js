const API_URL = 'http://127.0.0.1:8000/api/v1';

async function apiRequest(endpoint, method = 'GET', body = null, useAuth = true) {
    const headers = {
        'Content-Type': 'application/json',
    };

    if (useAuth) {
        const token = localStorage.getItem('token');
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
    }

    const options = {
        method,
        headers,
    };

    if (body) {
        if (method === 'POST' && endpoint.includes('/auth/login')) {
            // FastAPI OAuth2 uses form data for login
            const formData = new URLSearchParams();
            for (const key in body) {
                formData.append(key, body[key]);
            }
            options.body = formData;
            options.headers['Content-Type'] = 'application/x-www-form-urlencoded';
        } else {
            options.body = JSON.stringify(body);
        }
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || 'Something went wrong');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? 'check_circle' : (type === 'error' ? 'error' : 'info');
    toast.innerHTML = `<i class="material-icons">${icon}</i><span>${message}</span>`;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

function setBtnLoading(btn, isLoading, originalText) {
    if (isLoading) {
        btn.innerHTML = `<span class="spinner"></span>Processing...`;
        btn.disabled = true;
        btn.classList.add('btn-loading');
    } else {
        btn.innerHTML = originalText;
        btn.disabled = false;
        btn.classList.remove('btn-loading');
    }
}
