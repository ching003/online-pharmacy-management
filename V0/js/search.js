// Search functionality for the website

document.addEventListener("DOMContentLoaded", () => {
  // Get search elements
  const searchInput = document.querySelector('.search-container input[type="text"]')
  const searchIcon = document.querySelector(".search-container .search-icon")

  if (searchInput && searchIcon) {
    // Add event listener to search icon
    searchIcon.addEventListener("click", () => {
      performSearch(searchInput.value)
    })

    // Add event listener for Enter key in search input
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        performSearch(this.value)
      }
    })
  }

  // Function to perform search
  function performSearch(query) {
    if (query.trim() === "") {
      alert("Please enter a search term")
      return
    }

    // Redirect to products page with search query
    window.location.href = `products.html?search=${encodeURIComponent(query)}`
  }

  // If we're on the products page, handle the search query from URL
  if (window.location.pathname.includes("products.html")) {
    const urlParams = new URLSearchParams(window.location.search)
    const searchQuery = urlParams.get("search")

    if (searchQuery) {
      // Set the search input value
      if (searchInput) {
        searchInput.value = searchQuery
      }

      // Filter products based on search query
      filterProductsBySearch(searchQuery)
    }
  }
})

// Function to filter products by search query
function filterProductsBySearch(query) {
  // Get all product cards
  const productCards = document.querySelectorAll(".product-card")
  let resultsFound = false

  // Normalize query for case-insensitive search
  const normalizedQuery = query.toLowerCase()

  // Loop through products and show/hide based on search
  productCards.forEach((card) => {
    const productName = card.querySelector("h3").textContent.toLowerCase()
    const productCategory = card.querySelector(".product-category")?.textContent.toLowerCase() || ""
    const productDescription = card.querySelector(".product-description")?.textContent.toLowerCase() || ""

    // Check if product matches search query
    if (
      productName.includes(normalizedQuery) ||
      productCategory.includes(normalizedQuery) ||
      productDescription.includes(normalizedQuery)
    ) {
      card.style.display = "block"
      resultsFound = true
    } else {
      card.style.display = "none"
    }
  })

  // Show message if no results found
  const resultsContainer = document.querySelector(".product-grid")
  const noResultsMessage = document.getElementById("no-results-message")

  if (!resultsFound) {
    if (!noResultsMessage) {
      const message = document.createElement("div")
      message.id = "no-results-message"
      message.className = "no-results"
      message.innerHTML = `
                <p>No products found matching "${query}"</p>
                <button class="btn btn-secondary" onclick="clearSearch()">Clear Search</button>
            `
      resultsContainer.appendChild(message)
    }
  } else if (noResultsMessage) {
    noResultsMessage.remove()
  }

  // Update search results count
  const resultsCount = document.getElementById("results-count")
  if (resultsCount) {
    const visibleProducts = document.querySelectorAll('.product-card[style="display: block;"]').length
    resultsCount.textContent = `${visibleProducts} product${visibleProducts !== 1 ? "s" : ""} found`
  }
}

// Function to clear search
function clearSearch() {
  // Remove search parameter from URL
  const url = new URL(window.location.href)
  url.searchParams.delete("search")
  window.history.replaceState({}, "", url)

  // Show all products
  const productCards = document.querySelectorAll(".product-card")
  productCards.forEach((card) => {
    card.style.display = "block"
  })

  // Clear search input
  const searchInput = document.querySelector('.search-container input[type="text"]')
  if (searchInput) {
    searchInput.value = ""
  }

  // Remove no results message
  const noResultsMessage = document.getElementById("no-results-message")
  if (noResultsMessage) {
    noResultsMessage.remove()
  }

  // Update results count
  const resultsCount = document.getElementById("results-count")
  if (resultsCount) {
    const totalProducts = document.querySelectorAll(".product-card").length
    resultsCount.textContent = `${totalProducts} product${totalProducts !== 1 ? "s" : ""} found`
  }
}
