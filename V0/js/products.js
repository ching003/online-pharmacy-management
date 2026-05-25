import { api } from './api.js';
import { utils } from './utils.js';

document.addEventListener("DOMContentLoaded", () => {
  // Load Products
  loadProducts()

  // Initialize View Mode
  initViewMode()

  // Initialize Filters
  initFilters()

  // Initialize Pagination
  initPagination()

  // Initialize Sort
  initSort()
})

// Load Products
function loadProducts() {
  const productsGrid = document.getElementById("productsGrid")

  if (!productsGrid) return

  // Sample product data
  const products = [
    {
      id: 1,
      name: "Paracetamol 500mg",
      category: "Thuốc giảm đau, hạ sốt",
      price: "31,500₫",
      originalPrice: "35,000₫",
      discount: "10%",
      rating: 4.8,
      ratingCount: 124,
      image: "product-1.jpg",
      description:
        "Paracetamol 500mg là thuốc giảm đau, hạ sốt được sử dụng để điều trị các triệu chứng đau nhẹ đến trung bình và sốt.",
    },
    {
      id: 5,
      name: "Ibuprofen 400mg",
      category: "Thuốc giảm đau, hạ sốt",
      price: "42,000₫",
      originalPrice: "45,000₫",
      discount: "7%",
      rating: 4.6,
      ratingCount: 78,
      image: "product-5.jpg",
      description:
        "Ibuprofen 400mg là thuốc kháng viêm không steroid (NSAIDs) có tác dụng giảm đau, hạ sốt và chống viêm.",
    },
    {
      id: 6,
      name: "Aspirin 81mg",
      category: "Thuốc giảm đau, hạ sốt",
      price: "35,000₫",
      originalPrice: "38,000₫",
      discount: "8%",
      rating: 4.5,
      ratingCount: 62,
      image: "product-6.jpg",
      description:
        "Aspirin 81mg là thuốc kháng viêm không steroid (NSAIDs) liều thấp, được sử dụng để ngăn ngừa cục máu đông và giảm nguy cơ đau tim, đột quỵ.",
    },
    {
      id: 7,
      name: "Panadol Extra",
      category: "Thuốc giảm đau, hạ sốt",
      price: "45,000₫",
      originalPrice: "50,000₫",
      discount: "10%",
      rating: 4.7,
      ratingCount: 93,
      image: "product-7.jpg",
      description:
        "Panadol Extra là thuốc giảm đau, hạ sốt kết hợp paracetamol và caffeine, giúp tăng cường hiệu quả giảm đau.",
    },
    {
      id: 8,
      name: "Decolgen Forte",
      category: "Thuốc cảm cúm",
      price: "38,000₫",
      originalPrice: "40,000₫",
      discount: "5%",
      rating: 4.4,
      ratingCount: 51,
      image: "product-8.jpg",
      description:
        "Decolgen Forte là thuốc điều trị các triệu chứng cảm cúm như sốt, đau đầu, nghẹt mũi, sổ mũi, hắt hơi.",
    },
    {
      id: 9,
      name: "Paracetamol 650mg",
      category: "Thuốc giảm đau, hạ sốt",
      price: "36,000₫",
      originalPrice: "40,000₫",
      discount: "10%",
      rating: 4.6,
      ratingCount: 87,
      image: "product-9.jpg",
      description: "Paracetamol 650mg là thuốc giảm đau, hạ sốt liều cao, phù hợp cho người lớn cần giảm đau mạnh hơn.",
    },
    {
      id: 10,
      name: "Alaxan FR",
      category: "Thuốc giảm đau, hạ sốt",
      price: "55,000₫",
      originalPrice: "60,000₫",
      discount: "8%",
      rating: 4.7,
      ratingCount: 76,
      image: "product-10.jpg",
      description: "Alaxan FR là thuốc giảm đau kết hợp ibuprofen và paracetamol, giúp giảm đau cơ, đau khớp hiệu quả.",
    },
    {
      id: 11,
      name: "Tylenol Cold & Flu",
      category: "Thuốc cảm cúm",
      price: "65,000₫",
      originalPrice: "70,000₫",
      discount: "7%",
      rating: 4.5,
      ratingCount: 58,
      image: "product-11.jpg",
      description: "Tylenol Cold & Flu là thuốc điều trị các triệu chứng cảm cúm như sốt, đau đầu, nghẹt mũi, ho.",
    },
    {
      id: 12,
      name: "Mefenamic Acid 500mg",
      category: "Thuốc giảm đau, hạ sốt",
      price: "48,000₫",
      originalPrice: "52,000₫",
      discount: "8%",
      rating: 4.4,
      ratingCount: 45,
      image: "product-12.jpg",
      description:
        "Mefenamic Acid 500mg là thuốc kháng viêm không steroid (NSAIDs) có tác dụng giảm đau, đặc biệt hiệu quả với đau bụng kinh.",
    },
  ]

  renderProducts(products, productsGrid)
}

