const taskForm = document.getElementById('task-form');
const productForm = document.getElementById('product-form');
const tasksList = document.getElementById('tasks-list');
const productsList = document.getElementById('products-list');
const userEmailSpan = document.getElementById('user-email');
const logoutBtn = document.getElementById('logout-btn');
const productFormContainer = document.getElementById('product-form-container');

let currentUser = null;

async function init() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'index.html';
        return;
    }

    try {
        currentUser = await apiRequest('/auth/me');
        userEmailSpan.innerHTML = `<i class="material-icons" style="font-size: 16px; vertical-align: middle;">account_circle</i> ${currentUser.email} (${currentUser.role})`;
        
        if (currentUser.role === 'admin') {
            productFormContainer.style.display = 'block';
        }

        loadTasks();
        loadProducts();
    } catch (error) {
        localStorage.removeItem('token');
        window.location.href = 'index.html';
    }
}

async function loadTasks() {
    try {
        const tasks = await apiRequest('/tasks/');
        tasksList.innerHTML = tasks.length ? tasks.map(task => `
            <div class="list-item">
                <div>
                    <div class="list-item-title">
                        <i class="material-icons">assignment</i>
                        <strong>${task.title}</strong>
                    </div>
                    <p style="margin-left: 34px;">${task.description || ''}</p>
                    <small style="margin-left: 34px;">Status: ${task.status}</small>
                </div>
                <div class="actions">
                    <button onclick="deleteTask('${task.id}')" class="delete-btn">
                        <i class="material-icons" style="font-size: 14px; vertical-align: middle;">delete</i> Delete
                    </button>
                </div>
            </div>
        `).join('') : '<p style="color: #888; text-align: center; padding: 20px;">No tasks yet.</p>';
    } catch (error) {
        showToast('Error loading tasks', 'error');
    }
}

async function loadProducts() {
    try {
        const products = await apiRequest('/products/');
        productsList.innerHTML = products.length ? products.map(product => `
            <div class="list-item">
                <div>
                    <div class="list-item-title">
                        <i class="material-icons">shopping_bag</i>
                        <strong>${product.name}</strong>
                    </div>
                    <p style="margin-left: 34px;">Price: $${product.price} | Stock: ${product.stock}</p>
                </div>
                ${currentUser.role === 'admin' ? `
                    <div class="actions">
                        <button onclick="deleteProduct('${product.id}')" class="delete-btn">
                            <i class="material-icons" style="font-size: 14px; vertical-align: middle;">delete</i> Delete
                        </button>
                    </div>
                ` : ''}
            </div>
        `).join('') : '<p style="color: #888; text-align: center; padding: 20px;">No products yet.</p>';
    } catch (error) {
        showToast('Error loading products', 'error');
    }
}

taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = taskForm.querySelector('button');
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-desc').value;

    try {
        setBtnLoading(submitBtn, true, 'Add Task');
        await apiRequest('/tasks/', 'POST', { title, description });
        showToast('Task added!', 'success');
        taskForm.reset();
        loadTasks();
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        setBtnLoading(submitBtn, false, 'Add Task');
    }
});

productForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = productForm.querySelector('button');
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const stock = parseInt(document.getElementById('product-stock').value);

    try {
        setBtnLoading(submitBtn, true, 'Add Product');
        await apiRequest('/products/', 'POST', { name, price, stock });
        showToast('Product added!', 'success');
        productForm.reset();
        loadProducts();
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        setBtnLoading(submitBtn, false, 'Add Product');
    }
});

async function deleteTask(id) {
    if (confirm('Are you sure?')) {
        try {
            await apiRequest(`/tasks/${id}`, 'DELETE');
            showToast('Task deleted', 'success');
            loadTasks();
        } catch (error) {
            showToast(error.message, 'error');
        }
    }
}

async function deleteProduct(id) {
    if (confirm('Are you sure?')) {
        try {
            await apiRequest(`/products/${id}`, 'DELETE');
            showToast('Product deleted', 'success');
            loadProducts();
        } catch (error) {
            showToast(error.message, 'error');
        }
    }
}

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('token');
    showToast('Logged out');
    setTimeout(() => window.location.href = 'index.html', 500);
});

init();
