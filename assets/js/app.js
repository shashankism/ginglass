const STORAGE_KEYS = {
  saved: "quotlly_saved_v1",
  loved: "quotlly_loved_v1",
  theme: "quotlly_theme_v1",
  fontScale: "quotlly_font_v1"
};

// Illustrated SVG Portrait Palettes (background, coat/attire, skin tone, hair color)
const PORTRAIT_THEMES = [
  { bg: "#E0F2FE", coat: "#0F766E", skin: "#F3C6A5", hair: "#1E293B" },
  { bg: "#FEF3C7", coat: "#7C2D12", skin: "#E7B58F", hair: "#292524" },
  { bg: "#EDE9FE", coat: "#4C1D95", skin: "#F5D0B5", hair: "#3F3F46" },
  { bg: "#DCFCE7", coat: "#14532D", skin: "#D99B72", hair: "#18181B" },
  { bg: "#FCE7F3", coat: "#831843", skin: "#F2C1A0", hair: "#44403C" },
  { bg: "#E2E8F0", coat: "#1E293B", skin: "#C98A63", hair: "#0F172A" }
];

// Iconic author visual overrides for recognizable SVG portraits
const ICONIC_PORTRAITS = {
  "albert-einstein": { bg: "#DBEAFE", coat: "#334155", skin: "#F3C6A5", hair: "#F8FAFC", hairStyle: "wild", mustache: true, glasses: false },
  "william-shakespeare": { bg: "#FEF3C7", coat: "#581C87", skin: "#F5D0B5", hair: "#57534E", hairStyle: "bald-sides", beard: true, ruff: true },
  "mark-twain": { bg: "#F1F5F9", coat: "#475569", skin: "#F3C6A5", hair: "#F8FAFC", hairStyle: "wavy", mustache: true },
  "abraham-lincoln": { bg: "#E2E8F0", coat: "#0F172A", skin: "#E7B58F", hair: "#1E293B", hairStyle: "tophat", beard: true },
  "mahatma-gandhi": { bg: "#FEF9C3", coat: "#F8FAFC", skin: "#C98A63", hair: "#94A3B8", hairStyle: "bald", glasses: true, mustache: true },
  "steve-jobs": { bg: "#F1F5F9", coat: "#09090B", skin: "#F3C6A5", hair: "#3F3F46", hairStyle: "short", glasses: true, beard: true },
  "oprah-winfrey": { bg: "#FCE7F3", coat: "#9D174D", skin: "#8D5524", hair: "#1C1917", hairStyle: "voluminous", glasses: true },
  "oscar-wilde": { bg: "#EDE9FE", coat: "#312E81", skin: "#F5D0B5", hair: "#44403C", hairStyle: "parted" },
  "friedrich-nietzsche": { bg: "#E2E8F0", coat: "#1E293B", skin: "#F3C6A5", hair: "#3F3F46", hairStyle: "parted", mustache: true },
  "rabindranath-tagore": { bg: "#FEF3C7", coat: "#78350F", skin: "#D99B72", hair: "#F1F5F9", hairStyle: "long", beard: true },
  "swami-vivekananda": { bg: "#FFEDD5", coat: "#C2410C", skin: "#D99B72", hair: "#1E293B", hairStyle: "turban" },
  "confucius": { bg: "#FEF3C7", coat: "#1E3A8A", skin: "#E7B58F", hair: "#E2E8F0", hairStyle: "cap", beard: true },
  "aristotle": { bg: "#F3E8FF", coat: "#6B21A8", skin: "#E7B58F", hair: "#94A3B8", hairStyle: "curly", beard: true },
  "plato": { bg: "#E0E7FF", coat: "#3730A3", skin: "#E7B58F", hair: "#CBD5E1", hairStyle: "curly", beard: true },
  "seneca": { bg: "#F1F5F9", coat: "#475569", skin: "#E7B58F", hair: "#CBD5E1", hairStyle: "short", beard: true },
  "jane-austen": { bg: "#FCE7F3", coat: "#831843", skin: "#F5D0B5", hair: "#57534E", hairStyle: "bonnet" },
  "maya-angelou": { bg: "#FEF3C7", coat: "#B45309", skin: "#8D5524", hair: "#1C1917", hairStyle: "headwrap" }
};

const ICON_HEART_OUTLINE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
const ICON_HEART_FILLED = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
const ICON_WA = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
const ICON_X = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
const ICON_SHARE = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>';

const memoryCache = new Map();
let activeCardPayload = null;

function isFileProtocol() {
  return window.location.protocol === "file:";
}

function getRootPrefix() {
  return window.location.pathname.includes("/authors/") ? "../" : "./";
}

// Creative address bar URL: clean /authors/<name>.html for top 50, and ?voice=<name> for universal viewer
function authorPageHref(slug) {
  return `./author.html?author=${encodeURIComponent(slug)}`;
}

function getQuoteDeepLink(authorSlug, quoteId) {
  if (isFileProtocol()) {
    const base = new URL(authorPageHref(authorSlug), window.location.href);
    base.hash = quoteId;
    return base.href;
  }
  return `https://quotlly.com/author.html?author=${encodeURIComponent(authorSlug)}#${encodeURIComponent(quoteId)}`;
}

function getShardForSlug(slug = "") {
  const first = String(slug || "").trim().charAt(0).toLowerCase();
  return /^[a-z]$/.test(first) ? first : "other";
}

