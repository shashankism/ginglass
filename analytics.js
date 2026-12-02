/* ==========================================================================
   Google Analytics 4 (GA4) Configuration — quotlly.com
   --------------------------------------------------------------------------
   HOW TO ENABLE GOOGLE ANALYTICS:
   1. Open Google Analytics (analytics.google.com) -> Admin -> Data Streams -> Web
   2. Copy your Measurement ID (starts with "G-", e.g. "G-ABC123XYZ9")
   3. Replace the empty string below with your Measurement ID and save:
   ========================================================================== */
window.QUOTLLY_GA_ID = "G-E2PKHR6HYJ";

(function initQuottlyAnalytics() {
  const gaId = (window.QUOTLLY_GA_ID || "").trim();
  if (!gaId || !/^G-[A-Z0-9]+$/i.test(gaId)) return;

  // Skip firing on local file:// preview so test views don't pollute live reports
  if (window.location.protocol === "file:") return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(script);

  gtag("js", new Date());
  gtag("config", gaId, { anonymize_ip: true });
})();
