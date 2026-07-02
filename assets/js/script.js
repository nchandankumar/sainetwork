/* =========================================================
   SAI NETWORK — Global site behavior
   Loaded on every page (after assets/data/site.js).
   Modules:
     · buildHeader   — injects nav + mobile drawer
     · buildFooter   — injects footer with dynamic year
     · buildFloaters — WhatsApp / Call / Back-to-top
     · scrollReveal  — Intersection Observer animations
     · headerScroll  — glass background on scroll
     · mobileMenu    — open/close drawer + trap outside clicks
     · activeLink    — highlight current nav item
   ========================================================= */

(function () {
  "use strict";

  const cfg = (window.SAI && window.SAI.config) || {};
  const helpers = (window.SAI && window.SAI.helpers) || {};

  /* ---------- Icon library (inline SVG strings) ---------- */
  const ICON = {
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="7"  x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.031-.966-.273-.099-.472-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.005a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.884 9.884zM20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.892c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652a11.882 11.882 0 0 0 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896 0-3.18-1.24-6.165-3.495-8.411z"/></svg>`,
    arrowUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.5-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    twitter: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2H21.5l-7.5 8.57L23 22h-6.828l-4.79-6.26L5.9 22H2.64l8.02-9.17L2 2h6.996l4.33 5.72L18.244 2zm-1.194 18h1.83L7.05 4H5.086L17.05 20z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.91 1.65-1.85 3.4-1.85 3.63 0 4.3 2.39 4.3 5.5v6.24zM5.34 7.44a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.11 20.45H3.56V9h3.55v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.13-2.14C19.47 3.5 12 3.5 12 3.5s-7.47 0-9.37.55A3.02 3.02 0 0 0 .5 6.19 31.7 31.7 0 0 0 0 12a31.7 31.7 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.13 2.14c1.9.55 9.37.55 9.37.55s7.47 0 9.37-.55a3.02 3.02 0 0 0 2.13-2.14A31.7 31.7 0 0 0 24 12a31.7 31.7 0 0 0-.5-5.81zM9.75 15.5v-7l6.5 3.5-6.5 3.5z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    location: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`
  };
  window.SAI.icons = ICON;

  /* ---------- Utilities ---------- */
  const $ = (sel, scope = document) => scope.querySelector(sel);
  const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

  function currentPageFile() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path === "" ? "index.html" : path;
  }

  /* ---------- HEADER ---------- */
  function buildHeader() {
    if (document.querySelector(".site-header")) return; // don't double-inject
    const mount = document.getElementById("site-header") || document.body;

    const links = (cfg.nav || [])
      .map(item => `<li><a href="${item.href}">${item.label}</a></li>`)
      .join("");

    const drawerLinks = (cfg.nav || [])
      .map(item => `<li><a href="${item.href}">${item.label}</a></li>`)
      .join("");

    const html = `
      <header class="site-header" role="banner">
        <div class="container nav-wrap">
          <a href="index.html" class="brand" aria-label="${cfg.brand.name} — home">
            <span class="brand-mark">${cfg.brand.logoInitials}</span>
            <span class="brand-name">SAI <span class="accent">NETWORK</span></span>
          </a>

          <nav class="hide-mobile" aria-label="Primary">
            <ul class="nav-list">${links}</ul>
          </nav>

          <div class="nav-cta">
            <a href="${helpers.telUrl()}" class="btn btn-ghost btn-sm desktop-only" aria-label="Call ${cfg.contact.phonePrimary}">
              ${ICON.phone}<span>Call</span>
            </a>
            <a href="contact.html" class="btn btn-primary btn-sm desktop-only">
              Get Connection ${ICON.arrowRight}
            </a>
            <button class="menu-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-drawer">
              ${ICON.menu}
            </button>
          </div>
        </div>

        <div class="mobile-drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div class="container">
            <ul class="nav-list">${drawerLinks}</ul>
            <div class="drawer-cta">
              <a href="${helpers.telUrl()}" class="btn btn-ghost btn-block">${ICON.phone} Call ${cfg.contact.phonePrimary}</a>
              <a href="${helpers.whatsappUrl('Hello SAI NETWORK, I would like a new broadband connection.')}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-block">${ICON.whatsapp} WhatsApp Us</a>
              <a href="contact.html" class="btn btn-primary btn-block">Get New Connection ${ICON.arrowRight}</a>
            </div>
          </div>
        </div>
      </header>
      <div class="header-spacer" aria-hidden="true"></div>
    `;

    if (mount === document.body) {
      const wrap = document.createElement("div");
      wrap.innerHTML = html;
      document.body.insertBefore(wrap.firstElementChild, document.body.firstChild);
      // spacer:
      const spacer = document.createElement("div");
      spacer.className = "header-spacer";
      spacer.setAttribute("aria-hidden", "true");
      // Insert spacer right after the newly-inserted header
      const header = document.body.querySelector(".site-header");
      header && header.insertAdjacentElement("afterend", spacer);
    } else {
      mount.innerHTML = html;
    }

    wireHeader();
  }

  function wireHeader() {
    const header = $(".site-header");
    const menuBtn = $("#menu-btn");
    const drawer = $("#mobile-drawer");

    // Scroll glass effect
    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Mobile menu
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.innerHTML = open ? ICON.close : ICON.menu;
        menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        document.body.style.overflow = open ? "hidden" : "";
      });
      drawer.addEventListener("click", (e) => {
        if (e.target.closest("a")) {
          drawer.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.innerHTML = ICON.menu;
          document.body.style.overflow = "";
        }
      });
    }

    // Active link
    const page = currentPageFile();
    $$(".site-header .nav-list a").forEach(a => {
      const href = a.getAttribute("href");
      if (href === page) a.classList.add("is-active");
    });
  }

  /* ---------- FOOTER ---------- */
  function buildFooter() {
    if (document.querySelector(".site-footer")) return;
    const mount = document.getElementById("site-footer") || document.body;

    const year = new Date().getFullYear();
    const c = cfg.contact;
    const s = cfg.social || {};

    const html = `
      <footer class="site-footer" role="contentinfo">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col footer-brand">
              <a href="index.html" class="brand" aria-label="${cfg.brand.name} home">
                <span class="brand-mark">${cfg.brand.logoInitials}</span>
                <span class="brand-name">SAI <span class="accent">NETWORK</span></span>
              </a>
              <p class="mt-3">
                Delivering ultra-fast fiber internet, enterprise networking and
                round-the-clock support to homes and businesses since ${cfg.brand.established}.
              </p>
              <div class="footer-social" aria-label="Social links">
                <a href="${s.facebook}"  target="_blank" rel="noopener" aria-label="Facebook">${ICON.facebook}</a>
                <a href="${s.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.instagram}</a>
                <a href="${s.twitter}"   target="_blank" rel="noopener" aria-label="Twitter">${ICON.twitter}</a>
                <a href="${s.linkedin}"  target="_blank" rel="noopener" aria-label="LinkedIn">${ICON.linkedin}</a>
                <a href="${s.youtube}"   target="_blank" rel="noopener" aria-label="YouTube">${ICON.youtube}</a>
              </div>
            </div>

            <div class="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="about.html">About Us</a></li>
                <li><a href="services.html">Services</a></li>
                <li><a href="plans.html">Plans</a></li>
                <li><a href="coverage.html">Coverage Area</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Support</h4>
              <ul>
                <li><a href="support.html">Help Center</a></li>
                <li><a href="contact.html">Raise a Ticket</a></li>
                <li><a href="privacy.html">Privacy Policy</a></li>
                <li><a href="terms.html">Terms &amp; Conditions</a></li>
                <li><a href="${helpers.whatsappUrl('Hello SAI NETWORK, I need support.')}" target="_blank" rel="noopener">WhatsApp Support</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Reach Us</h4>
              <ul>
                <li><a href="${c.phonePrimaryHref}">${c.phonePrimary}</a></li>
                <li><a href="${c.phoneSecondaryHref}">${c.phoneSecondary}</a></li>
                <li><a href="${c.emailHref}">${c.email}</a></li>
                <li style="color: var(--c-text-muted); font-size: 0.92rem;">
                  ${c.address.line1},<br>
                  ${c.address.line2},<br>
                  ${c.address.city} ${c.address.pincode}
                </li>
                <li style="color: var(--c-text-dim); font-size: 0.85rem;">${c.hours}</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${year} ${cfg.brand.legalName}. All rights reserved.</span>
            <span><a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a> · <a href="support.html">Support</a></span>
          </div>
        </div>
      </footer>
    `;

    if (mount === document.body) {
      const wrap = document.createElement("div");
      wrap.innerHTML = html;
      document.body.appendChild(wrap.firstElementChild);
    } else {
      mount.innerHTML = html;
    }
  }

  /* ---------- FLOATING BUTTONS ---------- */
  function buildFloaters() {
    if (document.querySelector(".floaters")) return;
    const container = document.createElement("div");
    container.className = "floaters";
    container.innerHTML = `
      <a href="${helpers.whatsappUrl('Hello SAI NETWORK, I would like to know more about your broadband plans.')}"
         target="_blank" rel="noopener" class="floater floater-whatsapp"
         aria-label="Chat with us on WhatsApp">${ICON.whatsapp}</a>
      <a href="${helpers.telUrl()}" class="floater floater-call"
         aria-label="Call ${cfg.contact.phonePrimary}">${ICON.phone}</a>
      <button class="floater floater-top" id="back-to-top" aria-label="Back to top">${ICON.arrowUp}</button>
    `;
    document.body.appendChild(container);

    const topBtn = document.getElementById("back-to-top");
    const showAfter = 400;
    const onScroll = () => {
      topBtn.classList.toggle("is-visible", window.scrollY > showAfter);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- SCROLL REVEAL ---------- */
  function scrollReveal() {
    const items = $$("[data-reveal]");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(el => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    items.forEach(el => io.observe(el));
  }

  /* ---------- Smooth in-page scroll for hash links ---------- */
  function wireHashScroll() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    });
  }

  /* ---------- BOOT ---------- */
  function boot() {
    buildHeader();
    buildFooter();
    buildFloaters();
    scrollReveal();
    wireHashScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* ---------- LEAD SUBMISSION (shared across all forms) ----------
     Any page can call SAI.submitLead(form, options) with a <form> element.
     Behavior:
       1. Collect fields (name, phone, email, area, plan, message, address).
       2. If EmailJS is loaded AND keys are configured, send an email to admin.
       3. Open WhatsApp with a prefilled message (opens in a new tab).
       4. Show success/error status inside the form's .form-status element.
     Full EmailJS wiring is added in Step 7 (Contact page). Until then, the
     function still sends the WhatsApp message so the lead is not lost.
  ------------------------------------------------------------------ */
  async function submitLead(form, opts) {
    opts = opts || {};
    const status = form.querySelector(".form-status");
    const submitBtn = form.querySelector('button[type="submit"]');
    const setStatus = (msg, kind) => {
      if (!status) return;
      status.className = "form-status " + (kind ? "is-" + kind : "");
      status.textContent = msg;
    };

    // Collect
    const data = {
      name:    (form.elements.name    && form.elements.name.value    || "").trim(),
      phone:   (form.elements.phone   && form.elements.phone.value   || "").trim(),
      email:   (form.elements.email   && form.elements.email.value   || "").trim(),
      address: (form.elements.address && form.elements.address.value || "").trim(),
      area:    (form.elements.area    && form.elements.area.value    || "").trim(),
      plan:    (form.elements.plan    && form.elements.plan.value    || "").trim(),
      message: (form.elements.message && form.elements.message.value || "").trim(),
      time:    new Date().toLocaleString()
    };

    // Validate required
    if (!data.name || !data.phone) {
      setStatus("Please enter your name and phone number.", "error");
      return false;
    }
    const phoneOk = /^[0-9+\-\s()]{7,}$/.test(data.phone);
    if (!phoneOk) {
      setStatus("Please enter a valid phone number.", "error");
      return false;
    }

    // Lock UI
    if (submitBtn) { submitBtn.disabled = true; submitBtn.dataset.label = submitBtn.textContent; submitBtn.textContent = "Sending..."; }
    setStatus("Sending your request…", "info");

    // Email (EmailJS — active once keys are set in assets/data/site.js)
    let emailOk = null; // null = not attempted, true/false = attempted
    try {
      const ej = (window.SAI.config && window.SAI.config.emailjs) || {};
      const hasKeys = window.emailjs
        && ej.publicKey && !ej.publicKey.startsWith("YOUR_")
        && ej.serviceId && !ej.serviceId.startsWith("YOUR_")
        && ej.templateId && !ej.templateId.startsWith("YOUR_");
      if (hasKeys) {
        await window.emailjs.send(ej.serviceId, ej.templateId, {
          customer_name: data.name,
          phone:         data.phone,
          email:         data.email || "N/A",
          address:       data.address || "N/A",
          area:          data.area || "N/A",
          plan:          data.plan || "Not selected",
          message:       data.message || "N/A",
          timestamp:     data.time
        }, ej.publicKey);
        emailOk = true;
      }
    } catch (err) {
      emailOk = false;
      console.warn("EmailJS send failed", err);
    }

    // WhatsApp — always fire (this is the guaranteed lead capture)
    const wa = window.SAI.helpers.whatsappUrl(
      `Hello SAI NETWORK,\n\nI would like a new broadband connection.\n\n` +
      `Name: ${data.name}\n` +
      `Phone: ${data.phone}\n` +
      (data.email   ? `Email: ${data.email}\n` : "") +
      (data.area    ? `Area: ${data.area}\n` : "") +
      (data.address ? `Address: ${data.address}\n` : "") +
      (data.plan    ? `Selected Plan: ${data.plan}\n` : "") +
      (data.message ? `Message: ${data.message}\n` : "") +
      `\nPlease contact me.`
    );
    // Open WhatsApp in a new tab (deferred so success message shows first)
    setTimeout(() => window.open(wa, "_blank", "noopener"), 250);

    // Success message
    let ok = "Thanks " + data.name.split(" ")[0] + "! We've received your request.";
    if (emailOk === true) ok += " Our team has been notified.";
    ok += " Opening WhatsApp now…";
    setStatus(ok, "success");

    // Reset form after brief pause so user sees confirmation
    setTimeout(() => {
      if (typeof opts.onSuccess === "function") opts.onSuccess(data);
      form.reset();
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitBtn.dataset.label; }
    }, 1200);

    return true;
  }

  /* Expose for page-level scripts */
  window.SAI.buildHeader = buildHeader;
  window.SAI.buildFooter = buildFooter;
  window.SAI.buildFloaters = buildFloaters;
  window.SAI.scrollReveal = scrollReveal;
  window.SAI.submitLead = submitLead;
  window.SAI.$ = $;
  window.SAI.$$ = $$;
})();
