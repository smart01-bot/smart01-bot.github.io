# Raymond Duma — Electronics to software

A light, text-led portfolio connecting an electronics background to software projects. The page uses warm cream, brown, and near-black with the original locally hosted Poppins, Inter, and Open Sans fonts.

GitHub Pages serves the repository root on **main**:
https://smart01-bot.github.io/

## Experience

- An introduction with two clear calls to action and a short facts row, project cards, an About band with an open experience timeline and toolkit tags, a résumé download, and a dark contact band.
- Each project card shows its status, stack tags, one primary action (with secondary links in a "More links" menu where needed), and its live preview. A single note under the projects explains that all previews use sample data.
- The project jump links stay pinned while you scroll the work section, highlight the current project, and show a progress line.
- Email and phone are `mailto:`/`tel:` links with copy buttons; a GitHub link sits alongside them.
- Previews ignore the pointer until the visitor clicks "Click to interact", so scrolling the page over a preview never gets trapped. Moving the mouse away, pressing Esc, clicking elsewhere, or scrolling the preview out of view hands control back to the page.
- Sections fade in gently as they scroll into view, unless the visitor prefers reduced motion.
- Project descriptions and links stay readable without JavaScript.
- Four live project previews are embedded in responsive device frames: TEST.MOBILE uses its existing phone frame, Swift Wakala uses a Samsung Galaxy S-series-style frame, and Fahari.io and Tour de Dar use desktop browser frames. On laptop-sized and larger screens with a hover-capable pointer, hovering over the Fahari.io and Tour de Dar website previews grows each window in place within its project row; moving the cursor away shrinks it back. This growth interaction and its controls are not enabled on mobile or touch-only devices. The phone app previews are unchanged. No preview opens a fullscreen overlay or takes the visitor away from the portfolio. The original project links remain available as direct alternatives. Project illustrations and the animated circuit sculpture are not displayed on the page.
- Poppins leads headlines, Inter handles navigation and labels, and Open Sans carries body text. The local WOFF2 files and licenses remain in the repository.
- Lightweight JavaScript handles language and theme switching, the Dar es Salaam clock, active section navigation, responsive preview scaling, and embedded guided walkthroughs. Preview iframes load only when they approach the viewport; each walkthrough cycles through representative product screens until the visitor interacts.
- Reduced-motion preferences are respected: they disable automatic walkthroughs. Visitors can take control with any click, tap, or keyboard input. Fonts are served locally; previews are embedded from the separate GitHub Pages demo sites. There are no trackers or autoplay audio/video.

## Preserved destinations

| Project | Interactive preview |
| --- | --- |
| TEST.MOBILE | https://smart01-bot.github.io/TEST.MOBILE.preview/ |
| Swift Wakala | https://smart01-bot.github.io/swift-wakala-preview/ |
| Fahari.io | https://smart01-bot.github.io/Fahari.io-preview/ |
| Tour de Dar | https://smart01-bot.github.io/tour-de-dar-preview/ |

The demos are not live financial or event services. Swift Wakala's browser preview is now aligned to the actual React Native app's screen structure, theme tokens, typography, navigation, and network artwork from the SILVERSTONE-FRONTEND Main-Implementation branch; it remains a separate browser adaptation with fictional local data, not the Expo app or a live payment service. Fahari uses sample figures; the Tour preview preserves an earlier site version. The guided walkthroughs use the previews' existing local-only screens and do not create real transactions or submissions. The C.A.R.D. Informatics live-site link is included separately. The résumé is served as **Raymond_Duma_CV.pdf**. The About section now includes the NACTVET Award Verification Certificate details and links to the certificate’s QR-code verification destination. The certificate PDF itself is not duplicated in this repository. Each preview is maintained in its own repository.

## Source and checks

Buildless HTML, CSS, and JavaScript. Open `index.html` directly or serve the root with any static web server.

For development checks, use Node.js 20 or later:

```sh
npm ci
npm test
```

The regression tests check semantic content, preview and résumé links, safe external link targets, local fonts and licenses, CSS parsing, responsive and reduced-motion rules, plain-text contact details, native disclosures, the local clock, and section navigation.

The automated checks validate preview destinations, frame types, lazy-loading configuration, inline hover/tap expansion, responsive styles, local assets, and the existing portfolio interactions. They do not replace full-browser visual QA on desktop and mobile.

## Files

- `index.html`: semantic content, project descriptions, credential details, and native disclosures.
- `styles.css`: warm palette, existing typography, responsive layout, focus styles, and print styles.
- `script.js`: language and theme switching, local clock, section and project navigation, preview scaling and activation, copy buttons, and scroll reveals.
- `assets/work-*.svg`: original project illustrations retained in the repository but no longer shown on the page.
- `assets/fonts/`: locally hosted WOFF2 files and SIL Open Font License copies.
- `tests/interactions.cjs`: development-only regression checks.

Older designs remain available in Git history.
