// Global variables
let currentUser = null;
let currentRole = null;
let selectedPaymentMethod = null;
let currentTheme = localStorage.getItem('theme') || 'light';
// Fixed cool theme (no color theme selector)
let currentColorTheme = 'blue';

// Sample data for demonstration
const sampleData = {
    students: [
        { id: 1, name: "John Doe", admissionNo: "ADM001", parentName: "Jane Doe", parentContact: "1234567890", parentEmail: "jane@example.com", cardNumber: "CARD001", status: "active" },
        { id: 2, name: "Alice Smith", admissionNo: "ADM002", parentName: "Bob Smith", parentContact: "0987654321", parentEmail: "bob@example.com", cardNumber: "CARD002", status: "active" }
    ],
    vendors: [
        { id: 1, name: "Cafeteria A", licenseNumber: "LIC001", email: "cafe@example.com", contact: "1111111111", vendorId: "VEN001", status: "active" },
        { id: 2, name: "Book Store B", licenseNumber: "LIC002", email: "books@example.com", contact: "2222222222", vendorId: "VEN002", status: "active" }
    ],
    transactions: [
        { id: 1, type: "card", amount: 50, description: "Cafeteria Purchase", timestamp: "2024-01-15 10:30:00", studentId: 1 },
        { id: 2, type: "wallet", amount: 100, description: "Wallet Top-up", timestamp: "2024-01-14 15:45:00", studentId: 1 },
        { id: 3, type: "wallet", amount: -25, description: "Wallet Withdrawal", timestamp: "2024-01-13 09:20:00", studentId: 1 }
    ]
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing app');
    initializeTheme();
    initializeApp();
});

// Theme Management
function initializeTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
    applyColorTheme(currentColorTheme);
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) {
        themeIcon.className = currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

function applyColorTheme(theme) {
    const themes = {
        blue: {
            primary: '#3b82f6',
            secondary: '#1e40af',
            accent: '#06b6d4',
            success: '#10b981',
            warning: '#f59e0b',
            danger: '#ef4444',
            info: '#8b5cf6'
        },
        purple: {
            primary: '#8b5cf6',
            secondary: '#7c3aed',
            accent: '#a855f7',
            success: '#10b981',
            warning: '#f59e0b',
            danger: '#ef4444',
            info: '#06b6d4'
        },
        green: {
            primary: '#10b981',
            secondary: '#059669',
            accent: '#34d399',
            success: '#22c55e',
            warning: '#f59e0b',
            danger: '#ef4444',
            info: '#8b5cf6'
        },
        orange: {
            primary: '#f59e0b',
            secondary: '#d97706',
            accent: '#fbbf24',
            success: '#10b981',
            warning: '#f59e0b',
            danger: '#ef4444',
            info: '#8b5cf6'
        }
    };
    
    const selectedTheme = themes[theme];
    if (selectedTheme) {
        document.documentElement.style.setProperty('--primary-color', selectedTheme.primary);
        document.documentElement.style.setProperty('--secondary-color', selectedTheme.secondary);
        document.documentElement.style.setProperty('--accent-color', selectedTheme.accent);
        document.documentElement.style.setProperty('--success-color', selectedTheme.success);
        document.documentElement.style.setProperty('--warning-color', selectedTheme.warning);
        document.documentElement.style.setProperty('--danger-color', selectedTheme.danger);
        document.documentElement.style.setProperty('--info-color', selectedTheme.info);
    }
}

function initializeApp() {
    console.log('Initializing app...');
    
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    const savedRole = localStorage.getItem('currentRole');
    
    console.log('Saved user:', savedUser);
    console.log('Saved role:', savedRole);
    
    if (savedUser && savedRole) {
        currentUser = JSON.parse(savedUser);
        currentRole = savedRole;
        console.log('User already logged in, showing dashboard');
        showDashboard();
    } else {
        console.log('No saved user, showing login');
        showLogin();
    }
    
    // Setup event listeners
    console.log('Setting up event listeners...');
    setupEventListeners();
}

function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    console.log('Login form found:', !!loginForm);
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
        console.log('Login form event listener added');
    } else {
        console.error('Login form not found!');
    }
    
    // Forgot password form
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    console.log('Forgot password form found:', !!forgotPasswordForm);
    
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', handleForgotPassword);
        console.log('Forgot password form event listener added');
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    
    console.log('Login attempt:', { email, password, role });
    
    // Simple validation (in real app, this would be server-side)
    if (!email || !password || !role) {
        alert('Please fill in all fields');
        return;
    }
    
    // Simulate login process
    currentUser = {
        email: email,
        name: email.split('@')[0],
        role: role
    };
    currentRole = role;
    
    console.log('User logged in:', currentUser);
    
    // Save to localStorage
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('currentRole', currentRole);
    
    showDashboard();
}