async function fetchJSON(relPath) {
  const normalized = relPath.replace(/^\.?\//, "");
  if (memoryCache.has(normalized)) return memoryCache.get(normalized);

  if (isFileProtocol()) {
    if (normalized === "data/authors-index.json" && Array.isArray(window.__QUOTLLY_EMBEDDED_INDEX__)) {
      memoryCache.set(normalized, window.__QUOTLLY_EMBEDDED_INDEX__);
      return window.__QUOTLLY_EMBEDDED_INDEX__;
    }
    const shardMatch = normalized.match(/^data\/([a-z0-9]+)\.json$/);
    if (shardMatch && window.__QUOTLLY_EMBEDDED_SHARDS__ && Object.prototype.hasOwnProperty.call(window.__QUOTLLY_EMBEDDED_SHARDS__, shardMatch[1])) {
      const val = window.__QUOTLLY_EMBEDDED_SHARDS__[shardMatch[1]];
      memoryCache.set(normalized, val);
      return val;
    }
  }

  const url = `${getRootPrefix()}${normalized}`;
  try {
    const cached = sessionStorage.getItem(`qjson:${url}`);
    if (cached) {
      const parsed = JSON.parse(cached);
      memoryCache.set(normalized, parsed);
      return parsed;
    }
  } catch (_) {}

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load ${url}`);
  const data = await res.json();
  memoryCache.set(normalized, data);

  try {
    sessionStorage.setItem(`qjson:${url}`, JSON.stringify(data));
  } catch (_) {}

  return data;
}

function prefetchShardForSlug(slug) {
  const shard = getShardForSlug(slug);
  fetchJSON(`data/${shard}.json`).catch(() => {});
}

function formatBirthDate(isoDate) {
  if (!isoDate || !/^-?\d{1,4}-\d{2}-\d{2}$/.test(isoDate.trim())) return "";
  const match = isoDate.trim().match(/^(-?\d{1,4})-(\d{2})-(\d{2})$/);
  if (!match) return "";
  const yearNum = Number(match[1]);
  const monthNum = Number(match[2]);
  const dayNum = Number(match[3]);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  if (monthNum < 1 || monthNum > 12 || dayNum < 1 || dayNum > 31) return "";
  const monthName = months[monthNum - 1];
  if (yearNum < 0) return `${monthName} ${dayNum}, ${Math.abs(yearNum)} BCE`;
  if (yearNum < 500) return `${monthName} ${dayNum}, ${yearNum} CE`;
  return `${monthName} ${dayNum}, ${yearNum}`;
}

function getTodayMonthDay() {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${mm}-${dd}`;
}

// Illustrated SVG Portrait Generator (renders bespoke vector author portraits with 0 KB external image files)
function renderAuthorPortraitSVG(name = "", slug = "", size = 64) {
  let hash = 0;
  const key = slug || name;
  for (let i = 0; i < key.length; i++) {
    hash = key.charCodeAt(i) + ((hash << 5) - hash);
  }
  const absH = Math.abs(hash);
  const basePal = PORTRAIT_THEMES[absH % PORTRAIT_THEMES.length];
  const custom = ICONIC_PORTRAITS[slug] || {};
  const bg = custom.bg || basePal.bg;
  const coat = custom.coat || basePal.coat;
  const skin = custom.skin || basePal.skin;
  const hair = custom.hair || basePal.hair;

  const hairStyles = ["parted", "short", "wavy", "curly", "voluminous"];
  const hairStyle = custom.hairStyle || hairStyles[(absH >> 3) % hairStyles.length];
  const hasGlasses = typeof custom.glasses === "boolean" ? custom.glasses : (absH % 5 === 0);
  const hasBeard = typeof custom.beard === "boolean" ? custom.beard : (absH % 6 === 1);
  const hasMustache = typeof custom.mustache === "boolean" ? custom.mustache : (absH % 7 === 2);
  const hasRuff = Boolean(custom.ruff);

  let backHairSVG = "";
  let frontHairSVG = "";

  if (hairStyle === "long") {
    backHairSVG = `<path d="M16 26 C14 44, 18 52, 22 54 L42 54 C46 52, 50 44, 48 26 Z" fill="${hair}"/>`;
    frontHairSVG = `<path d="M19 25 C20 13, 44 13, 45 25 C41 19, 23 19, 19 25 Z" fill="${hair}"/>`;
  } else if (hairStyle === "wild") {
    backHairSVG = `<circle cx="19" cy="22" r="7" fill="${hair}"/><circle cx="45" cy="22" r="7" fill="${hair}"/><circle cx="24" cy="15" r="7" fill="${hair}"/><circle cx="40" cy="15" r="7" fill="${hair}"/><circle cx="32" cy="13" r="7" fill="${hair}"/>`;
  } else if (hairStyle === "curly") {
    backHairSVG = `<circle cx="20" cy="20" r="6" fill="${hair}"/><circle cx="44" cy="20" r="6" fill="${hair}"/><circle cx="26" cy="14" r="6" fill="${hair}"/><circle cx="38" cy="14" r="6" fill="${hair}"/><circle cx="32" cy="13" r="6" fill="${hair}"/>`;
  } else if (hairStyle === "voluminous") {
    backHairSVG = `<ellipse cx="32" cy="24" rx="18" ry="15" fill="${hair}"/>`;
    frontHairSVG = `<path d="M19 24 C22 14, 42 14, 45 24 C40 18, 24 18, 19 24 Z" fill="${hair}"/>`;
  } else if (hairStyle === "tophat") {
    frontHairSVG = `<rect x="21" y="5" width="22" height="14" rx="2" fill="#1E293B"/><rect x="15" y="18" width="34" height="3" rx="1.5" fill="#0F172A"/>`;
  } else if (hairStyle === "turban") {
    frontHairSVG = `<path d="M18 22 C18 10, 46 10, 46 22 C41 18, 23 18, 18 22 Z" fill="#EA580C"/><path d="M21 15 L43 21 M43 15 L21 21" stroke="#FDBA74" stroke-width="1.5"/>`;
  } else if (hairStyle === "headwrap") {
    frontHairSVG = `<path d="M18 23 C18 10, 46 10, 46 23 C40 19, 24 19, 18 23 Z" fill="#D97706"/><circle cx="32" cy="13" r="4" fill="#F59E0B"/>`;
  } else if (hairStyle === "bonnet") {
    backHairSVG = `<circle cx="32" cy="23" r="16" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>`;
    frontHairSVG = `<path d="M20 24 C22 16, 42 16, 44 24 C39 19, 25 19, 20 24 Z" fill="${hair}"/>`;
  } else if (hairStyle === "cap") {
    frontHairSVG = `<path d="M18 20 L46 20 L42 11 L22 11 Z" fill="#1E293B"/><rect x="15" y="19" width="34" height="3" rx="1.5" fill="#334155"/>`;
  } else if (hairStyle === "bald-sides") {
    backHairSVG = `<circle cx="19" cy="24" r="4.5" fill="${hair}"/><circle cx="45" cy="24" r="4.5" fill="${hair}"/>`;
  } else if (hairStyle === "bald") {
    frontHairSVG = "";
  } else if (hairStyle === "wavy") {
    frontHairSVG = `<path d="M19 25 C19 12, 45 12, 45 25 C42 18, 34 21, 32 17 C29 21, 22 18, 19 25 Z" fill="${hair}"/>`;
  } else {
    // parted / short
    frontHairSVG = `<path d="M19 25 C19 12, 45 12, 45 25 C41 17, 25 16, 19 25 Z" fill="${hair}"/>`;
  }

  const beardSVG = hasBeard
    ? `<path d="M21 31 C21 41, 43 41, 43 31 C41 37, 23 37, 21 31 Z" fill="${hair}" opacity="0.9"/>`
    : "";
  const mustacheSVG = hasMustache
    ? `<path d="M26 33 Q32 30.5 38 33 Q32 34.5 26 33 Z" fill="${hair}"/>`
    : "";
  const glassesSVG = hasGlasses
    ? `<g stroke="#1E293B" stroke-width="1.4" fill="none"><circle cx="27.5" cy="26.5" r="3.4"/><circle cx="36.5" cy="26.5" r="3.4"/><line x1="30.9" y1="26.5" x2="33.1" y2="26.5"/></g>`
    : "";
  const ruffSVG = hasRuff
    ? `<ellipse cx="32" cy="43" rx="12" ry="3.5" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>`
    : "";

  const safeName = escapeHTML(name);
  const clipId = `clip-${String(slug || absH).replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return `<svg class="author-portrait" width="${size}" height="${size}" viewBox="0 0 64 64" role="img" aria-label="Portrait of ${safeName}">
    <defs><clipPath id="${clipId}"><circle cx="32" cy="32" r="31"/></clipPath></defs>
    <g clip-path="url(#${clipId})">
      <circle cx="32" cy="32" r="32" fill="${bg}"/>
      ${backHairSVG}
      <path d="M14 64 C15 49, 23 44, 32 44 C41 44, 49 49, 50 64 Z" fill="${coat}"/>
      <rect x="28" y="36" width="8" height="10" rx="3" fill="${skin}"/>
      ${ruffSVG}
      <ellipse cx="32" cy="27" rx="11.5" ry="13.5" fill="${skin}"/>
      <circle cx="27.5" cy="26.5" r="1.3" fill="#18181B"/>
      <circle cx="36.5" cy="26.5" r="1.3" fill="#18181B"/>
      <path d="M29 34.5 Q32 36.5 35 34.5" stroke="#7C2D12" stroke-width="1.3" stroke-linecap="round" fill="none"/>
      ${beardSVG}
      ${mustacheSVG}
      ${glassesSVG}
      ${frontHairSVG}
    </g>
    <circle cx="32" cy="32" r="31" fill="none" stroke="#000000" stroke-opacity="0.08" stroke-width="1.5"/>
  </svg>`;
}

function toParagraphs(value) {
  if (Array.isArray(value)) return value.map(v => String(v || "").trim()).filter(Boolean);
  if (typeof value === "string" && value.trim()) return value.split(/\n\n+/).map(p => p.trim()).filter(Boolean);
  return [];
}

function getStoredList(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch (_) {
    return [];
  }
}

function setStoredList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (_) {}
}

function getSavedQuotes() {
  return getStoredList(STORAGE_KEYS.saved);
}

function setSavedQuotes(list) {
  setStoredList(STORAGE_KEYS.saved, list);
  updateCountsUI();
}

function getLovedQuotes() {
  return getStoredList(STORAGE_KEYS.loved);
}

function setLovedQuotes(list) {
  setStoredList(STORAGE_KEYS.loved, list);
  updateCountsUI();
}

function toggleSaveQuote(item) {
  const current = getSavedQuotes();
  const idx = current.findIndex(x => x.id === item.id);
  if (idx >= 0) current.splice(idx, 1);
  else current.unshift(item);
  setSavedQuotes(current);
  updateCountsUI();
  renderCollectionSections();
}

function toggleLoveQuote(item) {
  const current = getLovedQuotes();
  const idx = current.findIndex(x => x.id === item.id);
  if (idx >= 0) current.splice(idx, 1);
  else current.unshift(item);
  setLovedQuotes(current);
  updateCountsUI();
  renderCollectionSections();
}

function updateCountsUI() {
  const savedCount = getSavedQuotes().length;
  const lovedCount = getLovedQuotes().length;
  document.querySelectorAll("#saved-count").forEach(el => { el.textContent = String(savedCount); });
  document.querySelectorAll("#loved-count").forEach(el => { el.textContent = String(lovedCount); });
}

function initPreferences() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  if (savedTheme === "dark") document.body.dataset.theme = "dark";

  const savedScale = Number(localStorage.getItem(STORAGE_KEYS.fontScale) || "1");
  if (savedScale >= 0.9 && savedScale <= 1.25) {
    document.documentElement.style.setProperty("--font-scale", String(savedScale));
  }

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const isDark = document.body.dataset.theme === "dark";
    if (isDark) {
      delete document.body.dataset.theme;
      localStorage.setItem(STORAGE_KEYS.theme, "light");
    } else {
      document.body.dataset.theme = "dark";
      localStorage.setItem(STORAGE_KEYS.theme, "dark");
    }
  });

  const adjustFont = delta => {
    const current = Number(getComputedStyle(document.documentElement).getPropertyValue("--font-scale") || "1");
    const next = Math.min(1.25, Math.max(0.9, Number((current + delta).toFixed(2))));
    document.documentElement.style.setProperty("--font-scale", String(next));
    localStorage.setItem(STORAGE_KEYS.fontScale, String(next));
  };

  document.getElementById("font-inc")?.addEventListener("click", () => adjustFont(0.05));
  document.getElementById("font-dec")?.addEventListener("click", () => adjustFont(-0.05));
  document.getElementById("focus-mode-btn")?.addEventListener("click", () => {
    document.body.classList.toggle("focus-mode");
  });

  updateCountsUI();
  initCardModal();
}



function speakQuote(text, authorName) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(`${text}${authorName ? ` — ${authorName}` : ""}`);
  utter.rate = 0.96;
  window.speechSynthesis.speak(utter);
}

function buildQuoteCardHTML(quote, authorName, authorSlug) {
  const quoteId = quote.id || `${authorSlug}-${Math.random().toString(36).slice(2, 7)}`;
  const moodSlug = normalizeMoodSlug(quote.mood);
  const meanings = toParagraphs(quote.meaning);
  const takeaways = toParagraphs(quote.takeaway);
  const isSaved = getSavedQuotes().some(x => x.id === quoteId);
  const isLoved = getLovedQuotes().some(x => x.id === quoteId);

  const shareText = `"${quote.text}" — ${authorName}`;
  const deepUrl = getQuoteDeepLink(authorSlug, quoteId);
  const waHref = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText}
${deepUrl}`)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(deepUrl)}`;

  const meaningHTML = meanings.length
    ? `<div class="quote-block"><h3>Meaning</h3>${meanings.map(p => `<p>${escapeHTML(p)}</p>`).join("")}</div>`
    : "";

  const takeawayHTML = takeaways.length
    ? `<div class="quote-block"><h3>Key Takeaway</h3><ul>${takeaways.map(t => `<li>${escapeHTML(t)}</li>`).join("")}</ul></div>`
    : "";

  return `<article class="quote-card" id="${escapeHTML(quoteId)}" data-mood="${moodSlug}" data-length="${escapeHTML(quote.length_tier || "medium")}">
    <div>
      <div class="quote-card-top">
        ${renderMoodBadge(moodSlug)}
        <span class="quote-author-inline"><a href="${authorPageHref(escapeHTML(authorSlug))}" onmouseenter="window.__qPrefetch('${escapeHTML(authorSlug)}')">${escapeHTML(authorName)}</a></span>
      </div>
      <blockquote class="quote-text">&ldquo;${escapeHTML(quote.text)}&rdquo;</blockquote>
      ${meaningHTML}
      ${takeawayHTML}
    </div>
    <div class="quote-actions">
      <button type="button" class="btn-ghost act-love${isLoved ? " loved" : ""}" data-id="${escapeAttr(quoteId)}" data-text="${escapeAttr(quote.text)}" data-author="${escapeAttr(authorName)}" data-slug="${escapeAttr(authorSlug)}" aria-pressed="${isLoved ? "true" : "false"}" title="Love this quote">${isLoved ? ICON_HEART_FILLED : ICON_HEART_OUTLINE} <span>${isLoved ? "Loved" : "Love"}</span></button>
      <button type="button" class="btn-ghost act-copy" data-text="${escapeAttr(quote.text)}" data-author="${escapeAttr(authorName)}">Copy</button>
      <button type="button" class="btn-ghost act-listen" data-text="${escapeAttr(quote.text)}" data-author="${escapeAttr(authorName)}">Listen</button>
      <button type="button" class="btn-ghost act-card" data-text="${escapeAttr(quote.text)}" data-author="${escapeAttr(authorName)}" data-slug="${escapeAttr(authorSlug)}">Card</button>
      <button type="button" class="btn-ghost act-save" data-id="${escapeAttr(quoteId)}" data-text="${escapeAttr(quote.text)}" data-author="${escapeAttr(authorName)}" data-slug="${escapeAttr(authorSlug)}">${isSaved ? "Saved" : "Save"}</button>
      <a class="btn-ghost" href="${waHref}" target="_blank" rel="noopener noreferrer" title="Share on WhatsApp">${ICON_WA} <span>WhatsApp</span></a>
      <a class="btn-ghost" href="${xHref}" target="_blank" rel="noopener noreferrer" title="Share on X">${ICON_X} <span>Post</span></a>
      <button type="button" class="btn-ghost act-share" data-id="${escapeAttr(quoteId)}" data-text="${escapeAttr(quote.text)}" data-author="${escapeAttr(authorName)}" data-slug="${escapeAttr(authorSlug)}" title="Share or copy direct link">${ICON_SHARE} <span>Share</span></button>
    </div>
  </article>`;
}

function attachQuoteCardEvents(container) {
  container.querySelectorAll(".act-love").forEach(btn => {
    btn.addEventListener("click", () => {
      toggleLoveQuote({
        id: btn.dataset.id,
        text: btn.dataset.text,
        author: btn.dataset.author,
        slug: btn.dataset.slug
      });
      const nowLoved = getLovedQuotes().some(x => x.id === btn.dataset.id);
      btn.classList.toggle("loved", nowLoved);
      btn.classList.remove("pop");
      void btn.offsetWidth;
      btn.classList.add("pop");
      btn.setAttribute("aria-pressed", nowLoved ? "true" : "false");
      btn.innerHTML = `${nowLoved ? ICON_HEART_FILLED : ICON_HEART_OUTLINE} <span>${nowLoved ? "Loved" : "Love"}</span>`;
    });
  });

  container.querySelectorAll(".act-copy").forEach(btn => {
    btn.addEventListener("click", async () => {
      const msg = `"${btn.dataset.text}" — ${btn.dataset.author}`;
      try { await navigator.clipboard.writeText(msg); } catch (_) {}
      const prev = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => { btn.textContent = prev; }, 1400);
    });
  });

  container.querySelectorAll(".act-listen").forEach(btn => {
    btn.addEventListener("click", () => speakQuote(btn.dataset.text, btn.dataset.author));
  });

  container.querySelectorAll(".act-card").forEach(btn => {
    btn.addEventListener("click", () => openCardModal({
      id: btn.dataset.id || "",
      text: btn.dataset.text,
      author: btn.dataset.author,
      slug: btn.dataset.slug
    }));
  });

  container.querySelectorAll(".act-save").forEach(btn => {
    btn.addEventListener("click", () => {
      toggleSaveQuote({
        id: btn.dataset.id,
        text: btn.dataset.text,
        author: btn.dataset.author,
        slug: btn.dataset.slug
      });
      const nowSaved = getSavedQuotes().some(x => x.id === btn.dataset.id);
      btn.textContent = nowSaved ? "Saved" : "Save";
    });
  });

  container.querySelectorAll(".act-share").forEach(btn => {
    btn.addEventListener("click", async () => {
      const url = getQuoteDeepLink(btn.dataset.slug, btn.dataset.id);
      const text = `"${btn.dataset.text}" — ${btn.dataset.author}`;
      if (navigator.share) {
        try {
          await navigator.share({ title: `${btn.dataset.author} Quote — quotlly.com`, text, url });
          return;
        } catch (_) {}
      }
      try { await navigator.clipboard.writeText(`${text}