// Initialize View Mode
function initViewMode() {
  const viewModeButtons = document.querySelectorAll(".view-mode-btn")
  const productsGrid = document.getElementById("productsGrid")

  if (!viewModeButtons.length || !productsGrid) return

  viewModeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const viewMode = this.getAttribute("data-view")

      // Update active button
      viewModeButtons.forEach((btn) => btn.classList.remove("active"))
      this.classList.add("active")

      // Update view mode
      if (viewMode === "grid") {
        productsGrid.classList.remove("list-view")
      } else {
        productsGrid.classList.add("list-view")
      }
    })
  })
}

// Initialize Filters
function initFilters() {
  const filterCheckboxes = document.querySelectorAll(".filter-checkbox input")
  const applyFilterBtn = document.querySelector(".apply-filter-btn")
  const resetFilterBtn = document.querySelector(".reset-filter-btn")
  const filterTags = document.querySelectorAll(".filter-tag")
  const clearAllFiltersBtn = document.querySelector(".clear-all-filters")
  const viewMoreButtons = document.querySelectorAll(".view-more-btn")

  if (filterCheckboxes.length === 0) return

  // Apply filter button
  if (applyFilterBtn) {
    applyFilterBtn.addEventListener("click", () => {
      // In a real application, this would filter the products
      alert("Bộ lọc đã được áp dụng!")
    })
  }

  // Reset filter button
  if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", () => {
      filterCheckboxes.forEach((checkbox) => {
        checkbox.checked = false
      })
    })
  }

  // Remove individual filter tags
  if (filterTags.length > 0) {
    filterTags.forEach((tag) => {
      const removeBtn = tag.querySelector(".remove-filter")
      if (removeBtn) {
        removeBtn.addEventListener("click", () => {
          tag.remove()
        })
      }
    })
  }

  // Clear all filters
  if (clearAllFiltersBtn) {
    clearAllFiltersBtn.addEventListener("click", () => {
      filterTags.forEach((tag) => {
        tag.remove()
      })
    })
  }

  // View more buttons
  if (viewMoreButtons.length > 0) {
    viewMoreButtons.forEach((button) => {
      button.addEventListener("click", function () {
        const filterGroup = this.closest(".filter-group")
        const filterList = filterGroup.querySelector(".filter-list")

        if (filterList.classList.contains("expanded")) {
          filterList.classList.remove("expanded")
          this.textContent = "Xem thêm"
        } else {
          filterList.classList.add("expanded")
          this.textContent = "Thu gọn"
        }
      })
    })
  }
}

// Initialize Pagination
function initPagination() {
  const paginationButtons = document.querySelectorAll(".pagination-btn.page")
  const prevButton = document.querySelector(".pagination-btn.prev")
  const nextButton = document.querySelector(".pagination-btn.next")

  if (paginationButtons.length === 0) return

  // Page buttons
  paginationButtons.forEach((button) => {
    button.addEventListener("click", function () {
      paginationButtons.forEach((btn) => btn.classList.remove("active"))
      this.classList.add("active")

      // Enable/disable prev/next buttons
      if (this.textContent === "1") {
        prevButton.classList.add("disabled")
      } else {
        prevButton.classList.remove("disabled")
      }

      if (this.textContent === "8") {
        nextButton.classList.add("disabled")
      } else {
        nextButton.classList.remove("disabled")
      }
    })
  })

  // Previous button
  if (prevButton) {
    prevButton.addEventListener("click", () => {
      const activeButton = document.querySelector(".pagination-btn.page.active")
      if (
        activeButton &&
        activeButton.previousElementSibling &&
        activeButton.previousElementSibling.classList.contains("page")
      ) {
        activeButton.previousElementSibling.click()
      }
    })
  }

  // Next button
  if (nextButton) {
    nextButton.addEventListener("click", () => {
      const activeButton = document.querySelector(".pagination-btn.page.active")
      if (
        activeButton &&
        activeButton.nextElementSibling &&
        activeButton.nextElementSibling.classList.contains("page")
      ) {
        activeButton.nextElementSibling.click()
      }
    })
  }
}

// Initialize Sort
function initSort() {
  const sortSelect = document.getElementById("sortBy")

  if (!sortSelect) return

  sortSelect.addEventListener("change", function () {
    const sortValue = this.value

    // In a real application, this would sort the products
    console.log(`Sorting by: ${sortValue}`)
  })
}

