// Simple login test
console.log('Script loaded successfully');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded');
    
    const loginForm = document.getElementById('loginForm');
    console.log('Login form found:', !!loginForm);
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Form submitted');
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value;
            
            console.log('Form data:', { email, password, role });
            
            if (!email || !password || !role) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simple success message
            alert('Login successful! Email: ' + email + ', Role: ' + role);
            
            // Try to show dashboard
            showSimpleDashboard(role);
        });
    } else {
        console.error('Login form not found!');
    }
});

function showSimpleDashboard(role) {
    console.log('Showing dashboard for role:', role);
    
    const loginContainer = document.querySelector('.login-container');
    const dashboardContainer = document.querySelector('.dashboard-container');
    
    console.log('Login container found:', !!loginContainer);
    console.log('Dashboard container found:', !!dashboardContainer);
    
    if (loginContainer) {
        loginContainer.style.display = 'none';
        console.log('Login container hidden');
    }
    
    if (dashboardContainer) {
        dashboardContainer.style.display = 'block';
        dashboardContainer.innerHTML = `
            <div style="padding: 20px; text-align: center;">
                <h1>Welcome to Dashboard!</h1>
                <p>Role: ${role}</p>
                <p>Login successful!</p>
                <button onclick="logout()" style="padding: 10px 20px; background: #dc3545; color: white; border: none; cursor: pointer;">
                    Logout
                </button>
            </div>
        `;
        console.log('Dashboard shown');
    } else {
        console.error('Dashboard container not found!');
    }
}

function logout() {
    const loginContainer = document.querySelector('.login-container');
    const dashboardContainer = document.querySelector('.dashboard-container');
    
    if (loginContainer) {
        loginContainer.style.display = 'flex';
    }
    
    if (dashboardContainer) {
        dashboardContainer.style.display = 'none';
    }
    
    // Clear form
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    document.getElementById('role').value = '';
    
    console.log('Logged out');
}
