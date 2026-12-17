/* Habit Tracker local UI adaptation; pinned shared consent protocol unchanged. */
/*
 * Apps & Games — unified website privacy choices: analytics + advertising.
 * Optional purposes stay independent. Never loads analytics or ads without an opt-in.
 * This lightweight interface is NOT a Google-certified/IAB TCF advertising CMP.
 * Changing the disclosed advertising partners or purposes requires a revision bump.
 */
(() => {
  "use strict";
  const GA_ID = "G-8QJLPBJPJ8";
  const CONSENT_KEY = "appsGamesPrivacyConsentV1";
  const SHARED_COOKIE = "ag_privacy_choices_v1";
  const PARTNER_REVISION = "adsterra-2026-11";
  const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
  const LEGACY_ANALYTICS_KEY = "appsGamesWebAnalyticsChoiceV1";
  const LEGACY_ADVERTISING_KEY = "appsGamesAdsterraChoiceV2";

  const LANGS = {
    en: {
      title: "Your privacy choices",
      intro: "We use optional technologies for analytics and advertising. Choose what to allow. Apps & Games works without either; you can change your choices at any time.",
      accept: "Accept all", reject: "Reject all", manage: "Settings", preferences: "Privacy choices",
      save: "Save choices", cancel: "Cancel", policy: "Privacy Policy",
      analytics: "Website analytics", analyticsInfo: "Google Analytics measures visits and website usage.",
      advertising: "Advertising", advertisingInfo: "Advertising partners may use device information, identifiers, cookies and ad interactions for delivery, measurement or personalization.",
      partnerHeading: "Partners and details", partners: "Current providers: Google Analytics for analytics, and Adsterra for advertising on approved Apps & Games pages. New or materially changed partners require a new consent request.",
      adPolicy: "Adsterra Privacy Policy", adCookies: "Adsterra Cookies Policy",
      withdraw: "You can withdraw either permission here at any time. Declining never blocks access to Apps & Games.",
      error: "Unable to save your choice. Your privacy settings may not have been fully updated. Please try again."
    },
    hr: {
      title: "Vaši izbori privatnosti",
      intro: "Koristimo neobavezne tehnologije za analitiku i oglašavanje. Sami birate što dopuštate. Apps & Games radi i bez njih, a odluku možete promijeniti u svakom trenutku.",
      accept: "Prihvati sve", reject: "Odbij sve", manage: "Postavke", preferences: "Postavke privatnosti",
      save: "Spremi odabir", cancel: "Odustani", policy: "Pravila privatnosti",
      analytics: "Analitika stranice", analyticsInfo: "Google Analytics mjeri posjete i korištenje stranice.",
      advertising: "Oglašavanje", advertisingInfo: "Oglašivački partneri mogu koristiti podatke o uređaju, identifikatore, kolačiće i interakcije radi prikaza, mjerenja ili personalizacije oglasa.",
      partnerHeading: "Partneri i detalji", partners: "Trenutačni pružatelji: Google Analytics za analitiku i Adsterra za oglase na odobrenim Apps & Games stranicama. Novi ili bitno promijenjeni partneri zahtijevaju novu privolu.",
      adPolicy: "Pravila privatnosti Adsterre", adCookies: "Adsterra kolačići",
      withdraw: "Bilo koju privolu ovdje možete povući u svakom trenutku. Odbijanje ne ograničava pristup Apps & Games.",
      error: "Odabir se ne može spremiti. Postavke privatnosti možda nisu u potpunosti ažurirane. Pokušajte ponovno."
    },
    de: {
      title: "Ihre Datenschutzeinstellungen",
      intro: "Wir verwenden optionale Technologien für Analysen und Werbung. Sie entscheiden, was Sie erlauben. Apps & Games funktioniert auch ohne beides. Ihre Wahl kann jederzeit geändert werden.",
      accept: "Alle akzeptieren", reject: "Alle ablehnen", manage: "Einstellungen", preferences: "Datenschutzeinstellungen",
      save: "Auswahl speichern", cancel: "Abbrechen", policy: "Datenschutzerklärung",
      analytics: "Website-Analyse", analyticsInfo: "Google Analytics misst Besuche und die Nutzung der Website.",
      advertising: "Werbung", advertisingInfo: "Werbepartner können Gerätedaten, Kennungen, Cookies und Anzeigeninteraktionen zur Bereitstellung, Messung und Personalisierung verwenden.",
      partnerHeading: "Partner und Details", partners: "Aktuelle Anbieter: Google Analytics für Analysen und Adsterra für Werbung auf freigegebenen Apps & Games-Seiten. Neue oder wesentlich veränderte Partner erfordern eine neue Einwilligung.",
      adPolicy: "Adsterra Datenschutz", adCookies: "Adsterra Cookies",
      withdraw: "Sie können jede Einwilligung hier jederzeit widerrufen. Ablehnen schränkt die Website nicht ein.",
      error: "Auswahl konnte nicht gespeichert werden. Ihre Datenschutzeinstellungen wurden möglicherweise nicht vollständig aktualisiert. Bitte versuchen Sie es erneut."
    },
    it: {
      title: "Le tue scelte sulla privacy",
      intro: "Usiamo tecnologie facoltative per analisi e pubblicità. Scegli tu cosa consentire. Apps & Games funziona anche senza e puoi cambiare idea in qualsiasi momento.",
      accept: "Accetta tutto", reject: "Rifiuta tutto", manage: "Impostazioni", preferences: "Preferenze privacy",
      save: "Salva scelte", cancel: "Annulla", policy: "Informativa privacy",
      analytics: "Analisi del sito", analyticsInfo: "Google Analytics misura visite e utilizzo del sito.",
      advertising: "Pubblicità", advertisingInfo: "I partner pubblicitari possono usare dati del dispositivo, identificatori, cookie e interazioni per distribuire, misurare o personalizzare annunci.",
      partnerHeading: "Partner e dettagli", partners: "Fornitori attuali: Google Analytics per le analisi e Adsterra per annunci nelle pagine Apps & Games approvate. Nuovi partner o modifiche sostanziali richiederanno un nuovo consenso.",
      adPolicy: "Privacy Adsterra", adCookies: "Cookie Adsterra",
      withdraw: "Puoi revocare qualsiasi consenso in ogni momento. Rifiutare non limita l'accesso.",
      error: "Impossibile salvare la scelta. Le preferenze sulla privacy potrebbero non essere state aggiornate completamente. Riprova."
    },
    es: {
      title: "Tus opciones de privacidad",
      intro: "Usamos tecnologías opcionales para analítica y publicidad. Tú eliges qué permitir. Apps & Games funciona sin ellas y puedes cambiar tus elecciones cuando quieras.",
      accept: "Aceptar todo", reject: "Rechazar todo", manage: "Configuración", preferences: "Opciones de privacidad",
      save: "Guardar selección", cancel: "Cancelar", policy: "Política de privacidad",
      analytics: "Analítica del sitio", analyticsInfo: "Google Analytics mide las visitas y el uso del sitio.",
      advertising: "Publicidad", advertisingInfo: "Los socios publicitarios pueden usar datos del dispositivo, identificadores, cookies e interacciones para mostrar, medir y personalizar anuncios.",
      partnerHeading: "Socios y detalles", partners: "Proveedores actuales: Google Analytics para analítica y Adsterra para anuncios en páginas Apps & Games aprobadas. Los socios nuevos o cambios importantes requerirán un nuevo consentimiento.",
      adPolicy: "Privacidad Adsterra", adCookies: "Cookies Adsterra",
      withdraw: "Puedes retirar cualquier permiso aquí en cualquier momento. Rechazar no restringe el sitio.",
      error: "No se pudo guardar la elección. Es posible que tus preferencias de privacidad no se hayan actualizado por completo. Inténtalo de nuevo."
    },
    fr: {
      "title": "Vos choix de confidentialité",
      "intro": "Nous utilisons des technologies facultatives pour les statistiques et la publicité. Choisissez ce que vous souhaitez autoriser. Apps & Games fonctionne sans ces technologies ; vous pouvez modifier vos choix à tout moment.",
      "accept": "Tout accepter",
      "reject": "Tout refuser",
      "manage": "Paramètres",
      "preferences": "Choix de confidentialité",
      "save": "Enregistrer les choix",
      "cancel": "Annuler",
      "policy": "Politique de confidentialité",
      "analytics": "Statistiques du site",
      "analyticsInfo": "Google Analytics mesure les visites et l’utilisation du site.",
      "advertising": "Publicité",
      "advertisingInfo": "Les partenaires publicitaires peuvent utiliser les informations sur l’appareil, les identifiants, les cookies et les interactions avec les annonces pour leur diffusion, leur mesure ou leur personnalisation.",
      "partnerHeading": "Partenaires et détails",
      "partners": "Prestataires actuels : Google Analytics pour les statistiques et Adsterra pour la publicité sur les pages Apps & Games approuvées. De nouveaux partenaires ou des changements substantiels nécessitent une nouvelle demande de consentement.",
      "adPolicy": "Politique de confidentialité d’Adsterra",
      "adCookies": "Politique de cookies d’Adsterra",
      "withdraw": "Vous pouvez retirer chaque autorisation ici à tout moment. Le refus ne bloque jamais l’accès à Apps & Games.",
      "error": "Impossible d’enregistrer votre choix. Vos préférences de confidentialité n’ont peut-être pas été entièrement mises à jour. Réessayez."
    }
  };

  const scopeNotes = {
    "en": "Advertising is temporarily paused on the updated Mobile Coverage page, in Unit Converter v1.1.0 and in Date Lotto Generator Web/PWA v1.1.0; older or cached versions may still load ads. On the main portal, a matching local and shared choice is needed to enable optional services.",
    "hr": "Oglasi su privremeno pauzirani na ažuriranoj stranici Mobile Coverage te u Unit Converteru v1.1.0 i Date Lotto Generatoru Web/PWA v1.1.0; starije verzije ili verzije iz predmemorije još mogu učitavati oglase. Na glavnom portalu neobavezne usluge zahtijevaju podudaran lokalni i zajednički izbor.",
    "de": "Werbung ist auf der aktualisierten Mobile-Coverage-Seite sowie in Unit Converter v1.1.0 und Date Lotto Generator Web/PWA v1.1.0 vorübergehend pausiert; ältere oder zwischengespeicherte Versionen können weiterhin Werbung laden. Auf dem Hauptportal ist für optionale Dienste eine übereinstimmende lokale und gemeinsame Auswahl nötig.",
    "it": "La pubblicità è temporaneamente sospesa nella pagina Mobile Coverage aggiornata e in Unit Converter v1.1.0 e Date Lotto Generator Web/PWA v1.1.0; le versioni precedenti o memorizzate nella cache possono ancora caricare annunci. Sul portale principale i servizi facoltativi richiedono scelte locali e condivise coincidenti.",
    "es": "La publicidad está temporalmente suspendida en la página actualizada de Mobile Coverage y en Unit Converter v1.1.0 y Date Lotto Generator Web/PWA v1.1.0; las versiones anteriores o almacenadas en caché aún pueden cargar anuncios. En el portal principal, los servicios opcionales requieren que coincidan la elección local y la compartida.",
    "fr": "La publicité est temporairement suspendue sur la page Mobile Coverage mise à jour ainsi que dans Unit Converter v1.1.0 et Date Lotto Generator Web/PWA v1.1.0 ; les anciennes versions ou les versions mises en cache peuvent encore charger des annonces. Sur le portail principal, les services facultatifs nécessitent des choix local et partagé concordants."
  };

  // The paused Coverage surface links to the canonical portal, rather than writing
  // a separate origin's local consent. The management entry never loads optional services.
  const isCoverage = location.hostname === "mobile-coverage.appsandgames.org";
  const managementEntry = location.hostname === "appsandgames.org" &&
    new URLSearchParams(location.search || "").get("privacy") === "manage";
  const confirmationNotes = {
    en: "Your local and shared choices differ. Please confirm your choices again; optional services remain off on this page until confirmed.",
    hr: "Lokalni i zajednički izbor razlikuju se. Ponovno potvrdite izbor; neobavezne usluge na ovoj stranici do tada ostaju isključene.",
    de: "Lokale und gemeinsame Auswahl unterscheiden sich. Bitte bestätigen Sie Ihre Auswahl erneut; optionale Dienste bleiben auf dieser Seite bis dahin deaktiviert.",
    it: "Le scelte locali e condivise differiscono. Conferma nuovamente le scelte; i servizi facoltativi su questa pagina restano disattivati fino alla conferma.",
    es: "Las preferencias locales y compartidas difieren. Confirma tus preferencias de nuevo; los servicios opcionales de esta página permanecerán desactivados hasta entonces.",
    fr: "Les choix local et partagé diffèrent. Confirmez de nouveau vos choix ; les services facultatifs restent désactivés sur cette page jusqu’à confirmation."
  };
  const coverageNotes = {
    en: "To change or withdraw your choices, open privacy settings on Apps & Games. No change is saved here; complete your choice on the portal.",
    hr: "Za promjenu ili povlačenje privole otvorite postavke privatnosti na Apps & Games. Ovdje se ništa ne sprema; dovršite izbor na portalu.",
    de: "Öffnen Sie zum Ändern oder Widerrufen die Datenschutzeinstellungen auf Apps & Games. Hier wird nichts gespeichert; schließen Sie Ihre Auswahl im Portal ab.",
    it: "Per modificare o revocare le scelte, apri le impostazioni della privacy su Apps & Games. Qui non viene salvata alcuna modifica; completa la scelta sul portale.",
    es: "Para cambiar o retirar tus preferencias, abre la configuración de privacidad en Apps & Games. Aquí no se guarda ningún cambio; completa tu elección en el portal.",
    fr: "Pour modifier ou retirer vos choix, ouvrez les paramètres de confidentialité sur Apps & Games. Aucun changement n’est enregistré ici ; terminez votre choix sur le portail."
  };
  const validTimestamp = value =>
    Number.isFinite(value) && Date.now() >= value && Date.now() - value <= MAX_AGE;

  const validate = stored =>
    stored && stored.version === 1 && stored.partnerRevision === PARTNER_REVISION &&
    typeof stored.analytics === "boolean" && typeof stored.advertising === "boolean" &&
    validTimestamp(stored.timestamp) ? stored : null;

  const readLocal = () => {
    try { return validate(JSON.parse(localStorage.getItem(CONSENT_KEY) || "null")); }
    catch (_) { return null; }
  };
  // Shared first-party cookie is readable by appsandgames.org and its subdomains.
  // A missing or unrecognized preference never counts as consent.
  const readShared = () => {
    try {
      const value = document.cookie.split("; ").find(part => part.startsWith(SHARED_COOKIE + "="));
      return value ? validate(JSON.parse(decodeURIComponent(value.slice(SHARED_COOKIE.length + 1)))) : null;
    } catch (_) { return null; }
  };
  const sameRecord = (actual, expected) => !!actual && !!expected &&
    actual.version === expected.version && actual.partnerRevision === expected.partnerRevision &&
    actual.timestamp === expected.timestamp && actual.analytics === expected.analytics &&
    actual.advertising === expected.advertising;
  const isPortal = ["appsandgames.org", "www.appsandgames.org"].includes(location.hostname);
  const writeShared = record => {
    const maxAge = Math.floor((MAX_AGE - (Date.now() - record.timestamp)) / 1000);
    if (maxAge <= 0) return false;
    try {
      document.cookie = SHARED_COOKIE + "=" + encodeURIComponent(JSON.stringify(record)) +
        "; Domain=appsandgames.org; Path=/; Max-Age=" + maxAge + "; SameSite=Lax; Secure";
      return sameRecord(readShared(), record);
    } catch (_) { return false; }
  };
  const readPreferences = () => {
    const local = readLocal(), shared = readShared();
    if (shared && (!local || shared.timestamp >= local.timestamp)) return shared;
    return local;
  };
  const readChoice = () => {
    const local = readLocal(), shared = readShared();
    return sameRecord(local, shared) ? local.analytics : null;
  };

  const legacyChoices = () => {
    let analytics = null, advertising = null;
    try {
      const prior = JSON.parse(localStorage.getItem(LEGACY_ANALYTICS_KEY) || "null");
      const time = Date.parse(prior?.updatedAt || "");
      if (prior?.version === 1 && typeof prior.analytics === "boolean" &&
          validTimestamp(time)) analytics = prior.analytics;
    } catch (_) { /* No legacy choice. */ }
    try {
      const prior = JSON.parse(localStorage.getItem(LEGACY_ADVERTISING_KEY) || "null");
      if (prior?.version === 2 && validTimestamp(prior.when) &&
          (prior.choice === "allow" || prior.choice === "reject")) {
        advertising = prior.choice === "allow";
      }
    } catch (_) { /* No legacy choice. */ }
    return {analytics, advertising};
  };

  const store = (analytics, advertising) => {
    if (typeof analytics !== "boolean" || typeof advertising !== "boolean") return false;
    const record = {version: 1, partnerRevision: PARTNER_REVISION,
      analytics, advertising, timestamp: Date.now()};
    // Attempt both writes independently; only exact readback of both is success.
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(record)); } catch (_) {}
    const sharedSaved = writeShared(record);
    return sharedSaved && sameRecord(readLocal(), record) && sameRecord(readShared(), record);
  };

  // Only explicit choices write consent; do not renew or backfill on startup.

  let analyticsLoaded = false, currentDialog = null, lastFocused = null;
  const language = () => {
    const picker = document.getElementById("languageSelect") || document.getElementById("language");
    const preferred = picker?.value || document.documentElement.lang || navigator.language || "en";
    return LANGS[preferred.slice(0,2).toLowerCase()] || LANGS.en;
  };
  const localeKey = t => Object.keys(LANGS).find(key => LANGS[key] === t) || "en";
  const habitPauseNotes = {"en": "Advertising is inactive in this version. Older or cached versions may still load ads. Shared privacy choices apply to other participating pages.", "hr": "Oglasi su neaktivni u ovoj verziji. Starije ili predmemorirane verzije jo\u0161 mogu u\u010ditavati oglase. Zajedni\u010dke postavke vrijede za ostale uklju\u010dene stranice.", "de": "Werbung ist in dieser Version deaktiviert. \u00c4ltere oder zwischengespeicherte Versionen k\u00f6nnen weiterhin Werbung laden. Die gemeinsamen Einstellungen gelten auf anderen teilnehmenden Seiten.", "it": "La pubblicit\u00e0 \u00e8 disattivata in questa versione. Le versioni precedenti o memorizzate nella cache possono ancora caricare annunci. Le scelte condivise valgono per le altre pagine partecipanti.", "es": "La publicidad est\u00e1 desactivada en esta versi\u00f3n. Las versiones anteriores o almacenadas en cach\u00e9 a\u00fan pueden cargar anuncios. Las preferencias compartidas se aplican a otras p\u00e1ginas participantes.", "fr": "La publicit\u00e9 est d\u00e9sactiv\u00e9e dans cette version. Les anciennes versions ou celles mises en cache peuvent encore charger des publicit\u00e9s. Vos choix partag\u00e9s s\u2019appliquent aux autres pages participantes."};
  const scopeNote = t => scopeNotes[localeKey(t)] + " " + habitPauseNotes[localeKey(t)];
  const goToPortalPreferences = () => {
    // Coverage has origin-local preferences; preserve the portal’s own saved language.
    window.location.assign("https://appsandgames.org/?privacy=manage");
  };
  const element = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const action = (caption, className, onClick) => {
    const button = element("button", className, caption);
    button.type = "button";
    button.addEventListener("click", onClick);
    return button;
  };
  const privacyLink = t => {
    const link = element("a", "ag-privacy-link", t.policy);
    link.href = t === LANGS.fr ? "https://appsandgames.org/privacy-policy-fr" : "https://appsandgames.org/privacy-policy";
    return link;
  };
  const externalLink = (caption, url) => {
    const link = element("a", "ag-privacy-link", caption);
    link.href = url;
    link.rel = "noopener noreferrer";
    link.target = "_blank";
    return link;
  };
  const removeGaCookies = () => {
    const names = document.cookie.split(";").map(part => part.split("=")[0].trim());
    for (const name of names) {
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of [null, location.hostname, ".appsandgames.org"]) {
        document.cookie = encodeURIComponent(name) +
          "=; Max-Age=0; path=/; SameSite=Lax" + (domain ? "; domain=" + domain : "");
      }
    }
  };
  const loadAnalyticsOnlyAfterConsent = () => {
    if (managementEntry || analyticsLoaded || readChoice() !== true ||
        !["appsandgames.org", "www.appsandgames.org"].includes(location.hostname)) return;
    analyticsLoaded = true;
    window["ga-disable-" + GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      analytics_storage: "denied", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied"
    });
    window.gtag("consent", "update", {analytics_storage: "granted"});
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
    document.head.appendChild(tag);
  };

  const closeDialog = () => {
    currentDialog?.remove();
    currentDialog = null;
    if (lastFocused?.isConnected) lastFocused.focus();
  };
  const closeBanner = () => document.getElementById("ag-privacy-banner")?.remove();

  const choose = (analytics, advertising, errorHost) => {
    if (isCoverage) { goToPortalPreferences(); return; }
    if (!analytics) {
      window["ga-disable-" + GA_ID] = true;
      try { removeGaCookies(); } catch (_) { /* Cookie access may be blocked. */ }
    }
    if (!advertising && isPortal) {
      // Hide existing slots and remove their frames locally; cannot undo prior requests.
      for (const slot of document.querySelectorAll(".ag-ad-slot")) {
        slot.hidden = true;
        for (const frame of slot.querySelectorAll("iframe")) frame.remove();
      }
    }
    if (!store(analytics, advertising)) {
      const message = element("p", "ag-privacy-error", language().error);
      message.setAttribute("role", "alert");
      (errorHost || document.getElementById("ag-privacy-banner") || currentDialog)?.append(message);
      return;
    }
    // Reload only after exact confirmation; a failed save is not full withdrawal.
    closeDialog();
    closeBanner();
    if (managementEntry) {
      const url = new URL(window.location.href);
      url.searchParams.delete("privacy");
      window.location.replace(url.href);
    } else window.location.reload();
  };

  const openPreferences = () => {
    if (isCoverage) { goToPortalPreferences(); return; }
    if (currentDialog) return;
    const t = language();
    lastFocused = document.activeElement;
    const overlay = element("div", "ag-privacy-backdrop");
    const panel = element("section", "ag-privacy-dialog");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-labelledby", "ag-privacy-dialog-title");
    const title = element("h2", "", t.title);
    title.id = "ag-privacy-dialog-title";
    const intro = element("p", "", t.intro + " " + scopeNote(t));
    const existing = readPreferences();
    const earlier = legacyChoices();
    const switchRow = (name, description, checked, id) => {
      const row = element("label", "ag-privacy-toggle");
      const check = document.createElement("input");
      check.type = "checkbox";
      check.id = id;
      check.checked = checked === true;
      const descriptionBox = element("span", "ag-privacy-toggle-text");
      descriptionBox.append(element("strong", "", name), element("small", "", description));
      row.append(check, descriptionBox);
      return {row, check};
    };
    const analytics = switchRow(t.analytics,t.analyticsInfo,existing?.analytics ?? earlier.analytics,"ag-analytics-toggle");
    const advertising = switchRow(t.advertising,t.advertisingInfo,existing?.advertising ?? earlier.advertising,"ag-advertising-toggle");
    const detail = element("div","ag-privacy-partners");
    detail.append(element("strong","",t.partnerHeading),element("p","",t.partners));
    detail.append(externalLink(t.adPolicy,"https://adsterra.com/privacy-policy-managed/"),
      externalLink(t.adCookies,"https://adsterra.com/cookies/"));
    const note = element("p","ag-privacy-explain",t.withdraw);
    const links = element("div","ag-privacy-links");
    links.append(privacyLink(t));
    const buttons = element("div","ag-privacy-actions");
    buttons.append(
      action(t.reject,"ag-privacy-btn ag-privacy-secondary",()=>choose(false,false,panel)),
      action(t.save,"ag-privacy-btn ag-privacy-primary",()=>choose(analytics.check.checked, advertising.check.checked,panel)),
      action(t.cancel,"ag-privacy-btn ag-privacy-tertiary",closeDialog)
    );
    panel.append(title,intro,analytics.row,advertising.row,detail,note,links,buttons);
    overlay.append(panel);
    document.body.append(overlay);
    currentDialog = overlay;
    analytics.check.focus();
    overlay.addEventListener("keydown", event => {
      if (event.key === "Escape") { event.preventDefault(); closeDialog(); }
      if (event.key !== "Tab") return;
      const focusable = [...panel.querySelectorAll("button, a[href], input")];
      const first = focusable[0], last = focusable[focusable.length-1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    });
  };

  const showBanner = () => {
    const local = readLocal(), shared = readShared();
    const incomplete = isPortal && !!local && !sameRecord(local, shared);
    const confirmation = isPortal && !!shared && (shared.analytics || shared.advertising) && !sameRecord(local, shared);
    if ((readPreferences() && !incomplete && !confirmation) || document.getElementById("ag-privacy-banner")) return;
    const t = language();
    const banner = element("aside","ag-privacy-banner");
    banner.id = "ag-privacy-banner";
    banner.setAttribute("role","region");
    banner.setAttribute("aria-label",t.title);
    const links = element("div","ag-privacy-links");
    links.append(privacyLink(t));
    const buttons = element("div","ag-privacy-actions");
    if (isCoverage) {
      buttons.append(action(t.preferences,"ag-privacy-btn ag-privacy-primary",openPreferences));
    } else {
      buttons.append(
        action(t.reject,"ag-privacy-btn ag-privacy-secondary",()=>choose(false,false,banner)),
        action(t.manage,"ag-privacy-btn ag-privacy-tertiary",openPreferences),
        action(t.accept,"ag-privacy-btn ag-privacy-primary",()=>choose(true,true,banner))
      );
    }
    banner.append(element("h2","",t.title),element("p","",(isCoverage ? coverageNotes[localeKey(t)] : t.intro) + " " + scopeNote(t)),links,buttons);
    if (incomplete || confirmation) {
      banner.append(element("p", "ag-privacy-explain ag-privacy-confirmation", confirmationNotes[localeKey(t)]));
    }
    const app = document.getElementById("app");
    if (app) app.before(banner); else document.body.append(banner);
  };
  const addPersistentControl = () => {
    const footer = document.querySelector(".habit-privacy-footer") || document.querySelector(".footer-links") || document.querySelector("footer") || document.body;
    if (document.getElementById("ag-privacy-choices")) return;
    const button = action(language().preferences,"ag-privacy-footer-control",openPreferences);
    button.id = "ag-privacy-choices";
    footer.append(button);
  };
  const start = () => {
    addPersistentControl();
    if (readChoice() === true) loadAnalyticsOnlyAfterConsent();
    showBanner();
    if (managementEntry) openPreferences();
    let lastLanguage = language();
    const refreshLanguage = () => {
      const next = language();
      if (next === lastLanguage) return;
      lastLanguage = next;
      const control = document.getElementById("ag-privacy-choices");
      if (control) control.textContent = language().preferences;
      if (document.getElementById("ag-privacy-banner")) { closeBanner(); showBanner(); }
      if (currentDialog) { closeDialog(); openPreferences(); }
    };
    new MutationObserver(refreshLanguage).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  };
  // Game info menus can open the same consent dialog on demand.
  window.AppsGamesPrivacy = Object.freeze({openPreferences});
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();