const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const state = {
  preview: new URLSearchParams(location.search).get("preview") === "1",
  month: 1,
  meta: null,
  openDate: null
};

const els = {
  clock: document.querySelector("#clock"),
  months: document.querySelector("#months"),
  depot: document.querySelector("#depot"),
  previewBtn: document.querySelector("#previewBtn"),
  searchForm: document.querySelector("#searchForm"),
  searchInput: document.querySelector("#searchInput"),
  searchHelp: document.querySelector("#searchHelp"),
  searchNote: document.querySelector("#searchNote"),
  searchResults: document.querySelector("#searchResults"),
  captchaCanvas: document.querySelector("#captchaCanvas"),
  captchaAudio: document.querySelector("#captchaAudio"),
  captchaRefresh: document.querySelector("#captchaRefresh")
};

const CAPTCHA_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const captcha = { code: "" };

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function qs(extra = {}) {
  const params = new URLSearchParams(extra);
  if (state.preview) params.set("preview", "1");
  const text = params.toString();
  return text ? `?${text}` : "";
}

async function getJSON(url) {
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) {
    const error = new Error(data.error || "request failed");
    error.status = res.status;
    error.data = data;
    throw error;
  }
  return data;
}

function seoulToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

function isOpen(date) {
  return state.preview || date <= seoulToday();
}

let staticCatalog = null;

async function loadStaticCatalog() {
  if (staticCatalog) return staticCatalog;
  const res = await fetch("data/days.json");
  staticCatalog = await res.json();
  return staticCatalog;
}

function staticBanner(entry) {
  return {
    slogan: entry.banner_slogan,
    cta: entry.banner_cta,
    kicker: entry.banner_kicker,
    sub: entry.banner_sub,
    side: entry.banner_side,
    bg: entry.banner_bg,
    fg: entry.banner_fg,
    accent: entry.banner_accent,
    ink: entry.banner_ink,
    pattern: entry.banner_pattern
  };
}

function staticPublicDay(entry) {
  const weekday = new Date(`${entry.date}T00:00:00+09:00`).getDay();
  if (!isOpen(entry.date)) {
    return {
      date: entry.date,
      month: entry.month,
      day: entry.day,
      weekday,
      open: false
    };
  }
  return {
    date: entry.date,
    month: entry.month,
    day: entry.day,
    weekday,
    open: true,
    theme: entry.theme,
    banner: staticBanner(entry)
  };
}

async function getMeta() {
  try {
    return await getJSON(`/api/meta${qs()}`);
  } catch {
    const today = seoulToday();
    return {
      year: 2027,
      today,
      preview: state.preview,
      opened: state.preview ? 365 : 0,
      total: 365,
      first: "2027-01-01",
      last: "2027-12-31"
    };
  }
}

async function getMonth(month) {
  try {
    return await getJSON(`/api/month/${month}${qs()}`);
  } catch {
    const catalog = await loadStaticCatalog();
    const days = catalog.filter((entry) => entry.month === month).map(staticPublicDay);
    return {
      month,
      theme: days[0]?.theme ?? "",
      today: seoulToday(),
      preview: state.preview,
      days
    };
  }
}

async function getDay(date) {
  try {
    return await getJSON(`/api/day/${date}${qs()}`);
  } catch {
    const catalog = await loadStaticCatalog();
    const entry = catalog.find((item) => item.date === date);
    if (!entry || !isOpen(date)) {
      const error = new Error("locked");
      error.status = 403;
      throw error;
    }
    return {
      date: entry.date,
      month: entry.month,
      day: entry.day,
      weekday: new Date(`${entry.date}T00:00:00+09:00`).getDay(),
      open: true,
      theme: entry.theme,
      banner: staticBanner(entry),
      article: {
        title: entry.title,
        dek: entry.dek,
        body: entry.body,
        category: entry.category,
        source: entry.source,
        url: entry.url
      }
    };
  }
}

