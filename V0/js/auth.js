import { api } from './api.js';
import { utils } from './utils.js';

// Form switching functionality
document.addEventListener('DOMContentLoaded', () => {
  // Switch to register form
  document.getElementById("registerLink")?.addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
  });

  document.getElementById("registerNow")?.addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
  });

  document.getElementById("loginLink2")?.addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";
  });

  // Switch to forgot password form
  document.getElementById("forgotPassword")?.addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("ForgotPass").style.display = "block";
  });

  document.getElementById("returnLoginForm")?.addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("ForgotPass").style.display = "none";
  });

  // Back to login from register
  document.getElementById("backToLoginLink")?.addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
  });

  // Setup form validation
  setupFormValidation();
});

// Form validation setup
function setupFormValidation() {
  // Login form validation
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    const phoneInput = document.getElementById("phone");
    const passwordInput = document.getElementById("password");
    const loginButton = document.getElementById("loginButton");

    [phoneInput, passwordInput].forEach(input => {
      input?.addEventListener("input", checkLoginFields);
    });
  }

  // Register form validation
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    const inputs = [
      "registerPhone",
      "emailRegister",
      "userName",
      "passwordRegister",
      "passwordRegister2"
    ];

    inputs.forEach(id => {
      document.getElementById(id)?.addEventListener("input", checkRegisterFields);
    });

    document.getElementById("accept")?.addEventListener("change", checkRegisterFields);
  }

  // Forgot password form validation
  const forgotForm = document.getElementById("ForgotPass");
  if (forgotForm) {
    const inputs = ["email", "passwordForgot", "passwordForgot2"];
    inputs.forEach(id => {
      document.getElementById(id)?.addEventListener("input", checkForgotFields);
    });
  }
}

// Login form validation
function checkLoginFields() {
  const phone = document.getElementById("phone")?.value;
  const password = document.getElementById("password")?.value;
  const phoneWarning = document.getElementById("phoneWarning");
  const passWordWarning = document.getElementById("passWordWarning");
  const loginButton = document.getElementById("loginButton");

  if (!phone || !password) return;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^0[0-9]{9}$/;
  const isValidInput = emailRegex.test(phone) || phoneRegex.test(phone);

  phoneWarning?.classList.toggle("hidden", isValidInput);
  passWordWarning?.classList.toggle("hidden", password.length >= 6);

  if (loginButton) {
    const isValid = isValidInput && password.length >= 6;
    loginButton.disabled = !isValid;
    loginButton.classList.toggle('bg-gray-300', !isValid);
    loginButton.classList.toggle('hover:bg-gray-400', !isValid);
    loginButton.classList.toggle('bg-blue-500', isValid);
    loginButton.classList.toggle('hover:bg-blue-600', isValid);
    loginButton.style.cursor = isValid ? "pointer" : "not-allowed";
  }
}

// Register form validation
function checkRegisterFields() {
  const phone = document.getElementById("registerPhone")?.value;
  const email = document.getElementById("emailRegister")?.value;
  const userName = document.getElementById("userName")?.value;
  const password = document.getElementById("passwordRegister")?.value;
  const confirmPass = document.getElementById("passwordRegister2")?.value;
  const accept = document.getElementById("accept")?.checked;
  const otpButton = document.getElementById("sendOtpBtn");

  if (!phone || !email || !userName || !password || !confirmPass) return;

  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  const phoneRegex = /^0[0-9]{9}$/;

  // Update warnings
  document.getElementById("phoneWarning2")?.classList.toggle("hidden", phoneRegex.test(phone));
  document.getElementById("emailWarning")?.classList.toggle("hidden", emailRegex.test(email));
  document.getElementById("passWordWarning2")?.classList.toggle("hidden", password.length >= 6);
  document.getElementById("passWordWarning3")?.classList.toggle("hidden", password === confirmPass);

  // Update OTP button state
  if (otpButton) {
    const isValid = phoneRegex.test(phone) &&
      emailRegex.test(email) &&
      userName.length > 0 &&
      password.length >= 6 &&
      password === confirmPass &&
      accept;

    otpButton.disabled = !isValid;
    otpButton.style.cursor = isValid ? "pointer" : "not-allowed";
    otpButton.classList.toggle('bg-gray-300', !isValid);
    otpButton.classList.toggle('bg-blue-500', isValid);
    otpButton.classList.toggle('hover:bg-blue-600', isValid);
  }
}

