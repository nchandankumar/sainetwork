/* =========================================================
   SAI NETWORK — Global site configuration
   Single source of truth. Edit values here to update
   the entire website (nav, contact info, integrations).
   ========================================================= */

window.SAI = window.SAI || {};

window.SAI.config = {
  brand: {
    name: "SAI NETWORK",
    tagline: "Ultra Fast Fiber Internet",
    legalName: "SAI NETWORK Broadband Services",
    established: "2014",
    logoInitials: "SN"
  },

  contact: {
    phonePrimary: "+91 98765 43210",
    phonePrimaryHref: "tel:+919876543210",
    phoneSecondary: "+91 91234 56789",
    phoneSecondaryHref: "tel:+919123456789",
    email: "support@sainetwork.in",
    emailHref: "mailto:support@sainetwork.in",
    whatsappNumber: "919876543210", // digits only, country code + number
    address: {
      line1: "SAI NETWORK Hub, 2nd Floor",
      line2: "MG Road, Sector 14",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560001",
      country: "India"
    },
    hours: "Mon – Sun · 8:00 AM – 10:00 PM"
  },

  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    twitter: "https://twitter.com/",
    linkedin: "https://linkedin.com/",
    youtube: "https://youtube.com/"
  },

  // Placeholder — replace in Step 7 (Contact page + EmailJS wiring)
  emailjs: {
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
    serviceId: "YOUR_EMAILJS_SERVICE_ID",
    templateId: "YOUR_EMAILJS_TEMPLATE_ID"
  },

  nav: [
    { label: "Home",     href: "index.html" },
    { label: "About",    href: "about.html" },
    { label: "Services", href: "services.html" },
    { label: "Plans",    href: "plans.html" },
    { label: "Coverage", href: "coverage.html" },
    { label: "Support",  href: "support.html" },
    { label: "Contact",  href: "contact.html" }
  ]
};

/* Convenience helpers reused across pages */
window.SAI.helpers = {
  whatsappUrl(message) {
    const num = window.SAI.config.contact.whatsappNumber;
    const encoded = encodeURIComponent(message || "Hello SAI NETWORK, I would like to know more about your broadband plans.");
    return `https://wa.me/${num}?text=${encoded}`;
  },
  telUrl() {
    return window.SAI.config.contact.phonePrimaryHref;
  }
};
