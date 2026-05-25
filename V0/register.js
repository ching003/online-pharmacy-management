import { api } from './js/api.js';

// Toggle password visibility
const togglePasswordButtons = document.querySelectorAll('.toggle-password');

togglePasswordButtons.forEach(button => {
  button.addEventListener('click', function () {
    const passwordInput = this.previousElementSibling;
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    this.querySelector('i').classList.toggle('fa-eye');
    this.querySelector('i').classList.toggle('fa-eye-slash');
  });
});

// Password strength meter
const passwordInput = document.getElementById('password');
const strengthLevel = document.getElementById('strengthLevel');
const strengthText = document.getElementById('strengthText');

passwordInput.addEventListener('input', function () {
  const password = this.value;
  let strength = 0;

  if (password.length >= 8) strength += 1;
  if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength += 1;
  if (password.match(/\d/)) strength += 1;
  if (password.match(/[^a-zA-Z\d]/)) strength += 1;

  switch (strength) {
    case 0:
      strengthLevel.style.width = '0%';
      strengthLevel.style.backgroundColor = '#e74c3c';
      strengthText.textContent = 'Rất yếu';
      break;
    case 1:
      strengthLevel.style.width = '25%';
      strengthLevel.style.backgroundColor = '#e74c3c';
      strengthText.textContent = 'Yếu';
      break;
    case 2:
      strengthLevel.style.width = '50%';
      strengthLevel.style.backgroundColor = '#f39c12';
      strengthText.textContent = 'Trung bình';
      break;
    case 3:
      strengthLevel.style.width = '75%';
      strengthLevel.style.backgroundColor = '#3498db';
      strengthText.textContent = 'Mạnh';
      break;
    case 4:
      strengthLevel.style.width = '100%';
      strengthLevel.style.backgroundColor = '#2ecc71';
      strengthText.textContent = 'Rất mạnh';
      break;
  }
});

// Form validation and submission
const registerForm = document.getElementById('registerForm');
const confirmPasswordInput = document.getElementById('confirmPassword');
const errorMessage = document.createElement('div');
errorMessage.className = 'error-message';
registerForm.appendChild(errorMessage);

registerForm.addEventListener('submit', async function (e) {
  e.preventDefault();
  errorMessage.textContent = '';

  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  if (password !== confirmPassword) {
    errorMessage.textContent = 'Mật khẩu xác nhận không khớp!';
    return;
  }

  const formData = {
    userName: document.getElementById('firstName').value + ' ' + document.getElementById('lastName').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    password: password,
    confirmPassword: confirmPassword
  };

  try {
    const data = await api.auth.register(formData);

    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.textContent = 'Đăng ký thành công! Vui lòng kiểm tra email để kích hoạt tài khoản.';
    registerForm.appendChild(successMessage);

    // Redirect after a short delay
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 2000);
  } catch (error) {
    errorMessage.textContent = error.message || 'Có lỗi xảy ra khi đăng ký!';
    console.error('Registration error:', error);
  }
});
