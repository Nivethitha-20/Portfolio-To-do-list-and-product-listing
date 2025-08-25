// ----------------- Products -----------------
const products = [
  { name: "Leather Jacket", description: "Stylish leather jacket perfect for winters.", price: 699, rating: 4.4, category: "fashion", image: "images/leather-jacket.jpg" },
  { name: "Analog Watch", description: "Elegant wristwatch with premium leather strap.", price: 799, rating: 4.6, category: "fashion", image: "images/analog watch.jpg" },
  { name: "Smartphone X", description: "Latest smartphone with advanced camera and features.", price: 14999, rating: 4.6, category: "electronics", image: "images/smartphone.jpg" },
  { name: "Laptop Pro", description: "High-performance laptop for professionals.", price: 59999, rating: 4.8, category: "electronics", image: "images/laptop.jpg" },
  { name: "Wireless Headphones", description: "Noise-cancelling headphones with long battery life.", price: 999, rating: 4.3, category: "electronics", image: "images/headphone.jpg" },
  { name: "Smartwatch Z", description: "Track your fitness and notifications on the go.", price: 3999, rating: 4.5, category: "electronics", image: "images/smartwatch.jpg" },
  { name: "DSLR Camera", description: "Professional DSLR camera with high-resolution lens.", price: 39999, rating: 4.7, category: "electronics", image: "images/camera.jpg" },
  { name: "Sneakers", description: "Comfortable and stylish sneakers for daily wear.", price: 1499, rating: 4.2, category: "fashion", image: "images/sneakers.jpg" },
  { name: "Casual T-Shirt", description: "Soft cotton T-shirt with a relaxed fit, perfect for everyday wear.", price: 250, rating: 4.2, category: "fashion", image: "images/tshirt.jpg" },
  { name: "Denim Jeans", description: "Classic blue denim jeans with a modern slim fit, durable and comfortable.", price: 899, rating: 4.4, category: "fashion", image: "images/jeans.jpg" }
];

const productList = document.getElementById("product-list");
const filterSelect = document.getElementById("filter");
const sortSelect = document.getElementById("sort");

function renderProducts() {
  let filteredProducts = [...products];

  // Apply filter
  if (filterSelect && filterSelect.value !== "all") {
    filteredProducts = filteredProducts.filter(p => p.category === filterSelect.value);
  }

  // Apply sorting
  if (sortSelect && sortSelect.value === "price") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortSelect && sortSelect.value === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  // Render
  if (productList) {
    productList.innerHTML = filteredProducts.map(product => `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p>Price: ₹${product.price}</p>
        <p>Rating: ⭐${product.rating}</p>
      </div>
    `).join("");
  }
}

if (filterSelect) filterSelect.addEventListener("change", renderProducts);
if (sortSelect) sortSelect.addEventListener("change", renderProducts);

// Initial render
if (productList) renderProducts();


// ----------------- To-Do List -----------------
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

if (todoForm) {
  todoForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const taskText = todoInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    li.innerHTML = `
      ${taskText}
      <button class="delete-btn">❌</button>
    `;

    // Delete functionality
    li.querySelector(".delete-btn").addEventListener("click", () => {
      li.remove();
    });

    todoList.appendChild(li);
    todoInput.value = ""; // clear after add
  });
}