${url}`); } catch (_) {}
      const labelSpan = btn.querySelector("span");
      if (labelSpan) {
        const prev = labelSpan.textContent;
        labelSpan.textContent = "Link Copied";
        setTimeout(() => { labelSpan.textContent = prev; }, 1500);
      }
    });
  });
}

function renderCollectionSections() {
  const lovedSection = document.getElementById("loved-section");
  const lovedListEl = document.getElementById("loved-quotes-list");
  if (lovedSection && lovedListEl) {
    const loved = getLovedQuotes();
    if (!loved.length) {
      lovedSection.hidden = true;
    } else {
      lovedSection.hidden = false;
      lovedListEl.innerHTML = loved.map(item => `
        <div class="saved-item">
          <p><span style="color:var(--love);">&hearts;</span> &ldquo;${escapeHTML(item.text)}&rdquo; — <a href="${authorPageHref(escapeHTML(item.slug))}">${escapeHTML(item.author)}</a></p>
        </div>
      `).join("");
    }
  }

  const savedSection = document.getElementById("saved-section");
  const savedListEl = document.getElementById("saved-quotes-list");
  if (savedSection && savedListEl) {
    const saved = getSavedQuotes();
    if (!saved.length) {
      savedSection.hidden = true;
    } else {
      savedSection.hidden = false;
      savedListEl.innerHTML = saved.map(item => `
        <div class="saved-item">
          <p>&ldquo;${escapeHTML(item.text)}&rdquo; — <a href="${authorPageHref(escapeHTML(item.slug))}">${escapeHTML(item.author)}</a></p>
        </div>
      `).join("");
    }
  }
}

let activeCardSeed = Math.floor(Math.random() * 1000000);

function mulberry32(seed) {
  let a = seed >>> 0;
  return function() {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function openCardModal(payload) {
  const modal = document.getElementById("card-modal");
  if (!modal || !payload) return;
  activeCardPayload = payload;
  activeCardSeed = Math.floor(Math.random() * 1000000);
  setCardShareFeedback("Tip: Use <strong>Share Image</strong> or <strong>Copy Image</strong> to attach the PNG directly on mobile &amp; Instagram, or pick a social platform to post with the quote link.");
  modal.hidden = false;
  drawQuoteCanvas();
}

function initCardModal() {
  const modal = document.getElementById("card-modal");
  if (!modal) return;

  document.getElementById("close-modal-btn")?.addEventListener("click", () => { modal.hidden = true; });
  modal.addEventListener("click", e => { if (e.target === modal) modal.hidden = true; });

  ["card-ratio", "card-theme", "card-font", "card-bg-style", "card-frame"].forEach(id => {
    document.getElementById(id)?.addEventListener("change", drawQuoteCanvas);
  });

  document.getElementById("randomize-card-btn")?.addEventListener("click", () => {
    activeCardSeed = Math.floor(Math.random() * 1000000);
    const themeSel = document.getElementById("card-theme");
    const bgSel = document.getElementById("card-bg-style");
    const frameSel = document.getElementById("card-frame");
    if (themeSel) {
      const opts = [...themeSel.options];
      themeSel.value = opts[Math.floor(Math.random() * opts.length)].value;
    }
    if (bgSel) {
      const artOpts = ["orbs", "rings", "botanical", "grid", "constellation", "sunburst"];
      bgSel.value = artOpts[Math.floor(Math.random() * artOpts.length)];
    }
    if (frameSel) {
      const fOpts = [...frameSel.options];
      frameSel.value = fOpts[Math.floor(Math.random() * fOpts.length)].value;
    }
    drawQuoteCanvas();
  });

  document.getElementById("download-card-btn")?.addEventListener("click", () => {
    downloadActiveCardPNG();
  });

  modal.querySelectorAll("[data-card-share]").forEach(btn => {
    btn.addEventListener("click", () => handleCardSocialShare(btn.dataset.cardShare));
  });
}

function downloadActiveCardPNG() {
  const canvas = document.getElementById("quote-canvas");
  if (!canvas) return;
  const link = document.createElement("a");
  link.download = `${activeCardPayload?.slug || "quote"}-quotlly.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function setCardShareFeedback(msg) {
  const el = document.getElementById("card-share-feedback");
  if (el) el.innerHTML = msg;
}

