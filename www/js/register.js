const form = document.getElementById('form-register');
const toggle = document.getElementById('toggle');
const passwordInput = document.getElementById('password');
const eyeicon = toggle.querySelector('.eye-icon');
const eyeOfficon = toggle.querySelector('.eye-off-icon');

toggle.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    eyeicon.classList.toggle('hidden', isHidden);
    eyeOfficon.classList.toggle('hidden', !isHidden);
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const companyname = document.getElementById('compname').value.trim();
    const password = passwordInput.value;
    const requiredLength = 8;

    if (!name || !email || !companyname || !password) {
        alert('Please fill in all the input fields.');
        return;
    }

    if (password.length !== requiredLength) {
        alert(`Password must be ${requiredLength} characters.`);
        return;
    }

    const users = { name, email, companyname, password };
    localStorage.setItem('userdata', JSON.stringify(users));

    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
});

// Google sign-in button (defined in google-auth.js)
const googleBtn = document.getElementById('googleSignIn');
googleBtn.addEventListener('click', handleGoogleSignIn);
