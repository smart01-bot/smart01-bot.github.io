'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'script.js'), 'utf8');

const projects = [
  { id: 'test-mobile', title: 'TEST.MOBILE', frame: 'phone', src: 'https://smart01-bot.github.io/TEST.MOBILE.preview/?portfolioTour=1' },
  { id: 'swift', title: 'Swift Wakala', frame: 'phone', src: 'https://smart01-bot.github.io/swift-wakala-preview/?portfolioTour=1' },
  { id: 'fahari', title: 'Fahari.io', frame: 'pc', src: 'https://smart01-bot.github.io/Fahari.io-preview/?portfolioTour=1' },
  { id: 'tour', title: 'Tour de Dar', frame: 'pc', src: 'https://smart01-bot.github.io/tour-de-dar-preview/?portfolioTour=1' }
];

function attributes(tag) {
  return Object.fromEntries(
    [...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((match) => [match[1], match[2]])
  );
}

test('the original portfolio content and destinations are preserved', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'HTML IDs should be unique');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, 'the page should have one primary heading');
  const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1]
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&');
  assert.match(heading, /Electronics, Telecom &\s*software/i);

  for (const id of ['work', 'about', 'contact', 'project-test-mobile', 'project-swift', 'project-fahari', 'project-tour', 'credentials']) {
    assert.match(html, new RegExp('id="' + id + '"'), 'missing section or project: ' + id);
  }
  assert.equal((html.match(/class="project-panel"/g) || []).length, 4);
  assert.match(html, /https:\/\/cardinformatics\.tz\//);
  assert.match(html, /AVN%20Certificate\.pdf/);
  assert.match(html, /href="Raymond_Duma_CV\.pdf"/);
  assert.doesNotMatch(html, /CURRICULUM_VITAE/);
  assert.ok(fs.existsSync(path.join(root, 'AVN Certificate.pdf')));
  assert.ok(fs.existsSync(path.join(root, 'Raymond_Duma_CV.pdf')));
});

test('each of the four projects has the matching responsive live preview', () => {
  const stages = [...html.matchAll(/<div class="preview-stage" data-live-preview data-frame="(phone|pc)"[^>]*>/g)];
  const frames = stages.map((match) => match[1]);
  assert.deepEqual(frames, projects.map((project) => project.frame));

  const iframeTags = [...html.matchAll(/<iframe\b[^>]*><\/iframe>/g)].map((match) => attributes(match[0]));
  assert.equal(iframeTags.length, projects.length);
  iframeTags.forEach((iframe, index) => {
    const project = projects[index];
    assert.equal(iframe['data-preview-src'], project.src);
    assert.equal(iframe.title, project.title + ' interactive preview');
    assert.equal(iframe.loading, 'lazy');
    assert.equal(iframe.referrerpolicy, 'no-referrer');
    assert.equal(iframe.src, undefined, 'iframe sources should be assigned only near the viewport');
    assert.match(html, new RegExp('id="project-' + project.id + '"'));
  });

  for (const project of projects) assert.ok(html.includes(project.src));

  const swiftStart = html.indexOf('id="project-swift"');
  const swiftEnd = html.indexOf('id="project-fahari"', swiftStart);
  const swiftSection = html.slice(swiftStart, swiftEnd);
  assert.match(swiftSection, /class="device device-phone device-samsung"/);
  assert.match(swiftSection, /class="device-camera-hole"/);
  assert.doesNotMatch(swiftSection, /class="device-notch"/);

});

test('local assets and external links remain valid and safe', () => {
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = match[1];
    if (value.startsWith('#') || /^(?:https?:|mailto:|tel:|data:)/i.test(value)) continue;
    const localPath = decodeURIComponent(value.split('?')[0]);
    assert.ok(fs.existsSync(path.join(root, localPath)), 'missing local asset: ' + value);
  }

  for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    const attrs = attributes(match[0]);
    assert.match(attrs.rel || '', /noopener/);
    assert.match(attrs.rel || '', /noreferrer/);
  }
});

test('portfolio styles preserve the established visual system and support device frames', () => {
  let depth = 0;
  for (const character of css) {
    if (character === '{') depth += 1;
    if (character === '}') depth -= 1;
    assert.ok(depth >= 0, 'CSS closing brace without a matching opening brace');
  }
  assert.equal(depth, 0, 'CSS braces should be balanced');

  for (const family of ['Inter', 'Open Sans', 'Poppins']) assert.ok(css.includes(family));
  for (const color of ['--paper:#f7f1e7', '--ink:#26211d', '--brown:#79543c']) assert.ok(css.includes(color));
  for (const rule of [
    '.preview-stage', '.device-phone', '.device-samsung', '.device-camera-hole', '.device-pc', '.device-screen iframe',
    'max-width:760px', 'max-width:480px', 'prefers-reduced-motion:reduce',
    'forced-colors:active', '@media print', ':focus-visible'
  ]) assert.ok(css.includes(rule), 'missing CSS rule: ' + rule);
});