async function handleCardSocialShare(platform) {
  const canvas = document.getElementById("quote-canvas");
  if (!canvas || !activeCardPayload) return;

  const quoteText = `“${activeCardPayload.text}” — ${activeCardPayload.author}`;
  const shareUrl = activeCardPayload.id
    ? getQuoteDeepLink(activeCardPayload.slug, activeCardPayload.id)
    : (isFileProtocol() ? `https://quotlly.com/author.html?author=${encodeURIComponent(activeCardPayload.slug)}` : new URL(authorPageHref(activeCardPayload.slug), window.location.href).href);
  const fullMessage = `${quoteText}\n\nRead meaning & key takeaway: ${shareUrl}`;

  if (platform === "copy-image") {
    try {
      const blob = await new Promise(res => canvas.toBlob(res, "image/png"));
      if (blob && navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        setCardShareFeedback("<strong>Image copied!</strong> Paste directly into WhatsApp Web, X, Facebook, or any editor.");
        return;
      }
    } catch (_) {}
    try { await navigator.clipboard.writeText(fullMessage); } catch (_) {}
    setCardShareFeedback("Clipboard image copy isn't supported here—quote &amp; link copied instead. Use <strong>Download PNG</strong> above to save the image.");
    return;
  }

  if (platform === "native" || platform === "instagram") {
    try {
      const blob = await new Promise(res => canvas.toBlob(res, "image/png"));
      if (blob && navigator.share) {
        const file = new File([blob], `${activeCardPayload.slug || "quote"}-quotlly.png`, { type: "image/png" });
        if (!navigator.canShare || navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `${activeCardPayload.author} Quote — quotlly.com`,
            text: quoteText,
            files: [file]
          });
          setCardShareFeedback("Shared quote card image!");
          return;
        }
      }
    } catch (err) {
      if (err && err.name === "AbortError") {
        setCardShareFeedback("Share cancelled. Click <strong>Download PNG</strong> anytime to save the card image.");
        return;
      }
    }

    try { await navigator.clipboard.writeText(fullMessage); } catch (_) {}
    if (platform === "instagram") {
      setCardShareFeedback("<strong>Caption copied!</strong> Click <strong>Download PNG</strong> above to save the image for your Instagram Post, Story, or Reel.");
    } else {
      setCardShareFeedback("<strong>Quote &amp; link copied!</strong> Click <strong>Download PNG</strong> above to save the card image.");
    }
    return;
  }

  const encodedText = encodeURIComponent(quoteText);
  const encodedFull = encodeURIComponent(fullMessage);
  const encodedUrl = encodeURIComponent(shareUrl);

  const urls = {
    whatsapp: `https://api.whatsapp.com/send?text=${encodedFull}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
    x: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    pinterest: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedText}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`
  };

  if (urls[platform]) {
    window.open(urls[platform], "_blank", "noopener,noreferrer");
    setCardShareFeedback(`Opened <strong>${platform.toUpperCase()}</strong> share with quote &amp; link. Use <strong>Download PNG</strong> above if you want the card image.`);
  }
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function getWrappedLines(ctx, text, maxWidth) {
  const paragraphs = String(text || "").split(/\n+/);
  const allLines = [];
  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (!words.length) continue;
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const testLine = current + " " + words[i];
      if (ctx.measureText(testLine).width <= maxWidth) {
        current = testLine;
      } else {
        allLines.push(current);
        current = words[i];
      }
    }
    allLines.push(current);
  }
  return allLines.length ? allLines : [String(text || "")];
}

