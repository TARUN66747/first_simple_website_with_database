// Theme toggling
const btnTheme = document.getElementById("btn-theme");
btnTheme && btnTheme.addEventListener("click", () => {
  const el = document.documentElement;  // <html> element
  const current = el.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  el.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

window.addEventListener("DOMContentLoaded", () => {
  // Apply saved theme
  const saved = localStorage.getItem("theme");
  if (saved) {
    document.documentElement.setAttribute("data-theme", saved);
  }

  // Initialize catalog page (attach add‑to‑cart buttons)
  initCatalog();

  // If on cart page, load cart items
  if (window.location.pathname.endsWith("cart.html")) {
    loadCart();
  }
  // If on invoice page, generate invoice
  if (window.location.pathname.endsWith("invoice.html")) {
    generateInvoice();
  }
});

// ========== Cart / Storage Logic ==========

let cart = [];

// When on catalog page: attach listeners to “Add to Cart” buttons
function initCatalog() {
  const btns = document.querySelectorAll(".btn-add");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = parseFloat(btn.dataset.price);
      const imgSrc = btn.closest(".card").querySelector("img")?.src || "";
      addToCart({ id, name, price, imgSrc });
      alert(`${name} added to cart`);
    });
  });
}

// Add item (or increase qty) and save
function addToCart(item) {
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.qty++;
  } else {
    item.qty = 1;
    cart.push(item);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Load cart from localStorage, then render items
function loadCart() {
  const stored = localStorage.getItem("cart");
  cart = stored ? JSON.parse(stored) : [];

  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!container || !totalEl) {
    return;
  }

  container.innerHTML = "";

  let total = 0;
  cart.forEach(item => {
    const subtotal = item.qty * item.price;
    total += subtotal;

    // Create card element
    const card = document.createElement("div");
    card.className = "card";

    // Image part (if exists)
    if (item.imgSrc) {
      const img = document.createElement("img");
      img.src = item.imgSrc;
      img.alt = item.name;
      card.appendChild(img);
    }

    // Content
    const content = document.createElement("div");
    content.className = "card-content";
    const nameEl = document.createElement("h3");
    nameEl.textContent = item.name;
    const qtyPriceEl = document.createElement("p");
    qtyPriceEl.textContent = `₹${item.price.toFixed(2)} × ${item.qty}`;
    const subEl = document.createElement("p");
    subEl.textContent = `Subtotal: ₹${subtotal.toFixed(2)}`;

    content.appendChild(nameEl);
    content.appendChild(qtyPriceEl);
    content.appendChild(subEl);

    card.appendChild(content);

    container.appendChild(card);
  });

  totalEl.textContent = `Total: ₹${total.toFixed(2)}`;
}

// Generate invoice similarly (render list + total)
function generateInvoice() {
  const stored = localStorage.getItem("cart");
  cart = stored ? JSON.parse(stored) : [];

  const invDiv = document.getElementById("invoice");
  if (!invDiv) return;

  let html = `<h2>Invoice</h2>`;
  let total = 0;
  cart.forEach(item => {
    const subtotal = item.qty * item.price;
    total += subtotal;
    html += `<p>${item.name} × ${item.qty} = ₹${subtotal.toFixed(2)}</p>`;
  });
  html += `<h3>Total: ₹${total.toFixed(2)}</h3>`;

  invDiv.innerHTML = html;
}
