/* ============================================================
   PIRGL — jazyk (EN / DE) a světlý / tmavý režim
   ============================================================ */
(function () {
  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  /* ---------- Světlý / tmavý režim ---------- */
  const themeBtn = document.querySelector(".theme-toggle");
  function setTheme(t, save) {
    root.setAttribute("data-theme", t);
    if (save) store.set("pirgl-theme", t);
    window.dispatchEvent(new Event("pirgl-theme"));
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light", true);
    });
  }
  // Dokud návštěvník nic nevybral, řídí se systémem (i při změně za běhu).
  if (window.matchMedia) {
    const mq = matchMedia("(prefers-color-scheme: light)");
    const follow = (e) => { if (!store.get("pirgl-theme")) setTheme(e.matches ? "light" : "dark", false); };
    if (mq.addEventListener) mq.addEventListener("change", follow);
    else if (mq.addListener) mq.addListener(follow);
  }

  /* ---------- Německé texty: hlavní stránka ---------- */
  const NOTE = " Freie Übersetzung aus dem Englischen.";
  const SCENES_DE = [
    { q: "Einfachheit ist die höchste Stufe der Vollendung.", s: "Häufig zugeschrieben; Quelle umstritten." + NOTE },
    { q: "China ist ein schlafender Riese. Lasst ihn schlafen, denn wenn er erwacht, wird er die Welt erschüttern.", s: "Napoleon zugeschrieben; St. Helena, 1817." + NOTE },
    { q: "Status quo ist, wissen Sie, Latein für ‚der Schlamassel, in dem wir stecken‘.", s: "Parteitag der Republikaner, 1988." + NOTE },
    { q: "Wenn du durch die Hölle gehst, geh weiter.", s: "Weithin zugeschrieben; in seinen Schriften nicht belegt." + NOTE },
    { q: "Kecke Ideen sind wie vorgerückte Schachfiguren: sie können geschlagen werden, aber sie können ein siegreiches Spiel anfangen.", s: "Maximen und Reflexionen, 1833. Originalwortlaut." },
    { q: "Wir haben drei Kriterien: Wenn es börsennotiert, liquide und modellierbar ist, handeln wir es.", s: "Vorlesung am MIT, 2010." + NOTE },
    { q: "Du hast Macht über deinen Geist – nicht über äußere Ereignisse. Erkenne das, und du wirst Stärke finden.", s: "Selbstbetrachtungen, Buch IV." + NOTE },
    { q: "Eine Investition in Wissen bringt immer noch die besten Zinsen.", s: "Poor Richard’s Almanack, 1758." + NOTE },
    { q: "Die Politik ist die Lehre vom Möglichen.", s: "Gespräch mit Meyer von Waldeck, 1867. Originalwortlaut." },
    { q: "Schön, verdammt schwer, zunehmend nützlich. Das sind Fraktale.", s: "TED-Vortrag, 2010." + NOTE },
  ];

  // [selektor, pořadí (nebo null = všechny), německé HTML]
  const TEXT_DE = [
    [".hero-cta > span:first-child", 0, "Weiterlesen"],
    [".menu-home", 0, "SCHLIESSEN"],
    ["#menuClick", 0, "KLICK"],

    ['.island-link[data-section="about"]', 0, "Über mich"],
    ['.island-link[data-section="work"]', 0, "Notizen"],
    ['.island-link[data-section="projects"]', 0, "Projekte"],
    ['.island-link[data-section="contact"]', 0, "Kontakt"],
    ['.menu-link[data-target="about"] .menu-word', 0, "Über mich"],
    ['.menu-link[data-target="work"] .menu-word', 0, "Notizen"],
    ['.menu-link[data-target="projects"] .menu-word', 0, "Projekte"],
    ['.menu-link[data-target="contact"] .menu-word', 0, "Kontakt"],

    ["#about .section-label > span:nth-child(2)", 0, "Über mich"],
    ["#work .section-label > span:nth-child(2)", 0, "Notizen"],
    ["#projects .section-label > span:nth-child(2)", 0, "Projekte"],
    ["#experience .section-label > span:nth-child(2)", 0, "Lebenslauf"],
    ["#contact .section-label > span:nth-child(2)", 0, "Kontakt"],

    [".about-copy p", 0, "Servus, ich bin Sebastian – mit Wurzeln im tschechisch-österreichischen Grenzland, derzeit in Prag daheim, und heuer im Herbst beginne ich den MSc in <strong>Quantitative Finance</strong> an der Erasmus-Universität Rotterdam. Ich fordere mich gern heraus, indem ich komplexe Probleme löse – vor allem quantitative, oft aber auch kreative."],
    [".about-copy p", 1, "Neben dem Beruflichen gehört meine Leidenschaft der Malerei und dem Lesen – besonders historischen Texten aus dem 16. bis 20. Jahrhundert. Einst träumte ich davon, Maler zu werden – entschieden habe ich mich dann für die Ökonomie, eine Disziplin, die weit genug ist, um meinen Renaissance-Instinkten gerecht zu werden."],
    [".about-copy p", 2, "Oft werde ich gefragt, wann ich nach Deutschland zurückkehre. Meine Antwort ist ehrlich: Zuerst gibt’s an mir selbst noch einiges zu tun."],
    [".about-copy p", 3, "Die quantitative Seite sehe ich als meinen beruflichen Hauptweg; die Geschichte bleibt mir als private Leidenschaft nah – und ist mir nicht weniger wert. Ich schätze Exzellenz, intellektuelle Neugier und die Fähigkeit, Herausforderungen mit frischem, innovativem Blick anzugehen. Ich bewundere Führung, die auf Klarheit und Widerstandskraft beruht – Werte, die ich mit der Philosophie von Hansi Flick verbinde."],

    ["#work .project-desc", 0, "Quantitativ-historische Forschung in Zusammenarbeit mit der Universität Graz. Laufend."],
    ["#work .project-tag", 0, "Forschung"],
    ["#work .project-desc", 1, "Bachelorarbeit, Institut für Wirtschaftswissenschaften (IES) – Karls-Universität."],
    ["#work .project-tag", 1, "Abschlussarbeit"],

    [".notes-headline", 0, "Ein Ort für Projekte im Entstehen."],
    [".notes-empty > p:not(.notes-coming)", 0, "Persönliche Experimente – Code, Daten und hin und wieder eine Kreuzung aus Märkten und Kunst. Noch nicht alle sind reif zum Teilen."],
    [".notes-coming", 0, "<em>Weitere Informationen zu ‚Pirgl &amp; Fromm‘ folgen, sobald es die Zeit erlaubt.</em>"],

    [".section-note", 0, '— den vollständigen Lebenslauf finden Sie <a href="PIRGL_CV.pdf" download="Sebastian_Pirgl_CV.pdf">hier</a> als PDF (auf Englisch).'],
    [".exp-period", 0, "Sept. 2026 →"],
    [".exp-company", 0, "Erasmus-Universität Rotterdam"],
    [".exp-desc", 0, "Beginn im September 2026."],
    [".exp-period", 1, "März 2026 →"],
    [".exp-role", 1, "Wissenschaftlicher Mitarbeiter"],
    [".exp-company", 1, "Universität Graz"],
    [".exp-desc", 1, "Quantitativ-historische Forschung zum österreichischen Osthandel."],
    [".exp-company", 2, "Karls-Universität, Institut für Wirtschaftswissenschaften – Prag"],
    [".exp-desc", 2, "Schwerpunkt: Finanzmärkte und Datenanalyse."],
    [".exp-company", 3, "Universität Udine + internationale Partner"],
    [".exp-desc", 3, "Blended Intensive Programme – Online-Kurse plus eine Präsenzwoche in Pordenone, inkl. Bloomberg-Terminal-Schulung."],
    [".exp-role", 4, "Austauschprogramm, Volkswirtschaftslehre"],
    [".exp-role", 5, "Austauschprogramm, Volkswirtschaftslehre"],
    [".exp-company", 5, "Ludwig-Maximilians-Universität München"],
    [".exp-company", 6, "Karls-Universität, Institut für Wirtschaftswissenschaften – Prag"],
    [".cv-meta-label", 0, "Werkzeuge"],
    [".cv-meta-value", 0, "R · Python · Julia · Bloomberg Terminal · Zeitreihen · Paneldaten · Kausalanalyse · Volatilitätsmodellierung"],
    [".cv-meta-label", 1, "Sprachen"],
    [".cv-meta-value", 1, "Tschechisch (Muttersprache) · Englisch (fortgeschritten) · Deutsch (Mittelstufe) · Französisch (Grundkenntnisse) · Italienisch (Grundkenntnisse)"],

    [".contact-headline", 0, "Offen für Ideen und Fragen;<br/><em>Schreiben Sie mir.</em>"],
    [".contact-subtitle", 0, "Ich freue mich auf Ihre Nachricht."],

    [".footer-link", 0, "Datenschutz &amp; Notizen"],
    [".back-to-top", 0, "Nach oben ↑"],
  ];

  // [selektor, atribut, německá hodnota]
  const ATTR_DE = [
    ['meta[name="description"]', "content", "Sebastian Pirgl – Quantitative Finance, Kunst und der spannende Raum dazwischen."],
    [".menu-trigger", "aria-label", "Menü öffnen"],
    [".scene-nav-prev", "aria-label", "Vorheriges Zitat"],
    [".scene-nav-next", "aria-label", "Nächstes Zitat"],
    [".theme-toggle", "aria-label", "Heller / dunkler Modus"],
    [".lang-switch", "aria-label", "Sprache"],
  ];

  /* ---------- Německé texty: stránka Privacy & Notes ---------- */
  const PRIVACY_DE = [
    ["header .back", 0, "← Zurück zu pirgl.com"],
    ["h1", 0, "Datenschutz &amp; <em>Notizen</em>"],
    [".lead p", 0, "Kurz gesagt: keine Cookies, keine Analyse, kein Tracking. Sie können hier lesen, ohne dass Ihnen jemand nachläuft."],
    [".lead p", 1, "Diese Website dient weder finanziellem Gewinn noch als Einnahmequelle irgendeiner Art."],
    ["section h2", 0, "Datenschutz"],
    ["p.big", 0, "Diese Seite verwendet keine Cookies, keine Analyse-Tools und kein Tracking."],
    ["section p:not(.big)", 0, "Ich sammle, speichere oder verkaufe keine personenbezogenen Daten. Es gibt keine Werbung, keine Pixel und keine Besucherstatistiken."],
    ["section h2", 1, "Was trotzdem Dritte berührt"],
    ["section li", 0, "<b>Hosting: Cloudflare.</b> Die Seite wird über Cloudflare ausgeliefert; dabei werden technische Daten wie Ihre IP-Adresse verarbeitet, um die Seite bereitzustellen und vor Angriffen zu schützen."],
    ["section li", 1, "<b>Schriften: Google Fonts.</b> Die Schriften Inter und Fraunces werden von Google-Servern geladen, Ihr Browser verbindet sich also beim Öffnen der Seite mit Google."],
    ["section li", 2, "<b>Sanftes Scrollen: jsDelivr.</b> Eine kleine Open-Source-Bibliothek (Lenis) wird über das jsDelivr-CDN geladen."],
    ["section li", 3, "<b>Externe Links.</b> Für Links zu LinkedIn, zur Karls-Universität oder zu anderen Seiten gelten nach dem Klick deren eigene Datenschutzregeln."],
    ["section h2", 2, "Kontakt"],
    ["section p:not(.big)", 1, 'Wenn Sie mir an <a href="mailto:info@pirgl.com">info@pirgl.com</a> schreiben, verwende ich Ihre Nachricht nur, um Ihnen zu antworten. Liegt Ihnen etwas auf dem Herzen? Fragen Sie einfach.'],
    ["section p:not(.big)", 2, "Verantwortlich für diese Seite: Sebastian Pirgl."],
    ["section p:not(.big)", 3, "Fangen Sie mich, wenn Sie können – irgendwo zwischen München, Rotterdam und Prag."],
    ["section h2", 3, "Notizen"],
    ["section li", 4, "Von Hand gebaut mit reinem HTML, CSS und JavaScript – ohne Frameworks, ohne Baukasten."],
    ["section li", 5, "Typografie: <i>Fraunces</i> für Überschriften, <i>Inter</i> für Fließtext."],
    ["section li", 6, "Sanftes Scrollen mit Lenis, der „Liquid Glass“-Effekt mit SVG-Filtern."],
    ["section li", 7, "Gehostet bei Cloudflare."],
    ["section li", 8, "Gestaltet und gebaut von Sebastian Pirgl."],
    [".updated", 0, "Zuletzt aktualisiert: November 2026"],
    ["footer .back", 0, "Nach oben ↑"],
  ];

  const isPrivacy = !!document.querySelector(".lead");
  const TEXTS = isPrivacy ? PRIVACY_DE : TEXT_DE;
  const ATTRS = isPrivacy ? [] : ATTR_DE;

  function applyLang(lang) {
    const de = lang === "de";
    root.lang = de ? "de" : "en";

    TEXTS.forEach(([sel, i, html]) => {
      const el = document.querySelectorAll(sel)[i];
      if (!el) return;
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = de ? html : el.dataset.en;
    });
    ATTRS.forEach(([sel, attr, val]) => {
      const el = document.querySelector(sel);
      if (!el) return;
      const key = "en" + attr.replace(/[^a-z]/gi, "");
      if (el.dataset[key] === undefined) el.dataset[key] = el.getAttribute(attr) || "";
      el.setAttribute(attr, de ? val : el.dataset[key]);
    });

    // Citáty v hero
    document.querySelectorAll(".scene").forEach((sc, k) => {
      const d = SCENES_DE[k];
      if (!d) return;
      if (sc.dataset.quoteEn === undefined) {
        sc.dataset.quoteEn = sc.dataset.quote;
        sc.dataset.sourceEn = sc.dataset.source;
      }
      sc.dataset.quote = de ? d.q : sc.dataset.quoteEn;
      sc.dataset.source = de ? d.s : sc.dataset.sourceEn;
    });
    if (typeof showScene === "function" && typeof sceneIdx === "number") {
      const hq = document.querySelector(".hero-quote");
      const srcShown = hq && hq.classList.contains("show-source");
      showScene(sceneIdx);
      const src = document.querySelector(".hero-quote-source");
      const sc = document.querySelectorAll(".scene")[sceneIdx];
      if (srcShown && src && sc) setTimeout(() => { src.textContent = sc.dataset.source || ""; hq.classList.add("show-source"); }, 440);
    }

    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("is-on", b.dataset.lang === lang));
    window.dispatchEvent(new Event("resize"));   // přepočítá bublinu v islandu
  }

  /* ---------- Přepínač jazyka s tečkou (ležatá osmička) ---------- */
  const sw = document.querySelector(".lang-switch");
  const dot = document.querySelector(".lang-dot");
  let lang = store.get("pirgl-lang") === "de" ? "de" : "en";
  let busy = false;

  function geo(el) {
    const s = sw.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { cx: r.left - s.left + r.width / 2, cy: r.top - s.top + r.height / 2, rx: r.width / 2 + 4, ry: r.height / 2 + 5 };
  }
  function put(x, y) { dot.style.transform = `translate(${x - 2}px, ${y - 2}px)`; }

  if (sw && dot) {
    sw.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.lang;
        if (busy || next === lang) return;
        const from = sw.querySelector(`.lang-btn[data-lang="${lang}"]`);
        const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        lang = next;
        store.set("pirgl-lang", next);
        applyLang(next);
        if (reduce || !from) return;

        busy = true;
        btn.classList.remove("is-on");               // rozsvítí se až po doběhnutí tečky
        const a = geo(from), b = geo(btn), sx = a.cx, sy = a.cy + a.ry;
        put(sx, sy);
        dot.classList.remove("is-fading");
        dot.style.opacity = 1;
        const T = next === "de" ? 1050 : 1300, t0 = performance.now();
        (function frame(now) {
          const t = Math.min(1, (now - t0) / T);
          const e = 1 - Math.pow(1 - t, 3);
          const ang = Math.PI / 2 + e * Math.PI * 4;
          const ox = b.cx + Math.cos(ang) * b.rx, oy = b.cy + Math.sin(ang) * b.ry;
          const m = Math.min(1, t / 0.25), mm = m * m * (3 - 2 * m);
          put(sx + (ox - sx) * mm, sy + (oy - sy) * mm);
          if (t < 1) requestAnimationFrame(frame);
          else {
            dot.classList.add("is-fading");
            dot.style.opacity = 0;
            btn.classList.add("is-on");
            setTimeout(() => { busy = false; }, 450);
          }
        })(t0);
      });
    });
  }

  if (lang === "de") applyLang("de");
})();
