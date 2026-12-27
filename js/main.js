/* ==========================================================================
   MOBIX MOBILE HUB — MAIN INTERACTIVITY & RENDERING SCRIPT
   ==========================================================================
   Powered by data defined in js/config.js (loaded before this script).
   ========================================================================== */

(function () {
  "use strict";

  const CFG = typeof MOBIX_CONFIG !== "undefined" ? MOBIX_CONFIG : null;
  if (!CFG) {
    console.error("MOBIX_CONFIG not found. Make sure js/config.js loads before js/main.js.");
    return;
  }

  /* ---- Helper: Build WhatsApp Deep Link ---- */
  function buildWhatsAppUrl(message) {
    const num = String(CFG.whatsappNumber || "").replace(/\D/g, "");
    const text = encodeURIComponent(message || CFG.whatsappDefaultMessage);
    return `https://wa.me/${num}?text=${text}`;
  }

  /* ---- Helper: Nested Object Lookup ("owner.name") ---- */
  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  /* ---- Helper: Crisp Inline SVG Icons ---- */
  function getIconSvg(name) {
    const icons = {
      sparkles: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>`,
      repeat: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`,
      package: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
      "badge-check": `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>`,
      smartphone: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="2" width="10" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
      "battery-charging": `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2"/><path d="M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1"/><path d="M11 7l-3 5h4l-3 5"/><line x1="22" y1="11" x2="22" y2="13"/></svg>`,
      zap: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
      "volume-2": `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
      camera: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
      cpu: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>`,
      droplets: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
      wrench: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
      layers: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
      tag: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
      "shield-check": `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
      headphones: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
      whatsappMini: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.02-1.38l-.36-.21-3.76.99 1-3.66-.24-.38A9.85 9.85 0 0 1 2.17 11.9c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Z"/></svg>`
    };
    return icons[name] || icons.sparkles;
  }

  /* ---- 1. Apply Centralized Config Values Across DOM ---- */
  function hydrateConfig() {
    document.querySelectorAll("[data-config]").forEach((el) => {
      const value = getNestedValue(CFG, el.getAttribute("data-config"));
      if (value) el.textContent = value;
    });

    // Links
    const defaultWa = buildWhatsAppUrl(CFG.whatsappDefaultMessage);
    document.querySelectorAll(".js-whatsapp-link").forEach((a) => (a.href = defaultWa));
    document.querySelectorAll(".js-offer-whatsapp").forEach((a) => {
      a.href = buildWhatsAppUrl(`Hi ${CFG.storeName}! I would like to know about your current showroom offers and smartphone deals.`);
    });
    document.querySelectorAll(".js-sell-whatsapp").forEach((a) => {
      a.href = buildWhatsAppUrl(`Hi ${CFG.storeName}! I would like to sell or exchange my old smartphone. Could you share the evaluation process?`);
    });
    document.querySelectorAll(".js-repair-whatsapp").forEach((a) => {
      a.href = buildWhatsAppUrl(`Hi ${CFG.storeName}! I need repair assistance for my smartphone. Please let me know how I can book a check-up.`);
    });
    document.querySelectorAll(".js-phone-link").forEach((a) => (a.href = CFG.phoneHref));
    document.querySelectorAll(".js-email-link").forEach((a) => (a.href = `mailto:${CFG.email}`));
    document.querySelectorAll(".js-directions-link").forEach((a) => (a.href = CFG.mapsDirectionsUrl));
    document.querySelectorAll(".js-google-reviews-link").forEach((a) => (a.href = CFG.googleReviewsUrl));
    document.querySelectorAll(".js-instagram-link").forEach((a) => (a.href = CFG.social.instagram));
    document.querySelectorAll(".js-facebook-link").forEach((a) => (a.href = CFG.social.facebook));
    document.querySelectorAll(".js-agency-link").forEach((a) => (a.href = CFG.agencyUrl));

    const mapIframe = document.getElementById("googleMapIframe");
    if (mapIframe && CFG.mapsEmbedUrl) mapIframe.src = CFG.mapsEmbedUrl;

    const ownerPhoto = document.getElementById("ownerPhoto");
    if (ownerPhoto && CFG.owner && CFG.owner.photo) ownerPhoto.src = CFG.owner.photo;

    // Hero Showcase Images
    const heroMain = document.getElementById("heroImgMain");
    const heroLeft = document.getElementById("heroImgLeft");
    const heroRight = document.getElementById("heroImgRight");
    if (heroMain && CFG.heroShowcase.primary) {
      heroMain.src = CFG.heroShowcase.primary.image;
      heroMain.alt = CFG.heroShowcase.primary.alt;
    }
    if (heroLeft && CFG.heroShowcase.secondaryLeft) {
      heroLeft.src = CFG.heroShowcase.secondaryLeft.image;
      heroLeft.alt = CFG.heroShowcase.secondaryLeft.alt;
    }
    if (heroRight && CFG.heroShowcase.secondaryRight) {
      heroRight.src = CFG.heroShowcase.secondaryRight.image;
      heroRight.alt = CFG.heroShowcase.secondaryRight.alt;
    }
  }

  /* ---- 2. Global Graceful Image Fallback ---- */
  function attachImageFallback(img) {
    img.addEventListener("error", function handleErr() {
      if (this.dataset.fallbackApplied) return;
      this.dataset.fallbackApplied = "true";
      this.src = CFG.fallbackImage;
      this.classList.remove("fit-cover");
      this.classList.add("fit-contain");
    });
  }

  /* ---- 3. Render Offers Banner ---- */
  function renderOffers() {
    const grid = document.getElementById("offersGrid");
    if (!grid || !Array.isArray(MOBIX_OFFERS)) return;

    grid.innerHTML = MOBIX_OFFERS.map(
      (offer) => `
      <article class="offer-card">
        <span class="offer-card-tag">${offer.tag}</span>
        <h3 class="offer-card-title">${offer.title}</h3>
        <p class="offer-card-desc">${offer.description}</p>
      </article>
    `
    ).join("");
  }

  /* ---- 4. Render Smartphones Grid + Category Filters ---- */
  function renderSmartphones(filterBrand) {
    const grid = document.getElementById("smartphonesGrid");
    if (!grid || !Array.isArray(MOBIX_SMARTPHONES)) return;

    const list =
      filterBrand === "All"
        ? MOBIX_SMARTPHONES
        : MOBIX_SMARTPHONES.filter((p) => p.brand.toLowerCase() === filterBrand.toLowerCase());

    grid.innerHTML = list
      .map((phone) => {
        const waUrl = buildWhatsAppUrl(
          `Hi ${CFG.storeName}! I'm interested in the ${phone.model}. Could you share the current price and availability?`
        );
        return `
        <article class="product-card" data-brand="${phone.brand}">
          <div class="product-image-box">
            <span class="availability-badge">${phone.availability}</span>
            <img
              src="${phone.image}"
              alt="${phone.alt}"
              loading="lazy"
              class="${phone.fit === "cover" ? "fit-cover" : "fit-contain"}"
            />
          </div>
          <span class="product-brand">${phone.brand}</span>
          <h3 class="product-title">${phone.model}</h3>
          <p class="product-desc">${phone.summary}</p>
          <div class="product-price-row">
            <span class="product-price">${phone.price}</span>
            <span class="price-label">Placeholder</span>
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-primary btn-sm js-prefill-enquiry" data-type="Buy New Phone" data-item="${phone.model}">
              Enquire Now
            </button>
            <a href="${waUrl}" class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener noreferrer" aria-label="Enquire about ${phone.model} on WhatsApp" title="WhatsApp Enquiry">
              ${getIconSvg("whatsappMini")}
            </a>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("img").forEach(attachImageFallback);
  }

  function initBrandFilters() {
    const bar = document.getElementById("brandFilterBar");
    if (!bar) return;

    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      const brand = btn.dataset.brand || "All";

      bar.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderSmartphones(brand);
    });
  }

  /* ---- 5. Render Pre-Owned Smartphones ---- */
  function renderPreOwned() {
    const grid = document.getElementById("preownedGrid");
    if (!grid || !Array.isArray(MOBIX_PREOWNED)) return;

    grid.innerHTML = MOBIX_PREOWNED.map((phone) => {
      const waUrl = buildWhatsAppUrl(
        `Hi ${CFG.storeName}! I'm interested in the pre-owned ${phone.model}. Could you share its actual condition, battery health, and price?`
      );
      const batteryLine = phone.batteryHealth
        ? `<span><strong>Battery Health:</strong> ${phone.batteryHealth}</span>`
        : "";
      return `
      <article class="preowned-card">
        <div class="preowned-img-box">
          <span class="condition-pill">${phone.condition}</span>
          <img
            src="${phone.image}"
            alt="${phone.alt}"
            loading="lazy"
            class="${phone.fit === "cover" ? "fit-cover" : "fit-contain"}"
          />
        </div>
        <h3 class="product-title" style="color:#fff;">${phone.model}</h3>
        <div class="preowned-meta">
          <span><strong>Storage:</strong> ${phone.storage}</span>
          <span><strong>Condition:</strong> ${phone.condition}</span>
          ${batteryLine}
        </div>
        <div class="preowned-footer">
          <span class="preowned-price">${phone.price}</span>
          <a href="${waUrl}" class="btn btn-outline-light btn-sm" target="_blank" rel="noopener noreferrer">
            Enquire
          </a>
        </div>
      </article>`;
    }).join("");

    grid.querySelectorAll("img").forEach(attachImageFallback);
  }

  /* ---- 6. Render Repair Services ---- */
  function renderRepairs() {
    const grid = document.getElementById("repairServicesGrid");
    if (!grid || !Array.isArray(MOBIX_REPAIRS)) return;

    grid.innerHTML = MOBIX_REPAIRS.map(
      (service) => `
      <article class="repair-card">
        <span class="repair-icon-wrap" aria-hidden="true">${getIconSvg(service.icon)}</span>
        <div>
          <h3>${service.title}</h3>
          <p>${service.description}</p>
        </div>
      </article>
    `
    ).join("");
  }

  /* ---- 7. Render Accessories Grid & Moving Ticker ---- */
  function renderAccessories() {
    const grid = document.getElementById("accessoriesGrid");
    const ticker = document.getElementById("accessoriesTicker");
    if (!Array.isArray(MOBIX_ACCESSORIES)) return;

    if (ticker) {
      const itemsHtml = MOBIX_ACCESSORIES.map(
        (item) => `<span class="ticker-item"><span class="ticker-dot" aria-hidden="true"></span>${item.name}</span>`
      ).join("");
      // Duplicate once for seamless infinite CSS loop
      ticker.innerHTML = itemsHtml + itemsHtml;
    }

    if (grid) {
      grid.innerHTML = MOBIX_ACCESSORIES.map((item) => {
        const waUrl = buildWhatsAppUrl(
          `Hi ${CFG.storeName}! I'd like to enquire about ${item.name} availability and pricing.`
        );
        return `
        <article class="accessory-card">
          <div class="accessory-img-wrap">
            <img src="${item.image}" alt="${item.alt}" loading="lazy" />
          </div>
          <div class="accessory-body">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="accessory-footer">
              <span class="accessory-price">${item.price}</span>
              <a href="${waUrl}" class="btn btn-outline-dark btn-sm" target="_blank" rel="noopener noreferrer">
                Enquire
              </a>
            </div>
          </div>
        </article>`;
      }).join("");

      grid.querySelectorAll("img").forEach(attachImageFallback);
    }
  }

  /* ---- 8. Render Why Choose Us ---- */
  function renderWhyChooseUs() {
    const grid = document.getElementById("whyUsGrid");
    if (!grid || !Array.isArray(MOBIX_WHY_US)) return;

    grid.innerHTML = MOBIX_WHY_US.map(
      (item) => `
      <article class="why-card reveal">
        <span class="why-icon" aria-hidden="true">${getIconSvg(item.icon)}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </article>
    `
    ).join("");
  }

  /* ---- 9. Render Customer Reviews ---- */
  function renderReviews() {
    const grid = document.getElementById("reviewsGrid");
    if (!grid || !Array.isArray(MOBIX_REVIEWS)) return;

    grid.innerHTML = MOBIX_REVIEWS.map((review) => {
      const stars = "&#9733;".repeat(review.rating) + "&#9734;".repeat(Math.max(0, 5 - review.rating));
      return `
      <article class="review-card reveal">
        <div class="review-stars" aria-label="${review.rating} out of 5 stars">${stars}</div>
        <p class="review-text">"${review.text}"</p>
        <div class="review-author">
          <strong>${review.name}</strong>
          <span>${review.label}</span>
        </div>
      </article>`;
    }).join("");
  }

  /* ---- 10. Prefill Contact Form on "Enquire Now" / "Book Repair Enquiry" ---- */
  function scrollAndPrefillEnquiry(type, itemText) {
    const contactSection = document.getElementById("contact");
    const select = document.getElementById("enquiryType");
    const message = document.getElementById("message");
    if (select && type) select.value = type;
    if (message && itemText) {
      message.value = `Hi ${CFG.storeName}, I would like to enquire about: ${itemText}.`;
    }
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const nameInput = document.getElementById("fullName");
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 650);
    }
  }

  function initEnquiryPrefills() {
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(".js-prefill-enquiry");
      if (trigger) {
        scrollAndPrefillEnquiry(trigger.dataset.type, trigger.dataset.item);
      }
    });

    const repairBtn = document.getElementById("repairEnquiryBtn");
    if (repairBtn) {
      repairBtn.addEventListener("click", () => {
        scrollAndPrefillEnquiry("Phone Repair", "Smartphone repair / diagnostic check-up");
      });
    }
  }

  /* ---- 11. Star Rating Component & Formspree Submission ---- */
  function initContactForm() {
    const form = document.getElementById("enquiryForm");
    const starBtns = document.querySelectorAll(".star-btn");
    const ratingInput = document.getElementById("experienceRating");
    const ratingText = document.getElementById("ratingText");
    const statusBox = document.getElementById("formStatus");
    const submitBtn = document.getElementById("submitEnquiryBtn");

    const ratingLabels = {
      1: "Poor",
      2: "Fair",
      3: "Good",
      4: "Very Good",
      5: "Excellent"
    };

    let selectedRating = 0;

    function paintStars(count, cls) {
      starBtns.forEach((btn) => {
        const val = Number(btn.dataset.value);
        btn.classList.toggle(cls, val <= count);
      });
    }

    starBtns.forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        paintStars(Number(btn.dataset.value), "hover");
      });
      btn.addEventListener("mouseleave", () => {
        paintStars(0, "hover");
      });
      btn.addEventListener("click", () => {
        selectedRating = Number(btn.dataset.value);
        ratingInput.value = String(selectedRating);
        paintStars(selectedRating, "active");
        if (ratingText) ratingText.textContent = `${selectedRating}/5 — ${ratingLabels[selectedRating]}`;
      });
    });

    if (!form) return;

    function showStatus(type, msg) {
      if (!statusBox) return;
      statusBox.className = `form-status ${type}`;
      statusBox.textContent = msg;
      statusBox.hidden = false;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = form.fullName.value.trim();
      const phone = form.phoneNumber.value.trim();
      const type = form.enquiryType.value;
      const msg = form.message.value.trim();

      if (!name || !phone || !type || !msg) {
        showStatus("error", "Please fill in all required fields before submitting.");
        return;
      }

      const endpoint = (CFG.formspreeEndpoint || "").trim();
      const isPlaceholder = !endpoint || endpoint.includes("YOUR_FORM_ID");

      if (isPlaceholder) {
        showStatus(
          "info",
          "Form validation passed! Note: No Formspree endpoint is configured yet, so this enquiry was NOT stored or sent. Replace YOUR_FORM_ID in js/config.js to enable live submissions, or use WhatsApp for instant contact."
        );
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "SENDING...";

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: name,
            phoneNumber: phone,
            enquiryType: type,
            message: msg,
            experienceRating: selectedRating || "Not provided",
            store: CFG.storeName
          })
        });

        if (res.ok) {
          showStatus("success", "Thank you! Your enquiry has been sent successfully. Our team will get back to you soon.");
          form.reset();
          selectedRating = 0;
          ratingInput.value = "";
          paintStars(0, "active");
          if (ratingText) ratingText.textContent = "Select rating";
        } else {
          showStatus("error", "Could not submit your enquiry right now. Please try again or reach us on WhatsApp.");
        }
      } catch (err) {
        showStatus("error", "Network error while sending enquiry. Please check your connection or message us on WhatsApp.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "SUBMIT ENQUIRY";
      }
    });
  }

  /* ---- 12. Sticky Header, Scroll Spy & Mobile Drawer ---- */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const menuBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileNavDrawer");
    const backdrop = document.getElementById("mobileNavBackdrop");
    const closeBtn = document.getElementById("drawerCloseBtn");

    function toggleDrawer(open) {
      if (!drawer || !backdrop || !menuBtn) return;
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      menuBtn.setAttribute("aria-expanded", String(open));
      backdrop.hidden = !open;
      document.body.classList.toggle("drawer-open", open);
    }

    if (menuBtn) menuBtn.addEventListener("click", () => toggleDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => toggleDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => toggleDrawer(false));

    document.querySelectorAll(".mobile-nav-link, .mobile-drawer-cta").forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggleDrawer(false);
    });

    // Sticky scroll background
    window.addEventListener(
      "scroll",
      () => {
        if (header) header.classList.toggle("scrolled", window.scrollY > 24);
      },
      { passive: true }
    );

    // Scroll spy for active nav indicators
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-desktop .nav-link, .mobile-nav-link");

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ---- 13. Lightweight Intersection Observer Scroll Reveal ---- */
  function initScrollReveal() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = document.querySelectorAll(".reveal");

    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ---- Boot Sequence ---- */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfig();
    renderOffers();
    renderSmartphones("All");
    renderPreOwned();
    renderRepairs();
    renderAccessories();
    renderWhyChooseUs();
    renderReviews();

    // Attach fallback handler to all static images too
    document.querySelectorAll("img").forEach(attachImageFallback);

    initBrandFilters();
    initEnquiryPrefills();
    initContactForm();
    initNavigation();
    initScrollReveal();
  });
})();
