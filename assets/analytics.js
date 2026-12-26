/* DiggerMan Official — consent-gated Google Tag Manager.
 * The GTM container is not requested until a visitor accepts optional analytics.
 * GA4 is delivered by a Google tag configured inside GTM, not by a second gtag.js loader.
 */
(() => {
  "use strict";
  // Load the shared official social footer on every DiggerMan catalogue page.
  // Existing homepage/social dashboard content is preserved and augmented in place.
  const socialFooterScript = document.createElement("script");
  socialFooterScript.src = "https://kingpinpkaytee-dot.github.io/social-footer.js?v=20261227-0142-findglocal-single-icon";
  socialFooterScript.defer = true;
  socialFooterScript.crossOrigin = "anonymous";
  document.head.appendChild(socialFooterScript);


  const CONFIG = {
    containerId: "GTM-TJVCZRL7",
    consentKey: "diggerman_analytics_consent_v1",
    privacyPath: "/diggerman-site/privacy/"
  };

  if (!/^GTM-[A-Z0-9]+$/i.test(CONFIG.containerId)) return;

  const GRANTED = "granted";
  const DENIED = "denied";
  const DENIED_STATE = {
    ad_storage: DENIED,
    ad_user_data: DENIED,
    ad_personalization: DENIED,
    analytics_storage: DENIED
  };
  const GRANTED_STATE = {
    ad_storage: DENIED,
    ad_user_data: DENIED,
    ad_personalization: DENIED,
    analytics_storage: GRANTED
  };

  let tagManagerLoaded = false;
  let panel;
  let settingsButton;

  // Establish the data layer and denied defaults before any Google tag can load.
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("consent", "default", DENIED_STATE);
  // Match the supplied Google tag initialization; GTM itself remains consent-gated.
  window.gtag("js", new Date());

  function readChoice() {
    try {
      const value = window.localStorage.getItem(CONFIG.consentKey);
      return value === GRANTED || value === DENIED ? value : null;
    } catch (_) {
      return null;
    }
  }

  function saveChoice(value) {
    try {
      window.localStorage.setItem(CONFIG.consentKey, value);
    } catch (_) {
      // The current-page consent choice still applies if storage is unavailable.
    }
  }

  function loadTagManager() {
    if (tagManagerLoaded) {
      window.gtag("consent", "update", GRANTED_STATE);
      return;
    }

    // Queue the consent update and GTM bootstrap before the asynchronous container.
    window.gtag("consent", "update", GRANTED_STATE);
    window.dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js"
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" +
      encodeURIComponent(CONFIG.containerId);
    script.referrerPolicy = "strict-origin-when-cross-origin";
    script.addEventListener("error", () => {
      tagManagerLoaded = false;
    }, { once: true });
    document.head.appendChild(script);
    tagManagerLoaded = true;
  }

  function expireAnalyticsCookies() {
    document.cookie.split(";")
      .map(part => part.trim().split("=")[0])
      .filter(name => name === "_ga" || name.startsWith("_ga_"))
      .forEach(name => {
        document.cookie = name + "=; Max-Age=0; path=/; SameSite=Lax; Secure";
        document.cookie = name +
          "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      });
  }

  function applyChoice(value) {
    saveChoice(value);

    if (value === GRANTED) {
      loadTagManager();
    } else {
      // GTM may already be present from an earlier acceptance on this page.
      if (tagManagerLoaded) {
        window.gtag("consent", "update", DENIED_STATE);
      }
      expireAnalyticsCookies();
    }

    renderPanel(false);
  }

  function createUi() {
    const style = document.createElement("style");
    style.textContent = [
      "#dg-analytics-panel{position:fixed;left:16px;bottom:16px;z-index:2147483000;width:min(440px,calc(100vw - 32px));padding:18px;background:#101521;color:#fff;border:1px solid #d5ad3c;border-radius:10px;box-shadow:0 12px 40px #0008;font:14px/1.5 system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif}",
      "#dg-analytics-panel h2{margin:0 0 8px;font-size:17px;line-height:1.25;color:#f0c75e;border:0;padding:0}",
      "#dg-analytics-panel p{margin:0 0 10px;color:#f2f2f2}",
      "#dg-analytics-panel a{color:#f0c75e;text-decoration:underline}",
      "#dg-analytics-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}",
      "#dg-analytics-actions button,#dg-privacy-settings{font:700 13px system-ui,-apple-system,'Segoe UI',Arial,sans-serif;border-radius:5px;padding:9px 12px;cursor:pointer}",
      "#dg-analytics-allow{background:#d5ad3c;color:#111;border:1px solid #d5ad3c}",
      "#dg-analytics-deny{background:transparent;color:#fff;border:1px solid #d5ad3c}",
      "#dg-privacy-settings{position:fixed;left:16px;bottom:16px;z-index:2147482999;background:#101521;color:#fff;border:1px solid #d5ad3c;box-shadow:0 4px 18px #0005}",
      "#dg-analytics-panel button:focus-visible,#dg-privacy-settings:focus-visible{outline:3px solid #fff;outline-offset:3px}",
      "@media(prefers-reduced-motion:reduce){#dg-analytics-panel *,#dg-privacy-settings{transition:none!important;animation:none!important}}"
    ].join("");

    document.head.appendChild(style);
    panel = document.createElement("section");
    panel.id = "dg-analytics-panel";
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-label", "Optional analytics choices");
    panel.hidden = true;
    panel.innerHTML =
      '<h2>Help improve DiggerMan Official</h2>' +
      '<p>Optional Google Analytics helps us understand which pages and music-service links visitors use. It does not measure actual Spotify or other streaming plays. Analytics stays off unless you choose Allow. Advertising measurement is disabled.</p>' +
      '<p><a href="' + CONFIG.privacyPath +
      '">Read the site privacy and analytics notice</a>.</p>' +
      '<div id="dg-analytics-actions">' +
      '<button id="dg-analytics-allow" type="button">Allow analytics</button>' +
      '<button id="dg-analytics-deny" type="button">Decline analytics</button>' +
      "</div>";

    settingsButton = document.createElement("button");
    settingsButton.id = "dg-privacy-settings";
    settingsButton.type = "button";
    settingsButton.textContent = "Privacy settings";
    settingsButton.hidden = true;

    document.body.appendChild(panel);
    document.body.appendChild(settingsButton);

    panel.querySelector("#dg-analytics-allow")
      .addEventListener("click", () => applyChoice(GRANTED));
    panel.querySelector("#dg-analytics-deny")
      .addEventListener("click", () => applyChoice(DENIED));
    settingsButton.addEventListener("click", () => renderPanel(true));
  }

  function renderPanel(show) {
    if (!panel || !settingsButton) return;
    panel.hidden = !show;
    settingsButton.hidden = show;
    if (show) {
      const first = panel.querySelector("#dg-analytics-allow");
      if (first) first.focus();
    }
  }

  function pageType() {
    const path = window.location.pathname;
    if (path.includes("/music/tracks/")) return "track_detail";
    if (path.includes("/promotions/celestial-smartlinks/")) return "smartlinks";
    if (path.includes("/genres/")) return "genre_hub";
    if (path.includes("/music/")) return "catalogue";
    if (path.includes("/privacy/")) return "privacy_notice";
    return "artist_home";
  }

  function platformFor(host) {
    if (host === "open.spotify.com" || host.endsWith(".spotify.com")) return "spotify";
    if (host === "music.apple.com" || host === "itunes.apple.com") return "apple_music";
    if (host === "music.youtube.com") return "youtube_music";
    if (host === "youtube.com" || host.endsWith(".youtube.com")) return "youtube";
    if (host === "deezer.com" || host.endsWith(".deezer.com")) return "deezer";
    if (host === "tidal.com" || host.endsWith(".tidal.com")) return "tidal";
    if (host === "soundcloud.com" || host.endsWith(".soundcloud.com")) return "soundcloud";
    if (host === "ffm.to" || host.endsWith(".feature.fm")) return "feature_fm";
    return null;
  }

  function destinationKind(url, platform) {
    if (platform === "feature_fm") return "smartlink";
    const path = url.pathname.toLowerCase();
    if (platform === "spotify") {
      if (path.startsWith("/track/")) return "track";
      if (path.startsWith("/album/")) return "album";
      if (path.startsWith("/artist/")) return "artist";
      if (path.startsWith("/playlist/")) return "playlist";
    }
    return path.includes("/search") ? "search" : "music_destination";
  }

  function linkPosition(anchor) {
    if (anchor.closest("nav")) return "navigation";
    if (anchor.closest("footer")) return "footer";
    if (anchor.matches(".button,.btn,[role=button]")) return "call_to_action";
    if (anchor.closest("article,.release-card,.smart-card,.track-list li")) return "release_card";
    return "content";
  }

  function trackNameFor(anchor) {
    if (pageType() === "track_detail") {
      const heading = document.querySelector("main h1,h1");
      return heading ? heading.textContent.trim().slice(0, 120) : "";
    }
    const card = anchor.closest("article,.release-card,.smart-card,.track-list li,.card");
    const heading = card && card.querySelector("h3,h2,h1");
    return heading ? heading.textContent.trim().slice(0, 120) : "";
  }

  function labelFor(anchor) {
    const text = (
      anchor.innerText ||
      anchor.getAttribute("aria-label") ||
      anchor.title ||
      ""
    ).replace(/\s+/g, " ").trim();

    if (text) return text.slice(0, 100);
    const image = anchor.querySelector("img[alt]");
    return image ? image.alt.trim().slice(0, 100) : "image_or_icon_link";
  }

  function handleClick(event) {
    if (readChoice() !== GRANTED || !tagManagerLoaded || event.defaultPrevented) return;

    const anchor = event.target && event.target.closest
      ? event.target.closest("a[href]")
      : null;
    if (!anchor) return;

    let url;
    try {
      url = new URL(anchor.href, window.location.href);
    } catch (_) {
      return;
    }

    if (url.protocol === "mailto:") {
      window.dataLayer.push({
        event: "artist_contact_click",
        contact_method: "email",
        page_type: pageType(),
        page_path: window.location.pathname,
        link_position: linkPosition(anchor)
      });
      return;
    }

    if ((url.protocol !== "https:" && url.protocol !== "http:") ||
        url.origin === window.location.origin) return;

    const platform = platformFor(url.hostname.toLowerCase());
    if (!platform) return;

    window.dataLayer.push({
      event: "music_outbound_click",
      destination_platform: platform,
      destination_kind: destinationKind(url, platform),
      destination_domain: url.hostname.toLowerCase(),
      track_name: trackNameFor(anchor),
      link_text: labelFor(anchor),
      link_position: linkPosition(anchor),
      page_type: pageType(),
      page_path: window.location.pathname
    });
  }

  function addPublicArtistReferences() {
    if (!document.getElementById("dg-identity-reference-links-v1")) {
      const style = document.createElement("style");
      style.id = "dg-identity-reference-links-v1";
      style.textContent = `
        .dg-public-artist-references.dg-identity-reference-links{display:flex;flex-wrap:wrap;justify-content:center;align-items:stretch;gap:9px;max-width:1020px;margin:12px auto 0!important;line-height:1.35}
        .dg-identity-reference-label{flex:0 0 100%;text-align:center;font-size:.82rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:inherit}
        .dg-identity-reference-link{display:flex!important;flex:1 1 255px;align-items:center;gap:9px;max-width:390px;min-width:0;padding:8px 10px!important;border:1px solid #d8dce3!important;border-radius:12px!important;background:#fff!important;color:#172033!important;text-align:left;text-decoration:none!important;box-shadow:0 2px 8px rgba(16,24,40,.07);line-height:1.25}
        .dg-identity-reference-link:hover{border-color:#d5ad3c!important;box-shadow:0 6px 18px rgba(16,24,40,.12);transform:translateY(-1px)}
        .dg-identity-reference-logo{display:grid;place-items:center;flex:0 0 36px;width:36px;height:36px;border-radius:10px;background:#e8f5fb;color:#185776}
        .dg-identity-reference-logo svg{display:block;width:25px;height:25px;fill:currentColor}
        .dg-identity-reference-link[data-brand="findglocal"] .dg-identity-reference-logo{color:#1685b7}
        .dg-identity-reference-copy{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:0}
        .dg-identity-reference-copy strong{font-size:.85rem;color:#172033!important}
        .dg-identity-reference-copy small{font-size:.74rem;color:#586474!important;line-height:1.3}
        .dg-identity-reference-check{display:inline-flex;align-items:center;gap:4px;margin-top:3px;color:#147d43!important;font-size:.65rem;font-weight:800}
        .dg-identity-reference-check svg{display:block;width:12px;height:12px;flex:0 0 12px;fill:none;stroke:currentColor;stroke-width:1.8}
        .dg-identity-reference-note{flex:0 0 100%;margin:2px 0 0;text-align:center;font-size:.68rem;line-height:1.4;color:inherit;opacity:.82}

        .dg-identity-reference-links .dg-identity-reference-link,.dg-identity-reference-links .dg-identity-reference-link:link,.dg-identity-reference-links .dg-identity-reference-link:visited,.dg-identity-reference-links .dg-identity-reference-link:hover{background:#fff!important;background-color:#fff!important;color:#172033!important;-webkit-text-fill-color:#172033!important;border:1px solid #cbd5df!important;opacity:1!important;filter:none!important;text-shadow:none!important}
        .dg-identity-reference-links .dg-identity-reference-link *{opacity:1!important;filter:none!important;text-shadow:none!important}
        .dg-identity-reference-links .dg-identity-reference-copy,.dg-identity-reference-links .dg-identity-reference-copy strong,.dg-identity-reference-links .dg-identity-reference-copy small{color:#172033!important;-webkit-text-fill-color:#172033!important;font-weight:600!important}
        .dg-identity-reference-links .dg-identity-reference-copy strong{color:#081827!important;-webkit-text-fill-color:#081827!important;font-weight:850!important}
        .dg-identity-reference-links .dg-identity-reference-copy small{color:#465568!important;-webkit-text-fill-color:#465568!important;font-weight:600!important}
        .dg-identity-reference-links .dg-identity-reference-logo{background:#e8f5fb!important;color:#185776!important;opacity:1!important;filter:none!important}
        .dg-identity-reference-links .dg-identity-reference-link[data-brand="findglocal"] .dg-identity-reference-logo{background:#e6f5fc!important;color:#0876a8!important}
        .dg-identity-reference-links .dg-identity-reference-logo svg{display:block!important;fill:currentColor!important;color:inherit!important;opacity:1!important;visibility:visible!important}
        .dg-identity-reference-links .dg-identity-reference-logo svg path{fill:currentColor!important;stroke:none!important;opacity:1!important}
        .dg-identity-reference-links .dg-identity-reference-logo svg circle{fill:#fff!important;stroke:none!important;opacity:1!important}

        .dg-identity-reference-links a[data-brand="commusic"] .dg-identity-reference-logo svg,
        .dg-identity-reference-links a[data-brand="commusic"] .dg-identity-reference-logo svg path{color:#185776!important;fill:#185776!important}
        .dg-identity-reference-links a[data-brand="findglocal"] .dg-identity-reference-logo svg,
        .dg-identity-reference-links a[data-brand="findglocal"] .dg-identity-reference-logo svg path{color:#0876a8!important;fill:#0876a8!important}

        .dg-identity-reference-links .dg-identity-reference-check,.dg-identity-reference-links .dg-identity-reference-check *{color:#147d43!important;-webkit-text-fill-color:#147d43!important;opacity:1!important;font-weight:800!important}
        .dg-identity-reference-links .dg-identity-reference-check svg{fill:none!important;stroke:#147d43!important}
        .dg-identity-reference-links .dg-identity-reference-check svg path{fill:none!important;stroke:#147d43!important;stroke-width:1.8!important}
        @media(max-width:560px){.dg-identity-reference-link{flex-basis:100%;max-width:100%}}
      `;
      document.head.appendChild(style);
    }

    const footers = document.querySelectorAll("footer");
    footers.forEach((footer) => {
      if (footer.querySelector("[data-dg-public-artist-references]")) return;
      const row = document.createElement("div");
      row.className = "dg-public-artist-references dg-identity-reference-links";
      row.setAttribute("data-dg-public-artist-references", "true");
      row.setAttribute("aria-label", "DiggerMan public artist identity references");
      row.innerHTML = `
        <span class="dg-identity-reference-label">Public artist identity references</span>
        <a class="dg-identity-reference-link" href="https://commusicenter.com/m/diggerman" target="_blank" rel="noopener noreferrer" data-brand="commusic" data-team-checked="true" title="Destination URL checked by The Kingpin Entertainment team. Platform account verification is separate.">
          <span class="dg-identity-reference-logo" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M15 3v11.1a3.4 3.4 0 1 1-1.8-3V6.5l7-1.8v8.4a3.4 3.4 0 1 1-1.8-3V3.8L15 3Z"/></svg></span>
          <span class="dg-identity-reference-copy"><strong>Commusic Center</strong><small>DiggerMan public musician profile</small><span class="dg-identity-reference-check"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 20 6v5c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10V6l8-3Z"/><path d="m8.3 12 2.4 2.4 5-5"/></svg>Team-checked destination</span></span>
        </a>
  <a class="dg-identity-reference-link" href="https://commusicenter.com/mediakit/dico-nhlakanipho-dube" target="_blank" rel="noopener noreferrer" data-brand="commusic-mediakit" title="External artist media kit for Dico Nhlakanipho Dube.">
    <span class="dg-identity-reference-logo" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 2h8l5 5v14a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.5V8h4.5"/><path d="M8 12h8v1.6H8zm0 4h8v1.6H8z"/></svg></span>
    <span class="dg-identity-reference-copy"><strong>Commusic Center Media Kit</strong><small>Dico Nhlakanipho Dube · artist press resource</small></span>
  </a>
        <a class="dg-identity-reference-link" href="https://www.findglocal.com/ZA/Pongola/942360285829805/DiggerMan" target="_blank" rel="noopener noreferrer" data-brand="findglocal" data-team-checked="true" title="Destination URL checked by The Kingpin Entertainment team. Platform account verification is separate.">
          <span class="dg-identity-reference-logo" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M12 22s7-5.7 7-13a7 7 0 1 0-14 0c0 7.3 7 13 7 13Z"/><circle cx="12" cy="9" r="2.3" fill="#fff"/></svg></span>
          <span class="dg-identity-reference-copy"><strong>FindGlocal</strong><small>DiggerMan public artist directory listing</small><span class="dg-identity-reference-check"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 20 6v5c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10V6l8-3Z"/><path d="m8.3 12 2.4 2.4 5-5"/></svg>Team-checked destination</span></span>
        </a>

        <a class="dg-identity-reference-link" href="https://kingpinpkaytee-dot.github.io/blog/diggerman-artist-spotlight/#artist-entity-identity" data-brand="artist-identity" aria-label="Open the official Artist DiggerMan identity card" title="Official Artist DiggerMan identity reference">
          <span class="dg-identity-reference-logo" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M12 12a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4Zm0 2c-4.2 0-7.6 2.1-7.6 4.7V21h15.2v-2.3c0-2.6-3.4-4.7-7.6-4.7Z"/></svg></span>
          <span class="dg-identity-reference-copy"><strong>Artist DiggerMan</strong><small>Official Identity Card · Dico Nhlakanipho Dube</small></span>
        </a>
        <p class="dg-identity-reference-note">Team-check marks apply only to destinations marked as checked by The Kingpin Entertainment team. They are not platform-issued verification marks or endorsements; the media-kit link is an external press resource.</p>
      `;
      footer.appendChild(row);
    });
  }

  function initialise() {
    createUi();
    addPublicArtistReferences();
    document.addEventListener("click", handleClick, true);

    const choice = readChoice();
    if (choice === GRANTED) {
      loadTagManager();
      renderPanel(false);
    } else if (choice === DENIED) {
      renderPanel(false);
    } else {
      renderPanel(true);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialise, { once: true });
  } else {
    initialise();
  }
})();