function handleForgotPassword(e) {
    e.preventDefault();
    const email = document.getElementById('resetEmail').value;
    alert(`Password reset link sent to ${email}`);
    closeForgotPassword();
}

function showLogin() {
    document.querySelector('.login-container').style.display = 'flex';
    document.querySelector('.dashboard-container').style.display = 'none';
}

function showDashboard() {
    console.log('Showing dashboard for role:', currentRole);
    
    const loginContainer = document.querySelector('.login-container');
    const dashboardContainer = document.querySelector('.dashboard-container');
    
    if (loginContainer) {
        loginContainer.style.display = 'none';
    } else {
        console.error('Login container not found');
    }
    
    if (dashboardContainer) {
        dashboardContainer.style.display = 'block';
    } else {
        console.error('Dashboard container not found');
    }
    
    // Create dashboard based on role
    createDashboard();
}

function createDashboard() {
    const dashboardContainer = document.querySelector('.dashboard-container');
    
    console.log('Creating dashboard for role:', currentRole);
    console.log('Dashboard container found:', !!dashboardContainer);
    
    if (!dashboardContainer) {
        console.error('Dashboard container not found!');
        return;
    }
    
    if (currentRole === 'superadmin') {
        dashboardContainer.innerHTML = createSuperAdminDashboard();
    } else if (currentRole === 'admin') {
        dashboardContainer.innerHTML = createAdminDashboard();
    } else if (currentRole === 'parent') {
        dashboardContainer.innerHTML = createParentDashboard();
    } else if (currentRole === 'vendor') {
        dashboardContainer.innerHTML = createVendorDashboard();
    } else {
        console.error('Unknown role:', currentRole);
        alert('Unknown role selected. Please try again.');
        return;
    }
    
    console.log('Dashboard created successfully');
    
    // Setup dashboard event listeners
    setupDashboardEventListeners();
}