test('website preview growth is triggered only by the desktop browser frame', () => {
  assert.equal((html.match(/class="preview-grow-control"/g) || []).length, 0);
  assert.equal((html.match(/class="preview-stage" data-live-preview/g) || []).length, 4);
  assert.match(js, /min-width: 1024px/);
  assert.match(js, /hover: hover/);
  assert.match(js, /pointer: fine/);
  assert.ok(js.includes("const desktopWindow = frame === 'pc' ? stage.querySelector('.device-pc') : null"));
  assert.ok(js.includes("desktopWindow.addEventListener('pointerenter'"));
  assert.ok(js.includes("desktopWindow.addEventListener('pointerleave'"));
  assert.ok(js.includes("if (!desktopWindow.matches(':hover')) setExpanded(false)"));
  assert.ok(js.includes("stage.classList.toggle('is-web-preview-expanded', expanded)"));
  assert.doesNotMatch(js, /projectPanel|project-panel\.is-web-preview-expanded/);
  assert.match(css, /@media\(min-width:1024px\) and \(hover:hover\) and \(pointer:fine\)/);
  assert.match(css, /\.preview-stage\[data-frame="pc"\]\.is-web-preview-expanded/);
  assert.doesNotMatch(css, /\.project-panel\.is-web-preview-expanded/);
});
test('preview behavior is responsive, lazy-loaded, and JavaScript remains syntactically valid', () => {
  assert.doesNotThrow(() => new vm.Script(js, { filename: 'script.js' }));
  assert.match(js, /const sizes = \{[\s\S]*phone: \{ width: 390, height: 844 \}/);
  assert.match(js, /pc: \{ width: 1280, height: 800 \}/);
  assert.match(js, /new ResizeObserver\(fit\)/);
  assert.match(js, /new IntersectionObserver/);
  assert.match(js, /rootMargin: '400px 0px'/);
  assert.match(js, /iframe\.setAttribute\('src', source\)/);
  assert.match(js, /portfolio-language/);
  assert.match(js, /portfolio-theme/);
  assert.match(js, /Africa\/Dar_es_Salaam/);
  assert.match(js, /aria-current/);
});


test('hero offers clear calls to action and quick facts', () => {
  assert.match(html, /<div class="hero-actions">[\s\S]*?href="#work"[\s\S]*?href="#contact"/);
  assert.equal((html.match(/<ul class="hero-facts"/g) || []).length, 1);
  assert.doesNotMatch(html, /circuit\.js|circuit\.svg/, 'the circuit illustration stays off the page');
});

test('project cards use stack tags, one primary action, and a single shared preview note', () => {
  assert.equal((html.match(/<ul class="stack-tags" aria-label="Built with">/g) || []).length, 4);
  assert.equal((html.match(/class="button button-primary"[^>]*>/g) || []).length >= 4, true);
  assert.equal((html.match(/<details class="more-links">/g) || []).length, 2);
  assert.doesNotMatch(html, /class="preview-disclosure"/, 'per-project disclaimers are merged into the footnote');
  assert.match(html, /class="work-foot" data-i18n="work.disclaimer"/);
  assert.match(js, /\.more-links/);
});

test('previews ignore the pointer until activated, so page scrolling is never trapped', () => {
  assert.equal((html.match(/<button class="preview-activate" type="button">/g) || []).length, 4);
  assert.match(css, /\.js \.preview-stage:not\(\.is-interactive\) iframe\{pointer-events:none\}/);
  assert.ok(js.includes("stage.classList.add('is-interactive')"));
  assert.ok(js.includes("event.key === 'Escape'"));
});

test('project navigation is sticky and tracks progress', () => {
  assert.match(css, /\.chapter-nav\{position:sticky;top:0/);
  assert.match(html, /class="chapter-progress-bar"/);
  assert.match(js, /setAttribute\('aria-current', 'true'\)/);
});

test('contact details are actionable and copyable', () => {
  assert.match(html, /href="mailto:Raymonddjeff0502@gmail\.com"/);
  assert.match(html, /href="tel:\+255710964117"/);
  assert.equal((html.match(/class="copy-button"/g) || []).length, 2);
  assert.match(html, /href="https:\/\/github\.com\/smart01-bot"/);
  assert.match(html, /role="status" aria-live="polite"/);
  assert.match(js, /navigator\.clipboard/);
});

test('experience is an open timeline and motion respects reduced-motion preferences', () => {
  assert.doesNotMatch(html, /class="experience-item"/);
  assert.equal((html.match(/<li class="timeline-item">/g) || []).length, 3);
  assert.match(js, /prefers-reduced-motion: reduce/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)\{\.reveal\{opacity:1;transform:none\}/);
});
