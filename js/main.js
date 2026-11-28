(function () {
  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const toggle = document.querySelector("[data-nav-toggle]");
  const gallery = document.getElementById("gallery-grid");
  const coursesGrid = document.getElementById("courses-grid");
  const shopSection = document.getElementById("shop");
  const shopGrid = document.getElementById("shop-grid");
  const shopNote = document.getElementById("shop-note");
  const shopCheckout = document.getElementById("shop-checkout");
  const reviewsGrid = document.getElementById("reviews-grid");
  const reviewsSection = document.getElementById("reviews");
  const reviewsNav = document.querySelector("[data-nav-reviews]");
  const lightbox = document.getElementById("lightbox");
  const config = window.CLUB_CONFIG || {};

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  const sticky = document.querySelector(".sticky-cta");
  const hero = document.querySelector(".hero");
  const updateSticky = () => {
    if (!sticky || !hero) return;
    const compact = window.matchMedia("(max-width: 900px)").matches;
    const show = compact && window.scrollY > Math.min(hero.offsetHeight * 0.55, 480);
    sticky.toggleAttribute("hidden", !show);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("scroll", updateSticky, { passive: true });
  window.addEventListener("resize", updateSticky);
  onScroll();
  updateSticky();

  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  });

  const bindPay = (link, url) => {
    if (!url) return;
    link.href = url;
    link.addEventListener("click", (event) => {
      if (!window.Wayforpay) return;
      event.preventDefault();
      new window.Wayforpay().invoice(url, true);
    });
  };

  const courses = Array.isArray(config.courses) ? config.courses : [];
  const featured = courses.find((course) => course.featured) || courses[0];

  if (featured) {
    const label = featured.price
      ? `Приєднатися · ${featured.price}`
      : featured.cta || "Приєднатися";
    document.querySelectorAll("[data-featured-cta]").forEach((link) => {
      if (!link.classList.contains("btn-sm")) link.textContent = label;
    });
  }

  if (coursesGrid) {
    coursesGrid.dataset.count = String(courses.length);
    courses.forEach((course) => {
      const card = document.createElement("article");
      card.className = "course-card";
      if (course.featured) card.classList.add("is-featured");

      const info = document.createElement("div");
      info.className = "course-info";

      if (course.badge) {
        const badge = document.createElement("p");
        badge.className = "badge badge-gift";
        badge.textContent = course.badge;
        info.appendChild(badge);
      }

      const title = document.createElement("h3");
      title.textContent = course.title || "Курс";
      info.appendChild(title);

      if (course.description) {
        const text = document.createElement("p");
        text.className = "course-copy";
        text.textContent = course.description;
        info.appendChild(text);
      }

      if (Array.isArray(course.includes) && course.includes.length) {
        const list = document.createElement("ul");
        list.className = "course-includes";
        course.includes.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          list.appendChild(li);
        });
        info.appendChild(list);
      }

      const offer = document.createElement("div");
      offer.className = "course-offer";

      if (course.price) {
        const price = document.createElement("p");
        price.className = "course-price";
        price.textContent = course.price;
        offer.appendChild(price);
      }

      const pay = document.createElement("a");
      pay.className = "btn";
      pay.rel = "noopener noreferrer";
      pay.textContent = course.cta || "Оплатити";
      bindPay(pay, course.payUrl);
      offer.appendChild(pay);

      const hint = document.createElement("p");
      hint.className = "pay-hint";
      hint.textContent = "Оплата через WayForPay";
      offer.appendChild(hint);

      if (course.telegramUrl) {
        const telegram = document.createElement("a");
        telegram.className = "btn btn-ghost";
        telegram.href = course.telegramUrl;
        telegram.target = "_blank";
        telegram.rel = "noopener noreferrer";
        telegram.textContent = course.telegramCta || "Написати в Telegram";
        offer.appendChild(telegram);
      }

      card.appendChild(info);
      card.appendChild(offer);
      coursesGrid.appendChild(card);
    });
  }

  const shop = config.shop || {};
  const products = Array.isArray(shop.products) ? shop.products : [];
  let checkoutPayUrl = "";

  const closeCheckout = () => {
    if (!shopCheckout) return;
    shopCheckout.hidden = true;
    document.body.classList.remove("is-locked");
    checkoutPayUrl = "";
  };

  const openCheckout = (product) => {
    if (!shopCheckout || !product) return;
    checkoutPayUrl = product.payUrl || "";

    const title = shopCheckout.querySelector("#checkout-title");
    const productBox = shopCheckout.querySelector("[data-checkout-product]");
    const priceBox = shopCheckout.querySelector("[data-checkout-price]");
    const pay = shopCheckout.querySelector("[data-checkout-pay]");
    const hint = shopCheckout.querySelector(".shop-checkout-hint");

    if (title) title.textContent = "Купівля тейпа";
    if (productBox) {
      productBox.replaceChildren();
      if (product.image) {
        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.fullTitle || product.title || "Тейп";
        productBox.appendChild(image);
      }
      const name = document.createElement("div");
      name.className = "shop-checkout-product-text";
      const label = document.createElement("p");
      label.className = "shop-card-tag";
      label.textContent = product.tag || "";
      const heading = document.createElement("h3");
      heading.textContent = product.title || product.fullTitle || "Тейп";
      name.appendChild(label);
      name.appendChild(heading);
      productBox.appendChild(name);
    }
    if (priceBox) priceBox.textContent = product.price || "";

    if (pay) {
      const ready = Boolean(checkoutPayUrl);
      pay.classList.toggle("is-disabled", !ready);
      pay.textContent = ready ? "Оплатити" : "Оплата недоступна";
      pay.setAttribute("aria-disabled", ready ? "false" : "true");
      if (ready) pay.href = checkoutPayUrl;
      else pay.removeAttribute("href");
    }
    if (hint) {
      hint.textContent = checkoutPayUrl
        ? "Оплата через WayForPay прямо на цій сторінці."
        : "Для цього товару ще не додано посилання оплати WayForPay.";
    }

    shopCheckout.hidden = false;
    document.body.classList.add("is-locked");
  };

  shopCheckout?.querySelectorAll("[data-checkout-close]").forEach((node) => {
    node.addEventListener("click", closeCheckout);
  });

  shopCheckout?.querySelector("[data-checkout-pay]")?.addEventListener("click", (event) => {
    if (!checkoutPayUrl) {
      event.preventDefault();
      return;
    }
    if (!window.Wayforpay) return;
    event.preventDefault();
    new window.Wayforpay().invoice(checkoutPayUrl, true);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && shopCheckout && !shopCheckout.hidden) {
      closeCheckout();
    }
  });

  if (products.length && shopSection && shopGrid) {
    shopSection.hidden = false;

    if (shopNote && shop.note) {
      shopNote.hidden = false;
      shopNote.textContent = shop.note;
    }

    if (window.location.hash === "#shop") {
      requestAnimationFrame(() => {
        shopSection.scrollIntoView({ block: "start" });
      });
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

      const buy = document.createElement("button");
      buy.type = "button";
      buy.className = "btn shop-card-buy";
      buy.textContent = "Купити";
      buy.addEventListener("click", () => openCheckout(product));
      body.appendChild(buy);

      card.appendChild(body);
      shopGrid.appendChild(card);
    });
  }

  const reviews = Array.isArray(config.reviews) ? config.reviews : [];

  if (reviews.length && reviewsGrid && reviewsSection) {
    reviewsSection.hidden = false;
    if (reviewsNav) reviewsNav.hidden = false;

    reviews.forEach((item, index) => {
      const button = document.createElement("button");
      button.className = "review-card";
      button.type = "button";
      button.setAttribute("data-review-index", String(index));

      const image = document.createElement("img");
      image.src = item.src;
      image.alt = item.alt || "Відгук";
      image.loading = "lazy";
      button.appendChild(image);

      button.addEventListener("click", () => openLightbox(index));
      reviewsGrid.appendChild(button);
    });
  }

  let reviewIndex = 0;
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxCount = lightbox?.querySelector("[data-lightbox-count]");

  const showReview = (index) => {
    if (!reviews.length || !lightboxImage) return;
    reviewIndex = (index + reviews.length) % reviews.length;
    const item = reviews[reviewIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt || "Відгук";
    if (lightboxCount) {
      lightboxCount.textContent = `${reviewIndex + 1} / ${reviews.length}`;
    }
    const next = reviews[(reviewIndex + 1) % reviews.length];
    const prev = reviews[(reviewIndex - 1 + reviews.length) % reviews.length];
    [next, prev].forEach((entry) => {
      if (!entry?.src) return;
      const preload = new Image();
      preload.src = entry.src;
    });
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    showReview(index);
    lightbox.hidden = false;
    document.body.classList.add("is-locked");
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImage) lightboxImage.src = "";
    document.body.classList.remove("is-locked");
  };

  const stepReview = (delta) => {
    if (lightbox?.hidden) return;
    showReview(reviewIndex + delta);
  };

  lightbox?.querySelector("[data-lightbox-prev]")?.addEventListener("click", (event) => {
    event.stopPropagation();
    stepReview(-1);
  });

  lightbox?.querySelector("[data-lightbox-next]")?.addEventListener("click", (event) => {
    event.stopPropagation();
    stepReview(1);
  });

  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.closest("[data-lightbox-close]")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox?.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepReview(-1);
    if (event.key === "ArrowRight") stepReview(1);
  });

  let touchStartX = 0;
  lightbox?.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );
  lightbox?.addEventListener(
    "touchend",
    (event) => {
      const delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) < 40) return;
      stepReview(delta < 0 ? 1 : -1);
    },
    { passive: true }
  );

  const media = Array.isArray(config.media) ? config.media : [];
  const gallerySection = document.getElementById("gallery");

  if (media.length && gallery && gallerySection) {
    gallerySection.hidden = false;
    gallery.dataset.count = String(Math.min(media.length, 4));
    if (media.length > 4) gallery.dataset.more = "true";

    media.forEach((item) => {
      const figure = document.createElement("figure");
      figure.className = "media-card";

      if (item.type === "video") {
        const video = document.createElement("video");
        video.src = item.src;
        video.controls = true;
        video.playsInline = true;
        if (item.poster) video.poster = item.poster;
        video.setAttribute("aria-label", item.alt || "Відео з клубу");
        figure.appendChild(video);
      } else {
        const image = document.createElement("img");
        image.src = item.src;
        image.alt = item.alt || "";
        image.loading = "lazy";
        figure.appendChild(image);
      }

      if (item.caption) {
        const caption = document.createElement("figcaption");
        caption.textContent = item.caption;
        figure.appendChild(caption);
      }

      gallery.appendChild(figure);
    });
  }

  const revealItems = document.querySelectorAll("[data-reveal]");
  if (revealItems.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealItems.forEach((item) => io.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();
