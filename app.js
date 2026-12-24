(() => {
  const $ = s => document.querySelector(s);
  // Fixed labels. Everything else lives in content.js. The site always opens in English.
  const UI = {
    en: { chapters: ["Home", "About", "Work", "Skills", "Journey", "Certificates", "Contact"], nav: "Chapters", start: "Get to know me", back: "Back to my face", resume: "View resume (PDF)", close: "Close", open: "View project", prev: "Previous", next: "Next", zoomIn: "Zoom in", zoomOut: "Zoom out", fit: "Fit whole page", cert: "Certificate:", badPhoto: "This picture could not be opened. Try a JPG or PNG file." },
    th: { chapters: ["หน้าแรก", "ตัวตน", "ผลงาน", "ทักษะ", "เส้นทาง", "ใบรับรอง", "ติดต่อ"], nav: "บทต่าง ๆ", start: "ทำความรู้จักกัน", back: "กลับไปเจอหน้าผม", resume: "ดูเรซูเม่ (PDF)", close: "ปิด", open: "เปิดดูผลงาน", prev: "ก่อนหน้า", next: "ถัดไป", zoomIn: "ขยาย", zoomOut: "ย่อ", fit: "กลับไปขนาดเต็มใบ", cert: "ใบรับรอง", badPhoto: "เปิดรูปนี้ไม่ได้ ลองใช้ไฟล์ JPG หรือ PNG" }
  };
  let lang = "en", C = window.CONTENT[lang], T = UI[lang];

  /* ---------- small DOM helpers ---------- */
  // Text inside [brackets] is still waiting for real content and gets a dashed underline.
  // The university's name never breaks across two lines, and \n starts a new line.
  function text(str) {
    return String(str).split(/(\[[^\]]*\]|มหาวิทยาลัยราชภัฏอุตรดิตถ์|\n)/).filter(Boolean).map(part => {
      if (part === "\n") return document.createElement("br");
      if (part.startsWith("มหาวิทยาลัยราชภัฏ")) { const k = document.createElement("span"); k.className = "keep"; k.textContent = part; return k; }
      if (part[0] !== "[") return document.createTextNode(part);
      const s = document.createElement("span"); s.className = "todo"; s.textContent = part.slice(1, -1); return s;
    });
  }
  function el(tag, cls, ...kids) {
    const n = document.createElement(tag); if (cls) n.className = cls;
    kids.flat().forEach(k => k != null && (typeof k === "object" ? n.append(k) : n.append(...text(k))));
    return n;
  }
  function link(label, href) {
    const a = el("a", "", label); a.href = href;
    if (/^https?:|\.pdf$/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  /* ---------- chapters ---------- */
  const INK = "#e8f2ff"; // one family of blues; "glow" is the light behind the shape
  const wide = a => a > 1.05;
  const side = (x, scale) => a => wide(a) ? [a * x, -0.02, Math.min(scale, a * 0.5)] : [0, 0.5, Math.min(0.36, a * 0.8)];
  const looks = {
    face: { shape: "head", burst: 1, theme: { ground: "#040d1f", ink: INK, dots: "#b9dcff", accent: "#22c7f5", glow: "#08295a" }, place: a => wide(a) ? [a * 0.42, -0.05, Math.min(1, a * 0.62)] : [0, 0.12, Math.min(0.86, a * 1.75)] },
    about: { shape: "fingerprint", burst: 0.9, theme: { ground: "#06142c", ink: INK, dots: "#4da3ff", accent: "#8df1ff", glow: "#0a2f66" }, place: side(-0.5, 0.88) },
    works: { burst: 0.9, spin: 0.3, tilt: 0.3, theme: { ground: "#05182f", ink: INK, dots: "#55c4ff", accent: "#ffffff", glow: "#073a66" }, place: side(0.53, 0.74) },
    skills: { shape: "cube", burst: 0.9, spin: 0.25, tilt: 0.5, theme: { ground: "#040f26", ink: INK, dots: "#3d8bff", accent: "#7cecff", glow: "#0a2c6b" }, place: side(0.54, 0.62) },
    journey: { shape: "mountain", burst: 0.9, spin: 0.18, tilt: 0.42, theme: { ground: "#071a36", ink: INK, dots: "#8fc1ff", accent: "#1fe0ff", glow: "#0b3566" }, place: a => wide(a) ? [-a * 0.48, 0, Math.min(0.88, a * 0.46)] : [0, 0.5, Math.min(0.34, a * 0.76)] },
    certs: { shape: "medal", burst: 0.9, turn: 0.25, theme: { ground: "#04122b", ink: INK, dots: "#62b4ff", accent: "#aef4ff", glow: "#0a3068" }, place: a => wide(a) ? [-a * 0.62, -0.02, Math.min(0.8, a * 0.4)] : [0, 0.5, Math.min(0.38, a * 0.8)] },
    contact: { shape: "word", burst: 1, theme: { ground: "#061c45", ink: INK, dots: "#d8f1ff", accent: "#6fdcff", glow: "#0a387c" }, place: a => wide(a) ? [0, 0.32, Math.min(1.15, a * 0.72)] : [0, 0.42, a * 0.9] }
  };
  const workLook = i => ({ ...looks.works, shape: C.works[i].shape || "globe" });

  function resumeLink() { const a = link(T.resume, C.about.resume); a.className = "resume"; return a; }

  // The words of every chapter, in the current language.
  function pages() {
    const hero = el("div", "copy",
      el("p", "hello", C.greeting),
      el("h1", "", el("span", "", `${C.firstName} ${C.lastName}`)),
      el("p", "name-en", C.otherName),
      el("p", "role", C.role));

    const about = el("div", "copy",
      el("h2", "", C.about.title), resumeLink(),
      C.about.text.map(t => el("p", "lead", t)),
      el("dl", "facts", C.about.facts.map(([k, v]) => el("div", "", el("dt", "", k), el("dd", "", v)))));

    const works = el("div", "copy",
      el("h2", "", T.chapters[2]),
      el("ul", "works", C.works.map((w, i) => {
        const b = el("button", "", el("strong", "", w.name), el("span", "", w.kind)); b.type = "button";
        const show = () => { if (now === 2 && shown !== i && !busy) { shown = i; STAGE.go(workLook(i), 1100); } };
        b.addEventListener("pointerenter", e => e.pointerType === "mouse" && show());
        b.addEventListener("focus", show);
        b.addEventListener("click", () => openWork(w));
        return el("li", "", b);
      })));

    const skills = el("div", "copy",
      el("h2", "", C.skills.title),
      C.skills.groups.map(([name, list]) => el("section", "skill", el("h3", "", name), el("ul", "", list.map(s => el("li", "", s))))));

    const journey = el("div", "copy",
      el("h2", "", C.journey.title),
      el("ol", "road", C.journey.items.map(([y, a, b]) => el("li", "", el("span", "year", y), el("div", "", el("h3", "", a), el("p", "", b))))));

    const certs = el("div", "copy",
      el("h2", "", C.certs.title),
      el("ul", "certs-grid", C.certs.items.map(([file, name, note], i) => {
        const im = el("img"); im.src = `certs/${file}-small.jpg`; im.alt = "";
        const b = el("button", "", el("span", "frame", im), el("strong", "", name), el("span", "note", note)); b.type = "button";
        b.addEventListener("click", () => openCert(i));
        return el("li", "", b);
      })));

    const mail = link(C.contact.email, "mailto:" + C.contact.email);
    mail.classList.add("mail");
    const contact = el("div", "copy",
      el("h2", "sr", T.chapters[6]),
      el("p", "lead", C.contact.text), mail,
      el("ul", "links", C.contact.links.map(([n, u]) => el("li", "", u ? link(n, u) : `[${n}]`)), el("li", "", link(T.resume, C.about.resume))));
    return [hero, about, works, skills, journey, certs, contact];
  }

  const chapters = [["home", looks.face], ["about", looks.about], ["works", null], ["skills", looks.skills], ["journey", looks.journey], ["certs", looks.certs], ["contact", looks.contact]].map(([id, look]) => {
    const node = el("section", "chapter " + id); node.dataset.id = id; node.inert = true; node.tabIndex = -1;
    $("#chapters").append(node);
    return { id, node, look };
  });
  const nav = $(".bar nav");
  chapters.forEach((c, i) => { const b = el("button", "", el("span")); b.type = "button"; b.dataset.go = i; nav.append(b); });

  function nextLabel() { $(".next span").textContent = now === chapters.length - 1 ? T.back : now <= 0 ? T.start : T.chapters[now + 1]; }
  function setLang(l) {
    lang = l; C = window.CONTENT[l]; T = UI[l];
    document.documentElement.lang = l;
    pages().forEach((p, i) => chapters[i].node.replaceChildren(p));
    nav.setAttribute("aria-label", T.nav);
    nav.querySelectorAll("button").forEach((b, i) => { b.firstChild.textContent = T.chapters[i]; b.setAttribute("aria-label", T.chapters[i]); });
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
    const name = `${C.firstName} ${C.lastName}`;
    $(".mark").textContent = name; document.title = `${name} (${C.otherName}) | Portfolio`;
    $(".viewer .close").textContent = T.close;
    $("[data-turn='-1']").textContent = T.prev; $("[data-turn='1']").textContent = T.next;
    [["-1", T.zoomOut], ["0", T.fit], ["1", T.zoomIn]].forEach(([k, t]) => $(`[data-zoom='${k}']`).setAttribute("aria-label", t));
    nextLabel();
    if (document.body.classList.contains("ready")) { // the big word on the last page is made of dots too
      SHAPES.set("word", SHAPES.word(C.contact.bigWord)); fitName();
      if (chapters[now].id === "contact") STAGE.go(looks.contact, 1100);
    }
  }
  document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => { if (b.dataset.lang !== lang) setLang(b.dataset.lang); }));

  /* ---------- moving between chapters ---------- */
  let now = -1, shown = 0, busy = false, queued = null, timer;
  function go(i, at) {
    i = (i + chapters.length) % chapters.length;
    if (busy) { queued = [i, at]; return; }
    if (i === now) return;
    const first = now < 0, c = chapters[i], old = chapters[now];
    now = i; shown = 0; busy = true;
    const look = c.look || workLook(0), th = look.theme;
    if (old) { old.node.classList.remove("on"); old.node.inert = true; }
    STAGE.go(look, first ? 2400 : 1900, at);
    const root = document.documentElement.style;
    setTimeout(() => {
      root.setProperty("--ink", th.ink); root.setProperty("--ground", th.ground);
      $("meta[name=theme-color]").content = th.ground;
      c.node.inert = false; c.node.scrollTop = 0; c.node.classList.add("on");
      if (!first) c.node.focus({ preventScroll: true });
    }, STAGE.still ? 0 : first ? 700 : 820);
    nav.querySelectorAll("button").forEach((b, k) => k === i ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"));
    nextLabel();
    document.body.dataset.at = c.id;
    history.replaceState(null, "", "#" + c.id);
    clearTimeout(timer);
    timer = setTimeout(() => { busy = false; if (queued) { const q = queued; queued = null; go(...q); } }, STAGE.still ? 50 : 1250);
  }
  const middle = n => { const r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  $(".next").addEventListener("click", e => go(now + 1, middle(e.currentTarget)));
  document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => go(+b.dataset.go, middle(b))));

  // Scrolling only scrolls. Pages turn by button, menu, or the left and right arrow keys.
  addEventListener("keydown", e => {
    const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key], n = now + dir;
    if (!dir || $("dialog[open]") || e.altKey || e.ctrlKey || e.metaKey || busy || n < 0 || n >= chapters.length) return;
    e.preventDefault(); go(n);
  });

  /* ---------- project sheet ---------- */
  const sheet = $(".sheet");
  function openWork(w) {
    const h = el("h2", "", w.name); h.id = "sheet-title";
    const close = el("button", "close", T.close); close.type = "button"; close.addEventListener("click", () => sheet.close());
    const parts = [close, h, el("p", "kind", w.kind)];
    if (w.image) { const im = el("img"); im.src = w.image; im.alt = w.name; parts.push(im); }
    parts.push(el("p", "lead", w.text));
    if (w.tools.length) parts.push(el("ul", "tools", w.tools.map(t => el("li", "", t))));
    if (w.link) parts.push(link(T.open, w.link));
    sheet.replaceChildren(...parts); sheet.showModal();
  }
  sheet.addEventListener("click", e => { if (e.target === sheet) sheet.close(); });

  /* ---------- certificate viewer ---------- */
  const viewer = $(".viewer"); let cert = 0;
  function showCert(i) {
    const list = C.certs.items; cert = (i + list.length) % list.length;
    const [file, name, note] = list[cert], im = viewer.querySelector("img");
    setZoom(1);
    im.src = `certs/${file}.jpg`; im.alt = `${T.cert} ${name} ${note}`;
    $("#cert-title").textContent = name;
    viewer.querySelector(".viewer-nav span").textContent = `${cert + 1} / ${list.length}`;
  }
  function openCert(i) { showCert(i); viewer.showModal(); }

  // Zoom: + and - buttons, wheel, double click, or two fingers. Drag to move around.
  const pane = viewer.querySelector(".pane"), sheetImg = pane.querySelector("img"), MAX = 6;
  let zoom = 1, panX = 0, panY = 0;
  function setZoom(z, cx, cy) { // cx, cy: the client point that stays in place
    const r = pane.getBoundingClientRect(), old = zoom;
    zoom = Math.min(MAX, Math.max(1, z));
    const px = cx == null ? 0 : cx - r.left - r.width / 2, py = cy == null ? 0 : cy - r.top - r.height / 2;
    panX = px - (px - panX) * zoom / old; panY = py - (py - panY) * zoom / old;
    drawZoom();
  }
  function drawZoom() {
    const w = pane.clientWidth, h = pane.clientHeight, k = Math.min(w / (sheetImg.naturalWidth || 1), h / (sheetImg.naturalHeight || 1)); // both sizes are 0 before the first image loads
    const limX = Math.max(0, (sheetImg.naturalWidth * k * zoom - w) / 2), limY = Math.max(0, (sheetImg.naturalHeight * k * zoom - h) / 2);
    panX = Math.min(limX, Math.max(-limX, panX)); panY = Math.min(limY, Math.max(-limY, panY));
    sheetImg.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
    pane.classList.toggle("zoomed", zoom > 1);
    pane.querySelector("[data-zoom='0']").textContent = Math.round(zoom * 100) + "%";
    pane.querySelector("[data-zoom='-1']").disabled = zoom <= 1; pane.querySelector("[data-zoom='1']").disabled = zoom >= MAX;
  }
  const zoomBy = d => setZoom(d ? zoom * (d > 0 ? 1.5 : 1 / 1.5) : 1);
  pane.querySelectorAll("[data-zoom]").forEach(b => b.addEventListener("click", () => zoomBy(+b.dataset.zoom)));
  pane.addEventListener("wheel", e => { e.preventDefault(); setZoom(zoom * Math.exp(-e.deltaY * 0.0018), e.clientX, e.clientY); }, { passive: false });
  sheetImg.addEventListener("dblclick", e => zoom > 1 ? setZoom(1) : setZoom(2.5, e.clientX, e.clientY));
  const fingers = new Map();
  sheetImg.addEventListener("pointerdown", e => { sheetImg.setPointerCapture(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); });
  sheetImg.addEventListener("pointermove", e => {
    const was = fingers.get(e.pointerId); if (!was) return;
    const at = [e.clientX, e.clientY], other = [...fingers].find(([id]) => id !== e.pointerId);
    if (other) {
      const o = other[1], gap = p => Math.hypot(p[0] - o[0], p[1] - o[1]) || 1;
      setZoom(zoom * gap(at) / gap(was), (at[0] + o[0]) / 2, (at[1] + o[1]) / 2);
      panX += (at[0] - was[0]) / 2; panY += (at[1] - was[1]) / 2;
    } else { panX += at[0] - was[0]; panY += at[1] - was[1]; }
    fingers.set(e.pointerId, at); drawZoom();
  });
  ["pointerup", "pointercancel"].forEach(n => sheetImg.addEventListener(n, e => fingers.delete(e.pointerId)));
  addEventListener("resize", () => viewer.open && drawZoom());
  viewer.querySelector(".close").addEventListener("click", () => viewer.close());
  viewer.querySelectorAll("[data-turn]").forEach(b => b.addEventListener("click", () => showCert(cert + +b.dataset.turn)));
  viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", e => { const z = { "+": 1, "=": 1, "-": -1, "0": 0 }[e.key]; if (z != null && !e.ctrlKey && !e.metaKey) zoomBy(z);
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); showCert(cert + d); } });

  /* ---------- the name fills its column ---------- */
  function fitName() {
    const hero = $(".home .copy"), h = hero.querySelector("h1"); h.style.fontSize = "100px";
    const w = h.firstChild.getBoundingClientRect().width;
    const room = hero.clientWidth - 16, tall = innerHeight * (innerWidth > innerHeight ? 0.205 : 0.13);
    h.style.fontSize = Math.min(100 * room / w, tall) + "px";
  }
  addEventListener("resize", fitName);

  /* ---------- the owner's photo ---------- */
  const KEY = "portfolio-photo", tool = $(".photo-tool"), save = tool.querySelector("button");
  const local = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const stored = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const load = src => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; });
  async function usePhoto(src) { SHAPES.set("head", SHAPES.photoFace(await load(src))); STAGE.replace("head"); }

  async function takeFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    try {
      const im = await load(url), k = Math.min(1, 900 / Math.max(im.width, im.height));
      const cv = document.createElement("canvas"); cv.width = im.width * k; cv.height = im.height * k;
      const g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height);
      const data = cv.toDataURL("image/jpeg", 0.85);
      await usePhoto(data);
      try { localStorage.setItem(KEY, data); } catch { /* storage full or blocked: the download still works */ }
      save.hidden = false;
      save.onclick = () => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([`window.PHOTO = ${JSON.stringify(data)};\n`], { type: "text/javascript" }));
        a.download = "photo.js"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      };
      if (now !== 0) go(0);
    } catch { alert(T.badPhoto); }
    finally { URL.revokeObjectURL(url); }
  }
  if (local && !window.PHOTO) {
    tool.hidden = false;
    tool.querySelector("input").addEventListener("change", e => takeFile(e.target.files[0]));
    addEventListener("dragover", e => e.preventDefault());
    addEventListener("drop", e => { e.preventDefault(); takeFile(e.dataTransfer.files[0]); });
  }

  /* ---------- start ---------- */
  (async () => {
    const fonts = Promise.all([document.fonts.load('900 100px "Noto Sans Thai"', "ทักมา"), document.fonts.load('400 16px "IBM Plex Sans Thai Looped"', "ก")]).catch(() => {});
    await Promise.race([fonts, new Promise(r => setTimeout(r, 2500))]);
    setLang(lang);
    SHAPES.set("word", SHAPES.word(C.contact.bigWord));
    const src = window.PHOTO || (local && stored());
    if (src) await usePhoto(src).catch(() => {});
    fitName();
    document.body.classList.add("ready");
    const i = chapters.findIndex(c => "#" + c.id === location.hash);
    go(i < 0 ? 0 : i);
    document.fonts.ready.then(fitName);
    // Build the remaining shapes while idle, so the first click never stutters.
    const rest = ["fingerprint", "cube", "mountain", "medal", ...C.works.map(w => w.shape)];
    const idle = window.requestIdleCallback || (f => setTimeout(f, 200));
    (function next() { const s = rest.shift(); if (s) idle(() => { SHAPES.get(s); next(); }); })();
  })();
})();