// Render products helper function
function renderProducts(products, container) {
  container.innerHTML = ""

  products.forEach((product) => {
    const productCard = document.createElement("div")
    productCard.className = "product-card"

    // Generate rating stars
    let starsHTML = ""
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(product.rating)) {
        starsHTML += '<i class="fas fa-star"></i>'
      } else if (i - 0.5 <= product.rating) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>'
      } else {
        starsHTML += '<i class="far fa-star"></i>'
      }
    }

    productCard.innerHTML = `
            <div class="product-image">
                <img src="images/${product.image}" alt="${product.name}">
                <span class="product-discount">${product.discount}</span>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title"><a href="product-detail.html?id=${product.id}">${product.name}</a></h3>
                <div class="product-description" style="display: none;">${product.description}</div>
                <div class="product-rating">
                    <div class="rating-stars">${starsHTML}</div>
                    <span class="rating-count">(${product.ratingCount})</span>
                </div>
                <div class="product-price">
                    <div>
                        <span class="price">${product.price}</span>
                        <span class="original-price">${product.originalPrice}</span>
                    </div>
                    <button class="add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image}" data-category="${product.category}">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
        `

    container.appendChild(productCard)
  })

  // Add to cart functionality for rendered products
  const addToCartButtons = container.querySelectorAll(".add-to-cart")

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const productId = this.getAttribute("data-id")
      const productName = this.getAttribute("data-name")
      const productPrice = this.getAttribute("data-price")
      const productImage = this.getAttribute("data-image")
      const productCategory = this.getAttribute("data-category")

      // Declare addToCart here or import it from another module
      function addToCart(productId, productName, productPrice, productImage, productCategory) {
        console.log("Adding to cart:", productId, productName, productPrice, productImage, productCategory)
        // Implement your add to cart logic here
      }

      addToCart(productId, productName, productPrice, productImage, productCategory)
    })
  })
}

// Product list functionality
export const productList = {
  // Initialize product list
  init: async () => {
    try {
      const products = await api.products.getAll();
      productList.renderProducts(products.data);
      productList.setupEventListeners();
    } catch (error) {
      utils.handleApiError(error);
    }
  },

  // Render products
  renderProducts: (products) => {
    const productContainer = document.querySelector('.product-list');
    if (!productContainer) return;

    productContainer.innerHTML = products.map(product => `
      <div class="product-card" data-id="${product.id}">
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-price">${utils.formatCurrency(product.price)}</div>
          <button class="add-to-cart-btn" data-id="${product.id}">
            Thêm vào giỏ hàng
          </button>
        </div>
      </div>
    `).join('');
  },

  // Setup event listeners
  setupEventListeners: () => {
    const productContainer = document.querySelector('.product-list');
    if (!productContainer) return;

    // Add to cart button click
    productContainer.addEventListener('click', async (e) => {
      if (e.target.classList.contains('add-to-cart-btn')) {
        const productId = e.target.dataset.id;
        try {
          await api.cart.addItem({ productId, quantity: 1 });
          utils.showNotification('Đã thêm sản phẩm vào giỏ hàng');
        } catch (error) {
          utils.handleApiError(error);
        }
      }
    });

    // Product card click for details
    productContainer.addEventListener('click', (e) => {
      const productCard = e.target.closest('.product-card');
      if (productCard && !e.target.classList.contains('add-to-cart-btn')) {
        const productId = productCard.dataset.id;
        window.location.href = `product-detail.html?id=${productId}`;
      }
    });
  }
};

// Product detail functionality
export const productDetail = {
  // Initialize product detail
  init: async () => {
    const params = utils.getUrlParams();
    if (!params.id) {
      window.location.href = 'products.html';
      return;
    }

    try {
      const product = await api.products.getById(params.id);
      productDetail.renderProduct(product.data);
      productDetail.setupEventListeners();
    } catch (error) {
      utils.handleApiError(error);
    }
  },

  // Render product detail
  renderProduct: (product) => {
    const productContainer = document.querySelector('.product-detail');
    if (!productContainer) return;

    productContainer.innerHTML = `
      <div class="product-image-container">
        <img src="${product.image}" alt="${product.name}" class="product-image">
      </div>
      <div class="product-info">
        <h1 class="product-name">${product.name}</h1>
        <p class="product-description">${product.description}</p>
        <div class="product-price">${utils.formatCurrency(product.price)}</div>
        <div class="product-quantity">
          <button class="quantity-btn minus">-</button>
          <input type="number" class="quantity-input" value="1" min="1">
          <button class="quantity-btn plus">+</button>
        </div>
        <button class="add-to-cart-btn" data-id="${product.id}">
          Thêm vào giỏ hàng
        </button>
      </div>
    `;
  },

  // Setup event listeners
  setupEventListeners: () => {
    const productContainer = document.querySelector('.product-detail');
    if (!productContainer) return;

    // Quantity buttons
    const quantityInput = productContainer.querySelector('.quantity-input');
    const minusBtn = productContainer.querySelector('.minus');
    const plusBtn = productContainer.querySelector('.plus');

    minusBtn.addEventListener('click', () => {
      const currentValue = parseInt(quantityInput.value);
      if (currentValue > 1) {
        quantityInput.value = currentValue - 1;
      }
    });

    plusBtn.addEventListener('click', () => {
      const currentValue = parseInt(quantityInput.value);
      quantityInput.value = currentValue + 1;
    });

    // Add to cart button
    const addToCartBtn = productContainer.querySelector('.add-to-cart-btn');
    addToCartBtn.addEventListener('click', async () => {
      const productId = addToCartBtn.dataset.id;
      const quantity = parseInt(quantityInput.value);

      try {
        await api.cart.addItem({ productId, quantity });
        utils.showNotification('Đã thêm sản phẩm vào giỏ hàng');
      } catch (error) {
        utils.handleApiError(error);
      }
    });
  }
};
