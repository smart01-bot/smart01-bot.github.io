'use strict';
(() => {
  const text = {
    en: {
      "skip.content":"Skip to content","hero.title":"<span>Electronics, Telecom &amp;</span> <span class=\"secondary-line\">software<span class=\"copper-period\">.</span></span>",
      "nav.work":"Work","nav.about":"About","nav.contact":"Contact","nav.resume":"View CV",
      "hero.eyebrow":"Electronics Telecom & software","hero.location":"Dar es Salaam, Tanzania","hero.description":"I’m Raymond, trained in electronics and telecom engineering, but highly drawn to what software makes possible.","hero.explore":"Explore the work",
      "work.heading":"Selected work","work.caption":"Projects and experiments","project.test.name":"TEST.MOBILE","project.swift.name":"Swift Wakala","project.fahari.name":"Fahari.io","project.tour.name":"Tour de Dar",
      "test.type":"Mobile application","test.status":"Standalone demo","swift.type":"Mobile application","status.development":"In development","fahari.type":"Web application","status.earlier":"Earlier work","tour.type":"Event website","status.community":"Community project",
      "test.title":"A lending<br>marketplace.","swift.title":"A little more<br>flow.","fahari.title":"Everything,<br>in its place.","tour.title":"One city.<br>Three disciplines.",
      "test.description":"TEST.MOBILE is a standalone adaptation derived from the Card Informatics mobile app. It carries forward the original app's core layout and personal and business lending journeys.","test.stack":"Flutter / Dart / Android","test.disclosure":"Simplified browser preview. It mimics the original Card Informatics app’s interface, but it is not the actual app or its live functionality. For the real experience, visit Card Informatics using the link below.","test.status.detail":"TEST.MOBILE is a standalone adaptation derived from the Card Informatics mobile app. This browser preview is a simplified recreation of its interface, not the actual app; use the Card Informatics website link for the real experience.","test.link.preview":"Open simplified preview","test.link.actual":"Visit Card Informatics for the actual experience","test.link.source":"View Flutter source","test.link.preview.source":"View preview source","swift.description":"Having float on one network and needing it on another. I’m building the requests, accounts, and approval flows around that familiar problem.","swift.disclosure":"Browser preview aligned to the actual React Native app’s screens and visual system. It uses fictional, local-only data; it is not the installed app and does not process payments.","swift.preview.open":"Open source-aligned preview","swift.status.detail":"This browser preview follows the actual app’s interface and navigation. It uses fictional sample data only; no live account, backend or payment service is connected.","fahari.description":"Documents, tax returns, and financial reports tend to end up in different places. This was my attempt at giving them one quieter, more useful workspace.","tour.description":"A home for a Dar es Salaam charity triathlon: the race, the people taking part, and the community around it. Swim, bike, run—with a reason to show up.",
      "swift.stack":"React Native / TypeScript / Express / PostgreSQL","fahari.stack":"React / TypeScript / Vite","tour.stack":"Next.js / TypeScript / Supabase",
      "preview.disclosure":"Simplified preview. It mimics the intended product’s appearance and selected screens, but it is not the actual product or a live service.",
      "link.apk":"Download Android test APK","apk.meta":"Android only · Test build v1.0.0 (build 2) · 75.8 MB","apk.details":"Build details & checksum","apk.hash.label":"SHA-256","apk.safety":"Test version only. Do not use real funds or sensitive live-account credentials while testing.","apk.release":"Release page and notes","link.try":"Open simplified preview","link.source":"View source","link.demo":"Open simplified preview","link.site":"Open simplified preview","project.status":"Where it stands",
      "live.label":"Live site","live.description":"A live website I worked on.","work.disclaimer":"Previews use demonstration data.",
      "about.heading":"About","about.lead":"Different tools.<br>Same curiosity.","about.p1":"My starting point was electronics: understanding how things connect, and what happens when they don’t. Software gave me another way to work on those questions.","about.p2":"I learn by making things, getting stuck, and working out why. The projects here are part of that process.",
      "experience.role":"Software Developer","experience.card":"Flutter development, PHP web applications, Supabase, and REST APIs. Working on the practical details of applications people use.","experience.training":"Industrial practical training","experience.tanesco":"Electrical and telecommunications installation, maintenance, and troubleshooting.","experience.education":"Electronics &amp; telecommunications","experience.dit":"Diploma in Electronics and Telecommunications Engineering. The foundation behind my interest in systems and how they work together.","experience.tools":"Tools","experience.toolkit":"A growing toolkit","experience.toolkit.sub":"Languages, frameworks, and the rest.",
      "credential.kicker":"Award Verification Certificate · NACTVET · Issued 29 October 2026","credential.title":"Ordinary Diploma in Electronics and Telecommunication Engineering","credential.detail":"Dar es Salaam Institute of Technology · Award year 2024","credential.number":"Award verification no.","credential.verify":"Verify certificate with NACTVET","credential.download":"Download AVN certificate",
      "resume.kicker":"The short version, on paper.","resume.heading":"Take a copy with you.","resume.link":"The résumé version","resume.download":"Download résumé",
      "contact.heading":"Let’s make<br>something matter","contact.intro":"A project, a role, or a good question.<br>I’d like to hear it.","contact.email":"Email","contact.phone":"Phone","contact.city":"Dar es Salaam, Tanzania<br><span id=\"dar-time\">East Africa Time · UTC+3</span>",
      "footer.copyright":"© 2026 Raymond Duma","footer.top":"Back to top"
    },
    sw: {
      "skip.content":"Ruka hadi kwenye maudhui","hero.title":"<span>Elektroniki, mawasiliano na</span> <span class=\"secondary-line\">programu<span class=\"copper-period\">.</span></span>",
      "nav.work":"Kazi","nav.about":"Kuhusu","nav.contact":"Mawasiliano","nav.resume":"Tazama CV",
      "hero.eyebrow":"Elektroniki, mawasiliano na programu","hero.location":"Dar es Salaam, Tanzania","hero.description":"Mimi ni Raymond. Nimesomea uhandisi wa elektroniki na mawasiliano, na ninavutiwa sana na uwezekano unaoletwa na programu za kompyuta.","hero.explore":"Tazama kazi",
      "work.heading":"Miradi iliyochaguliwa","work.caption":"Miradi na majaribio","project.test.name":"TEST.MOBILE","project.swift.name":"Swift Wakala","project.fahari.name":"Fahari.io","project.tour.name":"Tour de Dar",
      "test.type":"Programu ya simu","test.status":"Onyesho linalojitegemea","swift.type":"Programu ya simu","status.development":"Inaendelezwa","fahari.type":"Programu ya wavuti","status.earlier":"Mradi wa awali","tour.type":"Tovuti ya tukio","status.community":"Mradi wa jamii",
      "test.title":"Soko la<br>mikopo.","swift.title":"Mtiririko<br>bora zaidi.","fahari.title":"Kila kitu,<br>mahali pake.","tour.title":"Jiji moja.<br>Michezo mitatu.",
      "test.description":"TEST.MOBILE ni toleo la kujitegemea lililotokana na programu ya simu ya Card Informatics. Limehifadhi muundo mkuu wa programu ya awali pamoja na mtiririko wa huduma za mikopo kwa watumiaji binafsi na biashara.","test.stack":"Flutter / Dart / Android","test.disclosure":"Onyesho rahisi la kivinjari. Linaiga kiolesura cha programu ya Card Informatics, lakini si programu halisi wala huduma zake za moja kwa moja. Kwa matumizi halisi, tembelea tovuti ya Card Informatics kupitia kiungo hapa chini.","test.status.detail":"TEST.MOBILE ni toleo la kujitegemea lililotokana na programu ya simu ya Card Informatics. Onyesho hili la kivinjari ni urahisishaji wa kiolesura chake, si programu halisi; tumia kiungo cha tovuti ya Card Informatics kupata huduma halisi.","test.link.preview":"Fungua onyesho rahisi","test.link.actual":"Tembelea Card Informatics kwa huduma halisi","test.link.source":"Angalia msimbo wa Flutter","test.link.preview.source":"Angalia msimbo wa onyesho","swift.description":"Kuwa na salio la wakala kwenye mtandao mmoja na kulihitaji kwenye mtandao mwingine. Ninaunda mtiririko wa maombi, akaunti na idhini kwa changamoto hiyo.","swift.disclosure":"Onyesho hili la kivinjari linafuata skrini na mwonekano wa programu halisi ya React Native. Linatumia data za mfano pekee; si programu iliyosakinishwa na halifanyi malipo.","swift.preview.open":"Fungua onyesho linalofuata programu halisi","swift.status.detail":"Onyesho hili la kivinjari linafuata kiolesura na urambazaji wa programu halisi. Linatumia data za mfano pekee; hakuna akaunti, backend au huduma ya malipo iliyounganishwa.","fahari.description":"Nyaraka, marejesho ya kodi na ripoti za fedha mara nyingi hutawanyika sehemu tofauti. Huu ulikuwa jaribio la kuviweka pamoja katika eneo moja rahisi kutumia.","tour.description":"Tovuti ya triathlon ya hisani jijini Dar es Salaam: mashindano, washiriki na jamii inayoyaunga mkono. Kuogelea, kuendesha baiskeli na kukimbia kwa lengo la kusaidia jamii.",
      "swift.stack":"React Native / TypeScript / Express / PostgreSQL","fahari.stack":"React / TypeScript / Vite","tour.stack":"Next.js / TypeScript / Supabase",
      "preview.disclosure":"Onyesho rahisi. Linaiga mwonekano na baadhi ya skrini za bidhaa halisi, lakini si bidhaa yenyewe wala huduma inayofanya kazi moja kwa moja.",
      "link.apk":"Pakua APK ya majaribio ya Android","apk.meta":"Android pekee · Toleo la majaribio 1.0.0 (build 2) · 75.8 MB","apk.details":"Maelezo ya toleo na checksum","apk.hash.label":"SHA-256","apk.safety":"Toleo la majaribio pekee. Usitumie fedha halisi au taarifa nyeti za akaunti halisi wakati wa kujaribu.","apk.release":"Ukurasa wa toleo na maelezo","link.try":"Fungua onyesho rahisi","link.source":"Angalia msimbo","link.demo":"Fungua onyesho rahisi","link.site":"Fungua onyesho rahisi","project.status":"Hali ya mradi",
      "live.label":"Tovuti inayofanya kazi","live.description":"Tovuti hai niliyoshiriki kuitengeneza.","work.disclaimer":"Maonyesho yanatumia data za mfano.",
      "about.heading":"Kuhusu","about.lead":"Zana tofauti.<br>Shauku ileile.","about.p1":"Nilianza na elektroniki: kuelewa jinsi vitu vinavyounganishwa na kinachotokea vinaposhindwa kufanya kazi. Programu za kompyuta zilinipa njia nyingine ya kuchunguza maswali hayo.","about.p2":"Ninajifunza kwa kutengeneza vitu, kukutana na changamoto na kutafuta sababu zake. Miradi hii ni sehemu ya safari hiyo.",
      "experience.role":"Msanidi programu","experience.card":"Utengenezaji wa programu kwa Flutter, mifumo ya wavuti ya PHP, Supabase na REST APIs. Kushughulikia mahitaji halisi ya programu zinazotumiwa na watu.","experience.training":"Mafunzo kwa vitendo viwandani","experience.tanesco":"Usakinishaji, matengenezo na utatuzi wa hitilafu za mifumo ya umeme na mawasiliano.","experience.education":"Elektroniki na mawasiliano","experience.dit":"Stashahada ya Uhandisi wa Elektroniki na Mawasiliano. Msingi wa shauku yangu katika mifumo na jinsi inavyoshirikiana.","experience.tools":"Zana","experience.toolkit":"Seti ya zana inayoendelea kukua","experience.toolkit.sub":"Lugha, mifumo ya ujenzi na mengineyo.",
      "credential.kicker":"Cheti cha Uhakiki wa Tuzo · NACTVET · Kimetolewa 29 Oktoba 2026","credential.title":"Stashahada ya Kawaida ya Uhandisi wa Elektroniki na Mawasiliano","credential.detail":"Taasisi ya Teknolojia Dar es Salaam · Mwaka wa tuzo 2024","credential.number":"Nambari ya uhakiki wa tuzo:","credential.verify":"Hakiki cheti kupitia NACTVET","credential.download":"Pakua cheti cha AVN",
      "resume.kicker":"Muhtasari mfupi kwenye karatasi.","resume.heading":"Pakua nakala yako.","resume.link":"Toleo la wasifu","resume.download":"Pakua wasifu",
      "contact.heading":"Tufanye<br>kitu chenye maana","contact.intro":"Mradi, nafasi ya kazi au swali zuri.<br>Ningependa kusikia kutoka kwako.","contact.email":"Barua pepe","contact.phone":"Simu","contact.city":"Dar es Salaam, Tanzania<br><span id=\"dar-time\">Saa za Afrika Mashariki · UTC+3</span>",
      "footer.copyright":"© 2026 Raymond Duma","footer.top":"Rudi juu"
    }
  };
  const languageButton = document.getElementById('language-toggle');
  const themeButton = document.getElementById('theme-toggle');
  const elements = [...document.querySelectorAll('[data-i18n]')];
  function applyLanguage(language) {
    const selected = language === 'sw' ? 'sw' : 'en';
    document.documentElement.lang = selected;
    elements.forEach(element => {
      const value = text[selected][element.dataset.i18n];
      if (value !== undefined) element.innerHTML = value;
    });
    languageButton.textContent = selected === 'en' ? 'EN / SW' : 'SW / EN';
    languageButton.setAttribute('aria-label', selected === 'en' ? 'Badili lugha kwenda Kiswahili' : 'Switch language to English');
    themeButton.textContent = document.documentElement.dataset.theme === 'dark' ? (selected === 'sw' ? 'Mandhari mepesi' : 'Light mode') : (selected === 'sw' ? 'Mandhari meusi' : 'Dark mode');
    try { localStorage.setItem('portfolio-language', selected); } catch {}
  }
  function applyTheme(theme) {
    const selected = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = selected;
    const swahili = document.documentElement.lang === 'sw';
    themeButton.textContent = selected === 'dark' ? (swahili ? 'Mandhari mepesi' : 'Light mode') : (swahili ? 'Mandhari meusi' : 'Dark mode');
    themeButton.setAttribute('aria-label', selected === 'dark' ? (swahili ? 'Badili kwenda mandhari mepesi' : 'Switch to light mode') : (swahili ? 'Badili kwenda mandhari meusi' : 'Switch to dark mode'));
    try { localStorage.setItem('portfolio-theme', selected); } catch {}
  }
  let language = 'en', theme = 'light';
  try { language = localStorage.getItem('portfolio-language') || 'en'; theme = localStorage.getItem('portfolio-theme') || 'light'; } catch {}
  applyLanguage(language); applyTheme(theme);
  languageButton.addEventListener('click', () => applyLanguage(document.documentElement.lang === 'en' ? 'sw' : 'en'));
  themeButton.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
})();
(() => {
  const timeElement = document.getElementById('dar-time');
  function updateDarTime() {
    if (!timeElement) return;
    try {
      const time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Dar_es_Salaam', hour: '2-digit', minute: '2-digit', hour12: false
      }).format(new Date());
      timeElement.textContent = time + ' in Dar · East Africa Time';
    } catch {
      // Keep the static UTC+3 label if time-zone data is unavailable.
    }
  }
  updateDarTime();
  setInterval(() => { if (!document.hidden) updateDarTime(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateDarTime(); });

  const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
  const sections = navLinks.map(link => document.getElementById(link.dataset.nav)).filter(Boolean);
  function updateActiveNav() {
    let current = '';
    const threshold = Math.min(200, window.innerHeight * 0.3);
    sections.forEach(section => { if (section.getBoundingClientRect().top <= threshold) current = section.id; });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 && sections.length) {
      current = sections[sections.length - 1].id;
    }
    navLinks.forEach(link => {
      if (link.dataset.nav === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateActiveNav, {passive:true});
  window.addEventListener('resize', updateActiveNav);
  updateActiveNav();
})();


/* Live project previews: responsive sizing, lazy loading, and accessible expand-on-hover/tap. */
(() => {
  const sizes = {
    phone: { width: 390, height: 844 },
    pc: { width: 1280, height: 800 }
  };
  let activeClose = null;

  document.querySelectorAll('[data-live-preview]').forEach(stage => {
    const frame = stage.dataset.frame;
    const dimensions = sizes[frame];
    const device = stage.querySelector('.device');
    const screen = stage.querySelector('.device-screen');
    const iframe = screen && screen.querySelector('iframe[data-preview-src]');
    const trigger = stage.querySelector('.preview-expand-trigger');
    if (!dimensions || !device || !screen || !iframe || !trigger) return;

    let expanded = false;
    let hoverTimer = null;
    let closeButton = null;
    const label = stage.dataset.previewLabel || stage.getAttribute('aria-label') || 'Project';

    const fit = () => {
      if (expanded) {
        // On narrow mobile screens, let desktop website previews reflow naturally
        // instead of shrinking a 1280px desktop canvas into an unreadable thumbnail.
        if (frame === 'pc' && window.innerWidth <= 760) {
          const width = Math.max(280, window.innerWidth - 36);
          const height = Math.max(360, window.innerHeight - 116);
          screen.style.width = `${width}px`;
          screen.style.height = `${height}px`;
          iframe.style.width = `${width}px`;
          iframe.style.height = `${height}px`;
          iframe.style.transform = 'none';
          device.style.width = `${width}px`;
          return;
        }
        const widthLimit = Math.max(260, window.innerWidth - (frame === 'phone' ? 62 : 64));
        const heightLimit = Math.max(320, window.innerHeight - (frame === 'phone' ? 100 : 132));
        const scale = Math.min(widthLimit / dimensions.width, heightLimit / dimensions.height);
        const width = Math.round(dimensions.width * scale);
        const height = Math.round(dimensions.height * scale);
        screen.style.width = `${width}px`;
        screen.style.height = `${height}px`;
        iframe.style.width = `${dimensions.width}px`;
        iframe.style.height = `${dimensions.height}px`;
        iframe.style.transform = `scale(${scale})`;
        device.style.width = frame === 'phone' ? `${width + 14}px` : `${width}px`;
        return;
      }

      const availableWidth = screen.clientWidth;
      if (!availableWidth) return;
      const scale = availableWidth / dimensions.width;
      screen.style.width = '';
      screen.style.height = `${Math.round(dimensions.height * scale)}px`;
      iframe.style.width = `${dimensions.width}px`;
      iframe.style.height = `${dimensions.height}px`;
      iframe.style.transform = `scale(${scale})`;
      device.style.width = '';
    };

    const closePreview = (restoreFocus = true) => {
      if (!expanded) return;
      expanded = false;
      stage.classList.remove('is-expanded');
      stage.setAttribute('role', 'group');
      stage.removeAttribute('aria-modal');
      stage.setAttribute('aria-label', `${label} interactive preview`);
      trigger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('preview-viewer-open');
      window.removeEventListener('keydown', onKeydown);
      if (closeButton) closeButton.remove();
      closeButton = null;
      if (activeClose === closePreview) activeClose = null;
      fit();
      if (restoreFocus) trigger.focus({ preventScroll: true });
    };

    const onKeydown = event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePreview(true);
      }
    };

    const openPreview = (focusClose = false) => {
      if (expanded) return;
      if (activeClose) activeClose(false);
      expanded = true;
      stage.classList.add('is-expanded');
      stage.setAttribute('role', 'dialog');
      stage.setAttribute('aria-modal', 'true');
      stage.setAttribute('aria-label', `${label} expanded preview. Press Escape to close.`);
      trigger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('preview-viewer-open');

      closeButton = document.createElement('button');
      closeButton.type = 'button';
      closeButton.className = 'preview-close-trigger';
      closeButton.setAttribute('aria-label', `Close ${label} expanded preview`);
      closeButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg><span>Close preview</span>';
      closeButton.addEventListener('click', event => {
        event.stopPropagation();
        closePreview(true);
      });
      stage.append(closeButton);
      activeClose = closePreview;
      window.addEventListener('keydown', onKeydown);
      fit();
      if (focusClose) closeButton.focus({ preventScroll: true });
    };

    trigger.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      openPreview(true);
    });

    // Hover is the desktop shortcut. Touch screens use the visible Expand control.
    stage.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch' || typeof window.matchMedia !== 'function' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      if (expanded) return;
      window.clearTimeout(hoverTimer);
      hoverTimer = window.setTimeout(() => openPreview(false), 180);
    });
    stage.addEventListener('pointerleave', () => window.clearTimeout(hoverTimer));

    stage.addEventListener('click', event => {
      if (expanded && event.target === stage) closePreview(true);
    });

    fit();
    window.addEventListener('resize', fit, { passive: true });
    if (typeof ResizeObserver === 'function') {
      const resizeObserver = new ResizeObserver(() => { if (!expanded) fit(); });
      resizeObserver.observe(screen);
    }

    let loaded = false;
    const loadPreview = () => {
      if (loaded) return;
      const source = iframe.dataset.previewSrc;
      if (!source) return;
      iframe.setAttribute('src', source);
      loaded = true;
    };

    if (typeof IntersectionObserver !== 'function') {
      loadPreview();
    } else {
      const intersectionObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          loadPreview();
          intersectionObserver.disconnect();
        }
      }, { rootMargin: '400px 0px' });
      intersectionObserver.observe(stage);
    }
  });
})();
