// Admin Dashboard JavaScript

document.addEventListener("DOMContentLoaded", () => {
  // Toggle sidebar on mobile
  const toggleSidebar = document.querySelector(".toggle-sidebar")
  const sidebar = document.querySelector(".sidebar")

  if (toggleSidebar) {
    toggleSidebar.addEventListener("click", () => {
      sidebar.classList.toggle("active")
    })
  }

  // Initialize charts if they exist on the page
  initializeCharts()

  // Initialize data tables
  initializeDataTables()

  // Handle product form submission
  const productForm = document.getElementById("product-form")
  if (productForm) {
    productForm.addEventListener("submit", (e) => {
      e.preventDefault()
      saveProduct()
    })
  }

  // Handle promotion form submission
  const promotionForm = document.getElementById("promotion-form")
  if (promotionForm) {
    promotionForm.addEventListener("submit", (e) => {
      e.preventDefault()
      savePromotion()
    })
  }

  // Handle order status updates
  const statusSelects = document.querySelectorAll(".order-status-select")
  if (statusSelects.length > 0) {
    statusSelects.forEach((select) => {
      select.addEventListener("change", function () {
        updateOrderStatus(this.dataset.orderId, this.value)
      })
    })
  }
})

// Initialize charts for dashboard
function initializeCharts() {
  const salesChart = document.getElementById("sales-chart")
  const categoryChart = document.getElementById("category-chart")

  if (salesChart) {
    // This is a placeholder. In a real application, you would use a charting library like Chart.js
    console.log("Sales chart would be initialized here")
  }

  if (categoryChart) {
    // This is a placeholder. In a real application, you would use a charting library like Chart.js
    console.log("Category chart would be initialized here")
  }
}

// Initialize data tables with sorting and pagination
function initializeDataTables() {
  const tables = document.querySelectorAll(".data-table")

  if (tables.length > 0) {
    tables.forEach((table) => {
      // This is a placeholder. In a real application, you would use a library like DataTables
      console.log("Table would be initialized here:", table.id)

      // Add sort functionality to table headers
      const headers = table.querySelectorAll("th[data-sort]")
      headers.forEach((header) => {
        header.addEventListener("click", function () {
          sortTable(table, this.dataset.sort, this.dataset.order || "asc")
          // Toggle sort order
          this.dataset.order = this.dataset.order === "asc" ? "desc" : "asc"
          // Update sort indicator
          headers.forEach((h) => h.classList.remove("sort-asc", "sort-desc"))
          this.classList.add(this.dataset.order === "asc" ? "sort-asc" : "sort-desc")
        })
      })
    })
  }
}

// Sort table function
function sortTable(table, column, order) {
  const tbody = table.querySelector("tbody")
  const rows = Array.from(tbody.querySelectorAll("tr"))

  // Sort rows based on the content of cells in the column
  rows.sort((a, b) => {
    const aValue = a.querySelector(`td:nth-child(${Number.parseInt(column) + 1})`).textContent.trim()
    const bValue = b.querySelector(`td:nth-child(${Number.parseInt(column) + 1})`).textContent.trim()

    // Check if values are numbers
    const aNum = Number.parseFloat(aValue)
    const bNum = Number.parseFloat(bValue)

    if (!isNaN(aNum) && !isNaN(bNum)) {
      return order === "asc" ? aNum - bNum : bNum - aNum
    }

    // Otherwise sort as strings
    return order === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
  })

  // Remove existing rows
  while (tbody.firstChild) {
    tbody.removeChild(tbody.firstChild)
  }

  // Add sorted rows
  rows.forEach((row) => {
    tbody.appendChild(row)
  })
}

// Save product function
function saveProduct() {
  const form = document.getElementById("product-form")
  const formData = new FormData(form)

  // In a real application, you would send this data to a server
  console.log("Product data would be saved:", Object.fromEntries(formData))

  // Show success message
  alert("Product saved successfully!")

  // Reset form
  form.reset()
}

// Save promotion function
function savePromotion() {
  const form = document.getElementById("promotion-form")
  const formData = new FormData(form)

  // In a real application, you would send this data to a server
  console.log("Promotion data would be saved:", Object.fromEntries(formData))

  // Show success message
  alert("Promotion saved successfully!")

  // Reset form
  form.reset()
}

// Update order status
function updateOrderStatus(orderId, status) {
  // In a real application, you would send this data to a server
  console.log(`Order ${orderId} status updated to ${status}`)

  // Show success message
  alert(`Order #${orderId} status updated to ${status}`)
}

// Delete item function
function deleteItem(id, type) {
  if (confirm(`Are you sure you want to delete this ${type}?`)) {
    // In a real application, you would send this request to a server
    console.log(`${type} ${id} would be deleted`)

    // Remove row from table
    const row = document.querySelector(`tr[data-id="${id}"]`)
    if (row) {
      row.remove()
    }

    // Show success message
    alert(`${type} deleted successfully!`)
  }
}

// Edit product function
function editProduct(id) {
  // In a real application, you would fetch the product data from a server
  console.log(`Product ${id} would be edited`)

  // For demonstration, we'll just show an alert
  alert(`Edit product form for product #${id} would be shown`)
}

// Edit promotion function
function editPromotion(id) {
  // In a real application, you would fetch the promotion data from a server
  console.log(`Promotion ${id} would be edited`)

  // For demonstration, we'll just show an alert
  alert(`Edit promotion form for promotion #${id} would be shown`)
}

// View order details
function viewOrder(id) {
  // In a real application, you would redirect to the order details page
  window.location.href = `order-detail.html?id=${id}`
}
