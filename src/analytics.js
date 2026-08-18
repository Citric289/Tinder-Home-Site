// ─── GOOGLE ANALYTICS 4 ──────────────────────────────────────────────────────
// Loads Google Analytics only when a Measurement ID is provided via VITE_GA_ID
// (set it in Vercel → Project → Settings → Environment Variables, e.g.
// "G-XXXXXXXXXX"). With no ID — local dev, or before GA is configured — every
// function here is a no-op: no script loads and nothing is tracked. This mirrors
// how the live market data uses VITE_FRED_API_KEY. See ANALYTICS.md for setup.

const GA_ID = import.meta.env.VITE_GA_ID;

// Inject the gtag.js library and initialise it. We turn OFF the automatic
// page_view because this is a single-page app — page views are sent manually by
// trackPageView() so blog posts, guides, and each market register individually.
export function initAnalytics() {
  if (!GA_ID || typeof window === "undefined") return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_ID, { send_page_view: false });
}

// Record a virtual page view for the current in-app screen. Called once on load
// and again whenever the visible "page" changes (market, post, or guide).
export function trackPageView(path) {
  if (!GA_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}
