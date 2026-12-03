'use strict';
(() => {
  const text = {
    en: {
      "skip.content":"Skip to content","hero.title":"<span>Electronics, Telecom &amp;</span> <span class=\"secondary-line\">software<span class=\"copper-period\">.</span></span>",
      "nav.work":"Work","nav.about":"About","nav.contact":"Contact","nav.resume":"View CV",
      "hero.eyebrow":"Electronics, Telecom &amp; software","hero.location":"Dar es Salaam, Tanzania","hero.description":"I’m Raymond, trained in electronics and telecom engineering, but highly drawn to what software makes possible.","hero.cta.work":"See the projects","hero.cta.contact":"Get in touch","hero.fact.projects":"projects you can try in the browser","hero.fact.diploma":"NACTVET-verified diploma","hero.fact.role":"Software developer at C.A.R.D. Informatics",
      "link.more":"More links","preview.activate":"Click to interact","preview.activate.touch":"Tap to interact","preview.caption":"Live preview · sample data","copy.label":"Copy","copy.done":"Copied","copy.failed":"Copy failed","contact.elsewhere":"Elsewhere",
      "work.heading":"Selected work","work.caption":"Projects and experiments","project.test.name":"TEST.MOBILE","project.swift.name":"Swift Wakala","project.fahari.name":"Fahari.io","project.tour.name":"Tour de Dar",
      "test.type":"Mobile application","test.status":"Standalone demo","swift.type":"Mobile application","status.development":"In development","fahari.type":"Web application","status.earlier":"Earlier work","tour.type":"Event website","status.community":"Community project",
      "test.title":"A lending<br>marketplace.","swift.title":"A little more<br>flow.","fahari.title":"Everything,<br>in its place.","tour.title":"One city.<br>Three disciplines.",
      "test.description":"TEST.MOBILE is a standalone adaptation derived from the Card Informatics mobile app. It carries forward the original app's core layout and personal and business lending journeys.","test.link.preview":"Open simplified preview","test.link.actual":"Visit Card Informatics for the actual experience","test.link.source":"View Flutter source","test.link.preview.source":"View preview source","swift.description":"Having float on one network and needing it on another. I’m building the requests, accounts, and approval flows around that familiar problem.","swift.preview.open":"Open source-aligned preview","fahari.description":"Documents, tax returns, and financial reports tend to end up in different places. This was my attempt at giving them one quieter, more useful workspace.","tour.description":"A home for a Dar es Salaam charity triathlon: the race, the people taking part, and the community around it. Swim, bike, run—with a reason to show up.",
      
      
      "link.apk":"Download Android test APK","apk.meta":"Android only · Test build v1.0.0 (build 2) · 75.8 MB","apk.details":"Build details & checksum","apk.hash.label":"SHA-256","apk.safety":"Test version only. Do not use real funds or sensitive live-account credentials while testing.","apk.release":"Release page and notes","link.source":"View source","link.demo":"Open simplified preview","link.site":"Open simplified preview",
      "live.label":"Live site","live.description":"A live website I worked on.","work.disclaimer":"About the previews: each one is a simplified browser recreation using fictional sample data. None of them process payments, loan applications, or race registrations. TEST.MOBILE is adapted from the Card Informatics app, Swift Wakala’s preview follows the real React Native app’s screens, and Tour de Dar preserves an earlier version of the site.",
      "about.heading":"About","about.lead":"Different tools.<br>Same curiosity.","about.p1":"My starting point was electronics: understanding how things connect, and what happens when they don’t. Software gave me another way to work on those questions.","about.p2":"I learn by making things, getting stuck, and working out why. The projects here are part of that process.",
      "experience.role":"Software Developer","experience.card":"Flutter development, PHP web applications, Supabase, and REST APIs. Working on the practical details of applications people use.","experience.training":"Industrial practical training","experience.tanesco":"Electrical and telecommunications installation, maintenance, and troubleshooting.","experience.education":"Electronics &amp; telecommunications","experience.dit":"Diploma in Electronics and Telecommunications Engineering. The foundation behind my interest in systems and how they work together.","experience.toolkit":"A growing toolkit",
      "credential.kicker":"Award Verification Certificate · NACTVET · Issued 29 October 2026","credential.title":"Ordinary Diploma in Electronics and Telecommunication Engineering","credential.detail":"Dar es Salaam Institute of Technology · Award year 2024","credential.number":"Award verification no.","credential.verify":"Verify certificate with NACTVET","credential.download":"Download AVN certificate",
      "resume.kicker":"The short version, on paper.","resume.heading":"Take a copy with you.","resume.download":"Download résumé",
      "contact.heading":"Let’s make<br>something matter","contact.intro":"A project, a role, or a good question.<br>I’d like to hear it.","contact.email":"Email","contact.phone":"Phone","contact.city":"Dar es Salaam, Tanzania<br><span id=\"dar-time\">East Africa Time · UTC+3</span>",
      "footer.copyright":"© 2026 Raymond Duma","footer.top":"Back to top"
    },
    sw: {
      "skip.content":"Ruka hadi kwenye maudhui","hero.title":"<span>Elektroniki, mawasiliano na</span> <span class=\"secondary-line\">programu<span class=\"copper-period\">.</span></span>",
      "nav.work":"Kazi","nav.about":"Kuhusu","nav.contact":"Mawasiliano","nav.resume":"Tazama CV",
      "hero.eyebrow":"Elektroniki, mawasiliano na programu","hero.location":"Dar es Salaam, Tanzania","hero.description":"Mimi ni Raymond. Nimesomea uhandisi wa elektroniki na mawasiliano, na ninavutiwa sana na uwezekano unaoletwa na programu za kompyuta.","hero.cta.work":"Tazama miradi","hero.cta.contact":"Wasiliana nami","hero.fact.projects":"miradi unayoweza kujaribu kwenye kivinjari","hero.fact.diploma":"Stashahada iliyohakikiwa na NACTVET","hero.fact.role":"Msanidi programu katika C.A.R.D. Informatics",
      "link.more":"Viungo zaidi","preview.activate":"Bofya ili kutumia","preview.activate.touch":"Gusa ili kutumia","preview.caption":"Onyesho hai · data za mfano","copy.label":"Nakili","copy.done":"Imenakiliwa","copy.failed":"Imeshindikana kunakili","contact.elsewhere":"Mitandao mingine",
      "work.heading":"Miradi iliyochaguliwa","work.caption":"Miradi na majaribio","project.test.name":"TEST.MOBILE","project.swift.name":"Swift Wakala","project.fahari.name":"Fahari.io","project.tour.name":"Tour de Dar",
      "test.type":"Programu ya simu","test.status":"Onyesho linalojitegemea","swift.type":"Programu ya simu","status.development":"Inaendelezwa","fahari.type":"Programu ya wavuti","status.earlier":"Mradi wa awali","tour.type":"Tovuti ya tukio","status.community":"Mradi wa jamii",
      "test.title":"Soko la<br>mikopo.","swift.title":"Mtiririko<br>bora zaidi.","fahari.title":"Kila kitu,<br>mahali pake.","tour.title":"Jiji moja.<br>Michezo mitatu.",
      "test.description":"TEST.MOBILE ni toleo la kujitegemea lililotokana na programu ya simu ya Card Informatics. Limehifadhi muundo mkuu wa programu ya awali pamoja na mtiririko wa huduma za mikopo kwa watumiaji binafsi na biashara.","test.link.preview":"Fungua onyesho rahisi","test.link.actual":"Tembelea Card Informatics kwa huduma halisi","test.link.source":"Angalia msimbo wa Flutter","test.link.preview.source":"Angalia msimbo wa onyesho","swift.description":"Kuwa na salio la wakala kwenye mtandao mmoja na kulihitaji kwenye mtandao mwingine. Ninaunda mtiririko wa maombi, akaunti na idhini kwa changamoto hiyo.","swift.preview.open":"Fungua onyesho linalofuata programu halisi","fahari.description":"Nyaraka, marejesho ya kodi na ripoti za fedha mara nyingi hutawanyika sehemu tofauti. Huu ulikuwa jaribio la kuviweka pamoja katika eneo moja rahisi kutumia.","tour.description":"Tovuti ya triathlon ya hisani jijini Dar es Salaam: mashindano, washiriki na jamii inayoyaunga mkono. Kuogelea, kuendesha baiskeli na kukimbia kwa lengo la kusaidia jamii.",
      
      
      "link.apk":"Pakua APK ya majaribio ya Android","apk.meta":"Android pekee · Toleo la majaribio 1.0.0 (build 2) · 75.8 MB","apk.details":"Maelezo ya toleo na checksum","apk.hash.label":"SHA-256","apk.safety":"Toleo la majaribio pekee. Usitumie fedha halisi au taarifa nyeti za akaunti halisi wakati wa kujaribu.","apk.release":"Ukurasa wa toleo na maelezo","link.source":"Angalia msimbo","link.demo":"Fungua onyesho rahisi","link.site":"Fungua onyesho rahisi",
      "live.label":"Tovuti inayofanya kazi","live.description":"Tovuti hai niliyoshiriki kuitengeneza.","work.disclaimer":"Kuhusu maonyesho: kila moja ni urahisishaji wa kivinjari unaotumia data za mfano. Hakuna linalofanya malipo, maombi ya mikopo wala usajili wa mashindano. TEST.MOBILE limetokana na programu ya Card Informatics, onyesho la Swift Wakala linafuata skrini za programu halisi ya React Native, na Tour de Dar linahifadhi toleo la awali la tovuti.",
      "about.heading":"Kuhusu","about.lead":"Zana tofauti.<br>Shauku ileile.","about.p1":"Nilianza na elektroniki: kuelewa jinsi vitu vinavyounganishwa na kinachotokea vinaposhindwa kufanya kazi. Programu za kompyuta zilinipa njia nyingine ya kuchunguza maswali hayo.","about.p2":"Ninajifunza kwa kutengeneza vitu, kukutana na changamoto na kutafuta sababu zake. Miradi hii ni sehemu ya safari hiyo.",
      "experience.role":"Msanidi programu","experience.card":"Utengenezaji wa programu kwa Flutter, mifumo ya wavuti ya PHP, Supabase na REST APIs. Kushughulikia mahitaji halisi ya programu zinazotumiwa na watu.","experience.training":"Mafunzo kwa vitendo viwandani","experience.tanesco":"Usakinishaji, matengenezo na utatuzi wa hitilafu za mifumo ya umeme na mawasiliano.","experience.education":"Elektroniki na mawasiliano","experience.dit":"Stashahada ya Uhandisi wa Elektroniki na Mawasiliano. Msingi wa shauku yangu katika mifumo na jinsi inavyoshirikiana.","experience.toolkit":"Seti ya zana inayoendelea kukua",
      "credential.kicker":"Cheti cha Uhakiki wa Tuzo · NACTVET · Kimetolewa 29 Oktoba 2026","credential.title":"Stashahada ya Kawaida ya Uhandisi wa Elektroniki na Mawasiliano","credential.detail":"Taasisi ya Teknolojia Dar es Salaam · Mwaka wa tuzo 2024","credential.number":"Nambari ya uhakiki wa tuzo:","credential.verify":"Hakiki cheti kupitia NACTVET","credential.download":"Pakua cheti cha AVN",
      "resume.kicker":"Muhtasari mfupi kwenye karatasi.","resume.heading":"Pakua nakala yako.","resume.download":"Pakua wasifu",
      "contact.heading":"Tufanye<br>kitu chenye maana","contact.intro":"Mradi, nafasi ya kazi au swali zuri.<br>Ningependa kusikia kutoka kwako.","contact.email":"Barua pepe","contact.phone":"Simu","contact.city":"Dar es Salaam, Tanzania<br><span id=\"dar-time\">Saa za Afrika Mashariki · UTC+3</span>",
      "footer.copyright":"© 2026 Raymond Duma","footer.top":"Rudi juu"
    }
  };
  window.portfolioText = key => text[document.documentElement.lang === 'sw' ? 'sw' : 'en'][key];
  const languageButton = document.getElementById('language-toggle');
  const themeButton = document.getElementById('theme-toggle');
  // Touch screens get "Tap" wording on the preview buttons.
  if (typeof window.matchMedia === 'function' && window.matchMedia('(hover: none)').matches) {
    document.querySelectorAll('[data-i18n="preview.activate"]').forEach(label => { label.dataset.i18n = 'preview.activate.touch'; });
  }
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


/* Live project previews: website frames grow on hover-capable desktop pointers. */
(() => {
  const sizes = {
    phone: { width: 390, height: 844 },
    pc: { width: 1280, height: 800 }
  };

  // Only laptop-class viewports with a real hover-capable pointer get the grow interaction.
  const laptopOrLarger = () => typeof window.matchMedia === 'function'
    && window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches;

  document.querySelectorAll('[data-live-preview]').forEach(stage => {
    const frame = stage.dataset.frame;
    const dimensions = sizes[frame];
    const screen = stage.querySelector('.device-screen');
    const iframe = screen && screen.querySelector('iframe[data-preview-src]');
    const desktopWindow = frame === 'pc' ? stage.querySelector('.device-pc') : null;
    if (!dimensions || !screen || !iframe) return;

    let expanded = false;
    let leaveTimer = null;

    const fit = () => {
      const availableWidth = screen.clientWidth;
      if (!availableWidth) return;
      const scale = availableWidth / dimensions.width;
      screen.style.width = '';
      screen.style.height = `${Math.round(dimensions.height * scale)}px`;
      iframe.style.width = `${dimensions.width}px`;
      iframe.style.height = `${dimensions.height}px`;
      iframe.style.transform = `scale(${scale})`;
    };

    const setExpanded = value => {
      expanded = value;
      stage.classList.toggle('is-web-preview-expanded', expanded);

      if (expanded) {
        // Grow from the preview's top-left edge and stop before the viewport gutter.
        const rect = stage.getBoundingClientRect();
        const gutter = Math.max(16, Math.min(76, window.innerWidth * 0.05));
        const baseWidth = stage.offsetWidth || rect.width;
        const availableWidth = Math.max(baseWidth, window.innerWidth - gutter - rect.left);
        const scale = Math.min(1.16, availableWidth / baseWidth);
        stage.style.setProperty('--web-preview-scale', scale.toFixed(3));
        stage.style.marginBottom = `${Math.round(stage.offsetHeight * (scale - 1))}px`;
      } else {
        stage.style.removeProperty('--web-preview-scale');
        stage.style.marginBottom = '';
      }

      window.requestAnimationFrame(fit);
    };

    if (desktopWindow) {
      desktopWindow.addEventListener('pointerenter', event => {
        if (!laptopOrLarger() || event.pointerType === 'touch') return;
        window.clearTimeout(leaveTimer);
        setExpanded(true);
      });

      desktopWindow.addEventListener('pointerleave', () => {
        if (!laptopOrLarger()) return;
        window.clearTimeout(leaveTimer);
        leaveTimer = window.setTimeout(() => {
          if (!desktopWindow.matches(':hover')) setExpanded(false);
        }, 130);
      });
    }

    window.addEventListener('resize', () => {
      if (expanded && !laptopOrLarger()) {
        setExpanded(false);
      } else if (expanded) {
        setExpanded(true);
      }
      fit();
    }, { passive: true });

    fit();
    if (typeof ResizeObserver === 'function') {
      const resizeObserver = new ResizeObserver(fit);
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


/* Previews ignore the pointer until the visitor opts in, so page scrolling never gets trapped. */
(() => {
  const stages = [...document.querySelectorAll('[data-live-preview]')];
  const deactivate = stage => stage.classList.remove('is-interactive');

  stages.forEach(stage => {
    const button = stage.querySelector('.preview-activate');
    const iframe = stage.querySelector('iframe');
    if (!button || !iframe) return;

    button.addEventListener('click', () => {
      stages.forEach(other => { if (other !== stage) deactivate(other); });
      stage.classList.add('is-interactive');
      try { iframe.focus(); } catch {}
    });

    stage.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') deactivate(stage);
    });

    if (typeof IntersectionObserver === 'function') {
      new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) deactivate(stage);
      }, { threshold: 0.15 }).observe(stage);
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') stages.forEach(deactivate);
  });
  document.addEventListener('pointerdown', event => {
    stages.forEach(stage => { if (!stage.contains(event.target)) deactivate(stage); });
  });
})();


/* Sticky project navigation: highlight the current project and show progress through the work. */
(() => {
  const nav = document.querySelector('.chapter-nav');
  const bar = document.querySelector('.chapter-progress-bar');
  const chapters = document.querySelector('.project-chapters');
  const links = [...document.querySelectorAll('.chapter-nav [data-project]')];
  const panels = links.map(link => document.getElementById('project-' + link.dataset.project));
  if (!nav || !chapters || panels.some(panel => !panel)) return;

  let queued = false;
  const update = () => {
    queued = false;
    const navBottom = nav.getBoundingClientRect().bottom;
    const line = navBottom + window.innerHeight * 0.25;
    let current = null;
    panels.forEach((panel, index) => { if (panel.getBoundingClientRect().top <= line) current = index; });
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    const box = chapters.getBoundingClientRect();
    const travelled = (line - box.top) / Math.max(1, box.height);
    if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, travelled)).toFixed(3)})`;
    nav.classList.toggle('is-stuck', nav.getBoundingClientRect().top <= 0.5 && box.bottom > navBottom);
  };
  const queue = () => { if (!queued) { queued = true; window.requestAnimationFrame(update); } };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
})();


/* Copy buttons for email and phone. */
(() => {
  const status = document.querySelector('.copy-status');
  const t = key => (window.portfolioText && window.portfolioText(key)) || key;

  const fallbackCopy = value => {
    const field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    if (!ok) throw new Error('copy failed');
  };

  document.querySelectorAll('.copy-button[data-copy]').forEach(button => {
    const label = button.querySelector('.copy-label');
    const icon = button.querySelector('use');
    let timer = null;
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      let message;
      try {
        try {
          if (!navigator.clipboard || !window.isSecureContext) throw new Error('no clipboard API');
          await navigator.clipboard.writeText(value);
        } catch {
          fallbackCopy(value);
        }
        message = t('copy.done');
        button.classList.add('is-copied');
        if (icon) icon.setAttribute('href', '#check');
      } catch {
        // Last resort: select the visible text so the visitor can copy it themselves.
        const link = button.parentElement && button.parentElement.querySelector('a');
        if (link && window.getSelection) {
          const range = document.createRange();
          range.selectNodeContents(link);
          window.getSelection().removeAllRanges();
          window.getSelection().addRange(range);
        }
        message = t('copy.failed');
      }
      if (label) label.textContent = message;
      if (status) status.textContent = message + ': ' + value;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.classList.remove('is-copied');
        if (icon) icon.setAttribute('href', '#copy');
        if (label) label.textContent = t('copy.label');
      }, 2000);
    });
  });
})();


/* Gentle reveal as sections scroll into view; skipped for reduced-motion visitors. */
(() => {
  const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || typeof IntersectionObserver !== 'function') return;
  const targets = document.querySelectorAll('.section-heading, .project-panel, .live-work, .timeline-item, .toolkit, .credential-feature, .resume-strip, .contact-grid');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  targets.forEach(target => {
    target.classList.add('reveal');
    observer.observe(target);
  });
})();


/* Close any open "More links" menu on outside click or Escape. */
(() => {
  const menus = [...document.querySelectorAll('.more-links')];
  document.addEventListener('pointerdown', event => {
    menus.forEach(menu => { if (menu.open && !menu.contains(event.target)) menu.open = false; });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    menus.forEach(menu => {
      if (!menu.open) return;
      menu.open = false;
      menu.querySelector('summary').focus();
    });
  });
})();
