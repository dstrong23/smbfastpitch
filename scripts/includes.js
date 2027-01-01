const googleAnalyticsId = "G-Q6F6S1H2B8";

window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function gtag() {
  window.dataLayer.push(arguments);
};

if (location.hostname === "vanessastrongsoftball.com" && !document.querySelector(`script[src*="${googleAnalyticsId}"]`)) {
  const googleTagScript = document.createElement("script");
  googleTagScript.async = true;
  googleTagScript.src = `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`;
  document.head.appendChild(googleTagScript);
}

window.gtag("js", new Date());
window.gtag("config", googleAnalyticsId);