function renderProceduralArt(ctx, width, height, pal, bgStyle, rng) {
  const styles = ["orbs", "rings", "botanical", "grid", "constellation", "sunburst"];
  const chosen = (!bgStyle || bgStyle === "auto")
    ? styles[Math.floor(rng() * styles.length)]
    : bgStyle;

  ctx.save();
  if (chosen === "orbs") {
    for (let i = 0; i < 6; i++) {
      const cx = rng() * width;
      const cy = rng() * height;
      const rad = (0.18 + rng() * 0.28) * Math.min(width, height);
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      grad.addColorStop(0, pal.artStrong);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (chosen === "rings") {
    const cx = width * (0.2 + rng() * 0.6);
    const cy = height * (0.2 + rng() * 0.6);
    ctx.strokeStyle = pal.artStroke;
    ctx.lineWidth = 2.5;
    for (let i = 1; i <= 8; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, i * (Math.min(width, height) * 0.085), 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (chosen === "botanical") {
    ctx.strokeStyle = pal.artStroke;
    ctx.fillStyle = pal.artStrong;
    ctx.lineWidth = 2.5;
    for (let s = 0; s < 4; s++) {
      const startX = rng() * width;
      const startY = height + 20;
      const endX = startX + (rng() - 0.5) * 320;
      const endY = height * (0.15 + rng() * 0.45);
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo((startX + endX) / 2 + 80, (startY + endY) / 2, endX, endY);
      ctx.stroke();
      for (let k = 1; k <= 5; k++) {
        const t = k / 6;
        const lx = startX + (endX - startX) * t;
        const ly = startY + (endY - startY) * t;
        const dir = k % 2 === 0 ? 1 : -1;
        ctx.beginPath();
        ctx.ellipse(lx + dir * 24, ly, 26, 11, dir * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (chosen === "grid") {
    ctx.strokeStyle = pal.artStroke;
    ctx.lineWidth = 1.5;
    const step = 72;
    for (let x = step; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = step; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  } else if (chosen === "constellation") {
    const pts = [];
    for (let i = 0; i < 18; i++) {
      pts.push({ x: rng() * width, y: rng() * height });
    }
    ctx.strokeStyle = pal.artStroke;
    ctx.lineWidth = 1.6;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        if (Math.hypot(dx, dy) < 280) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }
    ctx.fillStyle = pal.artStrong;
    for (const p of pts) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (chosen === "sunburst") {
    const cx = width / 2;
    const cy = height * 0.14;
    const maxR = Math.hypot(width, height);
    ctx.strokeStyle = pal.artStroke;
    ctx.lineWidth = 2;
    const rays = 24;
    for (let i = 0; i < rays; i++) {
      const ang = (i / rays) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * maxR, cy + Math.sin(ang) * maxR);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawQuoteCanvas() {
  const canvas = document.getElementById("quote-canvas");
  if (!canvas || !activeCardPayload) return;
  const ratio = document.getElementById("card-ratio")?.value || "square";
  const theme = document.getElementById("card-theme")?.value || "paper";
  const fontChoice = document.getElementById("card-font")?.value || "serif";
  const bgStyle = document.getElementById("card-bg-style")?.value || "auto";
  const frameStyle = document.getElementById("card-frame")?.value || "double";

  const dims = {
    square: [1080, 1080],
    portrait: [1080, 1350],
    story: [1080, 1920],
    landscape: [1920, 1080]
  };
  const [width, height] = dims[ratio] || [1080, 1080];
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const rng = mulberry32(activeCardSeed);

  const themes = {
    paper: {
      bg: "#F6F1E7", card: "#FFFDF9", border: "#DFD5C5",
      text: "#1C1917", muted: "#57534E", accent: "#0F766E",
      watermark: "rgba(15, 118, 110, 0.12)",
      artStrong: "rgba(15, 118, 110, 0.16)",
      artStroke: "rgba(15, 118, 110, 0.14)"
    },
    midnight: {
      bg: "#090E1A", card: "#131C31", border: "#263554",
      text: "#F8FAFC", muted: "#94A3B8", accent: "#38BDF8",
      watermark: "rgba(56, 189, 248, 0.14)",
      artStrong: "rgba(56, 189, 248, 0.20)",
      artStroke: "rgba(56, 189, 248, 0.16)"
    },
    sage: {
      bg: "#E4ECE6", card: "#F7FBF8", border: "#C5D6CA",
      text: "#14261C", muted: "#476252", accent: "#1F5138",
      watermark: "rgba(31, 81, 56, 0.12)",
      artStrong: "rgba(31, 81, 56, 0.17)",
      artStroke: "rgba(31, 81, 56, 0.14)"
    },
    terracotta: {
      bg: "#F7EAE0", card: "#FFF9F5", border: "#E5CBB8",
      text: "#2C1810", muted: "#7C4D3B", accent: "#C2410C",
      watermark: "rgba(194, 65, 12, 0.12)",
      artStrong: "rgba(194, 65, 12, 0.17)",
      artStroke: "rgba(194, 65, 12, 0.14)"
    },
    royal: {
      bg: "#12132B", card: "#1B1E42", border: "#353A75",
      text: "#F5F3FF", muted: "#C4B5FD", accent: "#A78BFA",
      watermark: "rgba(167, 139, 250, 0.15)",
      artStrong: "rgba(167, 139, 250, 0.22)",
      artStroke: "rgba(167, 139, 250, 0.16)"
    },
    rose: {
      bg: "#F8ECEE", card: "#FFF9FA", border: "#E8CBD1",
      text: "#2D151B", muted: "#7A4954", accent: "#BE123C",
      watermark: "rgba(190, 18, 60, 0.11)",
      artStrong: "rgba(190, 18, 60, 0.16)",
      artStroke: "rgba(190, 18, 60, 0.13)"
    },
    obsidian: {
      bg: "#111111", card: "#191919", border: "#3A3222",
      text: "#FAF6EE", muted: "#C7B89B", accent: "#D4AF37",
      watermark: "rgba(212, 175, 55, 0.14)",
      artStrong: "rgba(212, 175, 55, 0.20)",
      artStroke: "rgba(212, 175, 55, 0.15)"
    }
  };
  const pal = themes[theme] || themes.paper;

  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, width, height);
  renderProceduralArt(ctx, width, height, pal, bgStyle, rng);

  const padX = ratio === "landscape" ? 96 : (ratio === "story" ? 76 : 68);
  const padY = ratio === "story" ? 130 : (ratio === "portrait" ? 88 : 68);
  const cardX = padX;
  const cardY = padY;
  const cardW = width - padX * 2;
  const cardH = height - padY * 2;

  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.10)";
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 14;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.fillStyle = pal.card;
  ctx.fill();
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.clip();
  ctx.globalAlpha = 0.42;
  renderProceduralArt(ctx, width, height, pal, bgStyle, rng);
  ctx.restore();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 3;
  ctx.stroke();

  if (frameStyle === "double") {
    drawRoundedRect(ctx, cardX + 18, cardY + 18, cardW - 36, cardH - 36, 22);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  } else if (frameStyle === "corners") {
    const cLen = 44;
    const inset = 26;
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cardX + inset, cardY + inset + cLen);
    ctx.lineTo(cardX + inset, cardY + inset);
    ctx.lineTo(cardX + inset + cLen, cardY + inset);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cardX + cardW - inset - cLen, cardY + inset);
    ctx.lineTo(cardX + cardW - inset, cardY + inset);
    ctx.lineTo(cardX + cardW - inset, cardY + inset + cLen);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cardX + inset, cardY + cardH - inset - cLen);
    ctx.lineTo(cardX + inset, cardY + cardH - inset);
    ctx.lineTo(cardX + inset + cLen, cardY + cardH - inset);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cardX + cardW - inset - cLen, cardY + cardH - inset);
    ctx.lineTo(cardX + cardW - inset, cardY + cardH - inset);
    ctx.lineTo(cardX + cardW - inset, cardY + cardH - inset - cLen);
    ctx.stroke();
  }

  const centerX = width / 2;
  ctx.fillStyle = pal.accent;
  drawRoundedRect(ctx, centerX - 54, cardY + 54, 108, 7, 4);
  ctx.fill();

  ctx.fillStyle = pal.watermark;
  ctx.font = "700 210px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("“", centerX, cardY + 225);

  const rawQuote = `“${activeCardPayload.text}”`;
  const maxTextW = cardW - (ratio === "landscape" ? 220 : 140);
  const len = rawQuote.length;
  let fontSize = ratio === "story" ? 56 : (ratio === "landscape" ? 46 : 48);
  if (len > 260) fontSize = ratio === "story" ? 42 : (ratio === "landscape" ? 33 : 34);
  else if (len > 170) fontSize = ratio === "story" ? 48 : (ratio === "landscape" ? 38 : 39);
  else if (len < 75) fontSize = ratio === "story" ? 66 : (ratio === "landscape" ? 54 : 56);

  const fontSpec = fontChoice === "sans"
    ? `600 ${fontSize}px system-ui, -apple-system, sans-serif`
    : fontChoice === "italic"
      ? `italic 600 ${fontSize}px Georgia, serif`
      : `600 ${fontSize}px Georgia, serif`;

  const lineHeight = Math.round(fontSize * 1.44);
  ctx.font = fontSpec;
  const lines = getWrappedLines(ctx, rawQuote, maxTextW);

  const textBlockH = lines.length * lineHeight;
  const footerBlockH = 155;
  const usableTop = cardY + 140;
  const usableBottom = cardY + cardH - footerBlockH;
  const startY = Math.max(usableTop + fontSize, usableTop + ((usableBottom - usableTop - textBlockH) / 2) + fontSize * 0.75);

  ctx.fillStyle = pal.text;
  ctx.textAlign = "center";
  lines.forEach((ln, idx) => {
    ctx.fillText(ln, centerX, startY + idx * lineHeight);
  });

  const ruleY = cardY + cardH - 164;
  ctx.strokeStyle = pal.accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(centerX - 48, ruleY);
  ctx.lineTo(centerX + 48, ruleY);
  ctx.stroke();

  ctx.fillStyle = pal.text;
  ctx.font = "700 34px system-ui, -apple-system, sans-serif";
  ctx.fillText(activeCardPayload.author.toUpperCase(), centerX, ruleY + 52);

  ctx.fillStyle = pal.accent;
  ctx.font = "700 24px system-ui, -apple-system, sans-serif";
  ctx.fillText("QUOTLLY.COM", centerX, ruleY + 98);

  ctx.textAlign = "left";
}

function bindAuthorAutocomplete(indexList) {
  const searchInput = document.getElementById("author-search");
  const searchResults = document.getElementById("search-results");
  if (!searchInput || !searchResults || !Array.isArray(indexList)) return;
  let timer;
  searchInput.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        searchResults.hidden = true;
        searchResults.innerHTML = "";
        return;
      }
      const matches = indexList.filter(a => a.name.toLowerCase().includes(q)).slice(0, 12);
      searchResults.hidden = false;
      searchResults.innerHTML = matches.length
        ? matches.map(m => `<a class="search-hit" href="${authorPageHref(escapeHTML(m.slug))}" onmouseenter="window.__qPrefetch('${escapeHTML(m.slug)}')"><span class="search-hit-left">${renderAuthorPortraitSVG(m.name, m.slug, 36)}<span>${escapeHTML(m.name)}</span></span><span class="muted-tag">${m.quote_count} ${m.quote_count === 1 ? "quote" : "quotes"}</span></a>`).join("")
        : `<div class="search-empty">No matching author found.</div>`;
    }, 100);
  });
}

