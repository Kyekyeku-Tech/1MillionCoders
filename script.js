// ===== PAYSTACK KEY - REPLACE THIS =====
const PAYSTACK_KEY = "YOUR_PAYSTACK_PUBLIC_KEY_HERE";

// ===== PRODUCTS =====
const products = [
  { id: 1, name: "Wireless Earbuds", price: 15000, img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500" },
  { id: 2, name: "Smartwatch", price: 45000, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { id: 3, name: "Power Bank 20000mAh", price: 18000, img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500" },
  { id: 4, name: "Bluetooth Speaker", price: 22000, img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500" },
  { id: 5, name: "Wireless Mouse", price: 9000, img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500" },
  { id: 6, name: "Mechanical Keyboard", price: 28000, img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" },
  { id: 7, name: "Gaming Headset", price: 25000, img: "https://images.unsplash.com/photo-1599669454699-248893623440?w=500" },
  { id: 8, name: "Phone Stand", price: 5000, img: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=500" },
  { id: 9, name: "USB-C Hub", price: 12000, img: "https://images.unsplash.com/photo-1618410320928-25228d811631?w=500" },
  { id: 10, name: "Laptop Sleeve", price: 11000, img: "https://images.unsplash.com/photo-1546938576-da7a1b5b2b5d?w=500" },
];

let cart = []; // {id, qty}
let user = { name: "", email: "", phone: "" };

// ===== ELEMENTS =====
const productGrid = document.getElementById("productGrid");
const cartModal = document.getElementById("cartModal");
const summaryModal = document.getElementById("summaryModal");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");

// ===== RENDER PRODUCTS =====
function renderProducts() {
  productGrid.innerHTML = products.map(p => {
    const inCart = cart.find(i => i.id === p.id);
    return `
      <div class="card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>₦${p.price.toLocaleString()}</p>
        <button data-id="${p.id}" class="cart-toggle ${inCart ? 'in-cart' : ''}" onclick="toggleCart(${p.id})">
          ${inCart ? 'Remove from Cart' : 'Add to Cart'}
        </button>
      </div>`;
  }).join("");
}

// ===== CART LOGIC =====
function toggleCart(id) {
  const found = cart.find(i => i.id === id);
  if (found) {
    cart = cart.filter(i => i.id !== id);
  } else {
    cart.push({ id, qty: 1 });
  }
  updateAll();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateAll();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateAll();
}

function getTotal() {
  return cart.reduce((sum, item) => {
    const prod = products.find(p => p.id === item.id);
    return sum + prod.price * item.qty;
  }, 0);
}

function renderCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cartItemsEl.innerHTML = cart.map(item => {
      const prod = products.find(p => p.id === item.id);
      return `
        <div class="cart-item">
          <img src="${prod.img}">
          <div><b>${prod.name}</b><br>₦${(prod.price * item.qty).toLocaleString()}</div>
          <div>
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>`;
    }).join("");
  }
  cartCountEl.textContent = cart.length; // number of items, not quantity
  cartTotalEl.textContent = "₦" + getTotal().toLocaleString();
}

function updateAll() {
  renderProducts();
  renderCart();
}

// ===== VALIDATION =====
function validateField(type) {
  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const phone = document.getElementById("userPhone").value.trim();
  let valid = true;

  if (type === "name" || type === "all") {
    document.getElementById("nameError").textContent = name === "" ? "Name is required" : "";
    if (name === "") valid = false;
  }
  if (type === "email" || type === "all") {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    document.getElementById("emailError").textContent = !ok ? "Enter a valid email" : "";
    if (!ok) valid = false;
  }
  if (type === "phone" || type === "all") {
    const ok = /^[0-9]{10,11}$/.test(phone);
    document.getElementById("phoneError").textContent = !ok ? "Enter 10-11 digit phone number" : "";
    if (!ok) valid = false;
  }
  return valid;
}

document.getElementById("userName").addEventListener("blur", () => validateField("name"));
document.getElementById("userEmail").addEventListener("blur", () => validateField("email"));
document.getElementById("userPhone").addEventListener("blur", () => validateField("phone"));

// ===== MODAL CONTROLS =====
document.getElementById("cartBtn").onclick = () => cartModal.style.display = "block";
document.getElementById("closeCart").onclick = () => cartModal.style.display = "none";
document.getElementById("continueBtn").onclick = () => cartModal.style.display = "none";
window.onclick = (e) => {
  if (e.target === cartModal) cartModal.style.display = "none";
};

// ===== CHECKOUT + PAYSTACK =====
document.getElementById("checkoutBtn").onclick = () => {
  if (cart.length === 0) return alert("Your cart is empty!");
  if (!validateField("all")) return alert("Please fix the form errors first.");

  user.name = document.getElementById("userName").value.trim();
  user.email = document.getElementById("userEmail").value.trim();
  user.phone = document.getElementById("userPhone").value.trim();

  cartModal.style.display = "none";

  const handler = PaystackPop.setup({
    key: PAYSTACK_KEY,
    email: user.email,
    amount: getTotal() * 100, // Paystack uses kobo
    currency: "NGN",
    callback: function(response) {
      showSummary();
    },
    onClose: function() {
      alert("Payment window closed.");
    }
  });
  handler.openIframe();
};

function showSummary() {
  document.getElementById("summaryMessage").textContent =
    `Thank you ${user.name}! Your purchase was successful.`;
  document.getElementById("summaryItems").innerHTML = cart.map(item => {
    const prod = products.find(p => p.id === item.id);
    return `<p>${prod.name} x ${item.qty} — ₦${(prod.price * item.qty).toLocaleString()}</p>`;
  }).join("") + `<h3>Total Paid: ₦${getTotal().toLocaleString()}</h3>`;
  summaryModal.style.display = "block";
}

document.getElementById("okBtn").onclick = () => {
  summaryModal.style.display = "none";
  cart = [];
  document.getElementById("userForm").reset();
  updateAll();
  location.reload(); // clean cart + customer data
};

// Init
updateAll();
