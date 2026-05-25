document.addEventListener("DOMContentLoaded", () => {
  // Product Image Gallery
  initProductGallery()

  // Product Tabs
  initProductTabs()

  // Quantity Selector
  initQuantitySelector()

  // Product Options
  initProductOptions()

  // Review Form
  initReviewForm()

  // Add to Cart
  initAddToCart()

  // Load Related Products
  loadRelatedProducts()

  // Load Recently Viewed Products
  loadRecentlyViewedProducts()

  // Save to Recently Viewed
  saveToRecentlyViewed()
})

// Initialize Product Gallery
function initProductGallery() {
  const mainImage = document.getElementById("mainImage")
  const thumbnails = document.querySelectorAll(".thumbnail")

  if (!mainImage || thumbnails.length === 0) return

  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", function () {
      // Update main image
      const imageUrl = this.getAttribute("data-image")
      mainImage.src = imageUrl

      // Update active thumbnail
      thumbnails.forEach((thumb) => thumb.classList.remove("active"))
      this.classList.add("active")
    })
  })
}

// Initialize Product Tabs
function initProductTabs() {
  const tabButtons = document.querySelectorAll(".tab-button")
  const tabPanes = document.querySelectorAll(".tab-pane")

  if (tabButtons.length === 0 || tabPanes.length === 0) return

  tabButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const tabId = this.getAttribute("data-tab")

      // Update active tab button
      tabButtons.forEach((btn) => btn.classList.remove("active"))
      this.classList.add("active")

      // Update active tab pane
      tabPanes.forEach((pane) => pane.classList.remove("active"))
      document.getElementById(tabId).classList.add("active")
    })
  })

  // Handle hash in URL for direct tab access
  if (window.location.hash) {
    const hash = window.location.hash.substring(1)
    const tabButton = document.querySelector(`.tab-button[data-tab="${hash}"]`)
    if (tabButton) {
      tabButton.click()
    }
  }
}

// Initialize Quantity Selector
function initQuantitySelector() {
  const decreaseBtn = document.querySelector(".quantity-button.decrease")
  const increaseBtn = document.querySelector(".quantity-button.increase")
  const quantityInput = document.getElementById("productQuantity")

  if (!decreaseBtn || !increaseBtn || !quantityInput) return

  decreaseBtn.addEventListener("click", () => {
    const quantity = Number.parseInt(quantityInput.value)
    if (quantity > 1) {
      quantityInput.value = quantity - 1
    }
  })

  increaseBtn.addEventListener("click", () => {
    const quantity = Number.parseInt(quantityInput.value)
    if (quantity < 99) {
      quantityInput.value = quantity + 1
    }
  })

  quantityInput.addEventListener("change", () => {
    const quantity = Number.parseInt(quantityInput.value)
    if (isNaN(quantity) || quantity < 1) {
      quantityInput.value = 1
    } else if (quantity > 99) {
      quantityInput.value = 99
    }
  })
}

// Initialize Product Options
function initProductOptions() {
  const optionButtons = document.querySelectorAll(".option-button")

  if (optionButtons.length === 0) return

  optionButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const optionGroup = this.closest(".option-group")
      const buttons = optionGroup.querySelectorAll(".option-button")

      buttons.forEach((btn) => btn.classList.remove("active"))
      this.classList.add("active")
    })
  })
}

// Initialize Review Form
function initReviewForm() {
  const writeReviewBtn = document.querySelector(".write-review-btn")
  const reviewForm = document.querySelector(".review-form")
  const cancelReviewBtn = document.querySelector(".cancel-review")
  const ratingStars = document.querySelectorAll(".rating-select i")
  const reviewFormElement = document.getElementById("reviewForm")

  if (!writeReviewBtn || !reviewForm) return

  writeReviewBtn.addEventListener("click", () => {
    reviewForm.style.display = "block"
    writeReviewBtn.style.display = "none"
  })

  if (cancelReviewBtn) {
    cancelReviewBtn.addEventListener("click", () => {
      reviewForm.style.display = "none"
      writeReviewBtn.style.display = "block"
    })
  }

  if (ratingStars.length > 0) {
    ratingStars.forEach((star) => {
      star.addEventListener("mouseover", function () {
        const rating = Number.parseInt(this.getAttribute("data-rating"))
        updateStars(rating)
      })

      star.addEventListener("mouseout", () => {
        const selectedRating = document.querySelector(".rating-select").getAttribute("data-selected") || 0
        updateStars(selectedRating)
      })

      star.addEventListener("click", function () {
        const rating = Number.parseInt(this.getAttribute("data-rating"))
        document.querySelector(".rating-select").setAttribute("data-selected", rating)
        updateStars(rating)
      })
    })
  }

  function updateStars(rating) {
    ratingStars.forEach((star) => {
      const starRating = Number.parseInt(star.getAttribute("data-rating"))
      if (starRating <= rating) {
        star.classList.remove("far")
        star.classList.add("fas")
      } else {
        star.classList.remove("fas")
        star.classList.add("far")
      }
    })
  }

  if (reviewFormElement) {
    reviewFormElement.addEventListener("submit", (e) => {
      e.preventDefault()

      const rating = document.querySelector(".rating-select").getAttribute("data-selected")
      const title = document.getElementById("reviewTitle").value
      const content = document.getElementById("reviewContent").value

      if (!rating || rating === "0") {
        alert("Vui lòng chọn số sao đánh giá")
        return
      }

      if (!title.trim()) {
        alert("Vui lòng nhập tiêu đề đánh giá")
        return
      }

      if (!content.trim()) {
        alert("Vui lòng nhập nội dung đánh giá")
        return
      }

      // Here you would normally send the review to the server
      alert("Cảm ơn bạn đã gửi đánh giá! Đánh giá của bạn sẽ được hiển thị sau khi được kiểm duyệt.")

      // Reset form
      reviewFormElement.reset()
      document.querySelector(".rating-select").setAttribute("data-selected", "0")
      updateStars(0)

      // Hide form
      reviewForm.style.display = "none"
      writeReviewBtn.style.display = "block"
    })
  }
}