async function initHomePage() {
  let indexList = [];
  try {
    indexList = await fetchJSON("data/authors-index.json");
  } catch (_) {
    return;
  }

  const totalQuotes = indexList.reduce((acc, a) => acc + (a.quote_count || 0), 0);
  const totalEl = document.getElementById("total-authors-count");
  if (totalEl) totalEl.textContent = `${indexList.length.toLocaleString()} Authors · ${totalQuotes.toLocaleString()} Quotes`;

  bindAuthorAutocomplete(indexList);
  initGlobalQuoteSearch(indexList);

  const mmdd = getTodayMonthDay();
  const bornToday = indexList.filter(a => typeof a.birth_date === "string" && a.birth_date.slice(5) === mmdd);
  const btSection = document.getElementById("born-today-section");
  const btGrid = document.getElementById("born-today-grid");
  const btDate = document.getElementById("born-today-date");
  if (btSection && btGrid && bornToday.length) {
    btSection.hidden = false;
    if (btDate) btDate.textContent = formatBirthDate(bornToday[0].birth_date).replace(/, \d{4}( CE| BCE)?$/, "");
    const cards = await Promise.all(bornToday.slice(0, 4).map(async a => {
      const shard = await fetchJSON(`data/${getShardForSlug(a.slug)}.json`);
      const full = shard[a.slug];
      const firstQuote = full?.quotes?.[0]?.text || "";
      return `<div class="spotlight-card"><div class="spotlight-head">${renderAuthorPortraitSVG(a.name, a.slug, 48)}<div><h3><a href="${authorPageHref(escapeHTML(a.slug))}">${escapeHTML(a.name)}</a></h3><span class="muted-tag">${escapeHTML(formatBirthDate(a.birth_date))}</span></div></div>${firstQuote ? `<p class="spotlight-quote">&ldquo;${escapeHTML(firstQuote)}&rdquo;</p>` : ""}</div>`;
    }));
    btGrid.innerHTML = cards.join("");
  }

  const qotdEl = document.getElementById("qotd-container");
  const loadRandomQuote = async () => {
    if (!qotdEl || !indexList.length) return;
    const pick = indexList[Math.floor(Math.random() * indexList.length)];
    const shard = await fetchJSON(`data/${getShardForSlug(pick.slug)}.json`);
    const author = shard[pick.slug];
    if (!author?.quotes?.length) return;
    const q = author.quotes[Math.floor(Math.random() * author.quotes.length)];
    qotdEl.innerHTML = buildQuoteCardHTML(q, author.name, author.slug);
    attachQuoteCardEvents(qotdEl);
  };
  loadRandomQuote();
  document.getElementById("surprise-quote-btn")?.addEventListener("click", loadRandomQuote);

  const lettersBar = document.getElementById("az-letters");
  const authorListEl = document.getElementById("az-author-list");
  if (lettersBar && authorListEl) {
    const letters = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "#"];
    const renderLetter = letter => {
      lettersBar.querySelectorAll(".letter-btn").forEach(b => b.classList.toggle("active", b.dataset.letter === letter));
      const subset = letter === "#"
        ? indexList.filter(a => !/^[a-z]/i.test(a.name))
        : indexList.filter(a => a.name.toLowerCase().startsWith(letter.toLowerCase()));

      authorListEl.innerHTML = subset.length
        ? subset.map(a => `<a class="author-chip" href="${authorPageHref(escapeHTML(a.slug))}" onmouseenter="window.__qPrefetch('${escapeHTML(a.slug)}')">${renderAuthorPortraitSVG(a.name, a.slug, 38)}<div class="author-chip-info"><span class="author-chip-name">${escapeHTML(a.name)}</span><span class="muted-tag">${a.quote_count} ${a.quote_count === 1 ? "quote" : "quotes"}</span></div></a>`).join("")
        : `<p class="muted-tag">No authors under ${letter}.</p>`;
    };

    lettersBar.innerHTML = letters.map(l => `<button type="button" class="letter-btn" data-letter="${l}">${l}</button>`).join("");
    lettersBar.querySelectorAll(".letter-btn").forEach(btn => {
      btn.addEventListener("click", () => renderLetter(btn.dataset.letter));
    });

    renderLetter("A");
  }

  renderCollectionSections();
  document.getElementById("clear-loved-btn")?.addEventListener("click", () => { setLovedQuotes([]); renderCollectionSections(); });
  document.getElementById("clear-saved-btn")?.addEventListener("click", () => { setSavedQuotes([]); renderCollectionSections(); });
}

