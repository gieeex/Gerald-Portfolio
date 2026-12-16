/**
 * Shared interactions: mobile menu drawer, scroll reveal, category filters,
 * project detail modal, copy email button, and validated contact form feedback.
 */

document.addEventListener("DOMContentLoaded", async () => {
  initMobileMenu();
  await loadDistributedSections();
  initScrollSpy();
  initScrollExtras();
  initScrollReveal();
  initCategoryFilter();
  initProjectModal();
  initCopyEmail();
  initContactForm();
});

/**
 * Fetches each dedicated page's main section into index.html mount points
 * so code stays cleanly separated per page while preserving one-page scrolling.
 */
async function loadDistributedSections() {
  const mounts = Array.from(document.querySelectorAll("[data-page-src]"));
  if (!mounts.length) return;

  const parser = new DOMParser();

  await Promise.all(
    mounts.map(async (mount) => {
      const src = mount.dataset.pageSrc;
      try {
        const res = await fetch(src);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const html = await res.text();
        const doc = parser.parseFromString(html, "text/html");
        const section = doc.querySelector("main > section");
        if (section) {
          mount.replaceWith(document.importNode(section, true));
        }
      } catch {
        const id = mount.dataset.sectionId || "";
        mount.innerHTML = `<section id="${id}" class="section page-section"><div class="container"><p class="body-text">Open <a class="link-accent" href="${src}">${src}</a> directly or serve via XAMPP / Live Server to load this section inline.</p></div></section>`;
      }
    })
  );
}

function initMobileMenu() {
  const toggleBtn = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen) => {
    drawer.classList.toggle("is-open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  toggleBtn.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("is-open"));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) {
      setOpen(false);
    }
  });
}

function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

/**
 * Highlights the nav link of the section currently in view and keeps the URL hash in sync.
 */
function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const links = document.querySelectorAll("[data-nav]");
  if (!sections.length || !links.length) return;

  let currentId = "";
  const setActive = (id, syncHash) => {
    if (id === currentId) return;
    currentId = id;
    links.forEach((link) => {
      const isActive = link.dataset.nav === id;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    if (syncHash && history.replaceState) {
      history.replaceState(null, "", id === "home" ? location.pathname : `#${id}`);
    }
  };

  const update = (syncHash = true) => {
    const navOffset = (document.getElementById("site-header")?.offsetHeight || 80) + 120;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
      setActive(sections[sections.length - 1].id, syncHash);
      return;
    }
    let active = sections[0].id;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top - navOffset <= 0) active = section.id;
    });
    setActive(active, syncHash);
  };

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update(true);
        ticking = false;
      });
    },
    { passive: true }
  );
  window.addEventListener("resize", () => update(false));

  const initialHash = window.location.hash.replace(/^#/, "");
  const initialTarget = initialHash ? document.getElementById(initialHash) : null;
  if (initialTarget) {
    setActive(initialHash, false);
    requestAnimationFrame(() => {
      initialTarget.scrollIntoView({ behavior: "auto" });
      update(false);
    });
  } else {
    update(false);
  }
}

/**
 * Scroll progress bar + back-to-top button.
 */
function initScrollExtras() {
  const bar = document.getElementById("scroll-progress-bar");
  const backToTop = document.getElementById("back-to-top");

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (bar) bar.style.width = `${progress}%`;
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.6);
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

function initCategoryFilter() {
  const scopes = document.querySelectorAll("[data-filter-scope]");
  if (scopes.length) {
    scopes.forEach((scope) => bindFilter(scope));
  } else {
    bindFilter(document);
  }
}

function bindFilter(scope) {
  const filterButtons = scope.querySelectorAll("[data-filter]");
  const filterItems = scope.querySelectorAll("[data-category]");
  if (!filterButtons.length || !filterItems.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

      filterItems.forEach((item) => {
        const categories = (item.dataset.category || "").split(/\s+/);
        const show = selected === "all" || categories.includes(selected);
        item.style.display = show ? "" : "none";
        if (show && item.classList.contains("reveal")) {
          item.classList.add("is-visible");
        }
      });
    });
  });
}

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const openers = document.querySelectorAll("[data-project-modal]");
  if (!modal || !openers.length) return;

  const titleEl = modal.querySelector("[data-modal-title]");
  const roleEl = modal.querySelector("[data-modal-role]");
  const yearEl = modal.querySelector("[data-modal-year]");
  const stackEl = modal.querySelector("[data-modal-stack]");
  const summaryEl = modal.querySelector("[data-modal-summary]");
  const closeBtns = modal.querySelectorAll("[data-modal-close]");

  const closeModal = () => {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  openers.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (titleEl) titleEl.textContent = btn.dataset.title || "Project Details";
      if (roleEl) roleEl.textContent = btn.dataset.role || "Developer & Designer";
      if (yearEl) yearEl.textContent = btn.dataset.year || "2026";
      if (stackEl) stackEl.textContent = btn.dataset.stack || "HTML, CSS, JS";
      if (summaryEl) summaryEl.textContent = btn.dataset.summary || "";
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
    });
  });

  closeBtns.forEach((btn) => btn.addEventListener("click", closeModal));
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });
}

function initCopyEmail() {
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.copyEmail || window.PORTFOLIO_CONFIG?.email || "";
      if (!email) return;
      const originalText = btn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = "Email Copied!";
        setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      } catch {
        btn.textContent = email;
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const feedback = form.querySelector(".form-feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = (form.querySelector('[name="name"]')?.value || "").trim();
    const email = (form.querySelector('[name="email"]')?.value || "").trim();
    const subject = (form.querySelector('[name="subject"]')?.value || "").trim();
    const message = (form.querySelector('[name="message"]')?.value || "").trim();

    if (!name || !email || !message) {
      showFeedback(feedback, "Please fill in your name, email, and message before submitting.", true);
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      showFeedback(feedback, "Please enter a valid email address.", true);
      return;
    }

    showFeedback(
      feedback,
      `Thanks, ${name}! Your message "${subject || "Portfolio Inquiry"}" is ready. Connect Formspree/EmailJS or PHP mail later to deliver live submissions.`,
      false
    );
    form.reset();
  });
}

function showFeedback(el, text, isError) {
  if (!el) return;
  el.textContent = text;
  el.classList.remove("is-success", "is-error");
  el.classList.add("is-visible", isError ? "is-error" : "is-success");
}