// Initialize Add to Cart
function initAddToCart() {
  const addToCartBtn = document.getElementById("addToCartBtn")
  const quantityInput = document.getElementById("productQuantity")

  if (!addToCartBtn || !quantityInput) return

  addToCartBtn.addEventListener("click", function () {
    const productId = this.getAttribute("data-id")
    const productName = this.getAttribute("data-name")
    const productPrice = this.getAttribute("data-price")
    const productImage = this.getAttribute("data-image")
    const productCategory = this.getAttribute("data-category")
    const quantity = Number.parseInt(quantityInput.value)

    if (isNaN(quantity) || quantity < 1) {
      alert("Vui lòng chọn số lượng hợp lệ")
      return
    }

    addToCart(productId, productName, productPrice, productImage, productCategory, quantity)
  })
}

// Add to cart function with quantity
function addToCart(id, name, price, image, category, quantity = 1) {
  const cart = JSON.parse(localStorage.getItem("cart")) || []

  // Check if product already exists in cart
  const existingProductIndex = cart.findIndex((item) => item.id == id)

  if (existingProductIndex !== -1) {
    // Increment quantity if product already in cart
    cart[existingProductIndex].qt += quantity
  } else {
    // Add new product to cart
    cart.push({
      id: id,
      name: name,
      price: price,
      img: image,
      desc: category,
      qt: quantity,
    })
  }

  // Save updated cart to localStorage
  localStorage.setItem("cart", JSON.stringify(cart))

  // Update cart count
  updateCartCount()

  // Show success message
  alert(`${name} đã được thêm vào giỏ hàng!`)
}

// Load Related Products
function loadRelatedProducts() {
  const relatedProductsContainer = document.getElementById("relatedProducts")

  if (!relatedProductsContainer) return

  // Sample related products data
  const products = [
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
    },
  ]

  renderProducts(products, relatedProductsContainer)
}

// Load Recently Viewed Products
function loadRecentlyViewedProducts() {
  const recentlyViewedContainer = document.getElementById("recentlyViewedProducts")

  if (!recentlyViewedContainer) return

  // Get recently viewed products from localStorage
  const recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) || []

  if (recentlyViewed.length === 0) {
    recentlyViewedContainer.innerHTML = '<p class="text-center">Bạn chưa xem sản phẩm nào gần đây.</p>'
    return
  }

  // Get product details for recently viewed productset product details for recently viewed products
  const products = recentlyViewed
    .map((id) => {
      // In a real application, you would fetch product details from an API
      // For this example, we'll use some sample data
      switch (id) {
        case "2":
          return {
            id: 2,
            name: "Vitamin C 1000mg",
            category: "Vitamin & Khoáng chất",
            price: "120,000₫",
            originalPrice: "150,000₫",
            discount: "20%",
            rating: 4.9,
            ratingCount: 89,
            image: "product-2.jpg",
          }
        case "3":
          return {
            id: 3,
            name: "Probiotics",
            category: "Thực phẩm chức năng",
            price: "212,500₫",
            originalPrice: "250,000₫",
            discount: "15%",
            rating: 4.7,
            ratingCount: 56,
            image: "product-3.jpg",
          }
        case "4":
          return {
            id: 4,
            name: "Omega-3 Fish Oil",
            category: "Thực phẩm chức năng",
            price: "185,000₫",
            originalPrice: "200,000₫",
            discount: "7.5%",
            rating: 4.6,
            ratingCount: 42,
            image: "product-4.jpg",
          }
        default:
          return null
      }
    })
    .filter((product) => product !== null)

  renderProducts(products, recentlyViewedContainer)
}

// Save current product to recently viewed
function saveToRecentlyViewed() {
  const productId = document.getElementById("addToCartBtn")?.getAttribute("data-id")

  if (!productId) return

  let recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) || []

  // Remove the product if it's already in the list
  recentlyViewed = recentlyViewed.filter((id) => id !== productId)

  // Add the product to the beginning of the list
  recentlyViewed.unshift(productId)

  // Keep only the last 4 viewed products
  if (recentlyViewed.length > 4) {
    recentlyViewed = recentlyViewed.slice(0, 4)
  }

  // Save to localStorage
  localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed))
}

// Render products helper function
function renderProducts(products, container) {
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
                <h3 class="product-title">${product.name}</h3>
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

      addToCart(productId, productName, productPrice, productImage, productCategory)
    })
  })
}

// Dummy function for updating cart count (implementation not provided)
function updateCartCount() {
  // In a real application, this function would update the cart count in the UI
  console.log("Cart count updated.")
}
