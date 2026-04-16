import httpRequest from "./httpRequest";

export const DEFAULT_SITE_CONFIG = {
  siteName: "Template Hospedajes",
  lightLogo: "/img/logo-light.png",
  darkLogo: "/img/logo-dark.png",
  favicon: "/img/favicon.ico",
  homeBanner: "/img/slid/slide-01.jpg",
};

export const normalizeSiteConfig = (input) => ({
  ...DEFAULT_SITE_CONFIG,
  ...(input || {}),
});

export const fetchSiteConfig = async () => {
  try {
    const data = await httpRequest.get("/site-config");
    return normalizeSiteConfig(data);
  } catch (error) {
    return DEFAULT_SITE_CONFIG;
  }
};

export const applySiteConfig = (config) => {
  if (typeof window === "undefined") {
    return;
  }

  const normalizedConfig = normalizeSiteConfig(config);
  const favicon =
    document.querySelector("link[rel='icon']") ||
    document.querySelector("link[rel='shortcut icon']");
  if (favicon && normalizedConfig.favicon) {
    favicon.setAttribute("href", normalizedConfig.favicon);
  }

  if (normalizedConfig.siteName) {
    document.title = normalizedConfig.siteName;
  }

  window.localStorage.setItem(
    "site_config",
    JSON.stringify(normalizedConfig),
  );
};
