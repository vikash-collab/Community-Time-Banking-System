const API_BASE_URL = 'http://localhost:5000/api';

// State management
const state = {
    user: null,
    token: null,
    currentPage: 'home'
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    setupEventListeners();
    loadSystemStats();
    navigateTo('home');
});

// Event Listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                navigateTo(href.substring(1));
            }
        });
    });

    // Auth buttons
    document.getElementById('loginBtn')?.addEventListener('click', () => navigateTo('login'));
    document.getElementById('registerBtn')?.addEventListener('click', () => navigateTo('register'));
    document.getElementById('logoutBtn')?.addEventListener('click', logout);

    // Login form
    document.getElementById('loginForm')?.addEventListener('submit', handleLogin);

    // Register form
    document.getElementById('registerForm')?.addEventListener('submit', handleRegister);

    // Services search
    document.getElementById('searchServices')?.addEventListener('input', filterServices);
    document.getElementById('categoryFilter')?.addEventListener('change', filterServices);
    document.getElementById('createServiceBtn')?.addEventListener('click', () => {
        document.getElementById('serviceFormContainer').style.display = 'block';
    });

    // Profile page
    document.getElementById('editProfileBtn')?.addEventListener('click', editProfile);
    document.getElementById('cancelEditBtn')?.addEventListener('click', cancelEditProfile);
    document.getElementById('updateProfileForm')?.addEventListener('submit', handleUpdateProfile);

    // Service form
    document.getElementById('serviceForm')?.addEventListener('submit', handleCreateService);
    document.getElementById('closeServiceForm')?.addEventListener('click', () => {
        document.getElementById('serviceFormContainer').style.display = 'none';
    });
    document.getElementById('addServiceBtn')?.addEventListener('click', () => {
        document.getElementById('serviceFormContainer').style.display = 'block';
    });

    // Modal close on outside click
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('serviceFormContainer');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Navigation
function navigateTo(page) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    // Show selected page
    const pageElement = document.getElementById(page);
    if (pageElement) {
        pageElement.classList.add('active');
    }

    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Disable nav links for authenticated user based on page
    if (state.user) {
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('registerBtn').style.display = 'none';
        document.getElementById('logoutBtn').style.display = 'block';
        document.getElementById('dashboardLink').style.display = 'block';
        document.getElementById('profileLink').style.display = 'block';
    }

    state.currentPage = page;

    // Load page-specific data
    if (page === 'services') {
        loadServices();
    } else if (page === 'dashboard') {
        loadDashboard();
    } else if (page === 'profile') {
        loadProfile();
    }
}

// Auth - Login
async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            state.user = {
                id: data.userId,
                username: data.username,
                timeCredits: data.timeCredits
            };
            state.token = data.token;
            saveState();
            showMessage('Login successful!', 'success');
            navigateTo('home');
            document.getElementById('loginForm').reset();
        } else {
            showMessage(data.error || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showMessage('Login error. Please try again.', 'error');
    }
}

// Auth - Register
async function handleRegister(e) {
    e.preventDefault();

    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const fullName = document.getElementById('regFullName').value;
    const city = document.getElementById('regCity').value;
    const skillsOffered = document.getElementById('regSkills').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username,
                email,
                password,
                fullName,
                city,
                skillsOffered
            })
        });

        const data = await response.json();

        if (response.ok) {
            state.user = {
                id: data.userId,
                username: data.username,
                timeCredits: data.timeCredits
            };
            state.token = data.token;
            saveState();
            showMessage('Registration successful! Welcome to Time Bank!', 'success');
            navigateTo('home');
            document.getElementById('registerForm').reset();
        } else {
            showMessage(data.error || 'Registration failed', 'error');
        }
    } catch (error) {
        console.error('Registration error:', error);
        showMessage('Registration error. Please try again.', 'error');
    }
}

// Auth - Logout
function logout() {
    state.user = null;
    state.token = null;
    saveState();
    showMessage('Logged out successfully', 'success');
    navigateTo('home');
    document.getElementById('loginBtn').style.display = 'block';
    document.getElementById('registerBtn').style.display = 'block';
    document.getElementById('logoutBtn').style.display = 'none';
    document.getElementById('dashboardLink').style.display = 'none';
    document.getElementById('profileLink').style.display = 'none';
}