// Forgot password form validation
function checkForgotFields() {
  const email = document.getElementById("email")?.value;
  const password = document.getElementById("passwordForgot")?.value;
  const confirmPassword = document.getElementById("passwordForgot2")?.value;
  const sendOtpBtn = document.getElementById("sendOtp");
  const submitBtn = document.getElementById("submitButton");

  if (!email || !password || !confirmPassword) return;

  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

  // Update warnings
  document.getElementById("emailWarning2")?.classList.toggle("hidden", emailRegex.test(email));
  document.getElementById("passWordWarning4")?.classList.toggle("hidden", password.length >= 6);
  document.getElementById("passWordWarning5")?.classList.toggle("hidden", password === confirmPassword);

  // Update button states
  if (sendOtpBtn) {
    const isValidEmail = emailRegex.test(email);
    sendOtpBtn.disabled = !isValidEmail;
    sendOtpBtn.style.cursor = isValidEmail ? "pointer" : "not-allowed";
    sendOtpBtn.classList.toggle('hover:bg-green-600', isValidEmail);
  }

  if (submitBtn) {
    const isValid = emailRegex.test(email) &&
      password.length >= 6 &&
      password === confirmPassword;

    submitBtn.disabled = !isValid;
    submitBtn.style.cursor = isValid ? "pointer" : "not-allowed";
    submitBtn.classList.toggle('bg-gray-300', !isValid);
    submitBtn.classList.toggle('bg-blue-500', isValid);
    submitBtn.classList.toggle('hover:bg-blue-600', isValid);
  }
}

// Handle login
async function handleLogin() {
  const phone = document.getElementById("phone")?.value;
  const password = document.getElementById("password")?.value;

  if (!phone || !password) return;

  try {
    const response = await api.auth.login({
      emailOrPhone: phone,
      password: password
    });

    // Store session data
    api.session.setSession(response.data.access_token, response.data.user);

    // Redirect based on role
    if (response.data.user.role === 'Admin') {
      window.location.href = 'admin-dashboard.html';
    } else {
      window.location.href = 'index.html';
    }
  } catch (error) {
    utils.handleApiError(error);
  }
}

// Handle register
async function handleRegister() {
  const userName = document.getElementById("userName")?.value;
  const email = document.getElementById("emailRegister")?.value;
  const phone = document.getElementById("registerPhone")?.value;
  const password = document.getElementById("passwordRegister")?.value;
  const confirmPassword = document.getElementById("passwordRegister2")?.value;

  if (!userName || !email || !phone || !password || !confirmPassword) return;

  try {
    const response = await api.auth.register({
      userName,
      email,
      phone,
      password,
      confirmPassword
    });

    utils.showNotification('Đăng ký thành công!');

    // Switch to login form after 2 seconds
    setTimeout(() => {
      document.getElementById("registerForm").style.display = "none";
      document.getElementById("loginForm").style.display = "block";
    }, 2000);
  } catch (error) {
    utils.handleApiError(error);
  }
}

// Handle forgot password
async function handleForgotPassword() {
  const email = document.getElementById("email")?.value;
  const otpCode = document.getElementById("enterOtp")?.value;
  const password = document.getElementById("passwordForgot")?.value;
  const confirmPassword = document.getElementById("passwordForgot2")?.value;

  if (!email || !otpCode || !password || !confirmPassword) return;

  try {
    await api.auth.changePassword({
      email,
      code: otpCode,
      password,
      confirmPassword
    });

    utils.showNotification('Đổi mật khẩu thành công! Vui lòng đăng nhập lại.');

    // Switch to login form
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("ForgotPass").style.display = "none";
  } catch (error) {
    utils.handleApiError(error);
  }
}

// Handle send OTP
async function handleSendOTP() {
  const email = document.getElementById("email")?.value;
  if (!email) return;

  const sendOtpBtn = document.getElementById("sendOtp");
  if (!sendOtpBtn) return;

  try {
    // Show loading state
    const originalText = sendOtpBtn.textContent;
    sendOtpBtn.textContent = 'Đang gửi...';
    sendOtpBtn.disabled = true;

    await api.auth.sendEmailResetPassword(email);

    utils.showNotification('OTP đã được gửi đến email của bạn');
    document.getElementById("enterOtp")?.focus();
  } catch (error) {
    utils.handleApiError(error);
  } finally {
    // Restore button state
    sendOtpBtn.textContent = originalText;
    sendOtpBtn.disabled = false;
  }
}

// Add event listeners for form submissions
document.addEventListener('DOMContentLoaded', () => {
  // Login form
  document.getElementById("loginButton")?.addEventListener("click", handleLogin);

  // Register form
  document.getElementById("sendOtpBtn")?.addEventListener("click", handleRegister);

  // Forgot password form
  document.getElementById("sendOtp")?.addEventListener("click", handleSendOTP);
  document.getElementById("submitButton")?.addEventListener("click", handleForgotPassword);
}); 