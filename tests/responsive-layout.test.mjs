import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
const home = await readFile(new URL("../app/components/HomeExperience.tsx", import.meta.url), "utf8");

test("stacking the hero does not restore oversized viewport-based type", () => {
  assert.doesNotMatch(css, /font-size:\s*clamp\(3\.15rem,\s*13\.8vw/);
  assert.match(css, /\.mind-hero h1 \{ max-width: 100%; font-size: 3rem/);
  assert.match(css, /width: min\(100%, 26rem\); justify-self: center/);
});

test("brain hit regions belong to the photo, not a separately sized overlay", () => {
  assert.match(home, /className="mind-hero-photo-slide">\s*<div className="mind-hit-layer"/);
  assert.doesNotMatch(home, /alignHoverLayer|layoutPosition/);
  assert.match(css, /\.mind-hit-layer \{[^}]*inset: 0/);
});

test("hover cards support dismissal and moving from the trigger to the card", () => {
  assert.match(home, /event.key === "Escape"\) setActiveMindZone\(null\)/);
  assert.match(home, /onPointerEnter=\{keepMindCard\}/);
  assert.match(css, /\.mind-annotation-panel\.is-active \{\s*pointer-events: auto/);
});

test("navigation switches before labels wrap", () => {
  assert.match(css, /@media \(max-width: 1100px\) \{\s*\.site-header \.top-nav/);
  assert.match(css, /\.top-nav a \{\s*white-space: nowrap/);
});

test("mobile CTA stays circular and does not reintroduce the capsule orbit", () => {
  assert.match(css, /--hero-cta-circle-size: 5\.5rem;/);
  assert.doesNotMatch(css, /hero-cta-capsule-orbit|--hero-cta-touch-size/);
});

test("touch brain uses contour feedback and leaves the artwork unobstructed", () => {
  assert.match(css, /\.mind-brain-dots \{ display: none; \}/);
  assert.doesNotMatch(home, /className="mind-touch-tabs"/);
  assert.match(home, /className="mind-brain-contours"/);
  assert.match(home, /setAttribute\("data-intro", "seen"\)/);
  assert.doesNotMatch(css, /aspect-ratio: 1\.06; border-top:/);
});

test("compact hero height follows portrait geometry instead of viewport height", () => {
  assert.match(css, /min-height: calc\(72\.2cqw \+ var\(--space-6\) \+ var\(--space-3\)\)/);
  assert.doesNotMatch(css, /min-height: max\(40rem, calc\(100svh - 11rem\)\)/);
});

test("touch mosaic avoids blur and contours wait for the reveal to complete", () => {
  assert.match(home, /filter: touchHeroVisual \? "none" : "blur\(16px\)"/);
  assert.match(home, /if \(touchHeroVisual\) heroMosaic\?\.prepare\(\)/);
  assert.match(home, /onComplete: \(\) => \{\s*gsap.set\("\.mind-hero-photo-slide", \{ attr: \{ "data-reveal": "complete"/);
  assert.match(css, /:not\(\[data-reveal="complete"\]\) \.mind-brain-contours \{ visibility: hidden; \}/);
});

test("direction color and contour isolate the same lower brain region", () => {
  assert.match(home, /href=\{`\/about\/brain-mask-\$\{zone.id\}\.png`\}\s*data-zone=\{zone.id\}/);
  assert.match(css, /\.mind-brain-region\[data-zone="direction"\],\s*\.mind-brain-contours image\[data-zone="direction"\] \{\s*clip-path: inset\(62% 6% 11% 59%\);/);
});

test("editorial index anchors previews inside each link without vertical travel", () => {
  assert.doesNotMatch(home, /--preview-offset|alignPreview/);
  assert.match(home, /key=\{previewProject === project.slug \? "active" : "idle"\} className="more-work-mosaic"/);
  assert.match(css, /grid-template-columns: 2rem minmax\(0, 1fr\) 19rem 2rem/);
  assert.match(css, /\.more-work-preview \{ display: none; \}/);
  assert.match(home, /duration: 0\.42/);
});

test("project index pairs case details with localized notes and restrained title marking", () => {
  assert.match(home, /src=\{project.previewImage\}/);
  assert.match(home, /className="more-work-note">\{project.note\[locale\]\}/);
  assert.match(home, /project.previewPosition, -1/);
  assert.match(css, /\.more-work-title-text \{[^}]*text-decoration-thickness: 1px/);
  assert.match(css, /\.more-work-preview-frame \{ display: grid; gap: 0\.5rem; position: relative/);
});

test("postcard tracks cannot grow to intrinsic unwrapped headline widths", () => {
  assert.match(css, /grid-template-columns: minmax\(0, 1\.6fr\) minmax\(0, 1fr\)/);
  assert.match(css, /\.contact h2 span, \.contact h2 em \{ white-space: normal; overflow-wrap: anywhere; \}/);
  assert.match(css, /\.postcard-links \{ grid-column: 1 \/ -1; grid-row: 3; min-width: 0/);
});
