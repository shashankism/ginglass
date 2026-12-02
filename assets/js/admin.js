(() => {
  const DRAFT_STORAGE_KEY = "quotlly_admin_workspace_v1";
  const MOODS = ["calm", "determined", "reflective", "uplifting", "bold", "wise"];

  let authorsIndex = [];
  let shards = {};
  let activeSlug = "";
  let dirtySlugs = new Set();

  function slugify(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "untitled-author";
  }

  function shardKeyForSlug(slug) {
    const first = (slug || "")[0]?.toLowerCase() || "";
    return /^[a-z]$/.test(first) ? first : "other";
  }

  function inferLengthTier(text) {
    const len = String(text || "").trim().length;
    if (len <= 95) return "short";
    if (len <= 210) return "medium";
    return "long";
  }

  function showToast(msg) {
    const el = document.getElementById("admin-toast");
    if (!el) return;
    el.innerHTML = msg;
    el.hidden = false;
  }

  function updateStatusBadges() {
    const statsEl = document.getElementById("admin-stats-badge");
    const dirtyEl = document.getElementById("admin-dirty-badge");
    const totalQuotes = authorsIndex.reduce((acc, a) => acc + (a.quote_count || 0), 0);
    if (statsEl) {
      statsEl.textContent = `${authorsIndex.length.toLocaleString()} Authors · ${totalQuotes.toLocaleString()} Quotes`;
    }
    if (dirtyEl) {
      dirtyEl.textContent = `${dirtySlugs.size} modified ${dirtySlugs.size === 1 ? "author" : "authors"}`;
      dirtyEl.classList.toggle("dirty", dirtySlugs.size > 0);
    }
  }

  function persistDraft() {
    try {
      const modifiedAuthors = {};
      dirtySlugs.forEach(slug => {
        const sk = shardKeyForSlug(slug);
        if (shards[sk] && shards[sk][slug]) {
          modifiedAuthors[slug] = shards[sk][slug];
        }
      });
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({
        dirtySlugs: [...dirtySlugs],
        modifiedAuthors
      }));
    } catch (_) {}
    updateStatusBadges();
  }

  function restoreDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.modifiedAuthors) {
        for (const [slug, authorObj] of Object.entries(parsed.modifiedAuthors)) {
          upsertAuthorInMemory(authorObj, false);
          dirtySlugs.add(slug);
        }
      }
    } catch (_) {}
  }

  async function loadInitialData() {
    if (Array.isArray(window.__QUOTLLY_EMBEDDED_INDEX__) && window.__QUOTLLY_EMBEDDED_SHARDS__) {
      authorsIndex = JSON.parse(JSON.stringify(window.__QUOTLLY_EMBEDDED_INDEX__));
      shards = JSON.parse(JSON.stringify(window.__QUOTLLY_EMBEDDED_SHARDS__));
    } else {
      const idxRes = await fetch("./data/authors-index.json");
      authorsIndex = await idxRes.json();
      const letters = [..."abcdefghijklmnopqrstuvwxyz", "other"];
      await Promise.all(letters.map(async l => {
        try {
          const r = await fetch(`./data/${l}.json`);
          shards[l] = await r.json();
        } catch (_) {
          shards[l] = {};
        }
      }));
    }

    restoreDraft();
    updateStatusBadges();
    renderAuthorPicker("");
    const firstSlug = authorsIndex.find(a => a.slug === "albert-einstein")?.slug || authorsIndex[0]?.slug || "";
    if (firstSlug) selectAuthor(firstSlug);
  }

  function upsertAuthorInMemory(authorObj, markDirty = true) {
    const slug = slugify(authorObj.slug || authorObj.name);
    authorObj.slug = slug;
    const sk = shardKeyForSlug(slug);
    if (!shards[sk]) shards[sk] = {};
    shards[sk][slug] = authorObj;

    const qCount = Array.isArray(authorObj.quotes) ? authorObj.quotes.length : 0;
    const existingIdx = authorsIndex.findIndex(a => a.slug === slug);
    const indexRow = {
      name: authorObj.name || slug,
      slug,
      letter: sk,
      birth_date: authorObj.birth_date || "",
      quote_count: qCount
    };
    if (existingIdx >= 0) {
      authorsIndex[existingIdx] = indexRow;
    } else {
      authorsIndex.push(indexRow);
      authorsIndex.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (markDirty) {
      dirtySlugs.add(slug);
      persistDraft();
    }
  }

  function renderAuthorPicker(query) {
    const listEl = document.getElementById("admin-author-list");
    if (!listEl) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? authorsIndex.filter(a => a.name.toLowerCase().includes(q) || a.slug.includes(q))
      : authorsIndex;

    const slice = matches.slice(0, 120);
    listEl.innerHTML = slice.map(a => `
      <button type="button" class="author-pick-item ${a.slug === activeSlug ? "active" : ""}" data-pick-slug="${a.slug}">
        <span>${escapeHTML(a.name)} ${dirtySlugs.has(a.slug) ? "&#9679;" : ""}</span>
        <span class="muted-tag">${a.quote_count}</span>
      </button>
    `).join("") || `<div style="padding:10px;" class="muted-tag">No authors found. Click "+ New Author" to create one.</div>`;

    listEl.querySelectorAll("[data-pick-slug]").forEach(btn => {
      btn.addEventListener("click", () => selectAuthor(btn.dataset.pickSlug));
    });
  }

  function getActiveAuthor() {
    if (!activeSlug) return null;
    const sk = shardKeyForSlug(activeSlug);
    return shards[sk]?.[activeSlug] || null;
  }

  function selectAuthor(slug) {
    activeSlug = slug;
    const sk = shardKeyForSlug(slug);
    const author = shards[sk]?.[slug];
    if (!author) return;

    document.getElementById("ed-name").value = author.name || "";
    document.getElementById("ed-slug").value = author.slug || slug;
    document.getElementById("ed-role").value = author.era_or_role || "";
    document.getElementById("ed-birth").value = author.birth_date || "";
    document.getElementById("ed-intro").value = Array.isArray(author.intro) ? author.intro.join("\n\n") : (author.intro || "");
    document.getElementById("ed-related").value = Array.isArray(author.related_authors) ? author.related_authors.join(", ") : "";

    const shardBtn = document.getElementById("dl-active-shard-btn");
    if (shardBtn) shardBtn.textContent = `Download Active Shard (data/${sk}.json)`;

    const previewLink = document.getElementById("preview-live-author-link");
    if (previewLink) previewLink.href = `./author.html?author=${encodeURIComponent(slug)}`;

    renderBooksEditor(Array.isArray(author.books) ? author.books : []);
    renderQuotesEditor(Array.isArray(author.quotes) ? author.quotes : []);
    renderAuthorPicker(document.getElementById("admin-author-filter")?.value || "");
    refreshGeneratedCode();
  }

  function renderBooksEditor(books) {
    const wrap = document.getElementById("ed-books-list");
    if (!wrap) return;
    if (!books.length) {
      wrap.innerHTML = `<p class="muted-tag">No book links added yet. Click "+ Add Book" to attach recommended books.</p>`;
      return;
    }
    wrap.innerHTML = books.map((b, i) => `
      <div class="book-admin-row" data-book-idx="${i}">
        <input type="text" class="bk-title" placeholder="Book Title" value="${escapeAttr(b.title || "")}">
        <input type="text" class="bk-note" placeholder="Subtitle / Note" value="${escapeAttr(b.note || "")}">
        <input type="url" class="bk-amz" placeholder="Amazon URL" value="${escapeAttr(b.amazon_url || "")}">
        <input type="url" class="bk-fk" placeholder="Flipkart URL" value="${escapeAttr(b.flipkart_url || "")}">
        <button type="button" class="btn-ghost bk-del" title="Remove book">&times;</button>
      </div>
    `).join("");

    wrap.querySelectorAll(".bk-del").forEach(btn => {
      btn.addEventListener("click", () => {
        btn.closest(".book-admin-row")?.remove();
      });
    });
  }

  function collectBooksFromEditor() {
    const rows = [...document.querySelectorAll("#ed-books-list .book-admin-row")];
    return rows.map(row => {
      const title = row.querySelector(".bk-title")?.value.trim() || "";
      const note = row.querySelector(".bk-note")?.value.trim() || "";
      const authorName = document.getElementById("ed-name")?.value.trim() || "";
      const qStr = encodeURIComponent(`${title} ${authorName}`.trim());
      const amazon_url = row.querySelector(".bk-amz")?.value.trim() || (title ? `https://www.amazon.in/s?k=${qStr}` : "");
      const flipkart_url = row.querySelector(".bk-fk")?.value.trim() || (title ? `https://www.flipkart.com/search?q=${qStr}` : "");
      return { title, note, amazon_url, flipkart_url };
    }).filter(b => b.title);
  }

  function renderQuotesEditor(quotes) {
    const wrap = document.getElementById("ed-quotes-list");
    const countBadge = document.getElementById("tab-quote-count");
    if (countBadge) countBadge.textContent = String(quotes.length);
    if (!wrap) return;

    if (!quotes.length) {
      wrap.innerHTML = `<p class="muted-tag">No quotes yet for this author. Click "+ Add New Quote to This Author".</p>`;
      return;
    }

    wrap.innerHTML = quotes.map((q, idx) => {
      const meaningText = Array.isArray(q.meaning) ? q.meaning.join("\n\n") : (q.meaning || "");
      const takeawayText = Array.isArray(q.takeaway) ? q.takeaway.join("\n") : (q.takeaway || "");
      const tagsText = Array.isArray(q.tags) ? q.tags.join(", ") : "";
      const moodVal = (q.mood || "reflective").toLowerCase();

      return `
        <div class="quote-admin-card" data-quote-idx="${idx}">
          <div class="quote-admin-head">
            <strong>Quote #${idx + 1} <span class="muted-tag">(${escapeHTML(q.id || `q-custom-${idx + 1}`)})</span></strong>
            <button type="button" class="btn-ghost q-del-btn">Delete Quote</button>
          </div>
          <input type="hidden" class="q-id" value="${escapeAttr(q.id || `q-${Date.now()}-${idx}`)}">
          <div class="admin-field">
            <label>Quote Text *</label>
            <textarea class="q-text" rows="2">${escapeHTML(q.text || "")}</textarea>
          </div>
          <div class="admin-field">
            <label>Meaning (separate paragraphs with a blank line)</label>
            <textarea class="q-meaning" rows="3">${escapeHTML(meaningText)}</textarea>
          </div>
          <div class="admin-grid-2">
            <div class="admin-field">
              <label>Key Takeaway</label>
              <textarea class="q-takeaway" rows="2">${escapeHTML(takeawayText)}</textarea>
            </div>
            <div>
              <div class="admin-field">
                <label>Mood</label>
                <select class="q-mood">
                  ${MOODS.map(m => `<option value="${m}" ${m === moodVal ? "selected" : ""}>${m[0].toUpperCase() + m.slice(1)}</option>`).join("")}
                </select>
              </div>
              <div class="admin-field">
                <label>Tags (comma-separated)</label>
                <input type="text" class="q-tags" value="${escapeAttr(tagsText)}">
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    wrap.querySelectorAll(".q-del-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        btn.closest(".quote-admin-card")?.remove();
        const rem = document.querySelectorAll("#ed-quotes-list .quote-admin-card").length;
        if (countBadge) countBadge.textContent = String(rem);
      });
    });
  }

  function collectQuotesFromEditor() {
    const cards = [...document.querySelectorAll("#ed-quotes-list .quote-admin-card")];
    return cards.map((card, i) => {
      const text = card.querySelector(".q-text")?.value.trim() || "";
      const meaningRaw = card.querySelector(".q-meaning")?.value.trim() || "";
      const takeawayRaw = card.querySelector(".q-takeaway")?.value.trim() || "";
      const mood = card.querySelector(".q-mood")?.value || "reflective";
      const tags = (card.querySelector(".q-tags")?.value || "")
        .split(",")
        .map(t => t.trim().toLowerCase())
        .filter(Boolean);
      const id = card.querySelector(".q-id")?.value.trim() || `q-custom-${Date.now()}-${i}`;
      return {
        id,
        text,
        meaning: meaningRaw ? meaningRaw.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean) : [],
        takeaway: takeawayRaw ? takeawayRaw.split(/\n+/).map(p => p.trim()).filter(Boolean) : [],
        mood,
        category: tags[0] || mood,
        occasion: "daily-reflection",
        length_tier: inferLengthTier(text),
        tags
      };
    }).filter(q => q.text);
  }

  function saveCurrentAuthorFromForms() {
    const name = document.getElementById("ed-name")?.value.trim();
    if (!name) {
      showToast("Please enter an <strong>Author Name</strong> first.");
      return;
    }
    const rawSlug = document.getElementById("ed-slug")?.value.trim() || name;
    const slug = slugify(rawSlug);
    document.getElementById("ed-slug").value = slug;

    const existing = getActiveAuthor() || {};
    const introRaw = document.getElementById("ed-intro")?.value.trim() || "";
    const intro = introRaw ? introRaw.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean) : [];
    const related = (document.getElementById("ed-related")?.value || "")
      .split(",")
      .map(s => slugify(s))
      .filter(Boolean);

    // If slug changed from an existing author, remove old slug entry
    if (activeSlug && activeSlug !== slug) {
      const oldSk = shardKeyForSlug(activeSlug);
      if (shards[oldSk]) delete shards[oldSk][activeSlug];
      authorsIndex = authorsIndex.filter(a => a.slug !== activeSlug);
      dirtySlugs.delete(activeSlug);
    }

    const updatedObj = {
      name,
      slug,
      birth_date: document.getElementById("ed-birth")?.value.trim() || "",
      era_or_role: document.getElementById("ed-role")?.value.trim() || "Author & Thinker",
      intro,
      books: collectBooksFromEditor(),
      related_authors: related,
      quotes: collectQuotesFromEditor().length ? collectQuotesFromEditor() : (existing.quotes || [])
    };

    upsertAuthorInMemory(updatedObj, true);
    selectAuthor(slug);
    showToast(`Saved <strong>${escapeHTML(name)}</strong> (<code>${slug}</code>) to your local workspace! Use the <strong>Generated Code</strong> tab or <strong>Export &amp; Sync Files</strong> buttons on the left to update your repository.`);
  }

  function buildSitemapXML() {
    const today = new Date().toISOString().slice(0, 10);
    const core = [
      { loc: "https://quotlly.com/", freq: "daily", prio: "1.0" },
      { loc: "https://quotlly.com/about.html", freq: "monthly", prio: "0.6" },
      { loc: "https://quotlly.com/contact.html", freq: "monthly", prio: "0.5" },
      { loc: "https://quotlly.com/privacy.html", freq: "yearly", prio: "0.4" },
      { loc: "https://quotlly.com/terms.html", freq: "yearly", prio: "0.4" }
    ];
    const lines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    ];
    core.forEach(p => {
      lines.push(`  <url><loc>${p.loc}</loc><lastmod>${today}</lastmod><changefreq>${p.freq}</changefreq><priority>${p.prio}</priority></url>`);
    });
    [...authorsIndex].sort((a, b) => a.slug.localeCompare(b.slug)).forEach(a => {
      const prio = (a.quote_count || 0) >= 10 ? "0.8" : "0.7";
      lines.push(`  <url><loc>https://quotlly.com/author.html?author=${a.slug}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${prio}</priority></url>`);
    });
    lines.push("</urlset>", "");
    return lines.join("\n");
  }

  function buildNodePatchScript() {
    const modified = {};
    const targetSlugs = dirtySlugs.size ? [...dirtySlugs] : (activeSlug ? [activeSlug] : []);
    targetSlugs.forEach(slug => {
      const sk = shardKeyForSlug(slug);
      if (shards[sk]?.[slug]) modified[slug] = shards[sk][slug];
    });

    return `// Save as apply-quotlly-patch.js in your site root and run: node apply-quotlly-patch.js
const fs = require("fs");
const path = require("path");

const PATCH_AUTHORS = ${JSON.stringify(modified, null, 2)};

const dataDir = path.join(__dirname, "data");
const indexPath = path.join(dataDir, "authors-index.json");
const authorsIndex = JSON.parse(fs.readFileSync(indexPath, "utf8"));

for (const [slug, authorObj] of Object.entries(PATCH_AUTHORS)) {
  const first = slug[0]?.toLowerCase() || "";
  const letter = /^[a-z]$/.test(first) ? first : "other";
  const shardPath = path.join(dataDir, letter + ".json");
  const shard = fs.existsSync(shardPath) ? JSON.parse(fs.readFileSync(shardPath, "utf8")) : {};
  shard[slug] = authorObj;
  fs.writeFileSync(shardPath, JSON.stringify(shard), "utf8");

  const row = {
    name: authorObj.name,
    slug,
    letter,
    birth_date: authorObj.birth_date || "",
    quote_count: Array.isArray(authorObj.quotes) ? authorObj.quotes.length : 0
  };
  const i = authorsIndex.findIndex(a => a.slug === slug);
  if (i >= 0) authorsIndex[i] = row;
  else authorsIndex.push(row);
}

authorsIndex.sort((a, b) => a.name.localeCompare(b.name));
fs.writeFileSync(indexPath, JSON.stringify(authorsIndex), "utf8");

// Rebuild assets/js/data-bundle.js
const allShards = {};
for (const l of [..."abcdefghijklmnopqrstuvwxyz", "other"]) {
  const p = path.join(dataDir, l + ".json");
  allShards[l] = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : {};
}
const bundle =
  "window.__QUOTLLY_EMBEDDED_INDEX__ = " + JSON.stringify(authorsIndex) + ";\n" +
  "window.__QUOTLLY_EMBEDDED_SHARDS__ = " + JSON.stringify(allShards) + ";\n";
fs.writeFileSync(path.join(__dirname, "assets", "js", "data-bundle.js"), bundle, "utf8");
console.log("Updated " + Object.keys(PATCH_AUTHORS).length + " author(s) and rebuilt data-bundle.js!");
`;
  }

  function refreshGeneratedCode() {
    const mode = document.getElementById("code-target-select")?.value || "author-json";
    const box = document.getElementById("generated-code-box");
    if (!box) return;
    const author = getActiveAuthor();
    const sk = shardKeyForSlug(activeSlug);

    if (mode === "author-json") {
      box.value = author ? JSON.stringify({ [author.slug]: author }, null, 2) : "{}";
    } else if (mode === "full-shard") {
      box.value = JSON.stringify(shards[sk] || {}, null, 2);
    } else if (mode === "index-entry") {
      const row = authorsIndex.find(a => a.slug === activeSlug);
      box.value = row ? JSON.stringify(row, null, 2) : "{}";
    } else if (mode === "node-patch") {
      box.value = buildNodePatchScript();
    }
  }

  function triggerDownload(filename, textContent, mime = "application/json") {
    const blob = new Blob([textContent], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHTML(str).replace(/'/g, "&#39;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const savedTheme = localStorage.getItem("quotlly_theme");
    if (savedTheme === "dark") document.body.dataset.theme = "dark";
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      const next = document.body.dataset.theme === "dark" ? "light" : "dark";
      document.body.dataset.theme = next;
      localStorage.setItem("quotlly_theme", next);
    });

    // Tabs
    document.querySelectorAll("[data-admin-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.adminTab;
        document.querySelectorAll("[data-admin-tab]").forEach(b => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".admin-tab-panel").forEach(p => {
          p.hidden = p.id !== `tab-panel-${target}`;
        });
        if (target === "code") refreshGeneratedCode();
      });
    });

    document.getElementById("admin-author-filter")?.addEventListener("input", e => {
      renderAuthorPicker(e.target.value);
    });

    document.getElementById("new-author-btn")?.addEventListener("click", () => {
      activeSlug = "";
      document.getElementById("ed-name").value = "";
      document.getElementById("ed-slug").value = "";
      document.getElementById("ed-role").value = "Author & Thinker";
      document.getElementById("ed-birth").value = "";
      document.getElementById("ed-intro").value = "";
      document.getElementById("ed-related").value = "";
      renderBooksEditor([]);
      renderQuotesEditor([]);
      showToast("Creating a <strong>new author</strong>. Enter their details and quotes, then click <strong>Save Author Changes</strong>.");
      document.getElementById("ed-name").focus();
    });

    document.getElementById("ed-name")?.addEventListener("input", e => {
      if (!activeSlug) {
        document.getElementById("ed-slug").value = slugify(e.target.value);
      }
    });

    document.getElementById("add-book-row-btn")?.addEventListener("click", () => {
      const current = collectBooksFromEditor();
      current.push({ title: "", note: "", amazon_url: "", flipkart_url: "" });
      renderBooksEditor(current);
    });

    document.getElementById("add-quote-btn")?.addEventListener("click", () => {
      const current = collectQuotesFromEditor();
      current.unshift({
        id: `q-custom-${Date.now()}`,
        text: "",
        meaning: [],
        takeaway: [],
        mood: "wise",
        tags: []
      });
      renderQuotesEditor(current);
    });

    document.getElementById("save-author-profile-btn")?.addEventListener("click", saveCurrentAuthorFromForms);
    document.getElementById("save-quotes-btn")?.addEventListener("click", saveCurrentAuthorFromForms);

    document.getElementById("load-bulk-sample-btn")?.addEventListener("click", () => {
      const box = document.getElementById("bulk-json-input");
      if (box && !box.value.trim()) {
        box.value = box.placeholder;
      }
    });

    document.getElementById("apply-bulk-json-btn")?.addEventListener("click", () => {
      const raw = document.getElementById("bulk-json-input")?.value.trim();
      if (!raw) return;
      try {
        const parsed = JSON.parse(raw);
        const list = Array.isArray(parsed) ? parsed : Object.values(parsed);
        let applied = 0;
        for (const item of list) {
          if (!item || (!item.name && !item.slug)) continue;
          const slug = slugify(item.slug || item.name);
          const sk = shardKeyForSlug(slug);
          const prev = shards[sk]?.[slug] || {};
          const merged = {
            name: item.name || prev.name || slug,
            slug,
            birth_date: item.birth_date !== undefined ? item.birth_date : (prev.birth_date || ""),
            era_or_role: item.era_or_role || prev.era_or_role || "Author & Thinker",
            intro: Array.isArray(item.intro)
              ? item.intro
              : (typeof item.intro === "string" && item.intro.trim()
                  ? item.intro.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean)
                  : (prev.intro || [])),
            books: Array.isArray(item.books) ? item.books : (prev.books || []),
            related_authors: Array.isArray(item.related_authors) ? item.related_authors : (prev.related_authors || []),
            quotes: Array.isArray(item.quotes)
              ? item.quotes.map((q, idx) => ({
                  id: q.id || `q-${slug}-${Date.now()}-${idx}`,
                  text: q.text || "",
                  meaning: Array.isArray(q.meaning) ? q.meaning : (q.meaning ? [q.meaning] : []),
                  takeaway: Array.isArray(q.takeaway) ? q.takeaway : (q.takeaway ? [q.takeaway] : []),
                  mood: q.mood || "reflective",
                  category: q.category || (q.tags?.[0] || q.mood || "wisdom"),
                  occasion: q.occasion || "daily-reflection",
                  length_tier: q.length_tier || inferLengthTier(q.text),
                  tags: Array.isArray(q.tags) ? q.tags : []
                })).filter(q => q.text)
              : (prev.quotes || [])
          };
          upsertAuthorInMemory(merged, true);
          applied++;
        }
        renderAuthorPicker(document.getElementById("admin-author-filter")?.value || "");
        if (list[0]) selectAuthor(slugify(list[0].slug || list[0].name));
        showToast(`Applied batch update to <strong>${applied}</strong> ${applied === 1 ? "author" : "authors"}! Download your updated shard(s), <code>authors-index.json</code>, or <code>data-bundle.js</code>.`);
      } catch (err) {
        showToast(`<strong>Invalid JSON:</strong> ${escapeHTML(err.message)}`);
      }
    });

    document.getElementById("code-target-select")?.addEventListener("change", refreshGeneratedCode);

    document.getElementById("copy-generated-code-btn")?.addEventListener("click", async () => {
      const box = document.getElementById("generated-code-box");
      if (!box) return;
      try {
        await navigator.clipboard.writeText(box.value);
        showToast("Copied generated code to clipboard!");
      } catch (_) {
        box.select();
        document.execCommand("copy");
        showToast("Selected generated code — press Ctrl+C / Cmd+C to copy.");
      }
    });

    document.getElementById("download-generated-code-btn")?.addEventListener("click", () => {
      const mode = document.getElementById("code-target-select")?.value || "author-json";
      const box = document.getElementById("generated-code-box");
      if (!box) return;
      const sk = shardKeyForSlug(activeSlug);
      const filenameMap = {
        "author-json": `${activeSlug || "author"}.json`,
        "full-shard": `${sk}.json`,
        "index-entry": `${activeSlug || "author"}-index.json`,
        "node-patch": "apply-quotlly-patch.js"
      };
      const mime = mode === "node-patch" ? "application/javascript" : "application/json";
      triggerDownload(filenameMap[mode] || "export.json", box.value, mime);
    });

    document.getElementById("dl-active-shard-btn")?.addEventListener("click", () => {
      const sk = shardKeyForSlug(activeSlug);
      triggerDownload(`${sk}.json`, JSON.stringify(shards[sk] || {}));
    });

    document.getElementById("dl-authors-index-btn")?.addEventListener("click", () => {
      triggerDownload("authors-index.json", JSON.stringify(authorsIndex));
    });

    document.getElementById("dl-data-bundle-btn")?.addEventListener("click", () => {
      const bundle =
        "window.__QUOTLLY_EMBEDDED_INDEX__ = " + JSON.stringify(authorsIndex) + ";\n" +
        "window.__QUOTLLY_EMBEDDED_SHARDS__ = " + JSON.stringify(shards) + ";\n";
      triggerDownload("data-bundle.js", bundle, "application/javascript");
    });

    document.getElementById("dl-sitemap-btn")?.addEventListener("click", () => {
      triggerDownload("sitemap.xml", buildSitemapXML(), "application/xml");
    });

    document.getElementById("admin-reset-draft-btn")?.addEventListener("click", () => {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
      dirtySlugs.clear();
      loadInitialData().then(() => {
        showToast("Cleared local draft edits and reloaded the original bundled dataset.");
      });
    });

    loadInitialData();
  });
})();
