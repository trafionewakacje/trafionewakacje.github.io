"use strict";

const analyticsId = document.documentElement.dataset.analytics;
const banner = document.getElementById("privacy-banner");
const status = document.getElementById("privacy-status");
const preferenceKey = "trafione-wakacje-analityka";
const settingsButtons = document.querySelectorAll("[data-privacy-settings]");
let analyticsStarted = false;
let settingsTrigger;

function readAnalyticsPreference() {
  try {
    return localStorage.getItem(preferenceKey);
  } catch {
    return null;
  }
}

function startAnalytics() {
  const localPreview = ["localhost", "127.0.0.1", "::1", "[::1]"].includes(location.hostname);
  if (!analyticsId || analyticsStarted || localPreview || location.protocol === "file:") return;

  window["ga-disable-" + analyticsId] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  window.gtag("consent", "update", { analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", analyticsId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: location.hostname
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(analyticsId);
  document.head.append(script);
  analyticsStarted = true;
}

function stopAnalytics() {
  // The legal pages only change the preference and clean cookies.
  if (analyticsId) window["ga-disable-" + analyticsId] = true;
  const names = document.cookie.split(";").map((cookie) => cookie.trim().split("=")[0]);
  for (const name of names.filter((key) => key === "_ga" || key.startsWith("_ga_"))) {
    const expired = name + "=; Max-Age=0; Path=/";
    document.cookie = expired;
    document.cookie = expired + "; Domain=" + location.hostname;
    if (location.hostname.startsWith("www.")) {
      document.cookie = expired + "; Domain=" + location.hostname.slice(4);
    }
  }
}

settingsButtons.forEach((button) => button.addEventListener("click", () => {
  settingsTrigger = button;
  if (banner) banner.hidden = false;
  banner?.querySelector("button")?.focus();
}));

banner?.querySelectorAll("[data-privacy-choice]").forEach((button) => button.addEventListener("click", () => {
  const preference = button.dataset.privacyChoice;
  try {
    localStorage.setItem(preferenceKey, preference);
  } catch {
    // When storage is blocked, the choice applies to the current page.
  }
  if (preference === "granted") {
    if (analyticsStarted) window["ga-disable-" + analyticsId] = false;
    else startAnalytics();
  } else {
    stopAnalytics();
  }
  if (banner) banner.hidden = true;
  if (status) status.textContent = preference === "granted" ? "Zezwolono na analitykę." : "Analityka jest wyłączona.";
  settingsTrigger?.focus();
}));

window.addEventListener("storage", (event) => {
  if ((event.key === preferenceKey || event.key === null) && readAnalyticsPreference() !== "granted") stopAnalytics();
});

const preference = readAnalyticsPreference();
if (analyticsId && preference === "granted") startAnalytics();
else if (analyticsId && preference !== "denied") if (banner) banner.hidden = false;
