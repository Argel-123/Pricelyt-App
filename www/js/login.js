const loginForm = document.getElementById('form-login');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const toggle = document.getElementById('toggle');
const eyeicon = toggle.querySelector('.eye-icon');
const eyeOfficon = toggle.querySelector('.eye-off-icon');
const fade = document.querySelector('.container');

// Show or hide the password
toggle.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    eyeicon.classList.toggle('hidden', isHidden);
    eyeOfficon.classList.toggle('hidden', !isHidden);
});

// Email and password sign-in
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        alert('Please fill in your email and password.');
        return;
    }

    const savedData = localStorage.getItem('userdata');

    if (!savedData) {
        alert('No account found. Please register first.');
        return;
    }

    const user = JSON.parse(savedData);

    // Google accounts have no password, so they can't sign in with email
    if (user.provider === 'google') {
        alert('This account uses Google sign-in. Tap "Sign in with Google" instead.');
        return;
    }

    const emailMatches = email.toLowerCase() === (user.email || '').toLowerCase();

    if (!emailMatches || password !== user.password) {
        alert('Email or password is incorrect. Please try again.');
        return;
    }

    fade.classList.add('active');
    setTimeout(() => {
        window.location.href = 'pages/dashboard.html';
    }, 1000);
});

// Google sign-in button (defined in google-auth.js)
const googleBtn = document.getElementById('googleSignIn');
googleBtn.addEventListener('click', handleGoogleSignIn);
