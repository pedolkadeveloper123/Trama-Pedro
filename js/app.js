/**
 * ============================================================================
 * LÓGICA DA LOJA DIGITAL — trama.pedro
 * Catálogo filtrável, carrinho interativo, briefing rápido e checkout WhatsApp
 * ============================================================================
 */

(function () {
  const config = window.STORE_CONFIG;
  const catalog = window.SERVICES_CATALOG;
  const portfolio = window.PORTFOLIO_ITEMS;
  const faqs = window.FAQ_ITEMS;

  let cart = [];
  let activeCategory = "all";

  const formatBRL = (value) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: config.currency || "BRL",
      maximumFractionDigits: 0
    }).format(value);

  const showToast = (msg) => {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  const buildWhatsAppUrl = (message) => {
    const cleanPhone = String(config.whatsappNumber).replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  };

  // Render Catalog
  const renderCatalog = () => {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const filtered =
      activeCategory === "all"
        ? catalog
        : catalog.filter((item) => item.category === activeCategory);

    grid.innerHTML = filtered
      .map((item) => {
        const badgeClass =
          item.badgeStyle === "entry"
            ? "badge-entry"
            : item.badgeStyle === "popular"
            ? "badge-popular"
            : "";

        return `
        <article class="service-card" data-category="${item.category}">
          <div class="service-thumb">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <span class="service-badge ${badgeClass}">${item.badge}</span>
          </div>
          <div class="service-body">
            <span class="service-category">${item.categoryLabel}</span>
            <h3 class="service-title">${item.title}</h3>
            <p class="service-desc">${item.description}</p>
            <ul class="service-includes">
              ${item.includes.map((inc) => `<li>${inc}</li>`).join("")}
            </ul>
            <div class="service-footer">
              <div class="price-row">
                <span class="price-value">${formatBRL(item.price)}</span>
                <span class="price-note">${item.priceNote}</span>
              </div>
              <div class="card-actions">
                <button type="button" class="btn btn-primary btn-sm" data-add-id="${item.id}">
                  Escolher pacote
                </button>
                <button type="button" class="btn btn-outline btn-sm" data-quick-id="${item.id}" title="Ir direto para o WhatsApp">
                  WhatsApp
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
      })
      .join("");
  };

  // Render Portfolio
  const renderPortfolio = () => {
    const grid = document.getElementById("portfolio-grid");
    if (!grid) return;

    grid.innerHTML = portfolio
      .map(
        (proj) => `
      <article class="portfolio-card">
        <div class="portfolio-img">
          <img src="${proj.image}" alt="${proj.title}" loading="lazy" />
          <span class="concept-tag">${proj.conceptLabel}</span>
        </div>
        <div class="portfolio-body">
          <h3>${proj.title}</h3>
          <p>${proj.summary}</p>
          <div class="portfolio-tags">
            ${proj.tags.map((t) => `<span>${t}</span>`).join("")}
          </div>
        </div>
      </article>
    `
      )
      .join("");
  };

  // Render FAQ
  const renderFaq = () => {
    const list = document.getElementById("faq-list");
    if (!list) return;

    list.innerHTML = faqs
      .map(
        (item, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-question" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${item.q}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer">${item.a}</div>
      </div>
    `
      )
      .join("");
  };

  // Cart Operations
  const saveCart = () => {
    try {
      localStorage.setItem("trama_pedro_cart", JSON.stringify(cart));
    } catch (_) {}
  };

  const loadCart = () => {
    try {
      const saved = JSON.parse(localStorage.getItem("trama_pedro_cart") || "[]");
      if (Array.isArray(saved)) {
        cart = saved.filter((entry) => catalog.some((c) => c.id === entry.id));
      }
    } catch (_) {
      cart = [];
    }
  };

  const updateCartUI = () => {
    const countEl = document.getElementById("cart-count");
    const itemsEl = document.getElementById("cart-items-list");
    const totalEl = document.getElementById("cart-total");

    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalPrice = cart.reduce((acc, item) => {
      const srv = catalog.find((s) => s.id === item.id);
      return acc + (srv ? srv.price * item.qty : 0);
    }, 0);

    if (countEl) countEl.textContent = String(totalQty);
    if (totalEl) totalEl.textContent = formatBRL(totalPrice);

    if (!itemsEl) return;

    if (cart.length === 0) {
      itemsEl.innerHTML = `
        <div style="padding: 1.25rem; border-radius: 14px; background: var(--bg-page); border: 1px dashed var(--border-strong); color: var(--text-secondary); font-size: 0.92rem;">
          Sua seleção ainda está vazia. Escolha um pacote no catálogo ao lado ou preencha abaixo o que você precisa para conversarmos.
        </div>
      `;
      return;
    }

    itemsEl.innerHTML = cart
      .map((entry) => {
        const srv = catalog.find((s) => s.id === entry.id);
        if (!srv) return "";
        return `
        <div class="cart-item">
          <div class="cart-item-info">
            <strong>${srv.title}</strong>
            <span>${formatBRL(srv.price)} cada</span>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-delta="-1" data-id="${srv.id}" aria-label="Diminuir">−</button>
            <span>${entry.qty}</span>
            <button type="button" class="qty-btn" data-qty-delta="1" data-id="${srv.id}" aria-label="Aumentar">+</button>
          </div>
        </div>
      `;
      })
      .join("");
  };

  const addToCart = (id, openDrawerAfter = true) => {
    const existing = cart.find((item) => item.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id, qty: 1 });
    }
    saveCart();
    updateCartUI();
    const srv = catalog.find((s) => s.id === id);
    showToast(`"${srv ? srv.title : "Serviço"}" adicionado ao pedido.`);
    if (openDrawerAfter) openDrawer();
  };

  const changeQty = (id, delta) => {
    const idx = cart.findIndex((item) => item.id === id);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    updateCartUI();
  };

  // Drawer Controls
  const openDrawer = () => {
    document.getElementById("checkout-drawer")?.classList.add("open");
    document.getElementById("drawer-backdrop")?.classList.add("open");
  };

  const closeDrawer = () => {
    document.getElementById("checkout-drawer")?.classList.remove("open");
    document.getElementById("drawer-backdrop")?.classList.remove("open");
  };

  // Checkout via WhatsApp
  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const clientName = document.getElementById("checkout-name")?.value.trim() || "";
    const businessType = document.getElementById("checkout-business")?.value.trim() || "";
    const notes = document.getElementById("checkout-notes")?.value.trim() || "";

    let lines = [];
    lines.push(`E aí, Pedro! Tudo certo? Vim pela loja da *${config.brandName}*.`);
    if (clientName) lines.push(`Meu nome é *${clientName}*${businessType ? ` (${businessType})` : ""}.`);

    if (cart.length > 0) {
      lines.push("");
      lines.push("*O que eu escolhi na loja:*");
      let total = 0;
      cart.forEach((entry) => {
        const srv = catalog.find((s) => s.id === entry.id);
        if (srv) {
          const sub = srv.price * entry.qty;
          total += sub;
          lines.push(`• ${entry.qty}x ${srv.title} — ${formatBRL(sub)}`);
        }
      });
      lines.push(`*Total estimado:* ${formatBRL(total)}`);
    } else {
      lines.push("");
      lines.push("Ainda não fechei um pacote específico, mas quero conversar sobre um projeto.");
    }

    if (notes) {
      lines.push("");
      lines.push(`*O que estou imaginando:* ${notes}`);
    }

    lines.push("");
    lines.push("Como a gente dá o próximo passo?");

    window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener");
  };

  // Direct Contact Form (Section)
  const handleDirectBriefSubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById("brief-name")?.value.trim() || "";
    const niche = document.getElementById("brief-niche")?.value.trim() || "";
    const goal = document.getElementById("brief-goal")?.value || "";
    const idea = document.getElementById("brief-idea")?.value.trim() || "";

    const msg = [
      `E aí, Pedro! Vi o site da *${config.brandName}* e queria trocar uma ideia.`,
      name ? `• *Nome:* ${name}` : "",
      niche ? `• *Negócio/Área:* ${niche}` : "",
      goal ? `• *O que procuro:* ${goal}` : "",
      idea ? `• *Detalhes:* ${idea}` : "",
      "Podemos conversar por aqui?"
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  };

  // Populate Select in Direct Form & Static Config Links
  const hydrateConfig = () => {
    const serviceSelect = document.getElementById("brief-goal");
    if (serviceSelect) {
      catalog.forEach((srv) => {
        const opt = document.createElement("option");
        opt.value = `${srv.title} (${formatBRL(srv.price)})`;
        opt.textContent = `${srv.title} — ${formatBRL(srv.price)}`;
        serviceSelect.appendChild(opt);
      });
      const customOpt = document.createElement("option");
      customOpt.value = "Projeto sob medida / Ainda estou em dúvida";
      customOpt.textContent = "Projeto sob medida / Ainda estou em dúvida";
      serviceSelect.appendChild(customOpt);
    }

    document.querySelectorAll("[data-wa-general]").forEach((el) => {
      el.setAttribute(
        "href",
        buildWhatsAppUrl(
          `E aí, Pedro! Dei uma olhada na loja da ${config.brandName} e queria conversar sobre uma ideia.`
        )
      );
    });

    const igLink = document.getElementById("footer-ig-link");
    if (igLink) {
      igLink.href = config.instagramUrl;
      igLink.textContent = config.instagramHandle;
    }

    const emailLink = document.getElementById("footer-email-link");
    if (emailLink) {
      emailLink.href = `mailto:${config.email}`;
      emailLink.textContent = config.email;
    }

    const cityEl = document.getElementById("footer-city");
    if (cityEl) cityEl.textContent = config.city;
  };

  // Event Listeners
  document.addEventListener("DOMContentLoaded", () => {
    loadCart();
    hydrateConfig();
    renderCatalog();
    renderPortfolio();
    renderFaq();
    updateCartUI();

    // Filter buttons
    document.getElementById("filter-bar")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCatalog();
    });

    // Catalog actions
    document.getElementById("catalog-grid")?.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-id]");
      if (addBtn) {
        addToCart(addBtn.getAttribute("data-add-id"), true);
        return;
      }
      const quickBtn = e.target.closest("[data-quick-id]");
      if (quickBtn) {
        const srv = catalog.find((s) => s.id === quickBtn.getAttribute("data-quick-id"));
        if (srv) {
          const msg = `E aí, Pedro! Tenho interesse no pacote *${srv.title}* (${formatBRL(srv.price)}) que vi na loja da ${config.brandName}. Como funciona para começarmos?`;
          window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
        }
      }
    });

    // Comparison table add buttons
    document.querySelectorAll("[data-compare-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        addToCart(btn.getAttribute("data-compare-add"), true);
      });
    });

    // Cart quantity controls
    document.getElementById("cart-items-list")?.addEventListener("click", (e) => {
      const qBtn = e.target.closest("[data-qty-delta]");
      if (!qBtn) return;
      changeQty(qBtn.getAttribute("data-id"), Number(qBtn.getAttribute("data-qty-delta")));
    });

    // Drawer open/close
    document.getElementById("open-cart-btn")?.addEventListener("click", openDrawer);
    document.getElementById("close-cart-btn")?.addEventListener("click", closeDrawer);
    document.getElementById("drawer-backdrop")?.addEventListener("click", closeDrawer);

    // Forms
    document.getElementById("checkout-form")?.addEventListener("submit", handleCheckoutSubmit);
    document.getElementById("direct-brief-form")?.addEventListener("submit", handleDirectBriefSubmit);

    // FAQ accordion
    document.getElementById("faq-list")?.addEventListener("click", (e) => {
      const qBtn = e.target.closest(".faq-question");
      if (!qBtn) return;
      const item = qBtn.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      qBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Mobile nav toggle
    document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
      document.getElementById("main-nav")?.classList.toggle("open");
    });
  });
})();
