import { api } from './api.js';
import { utils } from './utils.js';

export const orders = {
  // Initialize orders
  init: async () => {
    try {
      const orderData = await api.orders.getAll();
      orders.renderOrders(orderData.data);
    } catch (error) {
      utils.handleApiError(error);
    }
  },

  // Render orders
  renderOrders: (orders) => {
    const orderContainer = document.querySelector('.order-list');
    if (!orderContainer) return;

    if (orders.length === 0) {
      orderContainer.innerHTML = `
        <div class="empty-orders">
          <p>Bạn chưa có đơn hàng nào</p>
          <a href="products.html" class="continue-shopping">Tiếp tục mua sắm</a>
        </div>
      `;
      return;
    }

    orderContainer.innerHTML = orders.map(order => `
      <div class="order-card" data-id="${order.id}">
        <div class="order-header">
          <h3 class="order-id">Đơn hàng #${order.id}</h3>
          <span class="order-date">${utils.formatDate(order.createdAt)}</span>
        </div>
        <div class="order-items">
          ${order.items.map(item => `
            <div class="order-item">
              <img src="${item.product.image}" alt="${item.product.name}" class="item-image">
              <div class="item-info">
                <h4 class="item-name">${item.product.name}</h4>
                <p class="item-quantity">Số lượng: ${item.quantity}</p>
                <p class="item-price">${utils.formatCurrency(item.product.price)}</p>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="order-footer">
          <div class="order-total">
            Tổng tiền: ${utils.formatCurrency(order.total)}
          </div>
          <div class="order-status ${order.status.toLowerCase()}">
            ${order.status}
          </div>
          <button class="view-details-btn" data-id="${order.id}">
            Xem chi tiết
          </button>
        </div>
      </div>
    `).join('');

    // Add event listeners for view details buttons
    const viewDetailsButtons = orderContainer.querySelectorAll('.view-details-btn');
    viewDetailsButtons.forEach(button => {
      button.addEventListener('click', () => {
        const orderId = button.dataset.id;
        window.location.href = `order-detail.html?id=${orderId}`;
      });
    });
  }
};

export const orderDetail = {
  // Initialize order detail
  init: async () => {
    const params = utils.getUrlParams();
    if (!params.id) {
      window.location.href = 'orders.html';
      return;
    }

    try {
      const order = await api.orders.getById(params.id);
      orderDetail.renderOrderDetail(order.data);
    } catch (error) {
      utils.handleApiError(error);
    }
  },

  // Render order detail
  renderOrderDetail: (order) => {
    const orderContainer = document.querySelector('.order-detail');
    if (!orderContainer) return;

    orderContainer.innerHTML = `
      <div class="order-info">
        <h2>Chi tiết đơn hàng #${order.id}</h2>
        <div class="order-meta">
          <p>Ngày đặt: ${utils.formatDate(order.createdAt)}</p>
          <p>Trạng thái: <span class="status ${order.status.toLowerCase()}">${order.status}</span></p>
        </div>
      </div>

      <div class="order-items">
        <h3>Sản phẩm</h3>
        ${order.items.map(item => `
          <div class="order-item">
            <img src="${item.product.image}" alt="${item.product.name}" class="item-image">
            <div class="item-info">
              <h4 class="item-name">${item.product.name}</h4>
              <p class="item-quantity">Số lượng: ${item.quantity}</p>
              <p class="item-price">${utils.formatCurrency(item.product.price)}</p>
            </div>
            <div class="item-total">
              ${utils.formatCurrency(item.product.price * item.quantity)}
            </div>
          </div>
        `).join('')}
      </div>

      <div class="order-summary">
        <h3>Tổng kết đơn hàng</h3>
        <div class="summary-row">
          <span>Tạm tính:</span>
          <span>${utils.formatCurrency(order.subtotal)}</span>
        </div>
        <div class="summary-row">
          <span>Phí vận chuyển:</span>
          <span>${utils.formatCurrency(order.shipping)}</span>
        </div>
        <div class="summary-row">
          <span>Giảm giá:</span>
          <span>-${utils.formatCurrency(order.discount)}</span>
        </div>
        <div class="summary-row total">
          <span>Tổng cộng:</span>
          <span>${utils.formatCurrency(order.total)}</span>
        </div>
      </div>

      <div class="shipping-info">
        <h3>Thông tin giao hàng</h3>
        <p><strong>Người nhận:</strong> ${order.shippingAddress.name}</p>
        <p><strong>Địa chỉ:</strong> ${order.shippingAddress.address}</p>
        <p><strong>Số điện thoại:</strong> ${order.shippingAddress.phone}</p>
        <p><strong>Ghi chú:</strong> ${order.shippingAddress.note || 'Không có'}</p>
      </div>

      <div class="order-actions">
        <button class="print-invoice-btn" onclick="window.print()">
          In hóa đơn
        </button>
        <a href="orders.html" class="back-to-orders-btn">
          Quay lại danh sách đơn hàng
        </a>
      </div>
    `;
  }
}; 