/* ===================================================================
   MYALPS · Anreise-Seiten – gemeinsamer Aufbau fuer alle Haeuser.
   Die Texte je Haus stehen in  <haus>/anreise/index.html .
   Hier stehen nur die Teile, die fuer ALLE Haeuser gleich sind.

   Sprache:  .../anreise/          -> Deutsch (bzw. Handy-Sprache)
             .../anreise/?lang=en  -> immer Englisch
             .../anreise/?lang=de  -> immer Deutsch

   Sonderzeilen in einer Schritt-Liste:
     "@adresse"  -> Adresse aus anreise-hausdaten.js
     "@parken"   -> Parken-Text aus anreise-hausdaten.js
     "@wlan"     -> WLAN-Name + Passwort aus anreise-hausdaten.js
     "!Text"     -> rot hervorgehobene Warnzeile
     "@bild:datei.jpg" -> Bild (z. B. Parkplan) aus dem Ordner der Seite
   =================================================================== */
(function(){
  "use strict";

  const COMMON = {
    de:{
      eyebrow:"Deine Anreise ins",
      heroTitle:"Alles für deine Ankunft.",
      stepsTitle:"So geht's",
      lblAddress:"Adresse:",
      lblParking:"Parken:",
      lblWifi:"WLAN:",
      lblWifiPw:"Passwort:",
      imgAlt:"Parkplan",
      imgHint:"Antippen zum Vergrößern",
      warnTitle:"Achtung: MYALPS schreibt nie per WhatsApp!",
      warnBody:"Wenn du über WhatsApp eine Nachricht zu deinem Aufenthalt bekommst, ist sie nicht von uns. Bitte nicht antworten und keine Links öffnen – melde dich lieber direkt bei uns.",
      callLabel:"Anrufen",
      mailLabel:"E-Mail",
      reach:"+43 720 502525 · info@myalps.at · täglich 07:30 – 19:00 Uhr",
      footer:"Wir wünschen dir eine gute Anreise und einen tollen Aufenthalt.",
      firma:"Ein Produkt der MYALPS Hospitality GmbH · Familiengeführte Apartments und Chalets im Ötztal ❤︎"
    },
    en:{
      eyebrow:"Your arrival at",
      heroTitle:"Everything for your arrival.",
      stepsTitle:"How it works",
      lblAddress:"Address:",
      lblParking:"Parking:",
      lblWifi:"Wi-Fi:",
      lblWifiPw:"Password:",
      imgAlt:"Parking plan",
      imgHint:"Tap to enlarge",
      warnTitle:"Please note: MYALPS never contacts you via WhatsApp!",
      warnBody:"If you receive a WhatsApp message about your stay, it is not from us. Please don't reply or open any links – contact us directly instead.",
      callLabel:"Call",
      mailLabel:"Email",
      reach:"+43 720 502525 · info@myalps.at · daily 7:30 am – 7:00 pm",
      footer:"Have a safe journey and a wonderful stay.",
      firma:"A product of MYALPS Hospitality GmbH · Family-run apartments and chalets in the Ötztal ❤︎"
    }
  };

  const ICON_LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>';
  const ICON_PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 5.5c0 8 6 14 14 14 .9 0 1.6-.4 2-1.1l.8-1.4a1.3 1.3 0 0 0-.5-1.7l-2.8-1.5a1.3 1.3 0 0 0-1.6.3l-.9 1c-1.9-1-3.4-2.5-4.4-4.4l1-.9a1.3 1.3 0 0 0 .3-1.6L10.7 5.2a1.3 1.3 0 0 0-1.7-.5L7.6 5.5c-.7.4-1.1 1.1-1.1 2Z"/></svg>';
  const ICON_MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M3 6l9 7 9-7"/></svg>';
  const RIDGE = '<svg class="ridge" viewBox="0 0 560 44" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 44 L0 30 L70 12 L130 26 L210 4 L300 24 L370 10 L450 28 L520 14 L560 26 L560 44 Z"/></svg>';

  const A = window.ANREISE;
  const H = (typeof HAEUSER !== "undefined" && HAEUSER[A.slug]) ? HAEUSER[A.slug] : {};
  const TEL = (typeof MYALPS_TEL !== "undefined" && MYALPS_TEL) ? MYALPS_TEL : "+43720502525";

  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const has = v => v && String(v).trim();

  function item(line, lang, t){
    if(line === "@adresse"){
      if(!has(H.adresse)) return "";
      /* Antippen oeffnet die Navigation: iPhone/iPad/Mac -> Apple Karten, sonst Google Maps */
      const ziel = encodeURIComponent(H.adresse + ", Österreich");
      const apple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
      const url = apple ? "https://maps.apple.com/?daddr=" + ziel : "https://www.google.com/maps/dir/?api=1&destination=" + ziel;
      const pin = '<svg class="pin" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
      return `<li>${t.lblAddress} <a class="maplink" href="${url}" target="_blank" rel="noopener">${pin}<strong>${esc(H.adresse)}</strong></a></li>`;
    }
    if(line === "@parken"){
      const p = H.parken && H.parken[lang];
      return has(p) ? `<li>${t.lblParking} ${esc(p)}</li>` : "";
    }
    if(line === "@wlan"){
      if(!has(H.wlan)) return "";
      const pw = has(H.wlanpasswort) ? `<span class="sub">${t.lblWifiPw} <strong>${esc(H.wlanpasswort)}</strong></span>` : "";
      return `<li>${t.lblWifi} <strong>${esc(H.wlan)}</strong>${pw}</li>`;
    }
    if(line.indexOf("@bild:") === 0){
      const f = esc(line.slice(6));
      return `<li class="bild"><a href="${f}" target="_blank" rel="noopener"><img src="${f}" alt="${esc(t.imgAlt)}" loading="lazy"></a><span class="sub">${t.imgHint}</span></li>`;
    }
    if(line.charAt(0) === "!") return `<li class="alert">${line.slice(1)}</li>`;
    return `<li>${line}</li>`;
  }

  function render(lang){
    const t = Object.assign({}, COMMON[lang], A[lang]);
    document.documentElement.lang = lang;

    const steps = (t.steps || []).map((s, i) => `
      <section class="step">
        <div class="step-head"><span class="step-num">${i + 1}</span><h2>${s.title}</h2></div>
        <ul>${s.items.map(l => item(l, lang, t)).join("")}</ul>
      </section>`).join("");

    document.getElementById("app").innerHTML = `
      <div class="hero">
        <div class="langbar" role="group" aria-label="Sprache / Language">
          <button data-lang="de" aria-pressed="${lang === "de"}">DE</button>
          <button data-lang="en" aria-pressed="${lang === "en"}">EN</button>
        </div>
        <div class="hero-inner">
          <div class="eyebrow">${t.eyebrow}</div>
          <div class="brand">${esc(A.name)}</div>
          <h1>${t.heroTitle}</h1>
        </div>
      </div>
      ${RIDGE}
      <div class="content">
        <div class="mail-card">
          <div class="mail-icon" aria-hidden="true">${ICON_LOCK}</div>
          <p>${t.mailNote}</p>
        </div>
        <h3 class="steps-title">${t.stepsTitle}</h3>
        ${steps}
        <div class="warn" role="note"><strong>${t.warnTitle}</strong><span>${t.warnBody}</span></div>
        <div class="contact">
          <a class="btn btn-call" href="tel:${esc(TEL)}">${ICON_PHONE}<span>${t.callLabel}</span></a>
          <a class="btn btn-mail" href="mailto:info@myalps.at">${ICON_MAIL}<span>${t.mailLabel}</span></a>
        </div>
        <p class="reach">${t.reach}</p>
        <footer><span class="fbrand">MYALPS</span> · ${t.footer}<span class="ability">Powered by MYALPS Ability<span>${t.firma}</span></span></footer>
      </div>`;

    document.querySelectorAll(".langbar button").forEach(b => {
      b.addEventListener("click", () => render(b.dataset.lang));
    });
  }

  /* Startsprache: ?lang=en / ?lang=de im Link, sonst Handy-Sprache, sonst Deutsch */
  const param = (new URLSearchParams(location.search).get("lang") || "").toLowerCase();
  const nav = (navigator.language || "de").slice(0, 2).toLowerCase();
  const start = A[param] ? param : (A[nav] ? nav : "de");
  render(start);
})();