async function initAuthorPage() {
  const params = new URLSearchParams(window.location.search);
  const voiceParam = params.get("voice") || params.get("author") || params.get("slug");
  const slug = (voiceParam || document.body.dataset.authorSlug || "").trim().toLowerCase();
  const feedElEarly = document.getElementById("quotes-feed");
  if (!slug) {
    document.getElementById("author-name").textContent = "Author Not Specified";
    if (feedElEarly) feedElEarly.innerHTML = `<p class="muted-tag">No author selected. <a href="./index.html#az-index">Browse all authors &rarr;</a></p>`;
    return;
  }

  let shard;
  try {
    shard = await fetchJSON(`data/${getShardForSlug(slug)}.json`);
  } catch (_) {
    document.getElementById("author-name").textContent = "Unable to Load Author";
    if (feedElEarly) feedElEarly.innerHTML = `<p class="muted-tag">Could not load author data. Make sure <code>data/</code> (or <code>tools/data-bundle.js</code> locally) is available, or <a href="./index.html">return home</a>.</p>`;
    return;
  }

  const author = shard?.[slug];
  if (!author) {
    document.getElementById("author-name").textContent = "Author Not Found";
    if (feedElEarly) feedElEarly.innerHTML = `<p class="muted-tag">We couldn't find that author profile. <a href="./index.html#az-index">Browse all authors &rarr;</a></p>`;
    return;
  }

  const quotes = Array.isArray(author.quotes) ? author.quotes : [];

  document.getElementById("crumb-name").textContent = author.name;
  document.getElementById("author-name").textContent = author.name;
  const mobileTitleEl = document.getElementById("mobile-author-title");
  if (mobileTitleEl) mobileTitleEl.textContent = author.name;
  const mobileSubEl = document.getElementById("mobile-author-subtitle");
  if (mobileSubEl) mobileSubEl.textContent = `${quotes.length} ${quotes.length === 1 ? "Quote" : "Quotes"}`;

  const mobileToggleBtn = document.getElementById("mobile-filter-toggle");
  const sideColEl = document.querySelector(".side-col");
  if (mobileToggleBtn && sideColEl) {
    mobileToggleBtn.addEventListener("click", () => {
      const isOpen = sideColEl.classList.toggle("mobile-tools-open");
      mobileToggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      mobileToggleBtn.innerHTML = isOpen ? "&times; Hide Search &amp; Filters" : "&#128269; Search &amp; Filters";
      if (isOpen) {
        const searchPanel = document.getElementById("author-search-panel");
        searchPanel?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        document.getElementById("quote-keyword-search")?.focus({ preventScroll: true });
      }
    });
  }
  document.getElementById("author-avatar-slot").innerHTML = renderAuthorPortraitSVG(author.name, author.slug, 84);

  if (window.location.pathname.endsWith("author.html")) {
    document.title = `${author.name} Quotes, Meanings & Takeaways — quotlly.com`;
    const canonicalUrl = `https://quotlly.com/author.html?author=${encodeURIComponent(author.slug)}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.content = `Read ${quotes.length} curated ${author.name} quotes with multi-paragraph meanings, practical key takeaways, and downloadable quote cards on quotlly.com.`;
    }
  }

  const roleEl = document.getElementById("author-role");
  if (author.era_or_role && roleEl) {
    roleEl.textContent = author.era_or_role;
    roleEl.hidden = false;
  }

  const birthEl = document.getElementById("author-birth");
  const idxEntry = Array.isArray(window.__QUOTLLY_INDEX__) ? window.__QUOTLLY_INDEX__.find(x => x.slug === author.slug) : null;
  const rawBirth = author.birth_date || idxEntry?.birth_date || "";
  const formattedBirth = formatBirthDate(rawBirth);
  if (birthEl) {
    birthEl.textContent = formattedBirth ? `Born: ${formattedBirth}` : (rawBirth ? `Born: ${rawBirth}` : "Born: Date not listed");
    birthEl.hidden = false;
  }
  const countEl = document.getElementById("author-quote-count");
  if (countEl) countEl.textContent = `${quotes.length} ${quotes.length === 1 ? "Quote" : "Quotes"}`;

  const introEl = document.getElementById("author-intro");
  const introParagraphs = toParagraphs(author.intro);
  if (introEl && introParagraphs.length) {
    introEl.innerHTML = introParagraphs.map(p => `<p>${escapeHTML(p)}</p>`).join("");
  }

  // Render Books & Essential Works (Amazon & Flipkart affiliate-ready links)
  const booksSection = document.getElementById("author-books-section");
  const booksListEl = document.getElementById("author-books-list");
  if (booksSection && booksListEl && Array.isArray(author.books) && author.books.length) {
    booksListEl.innerHTML = author.books.map(b => {
      const amzBtn = b.amazon_url
        ? `<a class="book-btn" href="${escapeAttr(b.amazon_url)}" target="_blank" rel="nofollow sponsored noopener noreferrer">Amazon &rarr;</a>`
        : "";
      const fkBtn = b.flipkart_url
        ? `<a class="book-btn" href="${escapeAttr(b.flipkart_url)}" target="_blank" rel="nofollow sponsored noopener noreferrer">Flipkart &rarr;</a>`
        : "";
      return `<div class="book-item">
        <span class="book-title">${escapeHTML(b.title)}</span>
        ${b.note ? `<span class="book-note">${escapeHTML(b.note)}</span>` : ""}
        <div class="book-links">${amzBtn}${fkBtn}</div>
      </div>`;
    }).join("");
    booksSection.hidden = false;
  }

  if (!isFileProtocol()) {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": author.name,
      "url": `https://quotlly.com/author.html?author=${encodeURIComponent(author.slug)}`,
      ...(author.birth_date ? { "birthDate": author.birth_date } : {}),
      ...(author.era_or_role ? { "description": author.era_or_role } : {})
    };
    const ldScript = document.createElement("script");
    ldScript.type = "application/ld+json";
    ldScript.textContent = JSON.stringify(schema);
    document.head.appendChild(ldScript);
  }

  let indexList = [];
  try { indexList = await fetchJSON("data/authors-index.json"); } catch (_) {}
  if (Array.isArray(indexList) && indexList.length) window.__QUOTLLY_INDEX__ = indexList;
  bindAuthorAutocomplete(indexList);

  const moodBar = document.getElementById("mood-filters");
  const keywordInput = document.getElementById("quote-keyword-search");
  const filteredCountLabel = document.getElementById("filtered-count-label");
  let activeMood = "all";
  let activeLength = "all";
  let activeKeyword = "";

  if (keywordInput) {
    keywordInput.addEventListener("input", () => {
      activeKeyword = keywordInput.value.trim().toLowerCase();
      renderFilteredQuotes(true);
    });
    keywordInput.addEventListener("search", () => {
      activeKeyword = keywordInput.value.trim().toLowerCase();
      renderFilteredQuotes(true);
    });
  }

  if (moodBar) {
    const presentMoods = [...new Set(quotes.map(q => normalizeMoodSlug(q.mood)))];
    moodBar.innerHTML = [
      `<button type="button" class="chip active" data-mood="all">All Moods</button>`,
      ...presentMoods.map(m => `<button type="button" class="chip" data-mood="${m}">${MOOD_LABELS[m] || m}</button>`)
    ].join("");

    moodBar.querySelectorAll(".chip").forEach(btn => {
      btn.addEventListener("click", () => {
        activeMood = btn.dataset.mood;
        moodBar.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === btn));
        renderFilteredQuotes(true);
      });
    });
  }

  document.querySelectorAll("[data-length]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeLength = btn.dataset.length;
      document.querySelectorAll("[data-length]").forEach(c => c.classList.toggle("active", c === btn));
      renderFilteredQuotes(true);
    });
  });

  const feedEl = document.getElementById("quotes-feed");
  const paginationEl = document.getElementById("quotes-pagination");
  const QUOTES_PER_PAGE = 12;
  let currentPage = 1;
  let initialHashHandled = false;

  function renderFilteredQuotes(resetPage = true) {
    if (!feedEl) return;
    if (resetPage) currentPage = 1;

    const filtered = quotes.filter(q => {
      const mOk = activeMood === "all" || normalizeMoodSlug(q.mood) === activeMood;
      const lOk = activeLength === "all" || (q.length_tier || "medium") === activeLength;
      const qHaystack = [
        q.text || "",
        Array.isArray(q.meaning) ? q.meaning.join(" ") : (q.meaning || ""),
        Array.isArray(q.key_takeaway) ? q.key_takeaway.join(" ") : (q.key_takeaway || ""),
        Array.isArray(q.takeaway) ? q.takeaway.join(" ") : (q.takeaway || ""),
        Array.isArray(q.tags) ? q.tags.join(" ") : ""
      ].join(" ").toLowerCase();
      const kOk = !activeKeyword || qHaystack.includes(activeKeyword);
      return mOk && lOk && kOk;
    });

    // If URL has a deep-link #q-id on initial load, jump directly to the page containing that quote
    if (!initialHashHandled && window.location.hash) {
      initialHashHandled = true;
      const targetId = window.location.hash.slice(1);
      const foundIdx = filtered.findIndex(q => q.id === targetId);
      if (foundIdx >= 0) {
        currentPage = Math.floor(foundIdx / QUOTES_PER_PAGE) + 1;
      }
    }

    const totalPages = Math.max(1, Math.ceil(filtered.length / QUOTES_PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;
    const startIdx = (currentPage - 1) * QUOTES_PER_PAGE;
    const pageSlice = filtered.slice(startIdx, startIdx + QUOTES_PER_PAGE);

    if (filteredCountLabel) {
      filteredCountLabel.textContent = filtered.length === quotes.length
        ? `${quotes.length} total`
        : `${filtered.length} of ${quotes.length}`;
    }

    feedEl.innerHTML = pageSlice.length
      ? pageSlice.map(q => buildQuoteCardHTML(q, author.name, author.slug)).join("")
      : `<p class="muted-tag">No quotes match your current search or filter.</p>`;

    attachQuoteCardEvents(feedEl);

    if (paginationEl) {
      if (filtered.length <= QUOTES_PER_PAGE) {
        paginationEl.hidden = true;
        paginationEl.innerHTML = "";
      } else {
        paginationEl.hidden = false;
        const fromNum = startIdx + 1;
        const toNum = Math.min(startIdx + QUOTES_PER_PAGE, filtered.length);
        paginationEl.innerHTML = `
          <span class="pagination-status">Showing ${fromNum}–${toNum} of ${filtered.length} quotes (Page ${currentPage} of ${totalPages})</span>
          <div class="pagination-controls">
            <button type="button" class="btn-page" id="page-prev-btn" ${currentPage <= 1 ? "disabled" : ""}>&larr; Previous</button>
            <button type="button" class="btn-page" id="page-next-btn" ${currentPage >= totalPages ? "disabled" : ""}>Next &rarr;</button>
            <button type="button" class="btn-page" id="page-top-btn">Top &uarr;</button>
          </div>
        `;
        document.getElementById("page-prev-btn")?.addEventListener("click", () => {
          if (currentPage > 1) {
            currentPage--;
            renderFilteredQuotes(false);
            feedEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
        document.getElementById("page-next-btn")?.addEventListener("click", () => {
          if (currentPage < totalPages) {
            currentPage++;
            renderFilteredQuotes(false);
            feedEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
        document.getElementById("page-top-btn")?.addEventListener("click", () => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
    }

    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) target.classList.add("highlight-quote");
    }
  }
  renderFilteredQuotes(true);

  if (Array.isArray(author.related_authors) && author.related_authors.length) {
    const relSection = document.getElementById("related-authors-section");
    const relGrid = document.getElementById("related-authors-grid");
    if (relSection && relGrid) {
      const relItems = author.related_authors.map(rSlug => {
        const found = indexList.find(x => x.slug === rSlug);
        return {
          slug: rSlug,
          name: found?.name || rSlug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())
        };
      });
      relGrid.innerHTML = relItems.map(item => `
        <a class="author-chip" href="${authorPageHref(escapeHTML(item.slug))}" onmouseenter="window.__qPrefetch('${escapeHTML(item.slug)}')">
          ${renderAuthorPortraitSVG(item.name, item.slug, 36)}
          <span>${escapeHTML(item.name)}</span>
        </a>
      `).join("");
      relSection.hidden = false;
    }
  }
}

function escapeHTML(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str = "") {
  return escapeHTML(str).replace(/'/g, "&#39;");
}

window.__qPrefetch = prefetchShardForSlug;

document.addEventListener("DOMContentLoaded", () => {
  initPreferences();
  const pageType = document.body.dataset.page;
  if (pageType === "home") initHomePage();
  if (pageType === "author") initAuthorPage();
});


function initGlobalQuoteSearch(indexList) {
  const input = document.getElementById("quote-global-search");
  const moodBar = document.getElementById("quote-search-moods");
  const resultsEl = document.getElementById("quote-search-results");
  const statusEl = document.getElementById("quote-search-status");
  if (!input || !resultsEl || !Array.isArray(indexList)) return;

  let activeMood = "all";
  let timer;
  let corpusCache = null;

  async function ensureCorpus() {
    if (corpusCache) return corpusCache;
    const shards = [..."abcdefghijklmnopqrstuvwxyz", "other"];
    const loaded = await Promise.all(
      shards.map(s => fetchJSON(`data/${s}.json`).catch(() => ({})))
    );
    const items = [];
    for (const shardObj of loaded) {
      if (!shardObj || typeof shardObj !== "object") continue;
      for (const [slug, authorObj] of Object.entries(shardObj)) {
        const aName = authorObj?.name || slug;
        const qList = Array.isArray(authorObj?.quotes) ? authorObj.quotes : [];
        for (const q of qList) {
          items.push({
            authorName: aName,
            authorSlug: slug,
            quote: q,
            haystack: [
              q.text || "",
              aName,
              Array.isArray(q.meaning) ? q.meaning.join(" ") : (q.meaning || ""),
              Array.isArray(q.takeaway) ? q.takeaway.join(" ") : (q.takeaway || ""),
              Array.isArray(q.tags) ? q.tags.join(" ") : ""
            ].join(" ").toLowerCase()
          });
        }
      }
    }
    corpusCache = items;
    return corpusCache;
  }

  async function runQuoteSearch() {
    const q = input.value.trim().toLowerCase();
    if (!q && activeMood === "all") {
      resultsEl.hidden = true;
      resultsEl.innerHTML = "";
      if (statusEl) statusEl.textContent = "Type a word, phrase, or topic";
      return;
    }

    if (statusEl) statusEl.textContent = "Searching quotes...";
    const corpus = await ensureCorpus();
    const matches = corpus.filter(entry => {
      const moodOk = activeMood === "all" || normalizeMoodSlug(entry.quote.mood) === activeMood;
      const textOk = !q || entry.haystack.includes(q);
      return moodOk && textOk;
    });

    const shown = matches.slice(0, 12);
    resultsEl.hidden = false;
    if (statusEl) {
      statusEl.textContent = matches.length === 0
        ? "0 matching quotes"
        : matches.length > 12
          ? `Showing top 12 of ${matches.length.toLocaleString()} matches`
          : `${matches.length} ${matches.length === 1 ? "match" : "matches"}`;
    }

    resultsEl.innerHTML = shown.length
      ? shown.map(m => buildQuoteCardHTML(m.quote, m.authorName, m.authorSlug)).join("")
      : `<p class="muted-tag">No quotes matched "${escapeHTML(input.value.trim())}". Try another keyword or mood.</p>`;

    attachQuoteCardEvents(resultsEl);
  }

  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(runQuoteSearch, 120);
  });
  input.addEventListener("search", () => {
    clearTimeout(timer);
    runQuoteSearch();
  });

  if (moodBar) {
    moodBar.querySelectorAll("[data-qmood]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeMood = btn.dataset.qmood;
        moodBar.querySelectorAll("[data-qmood]").forEach(c => c.classList.toggle("active", c === btn));
        runQuoteSearch();
      });
    });
  }
}
