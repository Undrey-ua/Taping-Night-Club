(function () {
  const config = window.CLUB_CONFIG || {};
  const shop = config.shop || {};
  const wfp = config.wayforpay || {};
  const products = Array.isArray(shop.products) ? shop.products : [];
  const productById = new Map(products.map((item) => [item.id, item]));

  const shopSection = document.getElementById("shop");
  const shopGrid = document.getElementById("shop-grid");
  const shopNote = document.getElementById("shop-note");
  const cartRoot = document.getElementById("shop-cart");
  const cartButton = document.querySelector("[data-cart-open]");
  const cartCount = document.querySelector("[data-cart-count]");

  if (!products.length || !shopSection || !shopGrid || !cartRoot) return;

  const CART_KEY = "club-shop-cart-v1";

  const parsePrice = (value) => {
    const match = String(value || "").replace(/\s/g, "").match(/(\d+(?:[.,]\d+)?)/);
    return match ? Number(match[1].replace(",", ".")) : 0;
  };

  const formatMoney = (amount) =>
    `${Number.isInteger(amount) ? amount : amount.toFixed(2)} грн`;

  const readCart = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(raw)) return [];
      return raw
        .map((row) => ({
          id: row.id,
          qty: Math.max(1, Math.min(99, Number(row.qty) || 1)),
        }))
        .filter((row) => productById.has(row.id));
    } catch (error) {
      return [];
    }
  };

  let cart = readCart();

  const saveCart = () => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCartChrome();
  };

  const cartQty = () => cart.reduce((sum, row) => sum + row.qty, 0);

  const cartLines = () =>
    cart
      .map((row) => {
        const product = productById.get(row.id);
        if (!product) return null;
        const unit = parsePrice(product.price);
        return {
          ...row,
          product,
          unit,
          lineTotal: unit * row.qty,
        };
      })
      .filter(Boolean);

  const cartTotal = () => cartLines().reduce((sum, line) => sum + line.lineTotal, 0);

  const addToCart = (productId, qty = 1) => {
    const existing = cart.find((row) => row.id === productId);
    if (existing) existing.qty = Math.min(99, existing.qty + qty);
    else cart.push({ id: productId, qty });
    saveCart();
  };

  const setQty = (productId, qty) => {
    const next = Math.max(0, Math.min(99, Number(qty) || 0));
    if (next <= 0) cart = cart.filter((row) => row.id !== productId);
    else {
      const row = cart.find((item) => item.id === productId);
      if (row) row.qty = next;
    }
    saveCart();
    renderCartPanel();
  };

  const clearCart = () => {
    cart = [];
    saveCart();
    renderCartPanel();
  };

  const renderCartChrome = () => {
    const count = cartQty();
    if (cartCount) {
      cartCount.textContent = String(count);
      cartCount.hidden = count === 0;
    }
    if (cartButton) cartButton.classList.toggle("has-items", count > 0);
  };

  const openCart = (mode = "cart") => {
    cartRoot.dataset.mode = mode;
    cartRoot.hidden = false;
    document.body.classList.add("is-locked");
    renderCartPanel();
  };

  const closeCart = () => {
    cartRoot.hidden = true;
    document.body.classList.remove("is-locked");
  };

  const paymentReady = () =>
    Boolean(wfp.merchantAccount && wfp.merchantDomainName && wfp.secretKey && window.hmacMd5);

  const buildPaymentRequest = (client) => {
    const lines = cartLines();
    if (!lines.length) throw new Error("Кошик порожній");

    const productName = lines.map((line) => line.product.fullTitle || line.product.title);
    const productCount = lines.map((line) => String(line.qty));
    const productPrice = lines.map((line) => String(line.unit));
    const amountValue = lines.reduce((sum, line) => sum + line.lineTotal, 0);
    const amount = Number.isInteger(amountValue) ? String(amountValue) : amountValue.toFixed(2);
    const orderReference = `tape-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const orderDate = Math.floor(Date.now() / 1000);
    const currency = wfp.currency || "UAH";

    const signatureBase = [
      wfp.merchantAccount,
      wfp.merchantDomainName,
      orderReference,
      String(orderDate),
      amount,
      currency,
      ...productName,
      ...productCount,
      ...productPrice,
    ].join(";");

    const merchantSignature = window.hmacMd5(wfp.secretKey, signatureBase);

    return {
      merchantAccount: wfp.merchantAccount,
      merchantDomainName: wfp.merchantDomainName,
      authorizationType: "SimpleSignature",
      merchantSignature,
      orderReference,
      orderDate: String(orderDate),
      amount,
      currency,
      productName,
      productCount,
      productPrice,
      clientFirstName: client.firstName,
      clientLastName: client.lastName,
      clientEmail: client.email,
      clientPhone: client.phone,
      language: wfp.language || "UA",
      straightWidget: true,
    };
  };

  const payWithWayForPay = (client) => {
    if (!window.Wayforpay) {
      throw new Error("Віджет WayForPay ще не завантажився. Спробуйте ще раз.");
    }
    if (!paymentReady()) {
      throw new Error(
        "Додайте merchantAccount і secretKey у js/config.js (розділ wayforpay)."
      );
    }

    const request = buildPaymentRequest(client);
    const wayforpay = new window.Wayforpay();

    wayforpay.run(
      request,
      function onApproved() {
        clearCart();
        closeCart();
      },
      function onDeclined() {},
      function onPending() {}
    );
  };

  const renderCartPanel = () => {
    const mode = cartRoot.dataset.mode || "cart";
    const lines = cartLines();
    const list = cartRoot.querySelector("[data-cart-list]");
    const total = cartRoot.querySelector("[data-cart-total]");
    const empty = cartRoot.querySelector("[data-cart-empty]");
    const form = cartRoot.querySelector("[data-checkout-form]");
    const payBtn = cartRoot.querySelector("[data-cart-pay]");
    const toCheckout = cartRoot.querySelector("[data-cart-to-checkout]");
    const backToCart = cartRoot.querySelector("[data-cart-back]");
    const title = cartRoot.querySelector("[data-cart-title]");
    const hint = cartRoot.querySelector("[data-cart-hint]");
    const status = cartRoot.querySelector("[data-cart-status]");

    if (title) title.textContent = mode === "checkout" ? "Оформлення" : "Кошик";
    if (status) status.textContent = "";

    if (list) {
      list.replaceChildren();
      lines.forEach((line) => {
        const row = document.createElement("article");
        row.className = "cart-line";

        const media = document.createElement("div");
        media.className = "cart-line-media";
        if (line.product.image) {
          const img = document.createElement("img");
          img.src = line.product.image;
          img.alt = line.product.title || "Тейп";
          media.appendChild(img);
        }
        row.appendChild(media);

        const body = document.createElement("div");
        body.className = "cart-line-body";

        const name = document.createElement("h3");
        name.textContent = line.product.title || line.product.fullTitle || "Тейп";
        body.appendChild(name);

        const meta = document.createElement("p");
        meta.className = "cart-line-meta";
        meta.textContent = `${formatMoney(line.unit)} · ${line.product.tag || ""}`;
        body.appendChild(meta);

        const controls = document.createElement("div");
        controls.className = "cart-line-controls";

        const minus = document.createElement("button");
        minus.type = "button";
        minus.className = "cart-qty-btn";
        minus.setAttribute("aria-label", "Менше");
        minus.textContent = "−";
        minus.addEventListener("click", () => setQty(line.id, line.qty - 1));

        const qty = document.createElement("span");
        qty.className = "cart-qty";
        qty.textContent = String(line.qty);

        const plus = document.createElement("button");
        plus.type = "button";
        plus.className = "cart-qty-btn";
        plus.setAttribute("aria-label", "Більше");
        plus.textContent = "+";
        plus.addEventListener("click", () => setQty(line.id, line.qty + 1));

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "cart-remove";
        remove.textContent = "Видалити";
        remove.addEventListener("click", () => setQty(line.id, 0));

        controls.append(minus, qty, plus, remove);
        body.appendChild(controls);
        row.appendChild(body);

        const sum = document.createElement("p");
        sum.className = "cart-line-sum";
        sum.textContent = formatMoney(line.lineTotal);
        row.appendChild(sum);

        list.appendChild(row);
      });
    }

    if (total) total.textContent = formatMoney(cartTotal());
    if (empty) empty.hidden = lines.length > 0;
    if (list) list.hidden = lines.length === 0;

    const showCheckout = mode === "checkout" && lines.length > 0;
    if (form) form.hidden = !showCheckout;
    if (toCheckout) {
      toCheckout.hidden = mode !== "cart" || lines.length === 0;
      toCheckout.disabled = lines.length === 0;
    }
    if (backToCart) backToCart.hidden = mode !== "checkout";
    if (payBtn) {
      payBtn.hidden = !showCheckout;
      payBtn.disabled = !showCheckout;
    }
    if (hint) {
      if (!paymentReady()) {
        hint.textContent =
          "Щоб приймати оплату, вкажіть merchantAccount і secretKey у js/config.js → wayforpay.";
      } else if (mode === "checkout") {
        hint.textContent = "Оплата карткою через захищений віджет WayForPay на цій сторінці.";
      } else {
        hint.textContent = shop.note || "Оплата через WayForPay прямо на сайті.";
      }
    }
  };

  shopSection.hidden = false;
  if (shopNote && shop.note) {
    shopNote.hidden = false;
    shopNote.textContent = shop.note;
  }
  if (window.location.hash === "#shop") {
    requestAnimationFrame(() => shopSection.scrollIntoView({ block: "start" }));
  }

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "shop-card";

    const media = document.createElement("div");
    media.className = "shop-card-media";
    if (product.image) {
      const image = document.createElement("img");
      image.src = product.image;
      image.alt = product.fullTitle || product.title || "Тейп";
      image.loading = "lazy";
      media.appendChild(image);
    }
    card.appendChild(media);

    const body = document.createElement("div");
    body.className = "shop-card-body";

    if (product.tag) {
      const tag = document.createElement("p");
      tag.className = "shop-card-tag";
      tag.textContent = product.tag;
      body.appendChild(tag);
    }

    const title = document.createElement("h3");
    title.textContent = product.title || product.fullTitle || "Тейп";
    body.appendChild(title);

    if (product.price) {
      const price = document.createElement("p");
      price.className = "shop-card-price";
      price.textContent = product.price;
      body.appendChild(price);
    }

    const actions = document.createElement("div");
    actions.className = "shop-card-actions";

    const add = document.createElement("button");
    add.type = "button";
    add.className = "btn btn-ghost shop-card-buy";
    add.textContent = "У кошик";
    add.addEventListener("click", () => {
      addToCart(product.id, 1);
      openCart("cart");
    });

    const buy = document.createElement("button");
    buy.type = "button";
    buy.className = "btn shop-card-buy";
    buy.textContent = "Купити";
    buy.addEventListener("click", () => {
      addToCart(product.id, 1);
      openCart("checkout");
    });

    actions.append(add, buy);
    body.appendChild(actions);
    card.appendChild(body);
    shopGrid.appendChild(card);
  });

  cartButton?.addEventListener("click", () => openCart(cartQty() ? "cart" : "cart"));
  cartRoot.querySelectorAll("[data-cart-close]").forEach((node) => {
    node.addEventListener("click", closeCart);
  });
  cartRoot.querySelector("[data-cart-to-checkout]")?.addEventListener("click", () => {
    if (!cartQty()) return;
    openCart("checkout");
  });
  cartRoot.querySelector("[data-cart-back]")?.addEventListener("click", () => openCart("cart"));

  cartRoot.querySelector("[data-checkout-form]")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const status = cartRoot.querySelector("[data-cart-status]");
    const data = new FormData(form);
    const client = {
      firstName: String(data.get("firstName") || "").trim(),
      lastName: String(data.get("lastName") || "").trim(),
      phone: String(data.get("phone") || "").trim().replace(/[^\d+]/g, ""),
      email: String(data.get("email") || "").trim(),
    };

    if (!client.firstName || !client.lastName || !client.phone) {
      if (status) status.textContent = "Заповніть ім’я, прізвище та телефон.";
      return;
    }

    try {
      payWithWayForPay(client);
      if (status) status.textContent = "Відкриваємо безпечну оплату WayForPay…";
    } catch (error) {
      if (status) status.textContent = error.message || "Не вдалося відкрити оплату.";
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !cartRoot.hidden) closeCart();
  });

  renderCartChrome();
})();
