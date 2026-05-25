import { api } from './js/api.js';

// Toggle password visibility
const togglePassword = document.querySelector('.toggle-password');
const passwordInput = document.querySelector('#password');

togglePassword.addEventListener('click', function () {
  const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
  passwordInput.setAttribute('type', type);
  this.querySelector('i').classList.toggle('fa-eye');
  this.querySelector('i').classList.toggle('fa-eye-slash');
});

// Form submission
const loginForm = document.getElementById('loginForm');
const errorMessage = document.createElement('div');
errorMessage.className = 'error-message';
loginForm.appendChild(errorMessage);

loginForm.addEventListener('submit', async function (e) {
  e.preventDefault();
  errorMessage.textContent = '';

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const data = await api.auth.login({
      emailOrPhone: email,
      password: password
    });

    // Store session data
    api.session.setSession(data.data.access_token, data.data.user);

    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.textContent = 'Đăng nhập thành công!';
    loginForm.appendChild(successMessage);

    // Redirect after a short delay
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  } catch (error) {
    errorMessage.textContent = error.message || 'Có lỗi xảy ra khi đăng nhập!';
    console.error('Login error:', error);
  }
});