// Services - Load
async function loadServices() {
    try {
        const response = await fetch(`${API_BASE_URL}/services`);
        const services = await response.json();

        const servicesList = document.getElementById('servicesList');
        if (services.length === 0) {
            servicesList.innerHTML = '<p>No services available yet.</p>';
            return;
        }

        servicesList.innerHTML = services.map(service => `
            <div class="service-card">
                <h3>${service.title}</h3>
                <p>${service.description.substring(0, 100)}...</p>
                <div class="service-meta">
                    <span class="service-category">${service.category}</span>
                    <span>${service.timeCreditsPerHour} credits/hour</span>
                </div>
                <div>
                    <strong>Provider:</strong> <span class="service-provider">${service.fullName}</span>
                </div>
                <button class="btn btn-primary" onclick="requestServiceAction(${service.id})">Request Service</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading services:', error);
        document.getElementById('servicesList').innerHTML = '<p>Error loading services</p>';
    }
}

// Services - Filter
function filterServices() {
    const search = document.getElementById('searchServices').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;

    document.querySelectorAll('.service-card').forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const cardCategory = card.querySelector('.service-category').textContent;

        let matches = true;
        if (search && !title.includes(search)) matches = false;
        if (category && cardCategory !== category) matches = false;

        card.style.display = matches ? 'block' : 'none';
    });
}

// Services - Request
function requestServiceAction(serviceId) {
    if (!state.user) {
        showMessage('Please login to request services', 'error');
        navigateTo('login');
        return;
    }

    const hoursRequested = prompt('How many hours do you need?');
    if (hoursRequested) {
        completeTransaction(serviceId, hoursRequested);
    }
}

// Services - Create
async function handleCreateService(e) {
    e.preventDefault();

    if (!state.user) {
        showMessage('Please login first', 'error');
        return;
    }

    const title = document.getElementById('serviceTitle').value;
    const description = document.getElementById('serviceDescription').value;
    const category = document.getElementById('serviceCategory').value;
    const timeCreditsPerHour = parseFloat(document.getElementById('serviceCreditsPerHour').value);
    const availability = document.getElementById('serviceAvailability').value;

    try {
        const response = await fetch(`${API_BASE_URL}/services`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${state.token}`
            },
            body: JSON.stringify({
                title,
                description,
                category,
                timeCreditsPerHour,
                availability
            })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('Service created successfully!', 'success');
            document.getElementById('serviceForm').reset();
            document.getElementById('serviceFormContainer').style.display = 'none';
            loadServices();
            loadProfile();
        } else {
            showMessage(data.error || 'Failed to create service', 'error');
        }
    } catch (error) {
        console.error('Error creating service:', error);
        showMessage('Error creating service', 'error');
    }
}

// Dashboard
async function loadDashboard() {
    if (!state.user) {
        showMessage('Please login to view dashboard', 'error');
        navigateTo('login');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/dashboard/my-stats`, {
            headers: { 'Authorization': `Bearer ${state.token}` }
        });

        const data = await response.json();

        document.getElementById('myCredits').textContent = data.timeCredits ? data.timeCredits.toFixed(1) : '0';
        document.getElementById('myHoursContributed').textContent = data.hoursContributed || '0';
        document.getElementById('myTransactions').textContent = data.transactionsCompleted || '0';
        document.getElementById('myTrustScore').textContent = data.trustScore || '0';

        // Display recent transactions
        const transactionsList = document.getElementById('recentTransactions');
        if (data.recentTransactions && data.recentTransactions.length > 0) {
            transactionsList.innerHTML = data.recentTransactions.map(t => `
                <div class="transaction-item">
                    <p><strong>${t.title}</strong> - ${t.hoursWorked} hours</p>
                    <p>Status: <strong>${t.status}</strong></p>
                    <p>${t.timeCreditsTransferred} credits transferred</p>
                </div>
            `).join('');
        }

        // Display pending requests
        const requestsList = document.getElementById('pendingRequests');
        if (data.pendingRequests && data.pendingRequests.length > 0) {
            requestsList.innerHTML = data.pendingRequests.map(r => `
                <div class="request-item">
                    <p><strong>${r.title}</strong></p>
                    <p>From: ${r.fullName}</p>
                    <p>Hours requested: ${r.hoursRequested}</p>
                    <button class="btn btn-success" onclick="acceptRequest(${r.id})">Accept</button>
                    <button class="btn btn-secondary" onclick="rejectRequest(${r.id})">Decline</button>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading dashboard:', error);
        showMessage('Error loading dashboard', 'error');
    }
}

// Transactions
async function completeTransaction(serviceId, hoursWorked) {
    if (!state.user) {
        showMessage('Please login first', 'error');
        return;
    }

    try {
        // This would typically open a form to select recipient
        // For now, we'll simulate a transaction
        showMessage('Service request submitted. Waiting for provider confirmation.', 'success');
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error processing request', 'error');
    }
}

