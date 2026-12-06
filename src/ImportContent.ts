// importContent.ts
import { getBrowserLanguage, getBrandDataByLang } from "./brandData";

const lang = getBrowserLanguage();
const brandData = getBrandDataByLang(lang);

export function detectBrand(fullUrl: string, hostname: string): string | null {
  const host = hostname.toLowerCase();
  const url = fullUrl.toLowerCase();

  const hostnameMatches = Object.entries(brandData.brands).filter(([_, info]) =>
    info.hostnamePatterns?.some(pattern => pattern.toLowerCase() === host)
  );

  if (hostnameMatches.length === 0) {
    return null;
  }

  const urlMatches = hostnameMatches.filter(([_, info]) =>
    info.urlPatterns?.some(pattern => url.includes(pattern.toLowerCase()))
  );

  if (urlMatches.length > 0) {
    urlMatches.sort(([_, a], [__, b]) => {
      const aLongest = Math.max(...(a.urlPatterns?.filter(p => url.includes(p.toLowerCase())).map(p => p.length) || [0]));
      const bLongest = Math.max(...(b.urlPatterns?.filter(p => url.includes(p.toLowerCase())).map(p => p.length) || [0]));
      return bLongest - aLongest;
    });
    return urlMatches[0][0];
  }

  return hostnameMatches[0][0];
}

function showBanner(brand: string) {
  const brandInfo = brandData.brands[brand];
  if (!brandInfo) return;

  const alternatives = brandInfo.alternatives;
  if (!alternatives || alternatives.length === 0) return;

  // UI strings from current locale
  const headingText = brandData.ui.heading;
  const dismissText = brandData.ui.button;

  const host = document.createElement("div");
  host.id = "nonus-banner-host";
  const shadow = host.attachShadow({ mode: "open" });
  Object.assign(host.style, {
    position: "fixed",
    top: "0",
    left: "0",
    right: "0",
    zIndex: "999999",
    pointerEvents: "none",
  });
  document.body.appendChild(host);

  const style = document.createElement("style");
  style.textContent = `
    .nonus-banner {
      all: initial;
      font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      position: relative;
      display: flex;
      flex-direction: column;
      background-color: #fff3cd;
      color: #856404;
      border-bottom: 2px solid #ffeeba;
      padding: 12px 24px;
      font-size: 16px;
      font-weight: 700;
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
      pointer-events: auto;
      box-sizing: border-box;
    }
    .nonus-banner-heading {
      font-size: 1.25rem;
      margin-bottom: 0.5rem;
      color: #5c4200;
      text-shadow: 1px 1px 0 rgba(255,255,255,0.8);
    }
    .nonus-banner-list {
      margin: 0;
      padding-left: 1.25rem;
      list-style: disc;
      font-weight: 600;
      color: #5c4200;
    }
    .nonus-banner-link {
      color: #9f6000;
      text-decoration: underline;
      transition: color 0.2s ease;
    }
    .nonus-banner-link:hover {
      color: #7f4e00;
    }
    .nonus-banner-dismiss {
      align-self: flex-end;
      margin-top: 8px;
      padding: 6px 12px;
      font-size: 14px;
      font-weight: 600;
      background-color: #ffe8a1;
      color: #5c4200;
      border: 1px solid #ffda72;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 0.2s ease;
    }
    .nonus-banner-dismiss:hover {
      background-color: #ffd666;
    }
  `;

  const banner = document.createElement("div");
  banner.className = "nonus-banner";

  // Heading with localized UI text + company name
  const heading = document.createElement("div");
  heading.className = "nonus-banner-heading";
  heading.textContent = `${headingText} ${brandInfo.companyName}:`;
  banner.appendChild(heading);

  const list = document.createElement("ul");
  list.className = "nonus-banner-list";

  // Each alternative with localized name and description
  for (const alt of alternatives) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "nonus-banner-link";
    link.href = alt.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    // Show both name and description localized
    link.textContent = `${alt.name} — ${alt.description}`;
    item.appendChild(link);
    list.appendChild(item);
  }

  banner.appendChild(list);

  // Dismiss button with localized text
  const dismissBtn = document.createElement("button");
  dismissBtn.className = "nonus-banner-dismiss";
  dismissBtn.textContent = dismissText;
  dismissBtn.onclick = () => {
    chrome.storage.local.set({ dismissed: brand }, () => {
      document.getElementById("nonus-banner-host")?.remove();
      console.log("Banner dismissed and removed");
    });
  };
  banner.appendChild(dismissBtn);

  shadow.appendChild(style);
  shadow.appendChild(banner);

  console.log("Banner injected via Shadow DOM");
}

/**
 * Run after DOM is ready.
 */
function onReady(callback: () => void) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", callback);
  } else {
    callback();
  }
}

onReady(() => {
  const hostname = window.location.hostname;
  const fullUrl = window.location.href;
  const brand = detectBrand(fullUrl, hostname);

  if (!brand) {
    chrome.storage.local.remove("detectedBrand");
    console.log("No brand detected");
    return;
  }
  chrome.storage.local.set({detectedBrand: brand});
  chrome.storage.local.get("dismissed", (result) => {
    if (result.dismissed === brand) {
      console.log("Banner already dismissed");
    } else {
      showBanner(brand);
    }
  });
});
