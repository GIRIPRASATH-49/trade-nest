// ============================================
//   TradeNest — Marketplace Logic
// ============================================

// ---- STATE ----
let currentRole = 'buyer';  // 'buyer' | 'seller'
let cart = [];              // { product, qty }
let orders = [];            // placed orders
let nextOrderId = 1001;

// ---- SAMPLE PRODUCTS ----
let products = [
  { id: 1, name: 'Wireless Headphones', price: 1499, category: 'Electronics', stock: 20, desc: 'Premium sound with noise cancellation, 30hr battery life.', emoji: '🎧' },
  { id: 2, name: 'Running Shoes', price: 2199, category: 'Sports', desc: 'Lightweight and breathable for all terrains.', stock: 15, emoji: '👟' },
  { id: 3, name: 'Ceramic Coffee Mug', price: 349, category: 'Home', desc: 'Hand-crafted ceramic mug, holds 350ml.', stock: 50, emoji: '☕' },
  { id: 4, name: 'Python Programming Book', price: 699, category: 'Books', desc: 'Complete guide from beginner to advanced.', stock: 8, emoji: '📘' },
  { id: 5, name: 'Cotton T-Shirt', price: 499, category: 'Fashion', desc: 'Premium 100% cotton, breathable everyday wear.', stock: 35, emoji: '👕' },
  { id: 6, name: 'Bluetooth Speaker', price: 1899, category: 'Electronics', desc: 'Waterproof speaker with 360° surround sound.', stock: 12, emoji: '🔊' },
];
let nextId = 7;

// ---- ROLE SWITCH ----
function switchRole(role) {
  currentRole = role;

  // Update tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === role);
  });

  // Toggle views
  document.getElementById('buyerView').classList.toggle('hidden', role !== 'buyer');
  document.getElementById('sellerView').classList.toggle('hidden', role !== 'seller');
  document.getElementById('ordersSection').style.display =
    (role === 'buyer' && orders.length > 0) ? 'block' : 'none';

  // Update hero
  if (role === 'buyer') {
    document.getElementById('heroLabel').textContent = 'Buyer Mode';
    document.getElementById('heroTitle').innerHTML = 'Discover & Shop <br><em>Amazing Products</em>';
    document.getElementById('heroSub').textContent = 'Browse curated items from trusted sellers around you.';
    document.querySelector('.float-card').textContent = '🛍';
    renderProducts();
  } else {
    document.getElementById('heroLabel').textContent = 'Seller Mode';
    document.getElementById('heroTitle').innerHTML = 'List & Sell <br><em>Your Products</em>';
    document.getElementById('heroSub').textContent = 'Add your products and reach thousands of buyers instantly.';
    document.querySelector('.float-card').textContent = '🏪';
    renderSellerList();
  }
}

