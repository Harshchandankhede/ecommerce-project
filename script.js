const products = [
  {
    id: 1,
    name: "MacBook Pro M3",
    price: 169900,
    category: "Laptop",
    desc: "Supercharged by M3 Pro. The most advanced chips ever built for a personal computer.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "iPhone 15 Pro",
    price: 134900,
    category: "Phone",
    desc: "Forged in titanium. Features the groundbreaking A17 Pro chip and a versatile camera system.",
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    price: 29990,
    category: "Audio",
    desc: "Industry-leading noise cancellation. Exceptional sound quality and superior call quality.",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Apple Watch Ultra 2",
    price: 89900,
    category: "Wearable",
    desc: "The most rugged and capable Apple Watch. Built for the outdoors and high-impact sports.",
    image: "https://images.unsplash.com/photo-1434493907317-a46b53b81882?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Dell XPS 15",
    price: 185000,
    category: "Laptop",
    desc: "A stunning 4K OLED display and powerful performance in a sleek, lightweight design.",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Samsung Galaxy S24 Ultra",
    price: 129999,
    category: "Phone",
    desc: "Galaxy AI is here. Welcome to the era of mobile AI with the legendary S Pen.",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80"
  }
];

const productDiv = document.getElementById("products");
const cartList = document.getElementById("cart-list");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const searchInput = document.getElementById("search");
const emptyMsg = document.getElementById("empty-cart-msg");
const productStatus = document.getElementById("product-status");

// Cart Sidebar Controls
const openCartBtn = document.getElementById("openCart");
const closeCartBtn = document.getElementById("closeCart");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");

let cart = [];

function formatPrice(price) {
  return `₹${price.toLocaleString("en-IN")}`;
}

function displayProducts(list) {
  productDiv.innerHTML = "";
  
  if (list.length === 0) {
    productDiv.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1; padding: 60px; text-align: center;">
        <p style="font-size: 18px; color: #64748b;">No products found for this search/category.</p>
      </div>`;
    return;
  }

  list.forEach((p) => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="product-content">
        <span class="badge">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <div class="price-row">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    `;
    productDiv.appendChild(div);
  });
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }

  renderCart();
  toggleCart(true);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(id);
    } else {
      renderCart();
    }
  }
}

function renderCart() {
  cartList.innerHTML = "";

  if (cart.length === 0) {
    emptyMsg.style.display = "flex";
    cartCount.textContent = "0";
    cartTotal.textContent = "₹0";
    return;
  }

  emptyMsg.style.display = "none";
  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach(item => {
    totalItems += item.qty;
    totalPrice += item.price * item.qty;

    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-info">
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-price">${formatPrice(item.price)}</span>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          <button class="qty-btn" style="margin-left: auto; color: #ef4444;" onclick="removeFromCart(${item.id})">🗑</button>
        </div>
      </div>
    `;
    cartList.appendChild(li);
  });

  cartCount.textContent = totalItems;
  cartTotal.textContent = formatPrice(totalPrice);
}

// Event Listeners
function toggleCart(show) {
  cartSidebar.classList.toggle("active", show);
  cartOverlay.classList.toggle("active", show);
  document.body.style.overflow = show ? "hidden" : "";
}

openCartBtn.addEventListener("click", () => toggleCart(true));
closeCartBtn.addEventListener("click", () => toggleCart(false));
cartOverlay.addEventListener("click", () => toggleCart(false));

// Search Logic
searchInput.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  filterItems(value, currentCategory);
});

// Category Logic
let currentCategory = "all";
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    filterItems(searchInput.value.toLowerCase(), currentCategory);
  });
});

function filterItems(search, category) {
  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search) || p.desc.toLowerCase().includes(search);
    const matchesCategory = category === "all" || p.category === category;
    return matchesSearch && matchesCategory;
  });
  
  displayProducts(filtered);
  productStatus.textContent = category === "all" ? "Showing all items" : `Showing ${category}s`;
}

// Initialize
displayProducts(products);
renderCart();

console.log("SwiftShop script initialized.");