document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn")
  const mobileMenu = document.getElementById("mobileMenu")

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("active")
    })
  }

  // Back to Top Button
  const backToTopBtn = document.getElementById("backToTop")

  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add("visible")
      } else {
        backToTopBtn.classList.remove("visible")
      }
    })

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }

  // Load Featured Products
  loadFeaturedProducts()

  // Initialize cart count
  updateCartCount()
})

// Load Featured Products
function loadFeaturedProducts() {
  const featuredProductsContainer = document.getElementById("featuredProducts")

  if (!featuredProductsContainer) return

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
    },
    {
      id: 2,
      name: "Vitamin C 1000mg",
      category: "Vitamin & Khoáng chất",
      price: "120,000₫",
      originalPrice: "150,000₫",
      discount: "20%",
      rating: 4.9,
      ratingCount: 89,
      image: "product-2.jpg",
    },
    {
      id: 3,
      name: "Probiotics",
      category: "Thực phẩm chức năng",
      price: "212,500₫",
      originalPrice: "250,000₫",
      discount: "15%",
      rating: 4.7,
      ratingCount: 56,
      image: "product-3.jpg",
    },
    {
      id: 4,
      name: "Omega-3 Fish Oil",
      category: "Thực phẩm chức năng",
      price: "185,000₫",
      originalPrice: "200,000₫",
      discount: "7.5%",
      rating: 4.6,
      ratingCount: 42,
      image: "product-4.jpg",
    },
  ]

  // Generate HTML for each product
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

    featuredProductsContainer.appendChild(productCard)
  })

  // Add to cart functionality
  const addToCartButtons = document.querySelectorAll(".add-to-cart")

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

// Add to cart function
function addToCart(id, name, price, image, category) {
  const cart = JSON.parse(localStorage.getItem("cart")) || []

  // Check if product already exists in cart
  const existingProductIndex = cart.findIndex((item) => item.id == id)

  if (existingProductIndex !== -1) {
    // Increment quantity if product already in cart
    cart[existingProductIndex].qt += 1
  } else {
    // Add new product to cart
    cart.push({
      id: id,
      name: name,
      price: price,
      img: image,
      desc: category,
      qt: 1,
    })
  }

  // Save updated cart to localStorage
  localStorage.setItem("cart", JSON.stringify(cart))

  // Update cart count
  updateCartCount()

  // Show success message
  alert(`${name} đã được thêm vào giỏ hàng!`)
}

// Update cart count
function updateCartCount() {
  const cartCountElements = document.querySelectorAll(".cart-count")
  const cart = JSON.parse(localStorage.getItem("cart")) || []

  let totalItems = 0
  cart.forEach((item) => {
    totalItems += item.qt
  })

  cartCountElements.forEach((element) => {
    element.textContent = totalItems
  })
}
