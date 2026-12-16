/**
 * Shared layout components (Header & Footer) and site-wide config.
 * Edit PROFILE_CONFIG here to update name, email, and social links across every page at once.
 */

window.PORTFOLIO_CONFIG = {
  brandName: "GERALD SALUNGA",
  email: "geraldsalungacastro@gmail.com",
  phone: "09944157749",
  location: "Angeles City, Philippines (UTC+8)",
  copyrightYear: "2026",
  socials: {
    linkedin: "https://www.linkedin.com/in/gerald-salunga-399648314",
    github: "https://github.com/gieeex",
    x: "https://x.com/",
    instagram: "https://www.instagram.com/",
  },
  navItems: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "certifications", label: "Certifications", href: "#certifications" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
};

window.SOCIAL_ICONS = {
  linkedin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z"/></svg>`,
  github: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017C2 16.442 4.865 20.18 8.839 21.504C9.339 21.594 9.521 21.287 9.521 21.022C9.521 20.785 9.512 20.155 9.508 19.32C6.726 19.925 6.139 17.98 6.139 17.98C5.684 16.824 5.029 16.517 5.029 16.517C4.121 15.896 5.098 15.908 5.098 15.908C6.102 15.979 6.63 16.939 6.63 16.939C7.521 18.467 8.97 18.025 9.54 17.77C9.631 17.124 9.889 16.683 10.175 16.433C7.955 16.181 5.62 15.323 5.62 11.488C5.62 10.395 6.01 9.502 6.65 8.802C6.547 8.549 6.204 7.532 6.748 6.153C6.748 6.153 7.588 5.884 9.498 7.179C10.296 6.957 11.151 6.846 12.001 6.842C12.851 6.846 13.706 6.957 14.505 7.179C16.414 5.884 17.253 6.153 17.253 6.153C17.798 7.532 17.455 8.549 17.352 8.802C17.993 9.502 18.381 10.395 18.381 11.488C18.381 15.332 16.042 16.178 13.816 16.425C14.175 16.735 14.496 17.347 14.496 18.284C14.496 19.627 14.484 20.709 14.484 21.022C14.484 21.29 14.664 21.6 15.171 21.503C19.141 20.177 22 16.441 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`,
  x: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z"/></svg>`,
  instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
};

(function renderSharedChrome() {
  const config = window.PORTFOLIO_CONFIG;
  const activePage = document.body.dataset.page || "home";
  const resolveHref = (item) => (activePage === "home" ? item.href : `index.html${item.href}`);

  const headerMount = document.getElementById("site-header");
  if (headerMount) {
    const desktopLinks = config.navItems
      .map(
        (item) =>
          `<a class="nav-link${item.id === activePage ? " is-active" : ""}" data-nav="${item.id}" href="${resolveHref(item)}"${
            item.id === activePage ? ' aria-current="page"' : ""
          }>${item.label}</a>`
      )
      .join("");

    const mobileLinks = config.navItems
      .map(
        (item) =>
          `<a class="mobile-nav-link${item.id === activePage ? " is-active" : ""}" data-nav="${item.id}" href="${resolveHref(item)}">
            <span>${item.label}</span>
            <span aria-hidden="true">&rarr;</span>
          </a>`
      )
      .join("");

    headerMount.className = "site-header";
    headerMount.innerHTML = `
      <div class="container header-inner">
        <a class="brand-mark" href="${activePage === "home" ? "#home" : "index.html"}" aria-label="${config.brandName} Home">
          <span class="brand-mark-dot" aria-hidden="true"></span>
          <span>${config.brandName}</span>
        </a>
        <nav class="desktop-nav" aria-label="Primary Navigation">
          ${desktopLinks}
        </nav>
        <button class="menu-toggle" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobile-drawer">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <line x1="3" y1="7" x2="21" y2="7"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="17" x2="21" y2="17"></line>
          </svg>
        </button>
      </div>
      <div id="mobile-drawer" class="mobile-drawer" aria-label="Mobile Navigation">
        ${mobileLinks}
      </div>
    `;
  }

  const footerMount = document.getElementById("site-footer");
  if (footerMount) {
    const quickLinks = config.navItems
      .map((item) => `<a href="${resolveHref(item)}">${item.label}</a>`)
      .join("");

    const socialButtons = Object.entries(config.socials)
      .map(
        ([key, url]) =>
          `<a class="btn-icon" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${key}">
            ${window.SOCIAL_ICONS[key] || ""}
          </a>`
      )
      .join("");

    footerMount.className = "site-footer";
    footerMount.innerHTML = `
      <div class="container footer-grid">
        <div>
          <p class="brand-mark" style="font-size: 1.4rem; margin-bottom: 0.35rem;">
            <span class="brand-mark-dot" aria-hidden="true"></span>
            <span>${config.brandName}</span>
          </p>
          <p class="meta-mono">&copy; ${config.copyrightYear} ${config.brandName} &middot; ${config.location}</p>
        </div>
        <nav class="footer-links" aria-label="Footer Navigation">
          ${quickLinks}
        </nav>
        <div class="social-row">
          ${socialButtons}
        </div>
      </div>
    `;
  }
})();