function createSuperAdminDashboard() {
    return `
        <div class="sidebar">
            <div class="sidebar-header">
                <i class="fas fa-crown"></i>
                <h2>Super Admin</h2>
            </div>
            <div class="sidebar-menu">
                <div class="menu-item active" onclick="showSection('overview', this)">
                    <i class="fas fa-tachometer-alt"></i>
                    <span>Overview</span>
                </div>
                <div class="menu-item" onclick="showSection('users', this)">
                    <i class="fas fa-users"></i>
                    <span>User Management</span>
                </div>
                <div class="menu-item" onclick="showSection('schools', this)">
                    <i class="fas fa-school"></i>
                    <span>Schools</span>
                </div>
                <div class="menu-item" onclick="showSection('reports', this)">
                    <i class="fas fa-chart-bar"></i>
                    <span>Reports</span>
                </div>
                <div class="menu-item" onclick="showSection('settings', this)">
                    <i class="fas fa-cog"></i>
                    <span>Settings</span>
                </div>
                <div class="menu-item" onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                </div>
            </div>
        </div>
        
        <div class="main-content">
            <div class="topbar">
                <div class="user-info">
                    <div class="user-avatar">SA</div>
                    <span>Super Admin</span>
                </div>
            </div>
            
            <div id="overview" class="dashboard-section">
                <div class="dashboard-grid">
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-users"></i>
                            <h3>Total Users</h3>
                        </div>
                        <div class="card-content">
                            <div style="font-size: 2rem; font-weight: bold; color: #667eea;">1,234</div>
                            <p>Active users across all schools</p>
                        </div>
                    </div>
                    
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-school"></i>
                            <h3>Schools</h3>
                        </div>
                        <div class="card-content">
                            <div style="font-size: 2rem; font-weight: bold; color: #28a745;">25</div>
                            <p>Registered schools</p>
                        </div>
                    </div>
                    
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-dollar-sign"></i>
                            <h3>Total Transactions</h3>
                        </div>
                        <div class="card-content">
                            <div style="font-size: 2rem; font-weight: bold; color: #ffc107;">$45,678</div>
                            <p>This month</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div id="users" class="dashboard-section hidden">
                <div class="table-container">
                    <div class="table-header">
                        <h3>User Management</h3>
                        <button class="btn-primary" onclick="addUser()">
                            <i class="fas fa-plus"></i> Add User
                        </button>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>School</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>John Admin</td>
                                <td>john@school1.com</td>
                                <td>Admin</td>
                                <td>School 1</td>
                                <td><span class="badge badge-success">Active</span></td>
                                <td>
                                    <button class="btn-secondary">Edit</button>
                                    <button class="btn-danger">Block</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div id="schools" class="dashboard-section hidden">
                <div class="dashboard-grid">
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-school"></i>
                            <h3>Schools Overview</h3>
                        </div>
                        <div class="card-content">
                            <p>Total Schools: <strong>25</strong></p>
                            <p>Pending Onboarding: <strong>3</strong></p>
                            <p>Districts Covered: <strong>8</strong></p>
                        </div>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-user-shield"></i>
                            <h3>Key Contacts</h3>
                        </div>
                        <div class="card-content">
                            <p>School 1: Priya Sharma (Principal)</p>
                            <p>School 2: Rohan Desai (Admin)</p>
                            <p>School 3: Anjali Mehta (Principal)</p>
                        </div>
                    </div>
                </div>
            </div>
            <div id="reports" class="dashboard-section hidden">
                <div class="dashboard-grid">
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-chart-line"></i>
                            <h3>Monthly Summary</h3>
                        </div>
                        <div class="card-content">
                            <p>Transactions: <strong>4,532</strong></p>
                            <p>Total Volume: <strong>$120,450</strong></p>
                            <p>Top Vendor: <strong>Cafeteria A</strong></p>
                        </div>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-coins"></i>
                            <h3>Revenue Breakdown</h3>
                        </div>
                        <div class="card-content">
                            <p>Normal MOU: <strong>$65,000</strong></p>
                            <p>Premium MOU: <strong>$55,450</strong></p>
                        </div>
                    </div>
                </div>
            </div>
            <div id="settings" class="dashboard-section hidden">
                <div class="form-container">
                    <h3>Settings</h3>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Require 2FA</label>
                            <select><option>Enabled</option><option>Disabled</option></select>
                        </div>
                        <div class="form-group">
                            <label>Default MOU</label>
                            <select><option>Normal</option><option>Premium</option></select>
                        </div>
                    </div>
                    <button class="btn-primary"><i class="fas fa-save"></i> Save</button>
                </div>
            </div>
            <div id="profile" class="dashboard-section hidden">
                <div class="dashboard-card">
                    <div class="card-header">
                        <i class="fas fa-id-card"></i>
                        <h3>Vendor Profile</h3>
                    </div>
                    <div class="card-content">
                        <div style="display:flex;gap:24px;flex-wrap:wrap;">
                            <div>
                                <h4 style="margin-bottom:8px;color:var(--text-primary)">Business Info</h4>
                                <p>Vendor: <strong>Cafeteria A</strong></p>
                                <p>Vendor ID: <strong>VEN001</strong></p>
                                <p>License: <strong>LIC001</strong></p>
                            </div>
                            <div>
                                <h4 style="margin-bottom:8px;color:var(--text-primary)">Contact</h4>
                                <p>Email: <strong>cafe@example.com</strong></p>
                                <p>Phone: <strong>+1 555-222-1111</strong></p>
                                <p>Address: <strong>12 Market Road, City</strong></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createAdminDashboard() {
    return `
        <div class="sidebar">
            <div class="sidebar-header">
                <i class="fas fa-user-shield"></i>
                <h2>Admin Panel</h2>
            </div>
            <div class="sidebar-menu">
                <div class="menu-item active" onclick="showSection('overview', this)">
                    <i class="fas fa-tachometer-alt"></i>
                    <span>Overview</span>
                </div>
                <div class="menu-item" onclick="showSection('students', this)">
                    <i class="fas fa-user-graduate"></i>
                    <span>Students</span>
                </div>
                <div class="menu-item" onclick="showSection('vendors', this)">
                    <i class="fas fa-store"></i>
                    <span>Vendors</span>
                </div>
                <div class="menu-item" onclick="showSection('transactions', this)">
                    <i class="fas fa-exchange-alt"></i>
                    <span>Transactions</span>
                </div>
                <div class="menu-item" onclick="showSection('reports', this)">
                    <i class="fas fa-chart-bar"></i>
                    <span>Reports</span>
                </div>
                <div class="menu-item" onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                </div>
            </div>
        </div>
        
        <div class="main-content">
            <div class="topbar">
                <div class="user-info">
                    <div class="user-avatar">A</div>
                    <span>Admin</span>
                </div>
            </div>
            
            <div id="overview" class="dashboard-section">
                <div class="dashboard-grid">
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-user-graduate"></i>
                            <h3>Total Students</h3>
                        </div>
                        <div class="card-content">
                            <div style="font-size: 2rem; font-weight: bold; color: #667eea;">${sampleData.students.length}</div>
                            <p>Registered students</p>
                        </div>
                    </div>
                    
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-store"></i>
                            <h3>Vendors</h3>
                        </div>
                        <div class="card-content">
                            <div style="font-size: 2rem; font-weight: bold; color: #28a745;">${sampleData.vendors.length}</div>
                            <p>Active vendors</p>
                        </div>
                    </div>
                    
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-dollar-sign"></i>
                            <h3>Today's Transactions</h3>
                        </div>
                        <div class="card-content">
                            <div style="font-size: 2rem; font-weight: bold; color: #ffc107;">$1,234</div>
                            <p>Total amount</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div id="students" class="dashboard-section hidden">
                <div class="table-container">
                    <div class="table-header">
                        <h3>Student Management</h3>
                        <div>
                            <button class="btn-secondary" onclick="importStudents()">
                                <i class="fas fa-file-excel"></i> Import Excel
                            </button>
                            <button class="btn-primary" onclick="addStudent()">
                                <i class="fas fa-plus"></i> Add Student
                            </button>
                        </div>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Admission No.</th>
                                <th>Parent Name</th>
                                <th>Parent Contact</th>
                                <th>Card Number</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${sampleData.students.map(student => `
                                <tr>
                                    <td>${student.name}</td>
                                    <td>${student.admissionNo}</td>
                                    <td>${student.parentName}</td>
                                    <td>${student.parentContact}</td>
                                    <td>${student.cardNumber}</td>
                                    <td><span class="badge badge-success">${student.status}</span></td>
                                    <td>
                                        <button class="btn-secondary" onclick="editStudent(${student.id})">Edit</button>
                                        <button class="btn-danger" onclick="deleteStudent(${student.id})">Delete</button>
                                        <button class="btn-danger" onclick="blockStudent(${student.id})">Block</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div id="vendors" class="dashboard-section hidden">
                <div class="table-container">
                    <div class="table-header">
                        <h3>Vendor Management</h3>
                        <div>
                            <button class="btn-secondary" onclick="importVendors()">
                                <i class="fas fa-file-excel"></i> Import Excel
                            </button>
                            <button class="btn-primary" onclick="addVendor()">
                                <i class="fas fa-plus"></i> Add Vendor
                            </button>
                        </div>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Vendor Name</th>
                                <th>License Number</th>
                                <th>Email</th>
                                <th>Contact</th>
                                <th>Vendor ID</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${sampleData.vendors.map(vendor => `
                                <tr>
                                    <td>${vendor.name}</td>
                                    <td>${vendor.licenseNumber}</td>
                                    <td>${vendor.email}</td>
                                    <td>${vendor.contact}</td>
                                    <td>${vendor.vendorId}</td>
                                    <td><span class="badge badge-success">${vendor.status}</span></td>
                                    <td>
                                        <button class="btn-secondary" onclick="editVendor(${vendor.id})">Edit</button>
                                        <button class="btn-danger" onclick="deleteVendor(${vendor.id})">Delete</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            <div id="transactions" class="dashboard-section hidden">
                <div class="table-container">
                    <div class="table-header">
                        <h3>Recent Transactions</h3>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th><th>Student</th><th>Vendor</th><th>Amount</th><th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>2024-01-15 10:30</td>
                                <td>John Doe</td>
                                <td>Cafeteria A</td>
                                <td>-$50.00</td>
                                <td><span class="badge badge-success">Completed</span></td>
                            </tr>
                            <tr>
                                <td>2024-01-15 09:10</td>
                                <td>Alice Smith</td>
                                <td>Book Store B</td>
                                <td>-$18.99</td>
                                <td><span class="badge badge-success">Completed</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div id="reports" class="dashboard-section hidden">
                <div class="dashboard-grid">
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-chart-pie"></i>
                            <h3>Spending by Category</h3>
                        </div>
                        <div class="card-content">
                            <p>Cafeteria: <strong>$7,450</strong></p>
                            <p>Books: <strong>$3,120</strong></p>
                            <p>Uniform: <strong>$1,340</strong></p>
                        </div>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-user-check"></i>
                            <h3>Active Students</h3>
                        </div>
                        <div class="card-content">
                            <p>Active: <strong>842</strong></p>
                            <p>Blocked: <strong>12</strong></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createParentDashboard() {
    return `
        <div class="sidebar">
            <div class="sidebar-header">
                <i class="fas fa-user"></i>
                <h2>Parent Portal</h2>
            </div>
            <div class="sidebar-menu">
                <div class="menu-item active" onclick="showSection('dashboard', this)">
                    <i class="fas fa-tachometer-alt"></i>
                    <span>Dashboard</span>
                </div>
                <div class="menu-item" onclick="showSection('wallet', this)">
                    <i class="fas fa-wallet"></i>
                    <span>Wallet</span>
                </div>
                <div class="menu-item" onclick="showSection('transactions', this)">
                    <i class="fas fa-history"></i>
                    <span>Transaction History</span>
                </div>
                <div class="menu-item" onclick="showSection('limits', this)">
                    <i class="fas fa-shield-alt"></i>
                    <span>Limits & Controls</span>
                </div>
                <div class="menu-item" onclick="showSection('profile', this)">
                    <i class="fas fa-user-circle"></i>
                    <span>Profile</span>
                </div>
                <div class="menu-item" onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                </div>
            </div>
        </div>
        
        <div class="main-content">
            <div class="topbar">
                <div class="user-info">
                    <div class="user-avatar">P</div>
                    <span>Parent</span>
                </div>
            </div>
            
            <div id="dashboard" class="dashboard-section">
                <div class="dashboard-grid">
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-user-graduate"></i>
                            <h3>Student Profile</h3>
                        </div>
                        <div class="card-content">
                            <div style="display: flex; align-items: center; gap: 20px;">
                                <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%); display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">
                                    JD
                                </div>
                                <div>
                                    <h4>John Doe</h4>
                                    <p>Admission No: ADM001</p>
                                    <p>Class: 10th Grade</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="wallet-card">
                        <div class="wallet-header">
                            <div class="wallet-title">Wallet Balance</div>
                            <div class="wallet-icon">
                                <i class="fas fa-wallet"></i>
                            </div>
                        </div>
                        <div class="wallet-amount">$250.00</div>
                        <div class="wallet-subtitle">Available for student purchases</div>
                        <div class="wallet-actions">
                            <button class="wallet-btn" onclick="addMoney()">
                                <i class="fas fa-plus"></i> Add Money
                            </button>
                            <button class="wallet-btn" onclick="withdrawMoney()">
                                <i class="fas fa-minus"></i> Withdraw
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div id="wallet" class="dashboard-section hidden">
                <div class="dashboard-grid">
                    <div class="wallet-card">
                        <div class="wallet-header">
                            <div class="wallet-title">Wallet Management</div>
                            <div class="wallet-icon">
                                <i class="fas fa-wallet"></i>
                            </div>
                        </div>
                        <div class="wallet-amount">$250.00</div>
                        <div class="wallet-subtitle">Available for student purchases</div>
                        <div class="wallet-actions">
                            <button class="wallet-btn" onclick="addMoney()">
                                <i class="fas fa-plus"></i> Add Money
                            </button>
                            <button class="wallet-btn" onclick="withdrawMoney()">
                                <i class="fas fa-minus"></i> Withdraw
                            </button>
                        </div>
                    </div>
                
                <!-- Recent Transactions -->
                <div class="dashboard-card" style="margin-top: 24px;">
                    <div class="card-header">
                        <i class="fas fa-history"></i>
                        <h3>Recent Transactions</h3>
                    </div>
                    <div class="card-content">
                        <table>
                            <thead>
                                <tr>
                                    <th>Date</th><th>Description</th><th>Amount</th><th>Type</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr><td>2024-01-15 14:22</td><td>Wallet Top-up</td><td style="color:var(--success-color);">+$50.00</td><td>Credit</td></tr>
                                <tr><td>2024-01-15 10:30</td><td>Cafeteria Purchase</td><td style="color:var(--danger-color);">-$15.50</td><td>Debit</td></tr>
                                <tr><td>2024-01-14 12:10</td><td>Book Store</td><td style="color:var(--danger-color);">-$8.75</td><td>Debit</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            
            <div id="transactions" class="dashboard-section hidden">
                <div class="table-container">
                    <div class="tab-container">
                        <div class="tab-buttons">
                            <button class="tab-button active" onclick="showTab('card-activity')">Card Activity</button>
                            <button class="tab-button" onclick="showTab('wallet-activity')">Wallet Activity</button>
                        </div>
                        
                        <div id="card-activity" class="tab-content active">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Description</th>
                                        <th>Amount</th>
                                        <th>Vendor</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>2024-01-15 10:30</td>
                                        <td>Cafeteria Purchase</td>
                                        <td>-$50.00</td>
                                        <td>Cafeteria A</td>
                                    </tr>
                                    <tr>
                                        <td>2024-01-14 12:10</td>
                                        <td>Book Purchase</td>
                                        <td>-$18.99</td>
                                        <td>Book Store B</td>
                                    </tr>
                                    <tr>
                                        <td>2024-01-13 09:05</td>
                                        <td>Uniform Tie</td>
                                        <td>-$6.50</td>
                                        <td>Uniform Shop</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        
                        <div id="wallet-activity" class="tab-content">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Description</th>
                                        <th>Amount</th>
                                        <th>Type</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>2024-01-14 15:45</td>
                                        <td>Wallet Top-up</td>
                                        <td>+$100.00</td>
                                        <td>Credit</td>
                                    </tr>
                                    <tr>
                                        <td>2024-01-13 09:20</td>
                                        <td>Wallet Withdrawal</td>
                                        <td>-$25.00</td>
                                        <td>Debit</td>
                                    </tr>
                                    <tr>
                                        <td>2024-01-11 18:22</td>
                                        <td>Parent Top-up</td>
                                        <td>+$50.00</td>
                                        <td>Credit</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            
            <div id="limits" class="dashboard-section hidden">
                <div class="form-container">
                    <h3>Limits and Controls</h3>
                    <form>
                        <div class="form-row">
                            <div class="form-group">
                                <label>Daily Spending Limit</label>
                                <input type="number" value="100" placeholder="Enter daily limit">
                            </div>
                            <div class="form-group">
                                <label>Monthly Spending Limit</label>
                                <input type="number" value="1000" placeholder="Enter monthly limit">
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label>Allow Cafeteria</label>
                                <input type="checkbox" checked>
                            </div>
                            <div class="form-group">
                                <label>Allow Book Store</label>
                                <input type="checkbox" checked>
                            </div>
                            <div class="form-group">
                                <label>Block Uniform Shop</label>
                                <input type="checkbox">
                            </div>
                        </div>
                        <button type="submit" class="btn-primary">Save Settings</button>
                    </form>
                </div>
                <div class="table-container">
                    <div class="table-header">
                        <h3>Vendor Controls</h3>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Vendor</th><th>Category</th><th>Status</th><th>Daily Limit</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Cafeteria A</td><td>Food</td><td>Allowed</td><td>$40</td>
                            </tr>
                            <tr>
                                <td>Book Store B</td><td>Books</td><td>Allowed</td><td>$60</td>
                            </tr>
                            <tr>
                                <td>Uniform Shop</td><td>Uniform</td><td>Blocked</td><td>$0</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div id="profile" class="dashboard-section hidden">
                <div class="dashboard-card">
                    <div class="card-header">
                        <i class="fas fa-user"></i>
                        <h3>Parent Profile</h3>
                    </div>
                    <div class="card-content">
                        <div style="display:flex;gap:24px;flex-wrap:wrap;">
                            <div>
                                <h4 style="margin-bottom:8px;color:var(--text-primary)">Parent Details</h4>
                                <p>Name: <strong>Jane Doe</strong></p>
                                <p>Email: <strong>parent@example.com</strong></p>
                                <p>Phone: <strong>+1 555-123-4567</strong></p>
                                <p>Address: <strong>221B Baker Street, London</strong></p>
                            </div>
                            <div>
                                <h4 style="margin-bottom:8px;color:var(--text-primary)">Student Details</h4>
                                <p>Student: <strong>John Doe</strong></p>
                                <p>Admission No: <strong>ADM001</strong></p>
                                <p>Class: <strong>10th Grade</strong></p>
                                <p>Card Number: <strong>CARD001</strong></p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="form-container">
                    <h3>Change Password</h3>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Current Password</label>
                            <input type="password" placeholder="Current password">
                        </div>
                        <div class="form-group">
                            <label>New Password</label>
                            <input type="password" placeholder="New password">
                        </div>
                        <div class="form-group">
                            <label>Confirm New Password</label>
                            <input type="password" placeholder="Confirm new password">
                        </div>
                    </div>
                    <button class="btn-primary"><i class="fas fa-save"></i> Update</button>
                </div>
            </div>
        </div>
    `;
}

function createVendorDashboard() {
    return `
        <div class="sidebar">
            <div class="sidebar-header">
                <i class="fas fa-store"></i>
                <h2>Vendor Portal</h2>
            </div>
            <div class="sidebar-menu">
                <div class="menu-item active" onclick="showSection('dashboard', this)">
                    <i class="fas fa-tachometer-alt"></i>
                    <span>Dashboard</span>
                </div>
                <div class="menu-item" onclick="showSection('wallet', this)">
                    <i class="fas fa-wallet"></i>
                    <span>Wallet</span>
                </div>
                <div class="menu-item" onclick="showSection('transactions', this)">
                    <i class="fas fa-history"></i>
                    <span>Transaction History</span>
                </div>
                <div class="menu-item" onclick="showSection('reports', this)">
                    <i class="fas fa-chart-bar"></i>
                    <span>Reports</span>
                </div>
                <div class="menu-item" onclick="showSection('profile', this)">
                    <i class="fas fa-user-circle"></i>
                    <span>Profile</span>
                </div>
                <div class="menu-item" onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                </div>
            </div>
        </div>
        
        <div class="main-content">
            <div class="topbar">
                <div class="user-info">
                    <div class="user-avatar">V</div>
                    <span>Vendor</span>
                </div>
            </div>
            
            <div id="dashboard" class="dashboard-section">
                <div class="dashboard-card">
                    <div class="card-header">
                        <i class="fas fa-store"></i>
                        <h3>Vendor Profile</h3>
                    </div>
                    <div class="card-content">
                        <div style="display: flex; align-items: center; gap: 20px;">
                            <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">
                                CA
                            </div>
                            <div>
                                <h4>Cafeteria A</h4>
                                <p>License: LIC001</p>
                                <p>Vendor ID: VEN001</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="wallet-card">
                    <div class="card-header">
                        <i class="fas fa-wallet"></i>
                        <h3>Wallet Balance</h3>
                    </div>
                    <div class="wallet-amount">$1,250.00</div>
                    <div class="wallet-actions">
                        <button class="wallet-btn" onclick="withdrawVendorMoney()">
                            <i class="fas fa-minus"></i> Withdraw Money
                        </button>
                    </div>
                </div>
            </div>
            
            <div id="wallet" class="dashboard-section hidden">
                <div class="dashboard-grid">
                    <div class="wallet-card">
                        <div class="wallet-header">
                            <div class="wallet-title">Wallet Balance</div>
                            <div class="wallet-icon">
                                <i class="fas fa-wallet"></i>
                            </div>
                        </div>
                        <div class="wallet-amount">$1,250.00</div>
                        <div class="wallet-subtitle">Available for payouts</div>
                        <div class="wallet-actions">
                            <button class="wallet-btn" onclick="withdrawVendorMoney()">
                                <i class="fas fa-minus"></i> Withdraw
                            </button>
                        </div>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-receipt"></i>
                            <h3>Recent Payouts</h3>
                        </div>
                        <div class="card-content">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Date</th><th>Amount</th><th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>2024-01-15</td><td>$300.00</td><td>Completed</td></tr>
                                    <tr><td>2024-01-12</td><td>$180.50</td><td>Completed</td></tr>
                                    <tr><td>2024-01-09</td><td>$420.00</td><td>Completed</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <div id="transactions" class="dashboard-section hidden">
                <div class="table-container">
                    <h3>Transaction History</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Student</th>
                                <th>Amount</th>
                                <th>Description</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>2024-01-15 10:30</td>
                                <td>John Doe</td>
                                <td>$50.00</td>
                                <td>Lunch Purchase</td>
                                <td><span class="badge badge-success">Completed</span></td>
                            </tr>
                            <tr>
                                <td>2024-01-14 12:15</td>
                                <td>Alice Smith</td>
                                <td>$25.00</td>
                                <td>Snack Purchase</td>
                                <td><span class="badge badge-success">Completed</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div id="reports" class="dashboard-section hidden">
                <div class="dashboard-grid">
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-calendar-day"></i>
                            <h3>Daily Report</h3>
                        </div>
                        <div class="card-content">
                            <button class="btn-primary" onclick="generateDailyReport()">
                                <i class="fas fa-download"></i> Generate Daily Report
                            </button>
                        </div>
                    </div>
                    
                    <div class="dashboard-card">
                        <div class="card-header">
                            <i class="fas fa-calendar-alt"></i>
                            <h3>Monthly Report</h3>
                        </div>
                        <div class="card-content">
                            <button class="btn-primary" onclick="generateMonthlyReport()">
                                <i class="fas fa-download"></i> Generate Monthly Report
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function setupDashboardEventListeners() {
    // Add any dashboard-specific event listeners here
}

function showSection(sectionId, el) {
    // Hide all sections
    const sections = document.querySelectorAll('.dashboard-section');
    sections.forEach(section => section.classList.add('hidden'));
    
    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }
    
    // Update menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));
    if (el) {
        el.classList.add('active');
    }
}

function showTab(tabId) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Show selected tab content
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
    }
    
    // Update tab buttons
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => button.classList.remove('active'));
    event.target.classList.add('active');
}

// Modal functions
function showForgotPassword() {
    document.getElementById('forgotPasswordModal').style.display = 'block';
}

function closeForgotPassword() {
    document.getElementById('forgotPasswordModal').style.display = 'none';
}

// Action functions
function addStudent() {
    alert('Add Student functionality - Excel import or manual entry');
}

function editStudent(id) {
    alert(`Edit Student ${id}`);
}

function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        alert(`Student ${id} deleted`);
    }
}

function blockStudent(id) {
    if (confirm('Are you sure you want to block this student?')) {
        alert(`Student ${id} blocked`);
    }
}

function addVendor() {
    alert('Add Vendor functionality - Excel import or manual entry');
}

function editVendor(id) {
    alert(`Edit Vendor ${id}`);
}

function deleteVendor(id) {
    if (confirm('Are you sure you want to delete this vendor?')) {
        alert(`Vendor ${id} deleted`);
    }
}

function importStudents() {
    alert('Import Students from Excel file');
}

function importVendors() {
    alert('Import Vendors from Excel file');
}

// Enhanced Wallet Functions
function addMoney() {
    document.getElementById('addMoneyModal').style.display = 'flex';
}

function closeAddMoneyModal() {
    document.getElementById('addMoneyModal').style.display = 'none';
    // Reset form
    document.getElementById('amountInput').value = '';
    selectedPaymentMethod = null;
    // Clear selections
    document.querySelectorAll('.quick-amount-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.payment-method').forEach(method => method.classList.remove('active'));
}

function selectQuickAmount(amount) {
    document.getElementById('amountInput').value = amount;
    // Update visual selection
    document.querySelectorAll('.quick-amount-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    // Update visual selection
    document.querySelectorAll('.payment-method').forEach(method => method.classList.remove('active'));
    event.target.classList.add('active');
}

function processPayment() {
    const amount = document.getElementById('amountInput').value;
    
    if (!amount || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    
    if (!selectedPaymentMethod) {
        alert('Please select a payment method');
        return;
    }
    
    // Simulate payment processing
    const paymentMethods = {
        'card': 'Credit Card',
        'bank': 'Bank Transfer',
        'paypal': 'PayPal',
        'apple': 'Apple Pay'
    };
    
    // Show loading state
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    button.disabled = true;
    
    setTimeout(() => {
        alert(`Successfully added $${amount} to wallet via ${paymentMethods[selectedPaymentMethod]}!`);
        closeAddMoneyModal();
        
        // Reset button
        button.innerHTML = originalText;
        button.disabled = false;
        
        // Update wallet display if on dashboard
        updateWalletDisplay(amount);
    }, 2000);
}

function updateWalletDisplay(amount) {
    // This would update the wallet amount in the dashboard
    console.log(`Wallet updated with $${amount}`);
}

function withdrawMoney() {
    const amount = prompt('Enter amount to withdraw:');
    if (amount && !isNaN(amount)) {
        alert(`Withdrew $${amount} from wallet`);
    }
}

function withdrawVendorMoney() {
    const amount = prompt('Enter amount to withdraw:');
    if (amount && !isNaN(amount)) {
        alert(`Withdrew $${amount} from vendor wallet`);
    }
}

function generateDailyReport() {
    alert('Generating daily report...');
}

function generateMonthlyReport() {
    alert('Generating monthly report...');
}

function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentRole');
    currentUser = null;
    currentRole = null;
    showLogin();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('forgotPasswordModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}