// ============ BUYER: RENDER PRODUCTS ============
function renderProducts(list = null) {
  const grid = document.getElementById('productGrid');
  const emptyMsg = document.getElementById('emptyMsg');
  const toRender = list !== null ? list : products;

  grid.innerHTML = '';

  if (toRender.length === 0) {
    emptyMsg.style.display = 'block';
    return;
  }
  emptyMsg.style.display = 'none';

  toRender.forEach(p => {
    const inCart = cart.find(c => c.product.id === p.id);
    const qty = inCart ? inCart.qty : 0;
    const isOutOfStock = p.stock === 0;

    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-emoji">${p.emoji || '📦'}</div>
      <div class="product-badge">${p.category}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-desc">${p.desc}</div>
      <div class="product-price">₹${p.price.toLocaleString()}</div>
      <div class="product-stock ${p.stock <= 5 ? 'low' : ''}">
        ${isOutOfStock ? '❌ Out of Stock' : `✅ ${p.stock} in stock`}
      </div>
      ${!isOutOfStock ? `
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
          <span class="qty-display" id="qty-${p.id}">${qty}</span>
          <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
        </div>
        <button class="btn-primary" onclick="addToCart(${p.id})" ${qty === 0 ? '' : ''}>
          ${qty > 0 ? `🛒 Add More (${qty} in cart)` : '🛒 Add to Cart'}
        </button>
      ` : `<button class="btn-primary" disabled>Out of Stock</button>`}
    `;
    grid.appendChild(card);
  });
}

// ---- QTY CONTROL ----
function changeQty(productId, delta) {
  const el = document.getElementById(`qty-${productId}`);
  if (!el) return;
  let val = parseInt(el.textContent) + delta;
  const p = products.find(p => p.id === productId);
  val = Math.max(1, Math.min(val, p.stock));
  el.textContent = val;
}

// ---- ADD TO CART ----
function addToCart(productId) {
  const p = products.find(p => p.id === productId);
  if (!p || p.stock === 0) return;

  const qtyEl = document.getElementById(`qty-${productId}`);
  const qty = qtyEl ? parseInt(qtyEl.textContent) : 1;

  const existing = cart.find(c => c.product.id === productId);
  if (existing) {
    existing.qty += qty;
    if (existing.qty > p.stock) existing.qty = p.stock;
  } else {
    cart.push({ product: p, qty });
  }

  updateCartUI();
  showToast(`${p.emoji} "${p.name}" added to cart!`);
  renderProducts(); // refresh button states
}

// ============ CART ============
function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('open');
  renderCartItems();
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const emptyCart = document.getElementById('emptyCart');

  container.innerHTML = '';

  if (cart.length === 0) {
    emptyCart.style.display = 'block';
    footer.style.display = 'none';
    return;
  }

  emptyCart.style.display = 'none';
  footer.style.display = 'block';

  let total = 0;

  cart.forEach((item, index) => {
    const subtotal = item.product.price * item.qty;
    total += subtotal;

    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item-emoji">${item.product.emoji || '📦'}</div>
      <div class="cart-item-info">
        <h5>${item.product.name}</h5>
        <p>Qty: ${item.qty} × ₹${item.product.price.toLocaleString()}</p>
      </div>
      <div>
        <div class="cart-item-subtotal">₹${subtotal.toLocaleString()}</div>
        <button onclick="removeFromCart(${index})" style="background:none;border:none;color:#ff4d4d;cursor:pointer;font-size:0.75rem;margin-top:4px;display:block;text-align:right;">Remove</button>
      </div>
    `;
    container.appendChild(el);
  });

  document.getElementById('cartTotal').textContent = `₹${total.toLocaleString()}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
  renderCartItems();
  renderProducts();
}

function updateCartUI() {
  const total = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById('cartCount').textContent = total;
}

// ============ PLACE ORDER ============
function placeOrder() {
  if (cart.length === 0) return;

  // Reduce stock
  cart.forEach(item => {
    const p = products.find(p => p.id === item.product.id);
    if (p) p.stock = Math.max(0, p.stock - item.qty);
  });

  const total = cart.reduce((sum, c) => sum + c.product.price * c.qty, 0);
  const order = {
    id: `TN-${nextOrderId++}`,
    items: [...cart],
    total,
    date: new Date().toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }),
    status: 'Confirmed'
  };
  orders.unshift(order);
  cart = [];
  updateCartUI();
  renderCartItems();
  toggleCart();
  showToast(`🎉 Order ${order.id} placed successfully!`);
  renderOrders();

  if (currentRole === 'buyer') renderProducts();
}

// ============ ORDERS ============
function renderOrders() {
  const section = document.getElementById('ordersSection');
  const list = document.getElementById('ordersList');

  if (orders.length === 0 || currentRole !== 'buyer') {
    section.style.display = 'none';
    return;
  }

  section.style.display = 'block';
  list.innerHTML = '';

  orders.forEach(order => {
    const card = document.createElement('div');
    card.className = 'order-card';
    card.innerHTML = `
      <div class="order-card-header">
        <span class="order-id">Order #${order.id} — ${order.date}</span>
        <span class="order-status">${order.status}</span>
      </div>
      <div class="order-items-list">
        ${order.items.map(i => `
          <div class="order-item-row">
            <span>${i.product.emoji} ${i.product.name} × ${i.qty}</span>
            <span>₹${(i.product.price * i.qty).toLocaleString()}</span>
          </div>
        `).join('')}
      </div>
      <div class="order-total">Total: ₹${order.total.toLocaleString()}</div>
    `;
    list.appendChild(card);
  });
}

// ============ FILTER / SEARCH ============
function filterProducts() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  const cat = document.getElementById('categoryFilter').value;

  const filtered = products.filter(p => {
    const matchName = p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    const matchCat = cat === '' || p.category === cat;
    return matchName && matchCat;
  });
  renderProducts(filtered);
}

// ============ SELLER: ADD PRODUCT ============
function addProduct() {
  const name = document.getElementById('prodName').value.trim();
  const price = parseFloat(document.getElementById('prodPrice').value);
  const category = document.getElementById('prodCategory').value;
  const stock = parseInt(document.getElementById('prodStock').value);
  const desc = document.getElementById('prodDesc').value.trim();
  const emoji = document.getElementById('prodEmoji').value.trim() || '📦';
  const errEl = document.getElementById('formError');

  // Validate
  if (!name) { errEl.textContent = '⚠️ Product name is required.'; return; }
  if (!price || price <= 0) { errEl.textContent = '⚠️ Please enter a valid price.'; return; }
  if (!category) { errEl.textContent = '⚠️ Please select a category.'; return; }
  if (!stock || stock < 1) { errEl.textContent = '⚠️ Stock must be at least 1.'; return; }
  if (!desc) { errEl.textContent = '⚠️ Description is required.'; return; }

  errEl.textContent = '';

  const newProduct = { id: nextId++, name, price, category, stock, desc, emoji };
  products.unshift(newProduct);

  // Clear form
  ['prodName','prodPrice','prodStock','prodDesc','prodEmoji'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('prodCategory').value = '';

  renderSellerList();
  showToast(`✅ "${name}" listed successfully!`);
}

// ============ SELLER: RENDER LIST ============
function renderSellerList() {
  const list = document.getElementById('sellerList');
  list.innerHTML = '';

  if (products.length === 0) {
    list.innerHTML = '<p class="empty-msg">You have no products listed yet.</p>';
    return;
  }

  products.forEach(p => {
    const item = document.createElement('div');
    item.className = 'seller-item';
    item.innerHTML = `
      <div class="seller-item-emoji">${p.emoji}</div>
      <div class="seller-item-info">
        <h4>${p.name}</h4>
        <p>${p.category} &bull; ${p.stock} in stock &bull; ${p.desc.substring(0,60)}${p.desc.length > 60 ? '…' : ''}</p>
      </div>
      <div class="seller-item-price">₹${p.price.toLocaleString()}</div>
      <button class="btn-remove" onclick="removeProduct(${p.id})">Remove</button>
    `;
    list.appendChild(item);
  });
}

function removeProduct(id) {
  products = products.filter(p => p.id !== id);
  cart = cart.filter(c => c.product.id !== id);
  updateCartUI();
  renderSellerList();
  showToast('🗑 Product removed.');
}

// ============ TOAST ============
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
});