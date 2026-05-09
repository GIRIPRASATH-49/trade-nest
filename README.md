# 🛒 TradeNest — Buy & Sell Marketplace

A lightweight, fully client-side marketplace web application where **sellers** can list products and **buyers** can browse, add to cart, and place orders — all in one clean interface. No backend or database required.

---

## 📁 Project Structure

```
tradenest/
├── index.html       # Main HTML — layout, sections, and UI structure
├── style.css        # All styling — dark theme, responsive grid, animations
└── script.js        # App logic — products, cart, orders, role switching
```

---

## ✨ Features

### 🛍 Buyer Mode
- Browse a responsive product grid with live **search** and **category filter**
- Adjust item quantity with +/− controls before adding to cart
- Cart **sidebar** shows items, quantities, subtotals, and grand total
- Place orders — stock reduces automatically on checkout
- View **order history** below the product grid after purchase

### 🏪 Seller Mode
- Add products via a **form** with full validation (name, price, category, stock, description, emoji icon)
- View all listed products in a clean management table
- **Remove** any product instantly

### 🔁 Shared
- Toggle between Buyer and Seller mode using the top navigation
- **Toast notifications** for all key actions (add to cart, place order, add/remove product)
- **Stock tracking** — quantities decrease on order; out-of-stock items are disabled
- 6 sample products preloaded on launch
- Fully **responsive** — works on mobile and desktop

---

## 🚀 Getting Started

No installation or build step needed. Just open in a browser:

1. Download or clone the project
2. Make sure all three files (`index.html`, `style.css`, `script.js`) are in the **same folder**
3. Open `index.html` in any modern browser

```bash
# Optional: serve locally
npx serve .
# or
python -m http.server 8000
```

---

## 🎨 Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts — Syne + DM Sans |
| Backend | None — fully client-side |

---

## 🗂 Category Options

Products can be listed under the following categories:

- Electronics
- Fashion
- Home
- Sports
- Books
- Other

---

## 📦 Data Model

### Product

```js
{
  id: Number,
  name: String,
  price: Number,       // in ₹ (Indian Rupees)
  category: String,
  stock: Number,
  desc: String,
  emoji: String        // single emoji icon, e.g. "🎧"
}
```

### Cart Item

```js
{
  product: Product,
  qty: Number
}
```

### Order

```js
{
  id: String,          // e.g. "TN-1001"
  items: CartItem[],
  total: Number,
  date: String,
  status: String       // "Confirmed"
}
```

---

## 🧩 Key Functions (script.js)

| Function | Description |
|---|---|
| `switchRole(role)` | Toggles between `'buyer'` and `'seller'` views |
| `renderProducts(list?)` | Renders product cards in the buyer grid |
| `addToCart(productId)` | Adds item + quantity to the cart |
| `placeOrder()` | Converts cart to an order, reduces stock |
| `addProduct()` | Validates and adds a new seller product |
| `removeProduct(id)` | Removes a product from the listings |
| `filterProducts()` | Filters products by search term and category |
| `toggleCart()` | Opens/closes the cart sidebar |
| `showToast(msg)` | Displays a temporary notification |

---

## 📱 Responsive Breakpoints

| Breakpoint | Behavior |
|---|---|
| `> 768px` | Two-column seller form, multi-column product grid, side-by-side nav |
| `≤ 768px` | Single-column form, stacked nav, full-width cart sidebar |

---

## ⚠️ Limitations

Since this is a purely client-side app:

- Data does **not persist** between page refreshes (no localStorage or database)
- There is **no authentication** — anyone can switch between buyer and seller roles
- Payments are **simulated** — no real payment gateway is integrated
- All data resets to defaults on reload

---

## 🔮 Possible Enhancements

- Add `localStorage` persistence so cart and products survive page reloads
- Integrate a backend (Node.js/Firebase) for real data persistence
- Add user login to separate buyer and seller accounts
- Connect a payment gateway (Razorpay, Stripe)
- Add product image upload support
- Seller dashboard with sales analytics

---

## 📄 License

This project is open for personal and educational use. Feel free to fork, extend, and build on it.

---

> Built with ❤️ using plain HTML, CSS, and JavaScript — no frameworks, no dependencies, no fuss.
