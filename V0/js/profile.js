import { api } from './api.js';
import { utils } from './utils.js';

export const profile = {
  // Initialize profile
  init: async () => {
    try {
      const userData = await api.user.getProfile();
      profile.renderProfile(userData.data);
      profile.setupEventListeners();
    } catch (error) {
      utils.handleApiError(error);
    }
  },

  // Render profile
  renderProfile: (user) => {
    const profileContainer = document.querySelector('.profile-container');
    if (!profileContainer) return;

    profileContainer.innerHTML = `
      <div class="profile-header">
        <h2>Thông tin cá nhân</h2>
        <button class="edit-profile-btn">Chỉnh sửa</button>
      </div>

      <div class="profile-info">
        <div class="info-group">
          <label>Họ và tên</label>
          <p>${user.userName}</p>
        </div>
        <div class="info-group">
          <label>Email</label>
          <p>${user.email}</p>
        </div>
        <div class="info-group">
          <label>Số điện thoại</label>
          <p>${user.phone || 'Chưa cập nhật'}</p>
        </div>
        <div class="info-group">
          <label>Địa chỉ</label>
          <p>${user.address || 'Chưa cập nhật'}</p>
        </div>
      </div>

      <form class="profile-form" style="display: none;">
        <div class="form-group">
          <label for="userName">Họ và tên</label>
          <input type="text" id="userName" name="userName" value="${user.userName}" required>
        </div>
        <div class="form-group">
          <label for="phone">Số điện thoại</label>
          <input type="tel" id="phone" name="phone" value="${user.phone || ''}" pattern="[0-9]{10}">
        </div>
        <div class="form-group">
          <label for="address">Địa chỉ</label>
          <textarea id="address" name="address">${user.address || ''}</textarea>
        </div>
        <div class="form-actions">
          <button type="submit" class="save-btn">Lưu thay đổi</button>
          <button type="button" class="cancel-btn">Hủy</button>
        </div>
      </form>

      <div class="profile-actions">
        <button class="change-password-btn">Đổi mật khẩu</button>
        <button class="logout-btn">Đăng xuất</button>
      </div>
    `;
  },

  // Setup event listeners
  setupEventListeners: () => {
    const profileContainer = document.querySelector('.profile-container');
    if (!profileContainer) return;

    // Edit profile button
    const editBtn = profileContainer.querySelector('.edit-profile-btn');
    const profileInfo = profileContainer.querySelector('.profile-info');
    const profileForm = profileContainer.querySelector('.profile-form');

    editBtn.addEventListener('click', () => {
      profileInfo.style.display = 'none';
      profileForm.style.display = 'block';
      editBtn.style.display = 'none';
    });

    // Cancel button
    const cancelBtn = profileContainer.querySelector('.cancel-btn');
    cancelBtn.addEventListener('click', () => {
      profileInfo.style.display = 'block';
      profileForm.style.display = 'none';
      editBtn.style.display = 'block';
    });

    // Save profile form
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      await profile.updateProfile();
    });

    // Change password button
    const changePasswordBtn = profileContainer.querySelector('.change-password-btn');
    changePasswordBtn.addEventListener('click', () => {
      profile.showChangePasswordModal();
    });

    // Logout button
    const logoutBtn = profileContainer.querySelector('.logout-btn');
    logoutBtn.addEventListener('click', () => {
      api.auth.logout();
    });
  },

  // Update profile
  updateProfile: async () => {
    const form = document.querySelector('.profile-form');
    if (!form) return;

    const formData = new FormData(form);
    const userData = {
      userName: formData.get('userName'),
      phone: formData.get('phone'),
      address: formData.get('address')
    };

    try {
      await api.user.updateProfile(userData);
      utils.showNotification('Cập nhật thông tin thành công!');
      await profile.init(); // Refresh profile
    } catch (error) {
      utils.handleApiError(error);
    }
  },

  // Show change password modal
  showChangePasswordModal: () => {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-content">
        <h3>Đổi mật khẩu</h3>
        <form class="change-password-form">
          <div class="form-group">
            <label for="currentPassword">Mật khẩu hiện tại</label>
            <input type="password" id="currentPassword" name="currentPassword" required>
          </div>
          <div class="form-group">
            <label for="newPassword">Mật khẩu mới</label>
            <input type="password" id="newPassword" name="newPassword" required>
          </div>
          <div class="form-group">
            <label for="confirmPassword">Xác nhận mật khẩu mới</label>
            <input type="password" id="confirmPassword" name="confirmPassword" required>
          </div>
          <div class="form-actions">
            <button type="submit" class="save-btn">Đổi mật khẩu</button>
            <button type="button" class="cancel-btn">Hủy</button>
          </div>
        </form>
      </div>
    `;

    document.body.appendChild(modal);

    // Handle form submission
    const form = modal.querySelector('.change-password-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await profile.changePassword(form);
    });

    // Handle cancel button
    const cancelBtn = modal.querySelector('.cancel-btn');
    cancelBtn.addEventListener('click', () => {
      modal.remove();
    });
  },

  // Change password
  changePassword: async (form) => {
    const formData = new FormData(form);
    const currentPassword = formData.get('currentPassword');
    const newPassword = formData.get('newPassword');
    const confirmPassword = formData.get('confirmPassword');

    if (newPassword !== confirmPassword) {
      utils.showNotification('Mật khẩu mới không khớp!', 'error');
      return;
    }

    try {
      await api.auth.changePassword({
        currentPassword,
        newPassword
      });
      utils.showNotification('Đổi mật khẩu thành công!');
      document.querySelector('.modal').remove();
    } catch (error) {
      utils.handleApiError(error);
    }
  }
}; 