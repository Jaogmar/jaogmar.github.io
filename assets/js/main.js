(function () {
  const D = window.PORTFOLIO;
  const $ = (s) => document.querySelector(s);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n, len) => String(n).padStart(len, "0");

  // Ícones simples (stroke) para as thumbs dos projetos
  const ICONS = {
    pos: '<rect x="-34" y="-26" width="68" height="44" rx="6"/><path d="M-14 30h28M0 18v12"/><path d="M-22 -10h20M-22 2h32"/>',
    card: '<rect x="-36" y="-22" width="72" height="44" rx="7"/><path d="M-36 -8h72M-24 10h16"/>',
    sync: '<path d="M-26 -6a28 28 0 0 1 50 -10M26 6a28 28 0 0 1 -50 10"/><path d="M24 -30v14h-14M-24 30v-14h14"/>',
    data: '<ellipse cx="0" cy="-20" rx="30" ry="10"/><path d="M-30 -20v40c0 6 13 10 30 10s30-4 30-10v-40M-30 0c0 6 13 10 30 10s30-4 30-10"/>',
    bot: '<rect x="-28" y="-18" width="56" height="42" rx="10"/><circle cx="-11" cy="2" r="5"/><circle cx="11" cy="2" r="5"/><path d="M0 -18v-12M-6 -32h12M-10 16h20"/>',
    flow: '<rect x="-38" y="-28" width="26" height="18" rx="4"/><rect x="12" y="-28" width="26" height="18" rx="4"/><rect x="-13" y="12" width="26" height="18" rx="4"/><path d="M-12 -19h24M-25 -10v31h12M25 -10v31h-12"/>',
  };

  // Idioma: escolha salva > idioma do navegador (pt* = português, resto = inglês)
  const LANGS = ["pt", "en"];
  const storage = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
  };
  function detectLang() {
    const saved = storage.get("lang");
    if (LANGS.includes(saved)) return saved;
    const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    return String(prefs[0]).toLowerCase().startsWith("pt") ? "pt" : "en";
  }
  let lang = detectLang();
  let ui = D.ui[lang];
  // Resolve valores traduzidos: { pt, en } -> texto do idioma atual
  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.pt : v);
  const tags = (list) => `<ul class="tags">${list.map((x) => `<li>${esc(t(x))}</li>`).join("")}</ul>`;

  function thumb(p, i) {
    const h = p.hue ?? 260;
    const id = `g${i}`;
    return `
      <svg viewBox="0 0 400 225" role="img" aria-label="${esc(ui.projectIllustration)} ${esc(t(p.title))}" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="${id}" cx="30%" cy="20%" r="90%">
            <stop offset="0" stop-color="hsl(${h} 80% 55% / .55)"/>
            <stop offset=".55" stop-color="hsl(${h + 30} 70% 35% / .25)"/>
            <stop offset="1" stop-color="hsl(${h} 30% 8% / 0)"/>
          </radialGradient>
          <pattern id="${id}p" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="hsl(${h} 40% 70% / .07)"/>
          </pattern>
        </defs>
        <rect width="400" height="225" fill="#111118"/>
        <rect width="400" height="225" fill="url(#${id}p)"/>
        <rect width="400" height="225" fill="url(#${id})"/>
        <g transform="translate(200 112) scale(1.35)" fill="none" stroke="hsl(${h} 90% 82%)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          ${ICONS[p.icon] || ICONS.flow}
        </g>
      </svg>`;
  }

  function applyUi() {
    document.documentElement.lang = ui.htmlLang;
    document.title = ui.title;
    $("#meta-description").setAttribute("content", ui.metaDescription);
    $("#og-description").setAttribute("content", ui.ogDescription);
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = ui[el.dataset.i18n]));
    document.querySelectorAll("[data-i18n-html]").forEach((el) => (el.innerHTML = ui[el.dataset.i18nHtml]));
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const [attr, key] = el.dataset.i18nAttr.split(":");
      el.setAttribute(attr, ui[key]);
    });
    const other = lang === "pt" ? "en" : "pt";
    const btn = $("#lang-toggle");
    btn.textContent = other.toUpperCase();
    btn.lang = D.ui[other].htmlLang;
    btn.setAttribute("aria-label", ui.langToggle);
  }

  function render() {
    applyUi();

    // Empresas
    $("#companies").innerHTML = D.companies.map((c) => `<li>${esc(c)}</li>`).join("");

    // Especialidades
    $("#services-count").textContent = `(${D.services.length})`;
    $("#services").innerHTML = D.services
      .map(
        (s, i) => `
        <article class="service reveal">
          <span class="num">(${pad(i + 1, 3)})</span>
          <h3>${esc(t(s.title))}</h3>
          <p>${esc(t(s.text))}</p>
          ${tags(s.tags)}
        </article>`
      )
      .join("");

    // Projetos
    $("#projects").innerHTML = D.projects
      .map(
        (p, i) => `
        <article class="project reveal">
          <div class="project__thumb">${thumb(p, i)}</div>
          <div class="project__body">
            <div class="project__meta"><span>${esc(t(p.category))}</span><span class="num">${pad(i + 1, 2)}</span></div>
            <h3>${esc(t(p.title))}</h3>
            <p class="project__company">${esc(p.company)}</p>
            <p>${esc(t(p.description))}</p>
            ${tags(p.tags)}
          </div>
        </article>`
      )
      .join("");

    // Experiência
    $("#timeline").innerHTML = D.experience
      .map(
        (e, i) => `
        <li class="tl reveal">
          <span class="num">${pad(i + 1, 2)}</span>
          <div class="tl__main">
            <h3>${esc(t(e.role))} <span class="tl__at">@ ${esc(e.company)}</span></h3>
            ${e.text ? `<p>${esc(t(e.text))}</p>` : ""}
          </div>
          <div class="tl__side mono">
            <span>${esc(t(e.period))}</span>
            <span class="muted">${esc(t(e.place))}</span>
          </div>
        </li>`
      )
      .join("");

    // Stack + números
    $("#stack-groups").innerHTML = D.stack
      .map((g) => `<div class="stack__group reveal"><h3 class="mono">${esc(t(g.group))}</h3>${tags(g.items)}</div>`)
      .join("");
    $("#stats").innerHTML = D.stats
      .map((s) => `<div class="stat reveal"><strong>${esc(s.value)}</strong><span>${esc(t(s.label))}</span></div>`)
      .join("");

    // Formação
    $("#education").innerHTML = D.education
      .map((e) => `<li><strong>${esc(t(e.course))}</strong><span class="mono muted">${esc(e.school)} · ${esc(t(e.period))}</span></li>`)
      .join("");

    // Avatar
    if (D.profile.avatar) {
      $("#avatar").innerHTML = `<img src="${esc(D.profile.avatar)}" alt="${esc(ui.photoOf)} ${esc(D.profile.name)}" />`;
    }

    // E-mail
    ["#email-btn", "#email-link"].forEach((s) => ($(s).href = `mailto:${D.profile.email}`));

    // Ano
    $("#year").textContent = new Date().getFullYear();
  }

  // Header ao rolar
  const header = $("#header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Menu mobile
  const toggle = $("#menu-toggle");
  const nav = $("#nav");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? ui.menuClose : ui.menuOpen);
  };
  toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  // Scroll reveal (roda de novo a cada render, pois o conteúdo é recriado)
  const noAnim = !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const io = noAnim
    ? null
    : new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-visible");
              io.unobserve(en.target);
            }
          }),
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
  function reveal(showAll) {
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
      if (noAnim || showAll) el.classList.add("is-visible");
      else io.observe(el);
    });
  }

  render();
  reveal(false);

  // Troca manual de idioma
  $("#lang-toggle").addEventListener("click", () => {
    lang = lang === "pt" ? "en" : "pt";
    ui = D.ui[lang];
    storage.set("lang", lang);
    if (io) io.disconnect();
    render();
    setMenu(document.body.classList.contains("menu-open"));
    reveal(true);
  });
})();
