(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- interface text, per language ---------- */
  const MAIN = "fr", ALT = "en";
  const T_ = {
    fr: {
      contact: "Contact", all: "Tout", search: "Rechercher un projet ou un tag", searchLabel: "Rechercher des projets",
      sortLabel: "Trier les projets", filterLabel: "Filtrer par catégorie", linksLabel: "Liens du profil",
      sort: { featured: "Mis en avant d'abord", newest: "Plus récents", oldest: "Plus anciens", az: "De A à Z" },
      one: "projet", many: "projets", featured: "Mis en avant", links: "Liens", files: "Fichiers",
      close: "Fermer", closeLabel: "Fermer le projet", empty: "Aucun projet ne correspond à cette recherche.",
      reset: "Afficher tous les projets",
      more: (n) => "Afficher " + n + " projet" + (n > 1 ? "s" : "") + " de plus",
      less: "Masquer les projets secondaires", showImg: (n) => "Afficher l'image " + n, langLabel: "Langue"
    },
    en: {
      contact: "Contact", all: "All", search: "Search projects or tags", searchLabel: "Search projects",
      sortLabel: "Sort projects", filterLabel: "Filter by category", linksLabel: "Profile links",
      sort: { featured: "Featured first", newest: "Newest", oldest: "Oldest", az: "A to Z" },
      one: "project", many: "projects", featured: "Featured", links: "Links", files: "Files",
      close: "Close", closeLabel: "Close project", empty: "No projects match that search.",
      reset: "Show all projects",
      more: (n) => "Show " + n + " more project" + (n > 1 ? "s" : ""),
      less: "Hide extra projects", showImg: (n) => "Show image " + n, langLabel: "Language"
    }
  };

  /* ---------- helpers ---------- */
  const slug = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const hue = (s) => { let h = 0; for (const c of String(s || "")) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  const initial = (t) => (String(t || "?").trim()[0] || "?").toUpperCase();
  const safeUrl = (u) => (/^\s*javascript:/i.test(u) ? "#" : u);

  function inline(s) {
    return s
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>")
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) =>
        '<a href="' + safeUrl(u) + '" target="_blank" rel="noopener">' + t + "</a>");
  }
  // Small Markdown: paragraphs, "- " bullets (even right after a text line), **bold**, *italic*, [text](url)
  function md(text) {
    const out = []; let para = [], list = null;
    const flushP = () => { if (para.length) { out.push("<p>" + inline(para.join("<br>")) + "</p>"); para = []; } };
    const flushL = () => { if (list) { out.push("<ul>" + list.map((i) => "<li>" + inline(i) + "</li>").join("") + "</ul>"); list = null; } };
    esc(text || "").replace(/\r/g, "").split("\n").map((l) => l.trim()).forEach((l) => {
      if (!l) { flushP(); flushL(); return; }
      const m = /^[-•]\s+(.*)$/.exec(l) || /^\*\s+(.*)$/.exec(l);
      if (m) { flushP(); (list = list || []).push(m[1]); } else { flushL(); para.push(l); }
    });
    flushP(); flushL();
    return out.join("");
  }

  let lang = MAIN;
  const T = () => T_[lang];

  // Dates: "2025-05", "2025", "2025-06 to 2025-08", "02/2026 - 08/2026", "2022-" (ongoing) all work
  function fmtOne(d) {
    d = String(d || "").trim();
    if (/^present$/i.test(d)) return lang === "fr" ? "Présent" : "Present";
    const m = /^(\d{4})-(\d{2})$/.exec(d);
    if (!m) return d;
    return new Date(Date.UTC(+m[1], +m[2] - 1, 1)).toLocaleDateString(lang, { month: "short", year: "numeric", timeZone: "UTC" });
  }
  const fmtDate = (d) => String(d || "").split(/\s+to\s+/i).map(fmtOne).join(" to ");
  function dateKey(d) {
    d = String(d || "");
    if (/(^|\s)(present|présent|en cours|ongoing)(\s|$)/i.test(d) || /[-–—]\s*$/.test(d)) return Date.now();
    let last = 0, m; const re = /(\d{1,2})\/(\d{4})|(\d{4})-(\d{2})(?!\d)|(\d{4})/g;
    while ((m = re.exec(d))) {
      const y = m[2] ? +m[2] : m[3] ? +m[3] : +m[5], mo = m[2] ? +m[1] : m[3] ? +m[4] : 1;
      last = Date.UTC(y, mo - 1, 1);
    }
    return last;
  }
  const ext = (path) => { const m = /\.([a-z0-9]+)(?:$|\?)/i.exec(path || ""); return m ? m[1].toUpperCase() : ""; };

  // Card text: the summary, or else the first plain sentence of the description
  function blurb(p) {
    if (p.summary) return p.summary;
    for (const raw of String(p.description || "").split("\n")) {
      const l = raw.trim();
      if (!l || /^[-*•]/.test(l)) continue;
      const plain = l.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
      return plain.length > 150 ? plain.slice(0, 147).replace(/\s+\S*$/, "") + "…" : plain;
    }
    return "";
  }

  /* ---------- data (French = content.js, English = content-en.js) ---------- */
  const keep = (v) => !(v === undefined || v === null || v === "" ||
    (Array.isArray(v) && !v.length) || (typeof v === "object" && !Array.isArray(v) && !Object.keys(v).length));
  const overlay = (base, over) => { const o = Object.assign({}, base); Object.keys(over || {}).forEach((k) => { if (keep(over[k])) o[k] = over[k]; }); return o; };

  function prepare(list) {
    const seen = {};
    return list.map((p, i) => {
      const images = (p.images || []).map((im) => (typeof im === "string" ? { src: im, caption: "" } : im));
      const cover = p.cover || (images[0] && images[0].src) || "";
      // The cover is also the first picture when the project is opened
      const dup = images.find((im) => im.src === cover);
      // Caption of the cover: "coverCaption" if given, else the caption of the same image listed in "images"
      const gallery = (cover ? [{ src: cover, caption: p.coverCaption || (dup ? dup.caption || "" : "") }] : []).concat(images.filter((im) => im.src !== cover));
      let id = p.id || slug(p.title) || "project-" + i;
      if (seen[id]) id += "-" + (++seen[id]); else seen[id] = 1;
      return Object.assign({}, p, { id, cover, gallery });
    });
  }

  const hasAlt = typeof SITE_EN !== "undefined" && typeof PROJECTS_EN !== "undefined" && Array.isArray(PROJECTS_EN) && PROJECTS_EN.length > 0;
  const DATA = { fr: { site: SITE, projects: prepare(PROJECTS) } };
  if (hasAlt) {
    DATA.en = {
      site: overlay(SITE, SITE_EN),
      projects: prepare(PROJECTS_EN.map((en) => {
        // "like" points at a French project: whatever the English entry leaves out is copied from it
        const base = PROJECTS.find((p) => p.title === en.like || p.id === en.like || slug(p.title) === en.like);
        const b = Object.assign({}, base || {}); delete b.id;
        return overlay(b, en);
      }))
    };
  }

  /* ---------- state ---------- */
  const state = { cat: "All", q: "", sort: "featured", showHidden: false };
  const cur = () => DATA[lang];
  const revealing = () => state.showHidden || !!state.q.trim();

  /* ---------- contact dropdown (SITE.contact) ---------- */
  function contactHref(c) {
    if (c.url) return safeUrl(c.url);
    const v = String(c.value || "").trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "mailto:" + v;
    if (/^\+?[\d\s().-]{6,}$/.test(v)) return "tel:" + v.replace(/[^\d+]/g, "");
    return "";
  }
  function contactHTML(s) {
    const items = (s.contact || []).filter((c) => c && c.value);
    if (!items.length) return "";
    return '<details class="contact" id="contact"><summary>' + esc(T().contact) + '</summary><dl class="contact-menu">' +
      items.map((c) => {
        const h = contactHref(c);
        return (c.label ? "<dt>" + esc(c.label) + "</dt>" : "") + "<dd>" +
          (h ? '<a href="' + esc(h) + '"' + (/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(c.value) + "</a>" : esc(c.value)) + "</dd>";
      }).join("") + "</dl></details>";
  }

  /* ---------- header, footer, interface text ---------- */
  function applyUI() {
    const s = cur().site, t = T();
    document.documentElement.lang = lang;
    document.title = s.name + " | Portfolio";
    $("#name").textContent = s.name;
    $("#tagline").innerHTML = md(s.tagline);
    const ph = $("#photo");
    if (s.photo) { ph.onerror = () => { ph.hidden = true; }; ph.src = s.photo; ph.alt = s.name; ph.hidden = false; } else ph.hidden = true;
    $("#links").setAttribute("aria-label", t.linksLabel);
    $("#links").innerHTML = (s.links || []).filter((l) => l.url).map((l) =>
      '<a href="' + esc(safeUrl(l.url)) + '"' + (/^(https?:)/.test(l.url) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l.label) + "</a>").join("") + contactHTML(s);
    $("#foot").textContent = s.footer || "";
    $("#search").placeholder = t.search;
    document.querySelector('label[for="search"]').textContent = t.searchLabel;
    document.querySelector('label[for="sort"]').textContent = t.sortLabel;
    $("#chips").setAttribute("aria-label", t.filterLabel);
    $("#sort").innerHTML = ["featured", "newest", "oldest", "az"].map((k) =>
      '<option value="' + k + '"' + (state.sort === k ? " selected" : "") + ">" + esc(t.sort[k]) + "</option>").join("");
    $("#empty p").textContent = t.empty; $("#reset").textContent = t.reset;
    $("#dlg-close").textContent = t.close; $("#dlg-close").setAttribute("aria-label", t.closeLabel);
    $("#lang").setAttribute("aria-label", t.langLabel);
    document.querySelectorAll("#lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  }

  /* ---------- cards ---------- */
  function coverHTML(p) {
    if (p.cover) return '<img src="' + esc(p.cover) + '" alt="" loading="lazy">';
    return '<div class="ph" style="--h:' + hue(p.category || p.title) + '"><span>' + esc(initial(p.title)) + "</span></div>";
  }

  // Card colour of a category, from SITE.categoryColors (e.g. { "Projet personnel": "#fde4ec" })
  const catColor = (c) => {
    const v = ((cur().site.categoryColors) || {})[c];
    return v && /^[#\w(),.% -]+$/.test(v) ? v : "";
  };

  const pool = () => cur().projects.filter((p) => revealing() || !p.hidden);

  function visible() {
    const q = state.q.trim().toLowerCase();
    const list = pool().filter((p) => {
      if (state.cat !== "All" && p.category !== state.cat) return false;
      if (!q) return true;
      return [p.title, p.subtitle, p.summary, p.category, p.role, (p.tags || []).join(" "), Object.values(p.info || {}).join(" ")]
        .join(" ").toLowerCase().includes(q);
    });
    // Default mode: featured first, then the order of the entries in content.js
    // (Array.sort is stable, so returning 0 keeps the editor's up/down order)
    const by = {
      featured: (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
      newest: (a, b) => dateKey(b.date) - dateKey(a.date),
      oldest: (a, b) => dateKey(a.date) - dateKey(b.date),
      az: (a, b) => a.title.localeCompare(b.title, lang)
    };
    list.sort(by[state.sort]);
    return list.filter((p) => !p.hidden).concat(list.filter((p) => p.hidden)); // extra projects always last
  }

  function render() {
    const t = T(), base = pool(), all = cur().projects;
    const cats = [];
    all.forEach((p) => { if (p.category && !cats.includes(p.category) && base.some((x) => x.category === p.category)) cats.push(p.category); });
    if (state.cat !== "All" && !cats.includes(state.cat)) state.cat = "All";
    $("#chips").innerHTML = ["All"].concat(cats).map((c) =>
      '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (state.cat === c) + '">' +
      esc(c === "All" ? t.all : c) + "<span>" + base.filter((p) => c === "All" || p.category === c).length + "</span></button>").join("");

    const list = visible();
    $("#grid").innerHTML = list.map((p) => {
      const b = blurb(p);
      const bg = catColor(p.category);
      return '<a class="card' + (p.hidden ? " is-extra" : "") + '" href="#' + esc(p.id) + '"' + (bg ? ' style="--card-bg:' + esc(bg) + '"' : "") + ">" +
        '<div class="cover">' + coverHTML(p) + (p.featured ? '<span class="badge">' + esc(t.featured) + "</span>" : "") + "</div>" +
        '<div class="card-body">' +
          '<div class="card-meta"><span class="cat">' + esc(p.category) + "</span><span>" + esc(fmtDate(p.date)) + "</span></div>" +
          "<h2>" + esc(p.title) + "</h2>" +
          (p.subtitle ? '<p class="sub">' + esc(p.subtitle) + "</p>" : "") +
          (b ? "<p>" + esc(b) + "</p>" : "") +
          '<div class="tags">' + (p.tags || []).map((x) => '<span class="tag">' + esc(x) + "</span>").join("") + "</div>" +
        "</div></a>";
    }).join("");
    $("#empty").hidden = list.length > 0;
    $("#count").textContent = list.length + " " + (list.length === 1 ? t.one : t.many);

    // show / hide the less important projects
    const extra = all.filter((p) => p.hidden && (state.cat === "All" || p.category === state.cat)).length;
    const btn = $("#toggle-hidden");
    $("#more").hidden = !(extra > 0 && !state.q.trim());
    btn.textContent = state.showHidden ? t.less : t.more(extra);
    btn.setAttribute("aria-expanded", state.showHidden);
  }

  /* ---------- project detail dialog ---------- */
  const dlg = $("#dlg");

  function infoValue(v) {
    v = String(v == null ? "" : v);
    if (/^https?:\/\/\S+$/.test(v))
      return '<a href="' + esc(safeUrl(v)) + '" target="_blank" rel="noopener">' + esc(v.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")) + "</a>";
    return inline(esc(v));
  }
  function infoHTML(info) {
    const keys = Object.keys(info || {}).filter((k) => info[k] !== "" && info[k] != null);
    if (!keys.length) return "";
    return '<dl class="info">' + keys.map((k) => "<dt>" + esc(k) + "</dt><dd>" + infoValue(info[k]) + "</dd>").join("") + "</dl>";
  }

  function detailHTML(p) {
    const imgs = p.gallery, t = T();
    const gallery = imgs.length
      ? '<figure class="stage"><img id="stage-img" src="' + esc(imgs[0].src) + '" alt="' + esc(imgs[0].caption || p.title) + '"><figcaption id="stage-cap">' + esc(imgs[0].caption) + "</figcaption></figure>" +
        (imgs.length > 1 ? '<div class="thumbs">' + imgs.map((im, i) =>
          '<button type="button" data-i="' + i + '" aria-label="' + esc(t.showImg(i + 1)) + '" aria-current="' + (i === 0) + '"><img src="' + esc(im.src) + '" alt=""></button>').join("") + "</div>" : "")
      : '<div class="ph ph-wide" style="--h:' + hue(p.category || p.title) + '"><span>' + esc(initial(p.title)) + "</span></div>";

    const links = (p.links || []).map((l, i) =>
      '<a class="' + (i === 0 ? "primary" : "") + '" href="' + esc(safeUrl(l.url)) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>").join("");
    const files = (p.files || []).map((f) =>
      '<a href="' + esc(f.path) + '" target="_blank" rel="noopener">' + esc(f.name) + (ext(f.path) ? '<span class="ext">' + ext(f.path) + "</span>" : "") + "</a>").join("");

    return gallery + '<div class="detail">' +
      '<h2 id="dlg-title">' + esc(p.title) + "</h2>" +
      (p.subtitle ? '<p class="subtitle">' + esc(p.subtitle) + "</p>" : "") +
      '<p class="meta"><span class="cat">' + esc(p.category) + "</span>" +
        (p.date ? "<span>" + esc(fmtDate(p.date)) + "</span>" : "") +
        (p.role ? "<span>" + esc(p.role) + "</span>" : "") + "</p>" +
      infoHTML(p.info) +
      (p.summary ? '<p class="lead">' + esc(p.summary) + "</p>" : "") +
      '<div class="prose">' + md(p.description) + "</div>" +
      ((p.tags || []).length ? '<div class="tags">' + p.tags.map((x) => '<span class="tag">' + esc(x) + "</span>").join("") + "</div>" : "") +
      (links ? "<h3>" + esc(t.links) + '</h3><div class="btns">' + links + "</div>" : "") +
      (files ? "<h3>" + esc(t.files) + '</h3><div class="btns">' + files + "</div>" : "") +
      "</div>";
  }

  function openProject(p) {
    $("#dlg-body").innerHTML = detailHTML(p);
    $("#dlg-body").querySelectorAll(".thumbs button").forEach((b) => b.addEventListener("click", () => {
      const im = p.gallery[+b.dataset.i];
      $("#stage-img").src = im.src; $("#stage-img").alt = im.caption || p.title;
      $("#stage-cap").textContent = im.caption || "";
      $("#dlg-body").querySelectorAll(".thumbs button").forEach((x) => x.setAttribute("aria-current", x === b));
    }));
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }

  function syncFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const p = cur().projects.find((x) => x.id === id);
    if (p) openProject(p); else if (dlg.open) dlg.close();
  }

  dlg.addEventListener("close", () => {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  $("#dlg-close").addEventListener("click", () => dlg.close());
  window.addEventListener("hashchange", syncFromHash);

  /* ---------- controls ---------- */
  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    state.cat = b.dataset.cat; render();
  });
  $("#search").addEventListener("input", (e) => { state.q = e.target.value; render(); });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("#reset").addEventListener("click", () => { state.cat = "All"; state.q = ""; $("#search").value = ""; render(); });
  $("#toggle-hidden").addEventListener("click", () => { state.showHidden = !state.showHidden; render(); });

  function setLang(code, silent) {
    if (!DATA[code]) code = MAIN;
    if (dlg.open) dlg.close();
    lang = code; state.cat = "All";
    if (!silent) {
      const u = new URL(location.href);
      if (code === ALT) u.searchParams.set("lang", ALT); else u.searchParams.delete("lang");
      u.hash = "";
      history.replaceState(null, "", u);
    }
    applyUI(); render();
  }
  $("#lang").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setLang(b.dataset.lang); });

  // Close the contact dropdown on outside click or Escape
  document.addEventListener("click", (e) => { const d = $("#contact"); if (d && d.open && !d.contains(e.target)) d.open = false; });
  document.addEventListener("keydown", (e) => {
    const d = $("#contact");
    if (e.key === "Escape" && d && d.open) { d.open = false; d.querySelector("summary").focus(); }
  });

  /* ---------- start ---------- */
  $("#lang").hidden = !hasAlt;
  if (hasAlt && new URLSearchParams(location.search).get("lang") === ALT) lang = ALT;
  applyUI(); render(); syncFromHash();
})();