// Profile
async function loadProfile() {
    if (!state.user) {
        showMessage('Please login to view profile', 'error');
        navigateTo('login');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/users/profile`, {
            headers: { 'Authorization': `Bearer ${state.token}` }
        });

        if (!response.ok) throw new Error('Failed to fetch profile');

        const user = await response.json();

        // Display profile
        document.getElementById('dispUsername').textContent = user.username;
        document.getElementById('dispEmail').textContent = user.email;
        document.getElementById('dispFullName').textContent = user.fullName || '-';
        document.getElementById('dispCity').textContent = user.city || '-';
        document.getElementById('dispPhone').textContent = user.phone || '-';
        document.getElementById('dispSkillsOffered').textContent = user.skillsOffered || '-';
        document.getElementById('dispSkillsNeeded').textContent = user.skillsNeeded || '-';
        document.getElementById('dispBio').textContent = user.bio || '-';

        // Load user's services
        loadUserServices();

        document.getElementById('profileDisplay').style.display = 'block';
        document.getElementById('profileForm').style.display = 'none';
    } catch (error) {
        console.error('Error loading profile:', error);
        showMessage('Error loading profile', 'error');
    }
}

async function loadUserServices() {
    try {
        const response = await fetch(`${API_BASE_URL}/services/user/my-services`, {
            headers: { 'Authorization': `Bearer ${state.token}` }
        });

        const services = await response.json();
        const servicesList = document.getElementById('myServicesList');

        if (!services || services.length === 0) {
            servicesList.innerHTML = '<p>You haven\'t listed any services yet.</p>';
            return;
        }

        servicesList.innerHTML = services.map(service => `
            <div class="service-card">
                <h3>${service.title}</h3>
                <p>${service.description.substring(0, 100)}...</p>
                <div class="service-meta">
                    <span>${service.category}</span>
                    <span>${service.timeCreditsPerHour} credits/hour</span>
                </div>
                <button class="btn btn-secondary" onclick="editService(${service.id})">Edit</button>
                <button class="btn btn-danger" onclick="deleteService(${service.id})">Delete</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading services:', error);
    }
}

function editProfile() {
    document.getElementById('profileDisplay').style.display = 'none';
    document.getElementById('profileForm').style.display = 'block';

    // Pre-fill form with current data
    document.getElementById('profFullName').value = document.getElementById('dispFullName').textContent;
    document.getElementById('profPhone').value = document.getElementById('dispPhone').textContent;
    document.getElementById('profCity').value = document.getElementById('dispCity').textContent;
    document.getElementById('profSkillsOffered').value = document.getElementById('dispSkillsOffered').textContent;
    document.getElementById('profSkillsNeeded').value = document.getElementById('dispSkillsNeeded').textContent;
    document.getElementById('profBio').value = document.getElementById('dispBio').textContent;
}

function cancelEditProfile() {
    document.getElementById('profileDisplay').style.display = 'block';
    document.getElementById('profileForm').style.display = 'none';
}

async function handleUpdateProfile(e) {
    e.preventDefault();

    const fullName = document.getElementById('profFullName').value;
    const phone = document.getElementById('profPhone').value;
    const city = document.getElementById('profCity').value;
    const skillsOffered = document.getElementById('profSkillsOffered').value;
    const skillsNeeded = document.getElementById('profSkillsNeeded').value;
    const bio = document.getElementById('profBio').value;

    try {
        const response = await fetch(`${API_BASE_URL}/users/profile`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${state.token}`
            },
            body: JSON.stringify({
                fullName,
                phone,
                city,
                skillsOffered,
                skillsNeeded,
                bio
            })
        });

        if (response.ok) {
            showMessage('Profile updated successfully!', 'success');
            loadProfile();
            cancelEditProfile();
        } else {
            showMessage('Failed to update profile', 'error');
        }
    } catch (error) {
        console.error('Error updating profile:', error);
        showMessage('Error updating profile', 'error');
    }
}

// System Stats
async function loadSystemStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/dashboard/system-stats`);
        const stats = await response.json();

        document.getElementById('totalUsers').textContent = stats.totalUsers || '0';
        document.getElementById('totalServices').textContent = stats.totalServices || '0';
        document.getElementById('totalHours').textContent = stats.totalHoursExchanged ? stats.totalHoursExchanged.toFixed(0) : '0';
    } catch (error) {
        console.error('Error loading system stats:', error);
    }
}

// Utility Functions
function showMessage(message, type = 'success') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;

    // Add message to top of main content
    const mainContent = document.querySelector('.main-content');
    mainContent.insertBefore(messageDiv, mainContent.firstChild);

    // Auto remove after 5 seconds
    setTimeout(() => messageDiv.remove(), 5000);
}

function saveState() {
    localStorage.setItem('timeBankState', JSON.stringify(state));
}

function loadState() {
    const saved = localStorage.getItem('timeBankState');
    if (saved) {
        Object.assign(state, JSON.parse(saved));
        
        // Update navbar
        if (state.user) {
            document.getElementById('loginBtn').style.display = 'none';
            document.getElementById('registerBtn').style.display = 'none';
            document.getElementById('logoutBtn').style.display = 'block';
            document.getElementById('dashboardLink').style.display = 'block';
            document.getElementById('profileLink').style.display = 'block';
            document.getElementById('createServiceBtn').style.display = 'block';
        }
    }
}

// Placeholder functions
function editService(id) {
    showMessage('Edit service feature coming soon', 'success');
}

function deleteService(id) {
    if (confirm('Are you sure?')) {
        showMessage('Service deleted', 'success');
    }
}

function acceptRequest(id) {
    showMessage('Request accepted!', 'success');
}

function rejectRequest(id) {
    showMessage('Request declined', 'success');
}
