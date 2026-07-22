(() => {
  const CART_KEY = "purpleGiftsCart";
  const CURRENCY = "₹";

  const categoryChips = document.getElementById("categoryChips");
  const productGrid = document.getElementById("productGrid");

  const cartBtn = document.getElementById("cartBtn");
  const cartCount = document.getElementById("cartCount");
  const cartDrawer = document.getElementById("cartDrawer");
  const drawerOverlay = document.getElementById("drawerOverlay");
  const cartClose = document.getElementById("cartClose");
  const cartItemsEl = document.getElementById("cartItems");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartFooter = document.getElementById("cartFooter");
  const cartSubtotal = document.getElementById("cartSubtotal");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const cartEmptyShopLink = document.getElementById("cartEmptyShopLink");

  const quickView = document.getElementById("quickView");
  const quickViewClose = document.getElementById("quickViewClose");
  const qvImage = document.getElementById("qvImage");
  const qvCategory = document.getElementById("qvCategory");
  const qvName = document.getElementById("qvName");
  const qvPrice = document.getElementById("qvPrice");
  const qvDesc = document.getElementById("qvDesc");
  const qvQty = document.getElementById("qvQty");
  const qvQtyMinus = document.getElementById("qvQtyMinus");
  const qvQtyPlus = document.getElementById("qvQtyPlus");
  const qvAddBtn = document.getElementById("qvAddBtn");

  const toast = document.getElementById("toast");

  const checkoutModal = document.getElementById("checkoutModal");
  const checkoutModalClose = document.getElementById("checkoutModalClose");
  const checkoutModalDone = document.getElementById("checkoutModalDone");

  let activeCategory = "All";
  let cart = {};
  let quickViewProductId = null;
  let quickViewQty = 1;
  let toastTimer = null;

  function loadCart() {
    const raw = localStorage.getItem(CART_KEY);
    if (raw) { try { cart = JSON.parse(raw); } catch (e) { cart = {}; } }
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
    catch (e) { console.warn("Could not save cart.", e); }
  }

  function formatPrice(n) { return CURRENCY + n.toLocaleString("en-IN"); }
  function findProduct(id) { return PRODUCTS.find(p => p.id === id); }
  function escapeHtmlLocal(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function renderChips() {
    const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];
    categoryChips.innerHTML = "";
    categories.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = "chip" + (activeCategory === cat ? " active" : "");
      btn.textContent = cat;
      btn.type = "button";
      btn.addEventListener("click", () => { activeCategory = cat; renderChips(); renderGrid(); });
      categoryChips.appendChild(btn);
    });
  }

  function renderGrid() {
    const filtered = activeCategory === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);
    productGrid.innerHTML = "";
    filtered.forEach(p => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="thumb"><img src="${p.img}" alt="${escapeHtmlLocal(p.name)}"></div>
        <div class="info">
          <p class="product-category">${escapeHtmlLocal(p.category)}</p>
          <h3 class="product-name">${escapeHtmlLocal(p.name)}</h3>
          <p class="product-price">${formatPrice(p.price)}</p>
          <button type="button" class="btn-add-cart" data-id="${p.id}">Add to Cart</button>
        </div>`;
      card.querySelector(".thumb").addEventListener("click", () => openQuickView(p.id));
      card.querySelector(".product-name").addEventListener("click", () => openQuickView(p.id));
      card.querySelector(".btn-add-cart").addEventListener("click", e => {
        e.stopPropagation();
        addToCart(p.id, 1);
        showToast(`Added "${p.name}" to cart`);
      });
      productGrid.appendChild(card);
    });
  }

  function addToCart(id, qty) {
    cart[id] = (cart[id] || 0) + qty;
    saveCart(); renderCartCount(); renderCartDrawer();
  }
  function setCartQty(id, qty) {
    if (qty <= 0) delete cart[id]; else cart[id] = qty;
    saveCart(); renderCartCount(); renderCartDrawer();
  }
  function removeFromCart(id) {
    delete cart[id];
    saveCart(); renderCartCount(); renderCartDrawer();
  }
  function cartTotalItems() { return Object.values(cart).reduce((s, q) => s + q, 0); }
  function cartSubtotalValue() {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const p = findProduct(id);
      return sum + (p ? p.price * qty : 0);
    }, 0);
  }
  function renderCartCount() { cartCount.textContent = cartTotalItems(); }

  function renderCartDrawer() {
    const entries = Object.entries(cart).filter(([id]) => findProduct(id));
    cartItemsEl.innerHTML = "";
    if (entries.length === 0) {
      cartEmpty.hidden = false; cartFooter.hidden = true; return;
    }
    cartEmpty.hidden = true; cartFooter.hidden = false;
    entries.forEach(([id, qty]) => {
      const p = findProduct(id);
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img src="${p.img}" alt="${escapeHtmlLocal(p.name)}">
        <div class="cart-item-info">
          <p class="cart-item-name">${escapeHtmlLocal(p.name)}</p>
          <p class="cart-item-price">${formatPrice(p.price)}</p>
          <div class="cart-item-controls">
            <div class="qty-stepper">
              <button type="button" class="dec">−</button>
              <span>${qty}</span>
              <button type="button" class="inc">+</button>
            </div>
            <button type="button" class="cart-item-remove">Remove</button>
          </div>
        </div>`;
      row.querySelector(".dec").addEventListener("click", () => setCartQty(id, qty - 1));
      row.querySelector(".inc").addEventListener("click", () => setCartQty(id, qty + 1));
      row.querySelector(".cart-item-remove").addEventListener("click", () => removeFromCart(id));
      cartItemsEl.appendChild(row);
    });
    cartSubtotal.textContent = formatPrice(cartSubtotalValue());
  }

  function openCart() { drawerOverlay.hidden = false; cartDrawer.classList.add("open"); }
  function closeCart() { cartDrawer.classList.remove("open"); setTimeout(() => { drawerOverlay.hidden = true; }, 250); }
  cartBtn.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  drawerOverlay.addEventListener("click", closeCart);
  cartEmptyShopLink.addEventListener("click", closeCart);

  function openQuickView(id) {
    const p = findProduct(id);
    if (!p) return;
    quickViewProductId = id; quickViewQty = 1;
    qvImage.src = p.img; qvImage.alt = p.name;
    qvCategory.textContent = p.category;
    qvName.textContent = p.name;
    qvPrice.textContent = formatPrice(p.price);
    qvDesc.textContent = p.desc;
    qvQty.textContent = quickViewQty;
    quickView.hidden = false;
  }
  function closeQuickView() { quickView.hidden = true; quickViewProductId = null; }
  quickViewClose.addEventListener("click", closeQuickView);
  quickView.addEventListener("click", e => { if (e.target === quickView) closeQuickView(); });
  qvQtyMinus.addEventListener("click", () => { quickViewQty = Math.max(1, quickViewQty - 1); qvQty.textContent = quickViewQty; });
  qvQtyPlus.addEventListener("click", () => { quickViewQty += 1; qvQty.textContent = quickViewQty; });
  qvAddBtn.addEventListener("click", () => {
    if (!quickViewProductId) return;
    const p = findProduct(quickViewProductId);
    addToCart(quickViewProductId, quickViewQty);
    showToast(`Added "${p.name}" to cart`);
    closeQuickView();
  });

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
  }

  /* ---------- checkout: requires login, writes an order row to Supabase ---------- */
  checkoutBtn.addEventListener("click", async () => {
    if (cartTotalItems() === 0) return;

    const { data: { session } } = await sbClient.auth.getSession();
    if (!session) {
      sessionStorage.setItem("redirectAfterLogin", "index.html");
      showToast("Please log in to check out");
      setTimeout(() => { window.location.href = "login.html"; }, 900);
      return;
    }

    checkoutBtn.disabled = true;
    checkoutBtn.textContent = "Placing order…";

    const items = Object.entries(cart).map(([id, qty]) => {
      const p = findProduct(id);
      return { id, name: p.name, price: p.price, qty };
    });
    const total = cartSubtotalValue();

    const { error } = await sbClient.from("orders").insert({
      user_id: session.user.id,
      items: items,
      total: total
    });

    checkoutBtn.disabled = false;
    checkoutBtn.textContent = "Checkout";

    if (error) {
      showToast("Something went wrong placing your order.");
      console.error(error);
      return;
    }

    cart = {};
    saveCart(); renderCartCount(); renderCartDrawer();
    closeCart();
    checkoutModal.hidden = false;
  });

  function closeCheckoutModal() { checkoutModal.hidden = true; }
  checkoutModalClose.addEventListener("click", closeCheckoutModal);
  checkoutModalDone.addEventListener("click", closeCheckoutModal);
  checkoutModal.addEventListener("click", e => { if (e.target === checkoutModal) closeCheckoutModal(); });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!quickView.hidden) closeQuickView();
      if (!checkoutModal.hidden) closeCheckoutModal();
      if (cartDrawer.classList.contains("open")) closeCart();
    }
  });

  /* ---------- init ---------- */
  loadCart();
  renderChips();
  renderGrid();
  renderCartCount();
  renderCartDrawer();
  if (typeof AuthUI !== "undefined") AuthUI.renderNavAuth();
})();
