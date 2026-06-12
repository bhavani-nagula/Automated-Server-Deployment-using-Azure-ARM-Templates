/* ============================================
   MEESHO — FASHION E-COMMERCE
   script.js
   ============================================ */

/* ----------------------------------------
   PRODUCT DATA
---------------------------------------- */
const PRODUCTS = [
  { id: 1,  brand: "Nike",      title: "Air Max Running Sneakers", category: "footwear", price: 7999, original: 12999, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=70", tag: "Bestseller" },
  { id: 2,  brand: "H&M",       title: "Oversized Cotton Hoodie", category: "men", price: 1299, original: 2499, img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=70" },
  { id: 3,  brand: "Zara",      title: "Floral Wrap Midi Dress", category: "women", price: 2199, original: 3999, img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=70", tag: "New" },
  { id: 4,  brand: "Levi's",    title: "Slim Fit Stretch Jeans", category: "men", price: 2499, original: 4499, img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=70" },
  { id: 5,  brand: "Adidas",    title: "Originals Track Jacket", category: "men", price: 2999, original: 5999, img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=70" },
  { id: 6,  brand: "Puma",      title: "Chunky Sole Sneakers", category: "footwear", price: 3499, original: 5999, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=70" },
  { id: 7,  brand: "Tommy Hilfiger", title: "Classic Polo T-Shirt", category: "men", price: 1799, original: 2999, img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=70" },
  { id: 8,  brand: "Meesho",    title: "Embroidered Anarkali Kurti", category: "women", price: 899, original: 1999, img: "https://images.unsplash.com/photo-1610189844649-c4583dac9d63?auto=format&fit=crop&w=600&q=70", tag: "Trending" },
  { id: 9,  brand: "US Polo",   title: "Striped Crew Neck Sweater", category: "men", price: 1999, original: 3499, img: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=600&q=70" },
  { id: 10, brand: "Zara",      title: "High-Waist Tailored Trousers", category: "women", price: 1899, original: 3299, img: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=600&q=70" },
  { id: 11, brand: "Nike",      title: "Dri-FIT Performance Tee", category: "men", price: 1099, original: 1999, img: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=600&q=70" },
  { id: 12, brand: "Meesho",    title: "Kids Printed Cotton Set", category: "kids", price: 599, original: 1199, img: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=600&q=70" },
  { id: 13, brand: "H&M",       title: "Denim Jacket Classic Wash", category: "women", price: 2299, original: 3999, img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=70" },
  { id: 14, brand: "Adidas",    title: "Ultraboost Sports Shoes", category: "footwear", price: 6499, original: 9999, img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=70", tag: "Hot" },
  { id: 15, brand: "Lakme",     title: "Matte Lipstick Combo Set", category: "beauty", price: 499, original: 999, img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=70" },
  { id: 16, brand: "Zara",      title: "Satin Slip Evening Dress", category: "women", price: 2799, original: 4999, img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=70" },
  { id: 17, brand: "Puma",      title: "Lightweight Bomber Jacket", category: "men", price: 2599, original: 4499, img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=70" },
  { id: 18, brand: "Meesho",    title: "Kids Denim Dungaree", category: "kids", price: 799, original: 1499, img: "https://images.unsplash.com/photo-1503944168302-3f9f0d7d6f4a?auto=format&fit=crop&w=600&q=70" },
  { id: 19, brand: "Levi's",    title: "Relaxed Fit Cargo Pants", category: "men", price: 2899, original: 4999, img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=70" },
  { id: 20, brand: "Nykaa",     title: "Skincare Glow Essentials Kit", category: "beauty", price: 1299, original: 2199, img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=600&q=70", tag: "New" },
  { id: 21, brand: "Tommy Hilfiger", title: "Checked Flannel Shirt", category: "men", price: 2199, original: 3799, img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=70" },
  { id: 22, brand: "Zara",      title: "Embellished Block Heels", category: "footwear", price: 2499, original: 3999, img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=70" },
  { id: 23, brand: "H&M",       title: "Pleated Mini Skirt", category: "women", price: 1399, original: 2499, img: "https://images.unsplash.com/photo-1583496661160-fb5886a13d77?auto=format&fit=crop&w=600&q=70" },
  { id: 24, brand: "US Polo",   title: "Kids Graphic Print Tee", category: "kids", price: 499, original: 899, img: "https://images.unsplash.com/photo-1519278409-1f56fdda7485?auto=format&fit=crop&w=600&q=70" },
  { id: 25, brand: "Adidas",    title: "Training Shorts", category: "men", price: 999, original: 1799, img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=600&q=70" },
  { id: 26, brand: "Meesho",    title: "Banarasi Silk Saree", category: "women", price: 1599, original: 3999, img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=70", tag: "Trending" },
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

/* ----------------------------------------
   STATE (persisted via Local Storage)
---------------------------------------- */
const wishlist = new Set(JSON.parse(localStorage.getItem("meesho_wishlist") || "[]"));
let cart = JSON.parse(localStorage.getItem("meesho_cart") || "[]");

function saveWishlist() {
  localStorage.setItem("meesho_wishlist", JSON.stringify([...wishlist]));
}
function saveCart() {
  localStorage.setItem("meesho_cart", JSON.stringify(cart));
}

/* ----------------------------------------
   UTILS
---------------------------------------- */
const formatPrice = (n) => "₹" + n.toLocaleString("en-IN");
const discountPct = (price, original) => Math.round(((original - price) / original) * 100);

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ----------------------------------------
   PRODUCT GRID RENDERING
---------------------------------------- */
const productGrid = document.getElementById("productGrid");
const noResults = document.getElementById("noResults");

function productCardHTML(p) {
  const isWished = wishlist.has(p.id);
  return `
    <article class="product-card" data-id="${p.id}" data-category="${p.category}">
      <div class="product-media" data-action="open-modal" data-id="${p.id}">
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
        <button class="wishlist-toggle ${isWished ? "active" : ""}" data-action="toggle-wishlist" data-id="${p.id}" aria-label="Toggle wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
        </button>
        <img src="${p.img}" alt="${p.title}" loading="lazy">
      </div>
      <div class="product-info">
        <span class="product-brand">${p.brand}</span>
        <h3 class="product-title" data-action="open-modal" data-id="${p.id}">${p.title}</h3>
        <div class="product-price-row">
          <span class="price-current">${formatPrice(p.price)}</span>
          <span class="price-original">${formatPrice(p.original)}</span>
          <span class="price-discount">${discountPct(p.price, p.original)}% off</span>
        </div>
        <button class="add-to-bag" data-action="add-to-cart" data-id="${p.id}">Add to Bag</button>
      </div>
    </article>
  `;
}

function renderProducts(list) {
  productGrid.innerHTML = list.map(productCardHTML).join("");
  noResults.hidden = list.length > 0;
}

renderProducts(PRODUCTS);

/* ----------------------------------------
   FILTER CHIPS
---------------------------------------- */
const filterChips = document.querySelectorAll(".filter-chip");
let currentFilter = "all";
let currentSearch = "";

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    currentFilter = chip.dataset.filter;
    applyFilters();
  });
});

function applyFilters() {
  let list = PRODUCTS;
  if (currentFilter !== "all") {
    list = list.filter((p) => p.category === currentFilter);
  }
  if (currentSearch.trim()) {
    const q = currentSearch.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }
  renderProducts(list);
}

/* ----------------------------------------
   SEARCH
---------------------------------------- */
const searchInput = document.getElementById("searchInput");
const searchInputMobile = document.getElementById("searchInputMobile");

function handleSearchInput(e) {
  currentSearch = e.target.value;
  // sync both inputs
  searchInput.value = currentSearch;
  searchInputMobile.value = currentSearch;
  applyFilters();
  if (currentSearch.trim()) {
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  }
}
searchInput.addEventListener("input", handleSearchInput);
searchInputMobile.addEventListener("input", handleSearchInput);

const searchToggle = document.getElementById("searchToggle");
const mobileSearch = document.getElementById("mobileSearch");
searchToggle.addEventListener("click", () => {
  mobileSearch.classList.toggle("show");
  if (mobileSearch.classList.contains("show")) searchInputMobile.focus();
});

/* ----------------------------------------
   WISHLIST
---------------------------------------- */
const wishlistCountEl = document.getElementById("wishlistCount");

function updateWishlistCount() {
  wishlistCountEl.textContent = wishlist.size;
  wishlistCountEl.classList.toggle("show", wishlist.size > 0);
}

function toggleWishlist(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (wishlist.has(id)) {
    wishlist.delete(id);
    showToast(`Removed "${product.title}" from wishlist`);
  } else {
    wishlist.add(id);
    showToast(`Added "${product.title}" to wishlist`);
  }
  saveWishlist();
  updateWishlistCount();
  // refresh affected button states
  document.querySelectorAll(`[data-action="toggle-wishlist"][data-id="${id}"]`).forEach((btn) => {
    const active = wishlist.has(id);
    btn.classList.toggle("active", active);
    btn.querySelector("svg").setAttribute("fill", active ? "currentColor" : "none");
  });
  if (modalOverlay.classList.contains("show") && currentModalProductId === id) {
    const wbtn = document.getElementById("modalWishlistBtn");
    if (wbtn) {
      const active = wishlist.has(id);
      wbtn.classList.toggle("active", active);
      wbtn.querySelector("svg").setAttribute("fill", active ? "currentColor" : "none");
    }
  }
}

updateWishlistCount();

/* ----------------------------------------
   CART
---------------------------------------- */
const cartCountEl = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");

function updateCartCount() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = total;
  cartCountEl.classList.toggle("show", total > 0);
}

function addToCart(id, size = "M", qty = 1) {
  const product = PRODUCTS.find((p) => p.id === id);
  const existing = cart.find((c) => c.id === id && c.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, size, qty, brand: product.brand, title: product.title, price: product.price, img: product.img });
  }
  saveCart();
  updateCartCount();
  renderCart();
  showToast(`Added "${product.title}" to bag`);
}

function removeFromCart(id, size) {
  cart = cart.filter((c) => !(c.id === id && c.size === size));
  saveCart();
  updateCartCount();
  renderCart();
}

function changeCartQty(id, size, delta) {
  const item = cart.find((c) => c.id === id && c.size === size);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id, size);
    return;
  }
  saveCart();
  updateCartCount();
  renderCart();
}

function renderCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Your bag is empty. Start adding some great finds!</p>`;
    cartTotalEl.textContent = formatPrice(0);
    return;
  }
  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.title}">
      <div class="cart-item-info">
        <h5>${item.title}</h5>
        <div class="cart-item-meta">${item.brand} &middot; Size: ${item.size}</div>
        <div class="cart-item-row">
          <div class="cart-qty">
            <button data-action="cart-dec" data-id="${item.id}" data-size="${item.size}">&minus;</button>
            <span>${item.qty}</span>
            <button data-action="cart-inc" data-id="${item.id}" data-size="${item.size}">+</button>
          </div>
          <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
        </div>
        <button class="remove-item" data-action="cart-remove" data-id="${item.id}" data-size="${item.size}">Remove</button>
      </div>
    </div>
  `
    )
    .join("");
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotalEl.textContent = formatPrice(total);
}

function openCart() {
  cartDrawer.classList.add("show");
  drawerOverlay.classList.add("show");
}
function closeCart() {
  cartDrawer.classList.remove("show");
  drawerOverlay.classList.remove("show");
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
drawerOverlay.addEventListener("click", closeCart);

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your bag is empty");
    return;
  }
  showToast("Order placed successfully! 🎉");
  cart = [];
  saveCart();
  updateCartCount();
  renderCart();
  closeCart();
});

cartItemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const size = btn.dataset.size;
  const action = btn.dataset.action;
  if (action === "cart-inc") changeCartQty(id, size, 1);
  if (action === "cart-dec") changeCartQty(id, size, -1);
  if (action === "cart-remove") removeFromCart(id, size);
});

updateCartCount();
renderCart();

/* ----------------------------------------
   PRODUCT MODAL
---------------------------------------- */
const modalOverlay = document.getElementById("modalOverlay");
const modalBody = document.getElementById("modalBody");
let currentModalProductId = null;
let modalSelectedSize = "M";
let modalQty = 1;

function openProductModal(id) {
  const p = PRODUCTS.find((pr) => pr.id === id);
  if (!p) return;
  currentModalProductId = id;
  modalSelectedSize = "M";
  modalQty = 1;
  const isWished = wishlist.has(id);

  modalBody.innerHTML = `
    <img class="modal-img" src="${p.img}" alt="${p.title}">
    <div class="modal-details">
      <div class="modal-brand">${p.brand}</div>
      <h2>${p.title}</h2>
      <div class="modal-price-row">
        <span class="price-current">${formatPrice(p.price)}</span>
        <span class="price-original">${formatPrice(p.original)}</span>
        <span class="price-discount">${discountPct(p.price, p.original)}% off</span>
      </div>
      <p class="modal-desc">
        Crafted from premium materials for everyday comfort and style. This ${p.title.toLowerCase()} from ${p.brand}
        is designed to pair effortlessly with your wardrobe — perfect for casual outings or weekend plans.
        Easy care, durable fabric, and a flattering fit make this a versatile addition to your collection.
      </p>
      <div class="modal-section">
        <h4>Select Size</h4>
        <div class="size-options" id="sizeOptions">
          ${SIZES.map((s) => `<button class="size-option ${s === modalSelectedSize ? "selected" : ""}" data-size="${s}">${s}</button>`).join("")}
        </div>
      </div>
      <div class="modal-section">
        <h4>Quantity</h4>
        <div class="qty-selector" id="modalQtySelector">
          <button data-action="qty-dec">&minus;</button>
          <span id="modalQtyValue">${modalQty}</span>
          <button data-action="qty-inc">+</button>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" id="modalAddToCart">Add to Cart</button>
        <button class="modal-wishlist-btn ${isWished ? "active" : ""}" id="modalWishlistBtn" aria-label="Toggle wishlist">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="${isWished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
        </button>
      </div>
    </div>
  `;

  // size selection
  modalBody.querySelectorAll(".size-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      modalBody.querySelectorAll(".size-option").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      modalSelectedSize = btn.dataset.size;
    });
  });

  // qty selector
  modalBody.querySelector('[data-action="qty-inc"]').addEventListener("click", () => {
    modalQty++;
    modalBody.querySelector("#modalQtyValue").textContent = modalQty;
  });
  modalBody.querySelector('[data-action="qty-dec"]').addEventListener("click", () => {
    if (modalQty > 1) modalQty--;
    modalBody.querySelector("#modalQtyValue").textContent = modalQty;
  });

  // add to cart
  modalBody.querySelector("#modalAddToCart").addEventListener("click", () => {
    addToCart(id, modalSelectedSize, modalQty);
    closeProductModal();
  });

  // wishlist
  modalBody.querySelector("#modalWishlistBtn").addEventListener("click", () => {
    toggleWishlist(id);
  });

  modalOverlay.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  modalOverlay.classList.remove("show");
  document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeProductModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeProductModal();
});

/* ----------------------------------------
   DELEGATED CLICK HANDLER (product grid)
---------------------------------------- */
productGrid.addEventListener("click", (e) => {
  const target = e.target.closest("[data-action]");
  if (!target) return;
  const id = Number(target.dataset.id);
  const action = target.dataset.action;

  if (action === "open-modal") {
    openProductModal(id);
  } else if (action === "toggle-wishlist") {
    toggleWishlist(id);
  } else if (action === "add-to-cart") {
    addToCart(id, "M", 1);
    target.classList.add("added");
    target.textContent = "Added ✓";
    setTimeout(() => {
      target.classList.remove("added");
      target.textContent = "Add to Bag";
    }, 1200);
  }
});

/* ----------------------------------------
   HERO CAROUSEL
---------------------------------------- */
const heroTrack = document.getElementById("heroTrack");
const heroSlides = document.querySelectorAll(".hero-slide");
const heroDotsContainer = document.getElementById("heroDots");
let heroIndex = 0;
let heroTimer;

heroSlides.forEach((_, i) => {
  const dot = document.createElement("button");
  if (i === 0) dot.classList.add("active");
  dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
  dot.addEventListener("click", () => goToHeroSlide(i));
  heroDotsContainer.appendChild(dot);
});

function updateHeroDots() {
  heroDotsContainer.querySelectorAll("button").forEach((dot, i) => {
    dot.classList.toggle("active", i === heroIndex);
  });
}

function goToHeroSlide(i) {
  heroIndex = (i + heroSlides.length) % heroSlides.length;
  heroTrack.style.transform = `translateX(-${heroIndex * 100}%)`;
  updateHeroDots();
  resetHeroTimer();
}

function resetHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => goToHeroSlide(heroIndex + 1), 5500);
}

document.getElementById("heroPrev").addEventListener("click", () => goToHeroSlide(heroIndex - 1));
document.getElementById("heroNext").addEventListener("click", () => goToHeroSlide(heroIndex + 1));

resetHeroTimer();

/* ----------------------------------------
   MOBILE NAV DRAWER
---------------------------------------- */
const mobileNav = document.getElementById("mobileNav");
const mobileNavOverlay = document.getElementById("mobileNavOverlay");

document.getElementById("hamburgerBtn").addEventListener("click", () => {
  mobileNav.classList.add("show");
  mobileNavOverlay.classList.add("show");
});
function closeMobileNav() {
  mobileNav.classList.remove("show");
  mobileNavOverlay.classList.remove("show");
}
document.getElementById("closeMobileNav").addEventListener("click", closeMobileNav);
mobileNavOverlay.addEventListener("click", closeMobileNav);
mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileNav));

/* ----------------------------------------
   NEWSLETTER FORM
---------------------------------------- */
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("newsletterEmail").value;
  if (email) {
    showToast("Thanks for subscribing! 🎉");
    e.target.reset();
  }
});

/* ----------------------------------------
   ESCAPE KEY CLOSES OVERLAYS
---------------------------------------- */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProductModal();
    closeCart();
    closeMobileNav();
  }
});
