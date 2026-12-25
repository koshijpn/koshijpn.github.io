// Shared analytics bootstrap. GTM provides the event layer; GA4 and Clarity
// are loaded directly once because neither is in the published container.
(() => {
  const containerId = "GTM-T6BQ47G3";
  const measurementId = "G-ZKZNCJZ6DF";
  const clarityId = "xy6zsg56uc";
  const csp = "default-src 'self'; connect-src 'self' https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.doubleclick.net https://koshijpn.com https://api.github.com https://*.google-analytics.com https://*.analytics.google.com https://*.clarity.ms https://c.bing.com; img-src 'self' https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.doubleclick.net data: https://*.google-analytics.com https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self' https://pagead2.googlesyndication.com https://*.googlesyndication.com https://www.googletagmanager.com https://*.clarity.ms; frame-src https://www.googletagmanager.com https://*.googlesyndication.com https://*.doubleclick.net https://*.clarity.ms; object-src 'none'; base-uri 'self'; form-action 'self' https://koshijpn.com; upgrade-insecure-requests";
  if (!document.querySelector('meta[http-equiv="Content-Security-Policy"]')) {
    const policy = document.createElement("meta");
    policy.httpEquiv = "Content-Security-Policy";
    policy.content = csp;
    document.head.prepend(policy);
  }
  const existingLoader = document.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${containerId}"]`);
  window.dataLayer = window.dataLayer || [];
  if (!window.__koshiGtmLoaded && !existingLoader) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
    document.head.append(script);
  }
  window.__koshiGtmLoaded = true;

  if (!window.__koshiGaConfigured) {
    window.__koshiGaConfigured = true;
    const ga = document.createElement("script");
    ga.async = true;
    ga.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.append(ga);
    window.gtag = window.gtag || function gtag(){ window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", measurementId, { anonymize_ip: true });
  }

  // Clarity is absent from the current GTM container and is initialized once
  // here for every page.
  if (!document.querySelector(`script[src*="clarity.ms/tag/${clarityId}"]`)) {
    window.clarity = window.clarity || function clarity(){ (window.clarity.q = window.clarity.q || []).push(arguments); };
    const clarityScript = document.createElement("script");
    clarityScript.async = true;
    clarityScript.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`;
    document.head.append(clarityScript);
  }
})();

// Shared navigation and scroll behavior. No framework is required for GitHub Pages.
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector(".menu-button");
  const navigation = document.querySelector(".site-nav");
  const backToTop = document.querySelector(".back-to-top");
  const footer = document.getElementById("footer");
  const sharedCopy = {
    ja: { contact: "お問い合わせ", terms: "利用条件", affiliate: "広告・紹介リンク" },
    en: { contact: "Contact", terms: "Terms", affiliate: "Affiliate Disclosure" },
    "zh-TW": { contact: "聯絡", terms: "使用條款", affiliate: "廣告與推薦連結" },
    "zh-CN": { contact: "联系", terms: "使用条款", affiliate: "广告与推荐链接" },
    ko: { contact: "문의", terms: "이용 조건", affiliate: "광고·추천 링크" },
    th: { contact: "ติดต่อ", terms: "เงื่อนไขการใช้งาน", affiliate: "โฆษณาและลิงก์แนะนำ" },
    vi: { contact: "Liên hệ", terms: "Điều khoản", affiliate: "Quảng cáo và liên kết giới thiệu" },
    es: { contact: "Contacto", terms: "Condiciones", affiliate: "Publicidad y enlaces de afiliados" }
  };
  // The page language is resolved after this handler runs, so shared labels are
  // written again whenever the language is decided or changed.
  const applySharedCopy = () => {
    const copy = sharedCopy[document.documentElement.lang] || sharedCopy.en;
    document.querySelectorAll("[data-shared-copy]").forEach((link) => { link.textContent = copy[link.dataset.sharedCopy]; });
  };
  document.addEventListener("languagechange", applySharedCopy);
  document.addEventListener("koshi:locale", applySharedCopy);

  // Capture initial campaign params (UTM) and external referrer for contact lead attribution
  try {
    const urlParams = new URLSearchParams(location.search);
    const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
    const hasUtm = utmKeys.some((k) => urlParams.has(k));
    if (hasUtm && !sessionStorage.getItem("koshi.first_utm")) {
      const firstUtm = {};
      utmKeys.forEach((k) => { if (urlParams.has(k)) firstUtm[k] = urlParams.get(k); });
      sessionStorage.setItem("koshi.first_utm", JSON.stringify(firstUtm));
    }
    if (document.referrer && !document.referrer.includes(location.hostname) && !sessionStorage.getItem("koshi.initial_referrer")) {
      sessionStorage.setItem("koshi.initial_referrer", document.referrer);
    }
    if (!sessionStorage.getItem("koshi.initial_landing_page")) {
      sessionStorage.setItem("koshi.initial_landing_page", location.href);
    }
  } catch (_) {}

  document.querySelectorAll('a[href="#contact"], a[href$="index.html#contact"]').forEach((link) => {
    const currentHref = link.getAttribute('href') || '';
    const hasQuery = currentHref.includes('?');
    const queryStr = hasQuery ? currentHref.substring(currentHref.indexOf('?')) : '';
    link.href = new URL('/contact/' + queryStr, window.location.origin).href;
  });

  // koshijpn.com and sleeplatelab.com are paused for maintenance. Set this to
  // true once both return HTTP 200 to show their links in the navigation again.
  const siblingSitesOnline = false;
  if (siblingSitesOnline && navigation && !navigation.querySelector(".ecosystem-nav")) {
    const ecosystemNav = document.createElement("div");
    ecosystemNav.className = "ecosystem-nav";
    ecosystemNav.setAttribute("aria-label", "Koshi / SLEEP LATE LAB");
    [["Koshi", "https://koshijpn.com/"], ["SLEEP LATE LAB", "https://sleeplatelab.com/"]].forEach(([label, url]) => {
      const link = document.createElement("a");
      Object.assign(link, { href: url, textContent: label, target: "_blank", rel: "noopener noreferrer" });
      ecosystemNav.appendChild(link);
    });
    navigation.appendChild(ecosystemNav);
  }

  const closeMenu = (restoreFocus = false) => {
    navigation?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", window.getTranslation?.("a11y.openMenu") || "Open menu");
    document.body.classList.remove("menu-open");
    if (restoreFocus) menuButton?.focus();
  };

  menuButton?.addEventListener("click", () => {
    const opening = menuButton.getAttribute("aria-expanded") !== "true";
    if (!opening) {
      closeMenu(true);
      return;
    }
    navigation?.classList.add("open");
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", window.getTranslation?.("a11y.closeMenu") || "Close menu");
    document.body.classList.add("menu-open");
    navigation?.querySelector("a")?.focus();
  });

  navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu(false)));
  navigation?.addEventListener("click", (event) => {
    if (!navigation.classList.contains("open")) return;
    if (!event.target.closest("a, select, label")) closeMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation?.classList.contains("open")) closeMenu(true);
    if (event.key !== "Tab" || !navigation?.classList.contains("open")) return;
    const focusable = [menuButton, ...navigation.querySelectorAll("a, select")];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  window.addEventListener("resize", () => { if (window.innerWidth > 1100) closeMenu(); });

  const updateScrollState = () => {
    const scrolled = window.scrollY > 32;
    header?.classList.toggle("scrolled", scrolled);
    backToTop?.classList.toggle("visible", window.scrollY > 500);
  };
  updateScrollState();
  window.addEventListener("scroll", updateScrollState, { passive: true });

  if (footer) footer.textContent = `© ${new Date().getFullYear()} KOSHI. All Rights Reserved.`;

  document.querySelectorAll("footer nav, .site-footer-groups > div:last-of-type").forEach((nav) => {
    if (!nav.querySelector('a[href*="/contact/"]')) {
      const contactLink = document.createElement("a");
      contactLink.href = "/contact/";
      contactLink.dataset.sharedCopy = "contact";
      nav.append(contactLink);
    }
    [["terms", "/terms.html"], ["affiliate", "/affiliate-disclosure.html"]].forEach(([key, href]) => {
      if (nav.querySelector(`a[href$="${href.replace('/', '')}"]`)) return;
      const link = document.createElement("a");
      link.href = href;
      link.dataset.sharedCopy = key;
      nav.append(link);
    });
  });
  applySharedCopy();

  const langSelect = document.getElementById("language-select");
  langSelect?.addEventListener("change", (e) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "language_change", selected_language: e.target.value });
  });

  // GTM event names are intentionally stable so analytics can be configured
  // without embedding GA4, Clarity, or other trackers a second time.
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    const href = link.href || "";
    const rel = link.rel || "";
    const isExternal = href.startsWith("http://") || href.startsWith("https://");
    const isOtherDomain = isExternal && !href.includes(location.hostname);
    const isMailto = href.startsWith("mailto:");
    const isSponsored = rel.includes("sponsored") || Boolean(link.dataset.affiliateProvider);

    const eventName = link.dataset.track
      || (isMailto ? "email_click" : null)
      || (isSponsored ? "affiliate_click" : null)
      || (href.includes("github.com/") ? "github_click" : null)
      || (href.includes("linkedin.com/in/") ? "linkedin_click" : null)
      || (href.includes("sleeplatelab.com/contact") || href.includes("/contact/") ? "contact_click" : null)
      || (href.includes("sleeplatelab.com/services") ? "service_click" : null)
      || (href.includes("sleeplatelab.com/") ? "commercial_services_click" : null)
      || (href.includes("/projects/") && link.closest(".case-actions") ? "portfolio_demo_click" : null)
      || (link.closest(".project-card") ? "project_click" : null)
      || (isOtherDomain ? "outbound_click" : null);

    if (!eventName) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, link_url: href, link_text: link.textContent.trim() });
  });

  const path = location.pathname;
  const pageEvent = path === "/projects.html" ? "project_view"
    : /^\/projects\/[^/]+\/$/.test(path) ? "case_study_view"
      : path === "/development-notes/" ? "development_note_view"
        : path === "/contact/" ? "contact_view"
          : null;
  if (pageEvent) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: pageEvent, page_location: location.href.split("?")[0] });
  }
});

// Pages without the full inline translation catalogue still use the same
// locale preference and keep it in internal URLs. This prevents navigation
// from silently returning to Japanese.
document.addEventListener("DOMContentLoaded", async () => {
  if (!window.KoshiLocale) {
    await new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = new URL("/js/locale-resolver.js?v=20261225-7", location.origin).href;
      script.onload = resolve;
      script.onerror = resolve;
      document.head.append(script);
    });
  }
  if (!window.KoshiLocale || document.getElementById("language-select")) return;
  const supported = ["ja", "en", "zh-TW", "zh-CN", "ko", "th", "vi", "es"];
  const decision = await window.KoshiLocale.resolveAsync({ supported, defaultLocale: "en" });
  // Detail pages are written in Japanese and translated into English and
  // Traditional Chinese. Other languages fall back to one of those, and the
  // declared page language always matches the text that is actually shown.
  // Pages marked data-languages="all" carry their own copy in every language.
  const complete = document.body.dataset.languages === "all";
  const translated = complete ? supported : ["ja", "en", "zh-TW"];
  const contentLocale = translated.includes(decision.locale) ? decision.locale : decision.locale === "zh-CN" ? "zh-TW" : "en";
  document.documentElement.lang = contentLocale;
  document.documentElement.dataset.localeSource = decision.source;
  if (contentLocale !== "ja" && !complete) {
    await new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = new URL("/js/static-i18n.js?v=20261225-7", location.origin).href;
      script.onload = resolve;
      script.onerror = resolve;
      document.head.append(script);
    });
    window.KoshiStaticI18n?.apply(contentLocale);
  }
  const summary = document.querySelector(`[data-summary="${contentLocale}"]`);
  if (summary) summary.hidden = false;
  const substitution = complete ? null : {
    "zh-CN": "本页暂无简体中文版本，以繁体中文显示。",
    ko: "이 페이지는 한국어 번역이 없어 영어로 표시합니다.",
    th: "หน้านี้ยังไม่มีฉบับภาษาไทย จึงแสดงเป็นภาษาอังกฤษ",
    vi: "Trang này chưa có bản tiếng Việt nên hiển thị bằng tiếng Anh.",
    es: "Esta página aún no está en español; se muestra en inglés."
  }[decision.locale];
  if (substitution) {
    const notice = document.createElement("p");
    notice.className = "locale-notice content-width";
    notice.lang = decision.locale;
    notice.textContent = substitution;
    document.querySelector("main")?.prepend(notice);
  }
  document.querySelectorAll("a[href]").forEach((link) => {
    if (!link.getAttribute("href")?.startsWith("#")) link.href = window.KoshiLocale.localizeUrl(link.href, decision.locale);
  });
  document.dispatchEvent(new CustomEvent("koshi:locale", { detail: decision }));
});
