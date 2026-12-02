(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- small helpers ---------- */
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const hue = (s) => { let h = 0; for (const c of String(s || "")) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  const initial = (t) => (String(t || "?").trim()[0] || "?").toUpperCase();
  const safeUrl = (u) => (/^\s*javascript:/i.test(u) ? "#" : u);

  function inline(s) {
    return s
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) =>
        '<a href="' + safeUrl(u) + '" target="_blank" rel="noopener">' + t + "</a>");
  }
  // Very small Markdown: paragraphs, "- " lists, **bold**, [text](url)
  function md(text) {
    return esc(text || "").split(/\n{2,}/).map((block) => {
      const lines = block.split("\n");
      const bullets = lines.filter((l) => /^\s*[-*] /.test(l));
      if (bullets.length && bullets.length === lines.length)
        return "<ul>" + lines.map((l) => "<li>" + inline(l.replace(/^\s*[-*] /, "")) + "</li>").join("") + "</ul>";
      return "<p>" + inline(lines.join("<br>")) + "</p>";
    }).join("");
  }

  // Dates can be "2025-05", "2025", or a range like "2025-06 to 2025-08" / "2025-06 to present"
  function fmtOne(d) {
    d = String(d || "").trim();
    if (/^present$/i.test(d)) return "Present";
    const m = /^(\d{4})-(\d{2})$/.exec(d);
    if (!m) return d;
    return new Date(Date.UTC(+m[1], +m[2] - 1, 1)).toLocaleDateString("en", { month: "short", year: "numeric", timeZone: "UTC" });
  }
  const fmtDate = (d) => String(d || "").split(/\s+to\s+/i).map(fmtOne).join(" to ");
  const time = (p) => {
    const parts = String(p.date || "").split(/\s+to\s+/i);
    const last = parts[parts.length - 1].trim();
    if (/^present$/i.test(last)) return Date.now();
    const t = Date.parse(last);
    return isNaN(t) ? 0 : t;
  };
  const ext = (path) => { const m = /\.([a-z0-9]+)(?:$|\?)/i.exec(path || ""); return m ? m[1].toUpperCase() : ""; };

  /* ---------- data ---------- */
  const projects = PROJECTS.map((p, i) => {
    const images = (p.images || []).map((im) => (typeof im === "string" ? { src: im, caption: "" } : im));
    return Object.assign({}, p, { id: p.id || slug(p.title) || "project-" + i, images,
      cover: p.cover || (images[0] && images[0].src) || "" });
  });
  const categories = [];
  projects.forEach((p) => { if (p.category && !categories.includes(p.category)) categories.push(p.category); });

  const state = { cat: "All", q: "", sort: "featured" };

  /* ---------- header & footer ---------- */
  document.title = SITE.name + " | Portfolio";
  $("#name").textContent = SITE.name;
  $("#tagline").innerHTML = esc(SITE.tagline).replace(/\r?\n/g, "<br>");
  if (SITE.photo) { const ph = $("#photo"); ph.onerror = () => { ph.hidden = true; }; ph.src = SITE.photo; ph.alt = SITE.name; ph.hidden = false; }
  $("#links").innerHTML = (SITE.links || []).filter((l) => l.url).map((l) =>
    '<a href="' + esc(safeUrl(l.url)) + '"' + (/^(https?:)/.test(l.url) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l.label) + "</a>").join("");
  $("#foot").textContent = SITE.footer || "";

  /* ---------- cards ---------- */
  function coverHTML(p) {
    if (p.cover) return '<img src="' + esc(p.cover) + '" alt="" loading="lazy">';
    return '<div class="ph" style="--h:' + hue(p.category || p.title) + '"><span>' + esc(initial(p.title)) + "</span></div>";
  }

  function visible() {
    const q = state.q.trim().toLowerCase();
    let list = projects.filter((p) => {
      if (state.cat !== "All" && p.category !== state.cat) return false;
      if (!q) return true;
      return [p.title, p.subtitle, p.summary, p.category, p.role, (p.tags || []).join(" "), Object.values(p.info || {}).join(" ")].join(" ").toLowerCase().includes(q);
    });
    const by = {
      featured: (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || time(b) - time(a),
      newest: (a, b) => time(b) - time(a),
      oldest: (a, b) => time(a) - time(b),
      az: (a, b) => a.title.localeCompare(b.title)
    };
    return list.sort(by[state.sort]);
  }

  function renderChips() {
    const count = (c) => projects.filter((p) => c === "All" || p.category === c).length;
    $("#chips").innerHTML = ["All"].concat(categories).map((c) =>
      '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (state.cat === c) + '">' +
      esc(c) + "<span>" + count(c) + "</span></button>").join("");
  }

  function renderGrid() {
    const list = visible();
    $("#grid").innerHTML = list.map((p) =>
      '<a class="card" href="#' + esc(p.id) + '">' +
        '<div class="cover">' + coverHTML(p) + (p.featured ? '<span class="badge">Featured</span>' : "") + "</div>" +
        '<div class="card-body">' +
          '<div class="card-meta"><span class="cat">' + esc(p.category) + "</span><span>" + esc(fmtDate(p.date)) + "</span></div>" +
          "<h2>" + esc(p.title) + "</h2>" +
          (p.subtitle ? '<p class="sub">' + esc(p.subtitle) + "</p>" : "") +
          "<p>" + esc(p.summary) + "</p>" +
          '<div class="tags">' + (p.tags || []).map((t) => '<span class="tag">' + esc(t) + "</span>").join("") + "</div>" +
        "</div></a>").join("");
    $("#empty").hidden = list.length > 0;
    $("#count").textContent = list.length + (list.length === 1 ? " project" : " projects");
  }

  function render() { renderChips(); renderGrid(); }

  /* ---------- project detail dialog ---------- */
  const dlg = $("#dlg");

  function infoHTML(info) {
    const keys = Object.keys(info || {}).filter((k) => info[k] !== "" && info[k] != null);
    if (!keys.length) return "";
    return '<dl class="info">' + keys.map((k) => "<dt>" + esc(k) + "</dt><dd>" + inline(esc(info[k])) + "</dd>").join("") + "</dl>";
  }

  function detailHTML(p) {
    const imgs = p.images;
    const gallery = imgs.length
      ? '<figure class="stage"><img id="stage-img" src="' + esc(imgs[0].src) + '" alt="' + esc(imgs[0].caption || p.title) + '"><figcaption id="stage-cap">' + esc(imgs[0].caption) + "</figcaption></figure>" +
        (imgs.length > 1 ? '<div class="thumbs">' + imgs.map((im, i) =>
          '<button type="button" data-i="' + i + '" aria-label="Show image ' + (i + 1) + '" aria-current="' + (i === 0) + '"><img src="' + esc(im.src) + '" alt=""></button>').join("") + "</div>" : "")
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
      ((p.tags || []).length ? '<div class="tags">' + p.tags.map((t) => '<span class="tag">' + esc(t) + "</span>").join("") + "</div>" : "") +
      (links ? "<h3>Links</h3><div class=\"btns\">" + links + "</div>" : "") +
      (files ? "<h3>Files</h3><div class=\"btns\">" + files + "</div>" : "") +
      "</div>";
  }

  function openProject(p) {
    $("#dlg-body").innerHTML = detailHTML(p);
    $("#dlg-body").querySelectorAll(".thumbs button").forEach((b) => b.addEventListener("click", () => {
      const im = p.images[+b.dataset.i];
      $("#stage-img").src = im.src; $("#stage-img").alt = im.caption || p.title;
      $("#stage-cap").textContent = im.caption || "";
      $("#dlg-body").querySelectorAll(".thumbs button").forEach((x) => x.setAttribute("aria-current", x === b));
    }));
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }

  function syncFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const p = projects.find((x) => x.id === id);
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
  $("#search").addEventListener("input", (e) => { state.q = e.target.value; renderGrid(); });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });
  $("#reset").addEventListener("click", () => {
    state.cat = "All"; state.q = ""; $("#search").value = ""; render();
  });

  render();
  syncFromHash();
})();
