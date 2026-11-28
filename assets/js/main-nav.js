(function () {
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"></path><path d="M5 9.5V21h14V9.5"></path><path d="M9 21v-6h6v6"></path>',
    about: '<circle cx="12" cy="12" r="9"></circle><path d="M12 10v6"></path><path d="M12 7h.01"></path>',
    journey: '<path d="M4 19c4-8 8-8 16-14"></path><circle cx="5" cy="18" r="2"></circle><circle cx="19" cy="5" r="2"></circle>',
    schools: '<path d="m3 10 9-6 9 6-9 6-9-6Z"></path><path d="M7 13v4c3 2 5 2 10 0v-4"></path>',
    initiatives: '<path d="M12 3v18"></path><path d="M5 7h14"></path><path d="M5 17h14"></path><path d="M7 3 5 7l2 4-2 6 2 3"></path><path d="m17 3 2 4-2 4 2 6-2 3"></path>',
    portal: '<rect x="4" y="4" width="16" height="16" rx="2"></rect><path d="M8 8h8M8 12h8M8 16h5"></path>',
    login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><path d="m10 17 5-5-5-5"></path><path d="M15 12H3"></path>'
  };

  function icon(name) {
    return `<svg class="main-nav-icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
  }

  function iconForLabel(label) {
    const value = String(label || "").trim().toLowerCase();
    if (value.includes("about")) return "about";
    if (value.includes("journey")) return "journey";
    if (value.includes("school")) return value.includes("portal") ? "portal" : "schools";
    if (value.includes("student")) return "portal";
    if (value.includes("initiative")) return "initiatives";
    if (value.includes("login") || value.includes("sign in")) return "login";
    if (value.includes("home") || value.includes("public website")) return "home";
    return null;
  }

  function decorateExistingNavigation() {
    const links = document.querySelectorAll(".navbar .nav-links a, .navbar .nav-links button, .school-page > header .nav-menu a");
    links.forEach((link) => {
      if (link.querySelector("svg, .main-nav-icon")) return;
      const name = iconForLabel(link.textContent);
      if (name) link.insertAdjacentHTML("afterbegin", icon(name));
    });
  }

  function addExistingIconStyles() {
    const style = document.createElement("style");
    style.textContent = `
      .navbar .main-nav-icon,
      .school-page > header .main-nav-icon {
        display: inline-block;
        width: 15px;
        height: 15px;
        margin-right: 5px;
        vertical-align: -3px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .navbar .nav-links,
      .school-page > header .nav-menu {
        gap: 28px !important;
      }
      .navbar .nav-links a,
      .navbar .nav-links button,
      .school-page > header .nav-menu a {
        display: inline-flex;
        align-items: center;
        gap: 12px;
      }
    `;
    document.head.appendChild(style);
  }

  if (document.querySelector(".navbar, .school-page > header nav")) {
    addExistingIconStyles();
    decorateExistingNavigation();
    return;
  }

  const scriptSource = document.currentScript ? document.currentScript.getAttribute("src") || "" : "";
  const rootPrefix = scriptSource.includes("../../") ? "../../" : scriptSource.startsWith("../") ? "../" : "";
  const nav = document.createElement("nav");
  nav.className = "main-site-nav screen-only";
  nav.setAttribute("aria-label", "Main navigation");
  nav.innerHTML = `
    <a class="main-site-nav__brand" href="${rootPrefix}index.html">
      <img src="${rootPrefix}assets/images/Prayas/logo.jpg" alt="Prayas Logo">
      <span>Prayas Adhyayan Chakra</span>
    </a>
    <div class="main-site-nav__links">
      <a href="${rootPrefix}index.html#about-us">${icon("about")}About</a>
      <a href="${rootPrefix}index.html#journey">${icon("journey")}Journey</a>
      <a href="${rootPrefix}index.html#schools">${icon("schools")}Schools</a>
      <a href="${rootPrefix}index.html#initiatives">${icon("initiatives")}Initiatives</a>
      <a href="${rootPrefix}pages/school/school.html">${icon("portal")}School Portal</a>
      <a class="main-site-nav__login" href="${rootPrefix}pages/admin.html#admin-login">${icon("login")}Login</a>
    </div>
  `;

  const style = document.createElement("style");
  style.textContent = `
    .main-site-nav {
      position: sticky;
      top: 0;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 48px;
      min-height: 68px;
      padding: 10px clamp(16px, 4vw, 48px);
      background: linear-gradient(120deg, rgba(55, 5, 12, 0.96), rgba(151, 20, 44, 0.94) 55%, rgba(236, 72, 153, 0.82));
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
      color: #fff;
      box-shadow: 0 14px 30px rgba(54, 3, 16, 0.24);
      backdrop-filter: blur(16px);
      font-family: Arial, sans-serif;
    }
    .main-site-nav::before {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
      opacity: 0.7;
    }
    .main-site-nav__brand,
    .main-site-nav__links a {
      color: #fff;
      text-decoration: none;
    }
    .main-site-nav__brand {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      gap: 9px;
      font-size: 16px;
      font-weight: 800;
      white-space: nowrap;
    }
    .main-site-nav__brand img {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      object-fit: cover;
    }
    .main-site-nav__links {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 18px;
    }
    .main-site-nav__links a {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 16px;
      padding: 8px 10px;
      border: 1px solid transparent;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 700;
    }
    .main-site-nav__links a::after {
      content: "";
      position: absolute;
      left: 12px;
      right: 12px;
      bottom: 3px;
      height: 2px;
      border-radius: 99px;
      background: #fbcfe8;
      transform: scaleX(0);
      transition: transform 180ms ease;
    }
    .main-site-nav__links a:hover,
    .main-site-nav__links a:focus-visible {
      border-color: rgba(255, 255, 255, 0.22);
      background: rgba(255, 255, 255, 0.14);
      transform: translateY(-1px);
    }
    .main-site-nav__links a:hover::after,
    .main-site-nav__links a:focus-visible::after {
      transform: scaleX(1);
    }
    .main-site-nav__login {
      border-color: rgba(255, 255, 255, 0.45) !important;
      background: rgba(255, 255, 255, 0.12);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14);
    }
    .main-nav-icon {
      width: 15px;
      height: 15px;
      flex: 0 0 15px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .navbar .main-nav-icon,
    .school-page > header .main-nav-icon {
      width: 15px;
      height: 15px;
      margin-right: 5px;
      vertical-align: -3px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .navbar .nav-links,
    .school-page > header .nav-menu {
      gap: 48px;
    }
    .navbar .nav-links a,
    .navbar .nav-links button,
    .school-page > header .nav-menu a {
      gap: 16px;
    }
    .navbar .main-nav-icon,
    .school-page > header .main-nav-icon {
      margin-right: 0;
    }
    @media (max-width: 760px) {
      .main-site-nav { align-items: flex-start; flex-direction: column; gap: 6px; }
      .main-site-nav__links { justify-content: flex-start; gap: 8px; }
      .main-site-nav__links a { padding: 6px 7px; font-size: 12px; }
    }
    @media print { .main-site-nav { display: none !important; } }
  `;
  document.head.appendChild(style);
  document.body.insertBefore(nav, document.body.firstChild);
})();
