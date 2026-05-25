import { api } from './api.js';
import { utils } from './utils.js';

export const cart = {
  // Initialize cart
  init: async () => {
    try {
      const cartData = await api.cart.getAll();
      cart.renderCart(cartData.data);
      cart.setupEventListeners();
      cart.updateTotal();
    } catch (error) {
      utils.handleApiError(error);
    }
  },

  // Render cart items
  renderCart: (items) => {
    const cartContainer = document.querySelector('.cart-items');
    if (!cartContainer) return;

    if (items.length === 0) {
      cartContainer.innerHTML = `
        <div class="empty-cart">
          <p>Giỏ hàng của bạn đang trống</p>
          <a href="products.html" class="continue-shopping">Tiếp tục mua sắm</a>
        </div>
      `;
      return;
    }

    cartContainer.innerHTML = items.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.product.image}" alt="${item.product.name}" class="item-image">
        <div class="item-info">
          <h3 class="item-name">${item.product.name}</h3>
          <p class="item-price">${utils.formatCurrency(item.product.price)}</p>
        </div>
        <div class="item-quantity">
          <button class="quantity-btn minus">-</button>
          <input type="number" class="quantity-input" value="${item.quantity}" min="1">
          <button class="quantity-btn plus">+</button>
        </div>
        <div class="item-total">
          ${utils.formatCurrency(item.product.price * item.quantity)}
        </div>
        <button class="remove-item-btn" data-id="${item.id}">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `).join('');
  },

  // Setup event listeners
  setupEventListeners: () => {
    const cartContainer = document.querySelector('.cart-items');
    if (!cartContainer) return;

    // Quantity buttons
    cartContainer.addEventListener('click', async (e) => {
      if (e.target.classList.contains('quantity-btn')) {
        const item = e.target.closest('.cart-item');
        const itemId = item.dataset.id;
        const input = item.querySelector('.quantity-input');
        const currentValue = parseInt(input.value);

        if (e.target.classList.contains('minus') && currentValue > 1) {
          input.value = currentValue - 1;
          await cart.updateItemQuantity(itemId, currentValue - 1);
        } else if (e.target.classList.contains('plus')) {
          input.value = currentValue + 1;
          await cart.updateItemQuantity(itemId, currentValue + 1);
        }
      }
    });

    // Remove item button
    cartContainer.addEventListener('click', async (e) => {
      if (e.target.closest('.remove-item-btn')) {
        const itemId = e.target.closest('.remove-item-btn').dataset.id;
        await cart.removeItem(itemId);
      }
    });

    // Quantity input change
    cartContainer.addEventListener('change', async (e) => {
      if (e.target.classList.contains('quantity-input')) {
        const item = e.target.closest('.cart-item');
        const itemId = item.dataset.id;
        const quantity = parseInt(e.target.value);
        if (quantity > 0) {
          await cart.updateItemQuantity(itemId, quantity);
        }
      }
    });
  },

  // Update item quantity
  updateItemQuantity: async (itemId, quantity) => {
    try {
      await api.cart.updateItem(itemId, quantity);
      await cart.init(); // Refresh cart
      utils.showNotification('Đã cập nhật số lượng');
    } catch (error) {
      utils.handleApiError(error);
    }
  },

  // Remove item
  removeItem: async (itemId) => {
    try {
      await api.cart.removeItem(itemId);
      await cart.init(); // Refresh cart
      utils.showNotification('Đã xóa sản phẩm khỏi giỏ hàng');
    } catch (error) {
      utils.handleApiError(error);
    }
  },

  // Update total
  updateTotal: () => {
    const items = document.querySelectorAll('.cart-item');
    let total = 0;

    items.forEach(item => {
      const price = parseFloat(item.querySelector('.item-price').textContent.replace(/[^0-9.-]+/g, ''));
      const quantity = parseInt(item.querySelector('.quantity-input').value);
      total += price * quantity;
    });

    const totalElement = document.querySelector('.cart-total');
    if (totalElement) {
      totalElement.textContent = utils.formatCurrency(total);
    }
  }
};
