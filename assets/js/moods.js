const MOOD_ICONS = {
  calm: '<svg class="mood-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12c2.5-3 5.5-3 8 0s5.5 3 8 0 4-3 4-3"/><path d="M2 17c2.5-3 5.5-3 8 0s5.5 3 8 0 4-3 4-3"/></svg>',
  determined: '<svg class="mood-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
  reflective: '<svg class="mood-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  uplifting: '<svg class="mood-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>',
  bold: '<svg class="mood-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  wise: '<svg class="mood-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>'
};

const MOOD_LABELS = {
  calm: "Calm",
  determined: "Determined",
  reflective: "Reflective",
  uplifting: "Uplifting",
  bold: "Bold",
  wise: "Wise"
};

function normalizeMoodSlug(mood) {
  const clean = String(mood || "").trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(MOOD_ICONS, clean) ? clean : "reflective";
}

function renderMoodBadge(moodSlug) {
  const slug = normalizeMoodSlug(moodSlug);
  const label = MOOD_LABELS[slug] || "Reflective";
  return '<span class="mood-badge mood-' + slug + '">' + MOOD_ICONS[slug] + '<span>' + label + '</span></span>';
}
