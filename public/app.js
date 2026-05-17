const API_URL = 'http://localhost:3000/api';

// Éléments du DOM
const loginSection = document.getElementById('login-section');
const dashboardSection = document.getElementById('dashboard-section');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');
const currentUserSpan = document.getElementById('current-user');
const employeesList = document.getElementById('employees-list');

// Éléments du Modal
const employeeModal = document.getElementById('employee-modal');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const cancelBtn = document.getElementById('cancel-btn');
const employeeForm = document.getElementById('employee-form');
const modalTitle = document.getElementById('modal-title');

// État
let token = localStorage.getItem('prodigy_token') || null;
let currentUsername = localStorage.getItem('prodigy_username') || null;

// Initialisation
function init() {
    if (token) {
        showDashboard();
        fetchEmployees();
    } else {
        showLogin();
    }
}

// --- Navigation ---
function showLogin() {
    loginSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
}

function showDashboard() {
    loginSection.classList.add('hidden');
    dashboardSection.classList.remove('hidden');
    currentUserSpan.innerHTML = `<i class="fas fa-user-circle"></i> ${currentUsername}`;
}

// --- Notification ---
function showNotification(message, type = 'success') {
    const container = document.getElementById('notification-container');
    const notif = document.createElement('div');
    notif.className = `notification ${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    notif.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
    
    container.appendChild(notif);
    
    setTimeout(() => {
        notif.style.opacity = '0';
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// --- Authentification ---
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            token = data.token;
            currentUsername = data.username;
            localStorage.setItem('prodigy_token', token);
            localStorage.setItem('prodigy_username', currentUsername);
            showDashboard();
            fetchEmployees();
            showNotification('Connexion réussie');
        } else {
            showNotification(data.error || 'Erreur de connexion', 'error');
        }
    } catch (error) {
        showNotification('Erreur réseau', 'error');
    }
});

logoutBtn.addEventListener('click', () => {
    token = null;
    currentUsername = null;
    localStorage.removeItem('prodigy_token');
    localStorage.removeItem('prodigy_username');
    showLogin();
    loginForm.reset();
});

// --- API Helper ---
async function apiCall(endpoint, method = 'GET', body = null) {
    const options = {
        method,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    };
    if (body) options.body = JSON.stringify(body);

    const response = await fetch(`${API_URL}${endpoint}`, options);
    
    if (response.status === 401 || response.status === 403) {
        logoutBtn.click(); // Forcer la déconnexion si le token est invalide
        throw new Error('Session expirée');
    }
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Erreur API');
    
    return data;
}

// --- Gestion des Employés (CRUD) ---

// READ
async function fetchEmployees() {
    try {
        const employees = await apiCall('/employees');
        renderEmployees(employees);
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

function renderEmployees(employees) {
    employeesList.innerHTML = '';
    
    if (employees.length === 0) {
        employeesList.innerHTML = '<tr><td colspan="7" style="text-align:center; color:var(--text-muted)">Aucun employé trouvé.</td></tr>';
        return;
    }

    employees.forEach(emp => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#${emp.id}</td>
            <td>
                <div class="employee-name">${emp.firstName} ${emp.lastName}</div>
            </td>
            <td>${emp.email}</td>
            <td>${emp.position}</td>
            <td>${emp.department || '-'}</td>
            <td>${emp.salary ? emp.salary.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }) : '-'}</td>
            <td class="actions-cell">
                <button class="btn-icon" onclick="editEmployee(${emp.id}, '${emp.firstName}', '${emp.lastName}', '${emp.email}', '${emp.position}', '${emp.department || ''}', ${emp.salary || 0})" title="Modifier">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon delete" onclick="deleteEmployee(${emp.id})" title="Supprimer">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </td>
        `;
        employeesList.appendChild(tr);
    });
}

// CREATE / UPDATE
employeeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const id = document.getElementById('employee-id').value;
    const employeeData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        position: document.getElementById('position').value,
        department: document.getElementById('department').value,
        salary: parseFloat(document.getElementById('salary').value) || 0
    };

    try {
        if (id) {
            // Update
            await apiCall(`/employees/${id}`, 'PUT', employeeData);
            showNotification('Employé mis à jour avec succès');
        } else {
            // Create
            await apiCall('/employees', 'POST', employeeData);
            showNotification('Employé ajouté avec succès');
        }
        closeModal();
        fetchEmployees();
    } catch (error) {
        showNotification(error.message, 'error');
    }
});

// Éditer (remplir le formulaire)
window.editEmployee = (id, firstName, lastName, email, position, department, salary) => {
    modalTitle.textContent = "Modifier l'Employé";
    document.getElementById('employee-id').value = id;
    document.getElementById('firstName').value = firstName;
    document.getElementById('lastName').value = lastName;
    document.getElementById('email').value = email;
    document.getElementById('position').value = position;
    document.getElementById('department').value = department;
    document.getElementById('salary').value = salary;
    
    employeeModal.classList.remove('hidden');
};

// DELETE
window.deleteEmployee = async (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet employé ? Cette action est irréversible.')) {
        try {
            await apiCall(`/employees/${id}`, 'DELETE');
            showNotification('Employé supprimé');
            fetchEmployees();
        } catch (error) {
            showNotification(error.message, 'error');
        }
    }
};

// --- Gestion du Modal ---
function closeModal() {
    employeeModal.classList.add('hidden');
    employeeForm.reset();
    document.getElementById('employee-id').value = '';
    modalTitle.textContent = "Ajouter un Employé";
}

openModalBtn.addEventListener('click', () => {
    employeeModal.classList.remove('hidden');
});

closeModalBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);

// Fermer au clic en dehors
employeeModal.addEventListener('click', (e) => {
    if (e.target === employeeModal) {
        closeModal();
    }
});

// Démarrage
init();