async function getSearch(q) {
  try {
    return await getJSON(`/api/search${qs({ q })}`);
  } catch {
    const catalog = await loadStaticCatalog();
    const needle = q.toLowerCase();
    const results = catalog
      .filter((entry) => isOpen(entry.date))
      .filter((entry) =>
        [entry.title, entry.dek, entry.body, entry.banner_slogan]
          .join(" ")
          .toLowerCase()
          .includes(needle)
      )
      .slice(0, 24)
      .map((entry) => ({
        date: entry.date,
        month: entry.month,
        day: entry.day,
        title: entry.title,
        slogan: entry.banner_slogan
      }));
    return { q, results };
  }
}

function currentMonthFromToday(today) {
  if (today >= "2027-01-01" && today <= "2027-12-31") {
    return Number(today.slice(5, 7));
  }
  return 1;
}

function tickClock() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).formatToParts(now);
  const get = (type) => parts.find((part) => part.type === type)?.value ?? "";
  els.clock.textContent = `${get("year")}-${get("month")}-${get("day")}  ${get("hour")}:${get("minute")}:${get("second")} KST`;
}

function renderMonths() {
  els.months.innerHTML = MONTH_LABELS.map((label, index) => {
    const month = index + 1;
    const current = month === state.month ? ' aria-current="true"' : "";
    return `<button type="button" data-month="${month}"${current}>${label}</button>`;
  }).join("");
}

function starsHTML() {
  return `<i class="d-star"></i><i class="d-star"></i><i class="d-star"></i><i class="d-star"></i><i class="d-star"></i>`;
}

function cowsHTML() {
  return `<i class="d-cow"></i><i class="d-cow"></i><i class="d-cow"></i><i class="d-cow"></i><i class="d-cow"></i>`;
}

function sloganHTML(text) {
  const words = text.split(" ");
  const long = text.length > 16;
  if (!long || words.length < 4) {
    return `<strong class="b-slogan${long ? " is-long" : ""}"><span>${text}</span></strong>`;
  }
  const mid = Math.ceil(words.length / 2);
  return `<strong class="b-slogan is-long"><span>${words.slice(0, mid).join(" ")}</span><span>${words.slice(mid).join(" ")}</span></strong>`;
}

function bannerHTML(day) {
  const b = day.banner;
  const slogan = sloganHTML(b.slogan);
  const layouts = {
    stars: `<div class="b-rail" aria-hidden="true">${starsHTML()}</div>${slogan}`,
    burst: `${slogan}<i class="d-burst" aria-hidden="true">FREE</i>`,
    comic: `<i class="d-bang" aria-hidden="true">!</i>${slogan}<i class="d-bang" aria-hidden="true">?</i>`,
    photo: `<i class="d-photo" aria-hidden="true"></i>${slogan}`,
    chrome: `<i class="d-shine" aria-hidden="true"></i>${slogan}`,
    rainbow: `<i class="d-swirl" aria-hidden="true"></i>${slogan}`,
    globe: `<i class="d-globe" aria-hidden="true"></i>${slogan}`,
    herd: `${slogan}<div class="b-herd" aria-hidden="true">${cowsHTML()}</div>`,
    car: `${slogan}<i class="d-car" aria-hidden="true"></i>`,
    gift: `<i class="d-gift" aria-hidden="true"></i>${slogan}`,
    mail: `<i class="d-mail" aria-hidden="true"></i>${slogan}<i class="d-mail" aria-hidden="true"></i>`,
    pixel: `<div class="b-pixels" aria-hidden="true"><i class="d-pixel"></i><i class="d-pixel"></i><i class="d-pixel"></i><i class="d-pixel"></i></div>${slogan}`,
    neon: `<i class="d-bolt" aria-hidden="true"></i>${slogan}<i class="d-bolt" aria-hidden="true"></i>`,
    news: `<i class="d-paper" aria-hidden="true"></i>${slogan}<i class="d-paper" aria-hidden="true"></i>`,
    warn: `<i class="d-hazard" aria-hidden="true"></i>${slogan}<i class="d-hazard" aria-hidden="true"></i>`,
    ie: `<i class="d-pc" aria-hidden="true"></i>${slogan}`,
    three: `<div class="b-cubes" aria-hidden="true"><i class="d-cube"></i><i class="d-cube"></i></div>${slogan}`,
    arrow: `${slogan}<i class="d-arrow" aria-hidden="true">▶▶▶</i>`,
    badge: `<i class="d-seal" aria-hidden="true"></i>${slogan}<i class="d-seal" aria-hidden="true"></i>`,
    night: `<i class="d-moon" aria-hidden="true"></i>${slogan}`
  };
  const packed = b.pattern === "chrome" || day.day % 6 === 0 ? " pack" : "";
  const inner = packed ? `${slogan}` : (layouts[b.pattern] || layouts.stars);
  return `<div class="banner layout-${b.pattern}${packed}" style="--bg:${b.bg};--fg:${b.fg};--accent:${b.accent};--ink:${b.ink}">${inner}</div>`;
}

