# CartNest 🛒

**CartNest** is a sleek, modern, and highly interactive shopping cart website built from scratch using only pure HTML, Vanilla CSS, and JavaScript. 

Featuring an elegant glassmorphic dark-theme by default, a seamless dark/light mode toggle, dynamic item filtering, live catalog search, a slide-out cart drawer, persistent local storage, promo coupon code processing, and a checkout flow, CartNest provides a premium e-commerce interface built on clean, fundamental web architectures.

---

## ✨ Key Features

*   🛍️ **Dynamic Product Catalog**: Renders products dynamically with tags, ratings, and pricing.
*   🌓 **Dark & Light Themes**: Beautiful custom color palettes that transition smoothly and persist via browser `localStorage`.
*   🔍 **Instant Live Search**: Instantly filters products based on text input (matching name, description, or category).
*   🏷️ **Category Filter Pills**: Quick tabbed navigation to filter items instantly (e.g., Electronics, Fashion, or All).
*   🛒 **Interactive Slide-Out Cart Drawer**: A dedicated cart panel that slides out from the right with quantity increment/decrement controls, item deletion, and live updates.
*   💰 **Automatic Subtotals & Totals**: Instantly tallies purchase costs and displays them in standard currency format.
*   🎟️ **Discount Coupon System**: Supports promo codes (e.g. `SAVE10`, `SAVE20`, `CARTNEST`) with immediate total updates.
*   💾 **Persistent Cart State**: Browser reloads won't reset the cart or chosen theme.
*   📱 **Responsive Fluid Layout**: Adaptable grid layouts optimized for mobile displays (375px) up to large desktop monitors.
*   ✅ **Interactive Checkout Form & Success Confirmation**: Beautiful customer info form with automated checkout reset and order success confirmation window.

---

## 📂 Project Structure

```text
CartNest/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── images/
        ├── headphones.jpg
        ├── watch.jpg
        ├── shoes.jpg
        └── laptop.jpg
```

---

## 🚀 How to Run Locally

Since this is a lightweight frontend application, no compilation or complex server setup is required.

1.  **Clone or Download** this repository.
2.  Open [`index.html`](file:///c:/Users/aritr/OneDrive/Desktop/CartNest/index.html) directly in any modern web browser, or use a local dev server (like VS Code's *Live Server* extension) to view it.
3.  Have fun exploring the product catalog!

### 🎟️ Try These Coupon Codes in Your Cart:
*   `SAVE10` - 10% discount
*   `SAVE20` - 20% discount
*   `CARTNEST` - 15% discount

---

## 🧠 Core Web Technologies & Learnings

*   **HTML5**: Semantic tags, modals, inputs, and SVG icons.
*   **CSS3**: Custom property design tokens, Flexbox & Grid layouts, media queries, CSS hover animations, backdrop filter blurs, and variable transitions.
*   **JavaScript (ES6+)**: Custom dynamic DOM generation, client-side filtering, event handling, data caching, arrays/objects management, and JSON serialization for `localStorage` persistence.
