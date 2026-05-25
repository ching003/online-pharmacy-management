import { api } from './api.js';
import { utils } from './utils.js';

export const checkout = {
  // Initialize checkout
  init: async () => {
    try {
      const cartData = await api.cart.getAll();
      checkout.renderCheckout(cartData.data);
      checkout.setupEventListeners();
      checkout.updateOrderSummary();
    } catch (error) {
      utils.handleApiError(error);
    }
  },

  // Render checkout
  renderCheckout: (items) => {
    const checkoutContainer = document.querySelector('.checkout-items');
    if (!checkoutContainer) return;

    if (items.length === 0) {
      checkoutContainer.innerHTML = `
        <div class="empty-cart">
          <p>Giỏ hàng của bạn đang trống</p>
          <a href="products.html" class="continue-shopping">Tiếp tục mua sắm</a>
        </div>
      `;
      return;
    }

    checkoutContainer.innerHTML = items.map(item => `
      <div class="checkout-item">
        <img src="${item.product.image}" alt="${item.product.name}" class="item-image">
        <div class="item-info">
          <h3 class="item-name">${item.product.name}</h3>
          <p class="item-quantity">Số lượng: ${item.quantity}</p>
          <p class="item-price">${utils.formatCurrency(item.product.price)}</p>
        </div>
        <div class="item-total">
          ${utils.formatCurrency(item.product.price * item.quantity)}
        </div>
      </div>
    `).join('');
  },

  // Setup event listeners
  setupEventListeners: () => {
    const checkoutForm = document.querySelector('.checkout-form');
    if (!checkoutForm) return;

    checkoutForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      await checkout.processOrder();
    });
  },

  // Process order
  processOrder: async () => {
    const form = document.querySelector('.checkout-form');
    if (!form) return;

    const formData = new FormData(form);
    const orderData = {
      shippingAddress: {
        name: formData.get('name'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        note: formData.get('note')
      },
      paymentMethod: formData.get('payment-method')
    };

    try {
      const result = await api.orders.create(orderData);
      utils.showNotification('Đặt hàng thành công!');
      setTimeout(() => {
        window.location.href = `order-detail.html?id=${result.data.id}`;
      }, 2000);
    } catch (error) {
      utils.handleApiError(error);
    }
  },

  // Update order summary
  updateOrderSummary: () => {
    const items = document.querySelectorAll('.checkout-item');
    let subtotal = 0;

    items.forEach(item => {
      const price = parseFloat(item.querySelector('.item-price').textContent.replace(/[^0-9.-]+/g, ''));
      const quantity = parseInt(item.querySelector('.item-quantity').textContent.match(/\d+/)[0]);
      subtotal += price * quantity;
    });

    const shipping = subtotal > 0 ? 30000 : 0;
    const discount = subtotal > 300000 ? 30000 : 0;
    const total = subtotal + shipping - discount;

    const summaryContainer = document.querySelector('.order-summary');
    if (!summaryContainer) return;

    summaryContainer.innerHTML = `
      <div class="summary-row">
        <span>Tạm tính:</span>
        <span>${utils.formatCurrency(subtotal)}</span>
      </div>
      <div class="summary-row">
        <span>Phí vận chuyển:</span>
        <span>${utils.formatCurrency(shipping)}</span>
      </div>
      <div class="summary-row">
        <span>Giảm giá:</span>
        <span>-${utils.formatCurrency(discount)}</span>
      </div>
      <div class="summary-row total">
        <span>Tổng cộng:</span>
        <span>${utils.formatCurrency(total)}</span>
      </div>
    `;
  }
}; 