function renderDepot(monthData) {
  state.openDate = null;
  els.depot.innerHTML = monthData.days
    .map((day) => {
      const todayClass = day.date === state.meta.today ? " today" : "";
      if (!day.open) {
        return `<button class="slot locked${todayClass}" type="button" disabled aria-label="${day.day}">
          <span class="leaf">${day.day}</span>
        </button>`;
      }
      return `<button class="slot open${todayClass}" type="button" data-date="${day.date}" aria-expanded="false" aria-label="Open banner for ${day.date}">
        ${bannerHTML(day)}
      </button>`;
    })
    .join("");
}

function placeArticle(slot, panel) {
  const twoCol = window.matchMedia("(min-width: 721px)").matches;
  if (!twoCol) {
    slot.after(panel);
    return;
  }
  const slots = [...els.depot.querySelectorAll(".slot")];
  const index = slots.indexOf(slot);
  const pairEnd = index % 2 === 0 ? (slots[index + 1] || slot) : slot;
  pairEnd.after(panel);
}

function closeArticle() {
  els.depot.querySelector(".article-slot")?.remove();
  els.depot.querySelectorAll(".slot.open").forEach((slot) => {
    slot.setAttribute("aria-expanded", "false");
    slot.classList.remove("selected");
  });
  state.openDate = null;
}

function articleHTML(data) {
  const paragraphs = data.article.body
    .split(/\n\n+/)
    .map((text) => `<p>${text}</p>`)
    .join("");
  return `
    <header>
      <div>
        <div class="meta">${data.date} · ${data.article.category}</div>
        <h2>${data.article.title}</h2>
        <p class="dek">${data.article.dek}</p>
      </div>
      <button class="close" type="button" id="closeArticle">Close</button>
    </header>
    <div class="body">${paragraphs}</div>
    <p class="meta">${data.article.source}</p>
    <p class="meta"><a href="https://v1c3v1c3v1c3.gmbh/" target="_blank" rel="noreferrer">Studio V1C3</a></p>
  `;
}

async function loadMonth(month) {
  state.month = month;
  const [meta, monthData] = await Promise.all([
    getMeta(),
    getMonth(month)
  ]);
  state.meta = meta;
  renderMonths();
  renderDepot(monthData);
  els.previewBtn.setAttribute("aria-pressed", String(state.preview));
  els.previewBtn.textContent = state.preview ? "Live calendar" : "Preview";
}

async function openArticle(date) {
  if (state.openDate === date) {
    closeArticle();
    return;
  }

  closeArticle();
  const data = await getDay(date);
  const slot = els.depot.querySelector(`[data-date="${date}"]`);
  if (!slot) return;

  const panel = document.createElement("article");
  panel.className = "article-slot article";
  panel.innerHTML = articleHTML(data);
  placeArticle(slot, panel);
  slot.setAttribute("aria-expanded", "true");
  slot.classList.add("selected");
  state.openDate = date;
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

els.months.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-month]");
  if (!button) return;
  loadMonth(Number(button.dataset.month));
});

els.depot.addEventListener("click", (event) => {
  if (event.target.closest("#closeArticle")) {
    closeArticle();
    return;
  }
  const slot = event.target.closest(".slot.open");
  if (!slot) return;
  openArticle(slot.dataset.date);
});

function toggleSearchNote() {
  els.searchNote.hidden = !els.searchNote.hidden;
}

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function drawCaptcha() {
  const canvas = els.captchaCanvas;
  const ctx = canvas.getContext("2d");
  const cssWidth = Math.max(280, Math.round(canvas.clientWidth || 640));
  const cssHeight = 36;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(cssWidth * dpr);
  canvas.height = Math.round(cssHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const width = cssWidth;
  const height = cssHeight;
  captcha.code = Array.from({ length: 8 }, () => randomItem(CAPTCHA_CHARS)).join("");
  ctx.fillStyle = "#eef3f6";
  ctx.fillRect(0, 0, width, height);
  for (let i = 0; i < 8; i += 1) {
    ctx.strokeStyle = `rgba(40, 40, 40, ${0.12 + Math.random() * 0.2})`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * width, Math.random() * height);
    ctx.lineTo(Math.random() * width, Math.random() * height);
    ctx.stroke();
  }
  const slot = width / 8;
  captcha.code.split("").forEach((char, index) => {
    ctx.save();
    ctx.translate(slot * index + slot * 0.22, height * 0.68 + (Math.random() * 6 - 3));
    ctx.rotate((Math.random() - 0.5) * 0.32);
    ctx.font = `${Math.round(Math.min(28, Math.max(18, slot * 0.5)))}px "Times New Roman", Times, serif`;
    ctx.fillStyle = "#2a2a2a";
    ctx.fillText(char, 0, 0);
    ctx.restore();
  });
  for (let i = 0; i < 2; i += 1) {
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(8, 8 + Math.random() * 28);
    ctx.bezierCurveTo(width * 0.3, Math.random() * height, width * 0.7, Math.random() * height, width - 8, 8 + Math.random() * 28);
    ctx.stroke();
  }
}

function speakCaptcha() {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(captcha.code.split("").join(" "));
  utter.rate = 0.8;
  window.speechSynthesis.speak(utter);
}

async function runSearch(event) {
  event.preventDefault();
  const q = els.searchInput.value.trim();
  if (!q) {
    els.searchResults.hidden = true;
    els.searchResults.innerHTML = "";
    return;
  }
  const data = await getSearch(q);
  if (!data.results.length) {
    els.searchResults.hidden = false;
    els.searchResults.innerHTML = `<p class="finder-empty">No matches.</p>`;
    return;
  }
  els.searchResults.hidden = false;
  els.searchResults.innerHTML = data.results
    .map((item) => `<button type="button" data-date="${escapeHTML(item.date)}" data-month="${item.month}">${escapeHTML(item.date)} · ${escapeHTML(item.title)}</button>`)
    .join("");
}

els.searchForm.addEventListener("submit", (event) => {
  runSearch(event).catch((error) => {
    els.searchResults.hidden = false;
    els.searchResults.innerHTML = `<p class="finder-empty">Search failed.</p>`;
    console.error(error);
  });
});

els.searchHelp.addEventListener("click", toggleSearchNote);
els.captchaRefresh.addEventListener("click", drawCaptcha);
els.captchaAudio.addEventListener("click", speakCaptcha);
drawCaptcha();

els.searchResults.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-date]");
  if (!button) return;
  await loadMonth(Number(button.dataset.month));
  await openArticle(button.dataset.date);
});

els.previewBtn.addEventListener("click", async () => {
  state.preview = !state.preview;
  const url = new URL(location.href);
  if (state.preview) url.searchParams.set("preview", "1");
  else url.searchParams.delete("preview");
  history.replaceState({}, "", url);
  await loadMonth(state.month);
});

window.addEventListener("resize", () => {
  drawCaptcha();
  if (!state.openDate) return;
  const panel = els.depot.querySelector(".article-slot");
  const slot = els.depot.querySelector(`[data-date="${state.openDate}"]`);
  if (panel && slot) placeArticle(slot, panel);
});

tickClock();
setInterval(tickClock, 1000);

const startMonth = currentMonthFromToday(
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date())
);
loadMonth(startMonth).catch((error) => {
  console.error(error);
});
