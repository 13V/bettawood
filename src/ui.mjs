// Shared pieces the pages are built from.
import { site, categories, species, services, brands, catalogues } from "./data.mjs";
import { serviceIcons } from "./icons.mjs";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const arrow = `<svg class="i-arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;

// Primary buttons carry the split arrow cell; secondary ones are words only.
export const btn = (label, href, kind = "primary", attrs = "") =>
  `<a class="btn btn--${kind}" href="${href}"${attrs ? ` ${attrs}` : ""}><span>${label}</span>${kind === "primary" || kind === "light" ? `<i class="btn__cell">${arrow}</i>` : ""}</a>`;

export const img = (name, alt, { w, h, lazy = true, cls = "" } = {}) =>
  `<img src="/images/${name}.webp" alt="${esc(alt)}"${w ? ` width="${w}" height="${h}"` : ""}${lazy ? ` loading="lazy" decoding="async"` : ` fetchpriority="high"`}${cls ? ` class="${cls}"` : ""}>`;

// A photo in a frame. The planks lift off it when it scrolls in (site.js adds them).
export const photo = (name, alt, opts = {}) => `<div class="frame${opts.frame ? ` ${opts.frame}` : ""}" data-reveal="photo">${img(name, alt, opts)}</div>`;

// The header of every inner page.
export const pageHead = ({ kicker, title, lede }) => `
<section class="page-head">
  <div class="wrap">
    <p class="kicker"><i class="dot"></i>${kicker}</p>
    <h1 class="h-xl" data-split>${title}</h1>
    ${lede ? `<p class="lede">${lede}</p>` : ""}
  </div>
</section>`;

const ico = {
  phone: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6.6 3.5h2.6l1.4 4.1-2 1.4a12.5 12.5 0 0 0 6.4 6.4l1.4-2 4.1 1.4v2.6a2 2 0 0 1-2.2 2C10.9 19 5 13.1 4.6 5.7a2 2 0 0 1 2-2.2Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m4.5 7 7.5 6 7.5-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
};
const builds = [
  ["pergolas", "Pergola or verandah"],
  ["carports", "Carport"],
  ["decking", "Deck"],
  ["stairs", "Stairs or balustrade"],
  ["fencing", "Fence or screen"],
  ["supplies", "Timber and supplies"],
];
const chips = (name, label, opts) => `
    <div class="qf-field">
      <span class="qf-label" id="qf-${name}">${label}</span>
      <div class="pick__opts" role="radiogroup" aria-labelledby="qf-${name}">
        ${opts.map((o) => `<label class="pick__opt"><input type="radio" name="${name}" value="${esc(o)}"><span>${o}</span></label>`).join("")}
      </div>
    </div>`;
const next = `<i class="btn__cell">${arrow}</i>`;
const back = `<button class="qf-back" type="button" data-back aria-label="Back"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;

// The quote form: three short steps. Tap what you're building, tap a few answers, then leave a name and number.
export const quoteForm = (source) => `
<form class="form qf" data-enquiry data-source="${source}" novalidate>
  <div class="qf-prog" aria-hidden="true"><span class="is-on"></span><span></span><span></span></div>
  <p class="qf-count mono" data-step-label aria-live="polite">Step 1 of 3</p>

  <fieldset class="qf-step" data-step="1">
    <legend>What are you building?</legend>
    <p class="qf-hint">Tap as many as you like.</p>
    <div class="qf-tiles">
      ${builds.map(([s, n]) => `<label class="qf-tile"><input type="checkbox" name="interest" value="${esc(categories.find((c) => c.slug === s).name)}"><img src="/images/pick/${s}.webp" alt="" width="360" height="270" loading="lazy" decoding="async"><span>${n}</span><i aria-hidden="true"></i></label>`).join("")}
    </div>
    <p class="qf-err" role="alert" data-error hidden>Tap at least one to keep going.</p>
    <div class="qf-acts"><button class="btn btn--primary btn--block" type="button" data-next><span>Next</span>${next}</button></div>
  </fieldset>

  <fieldset class="qf-step" data-step="2" hidden>
    <legend>A bit about the job</legend>
    ${chips("help", "Who's building it?", ["Supply and build", "Supply only (DIY)", "Not sure yet"])}
    ${chips("size", "Roughly how big?", ["Small", "Medium", "Large", "Not sure"])}
    <div class="form__row">
      <label class="field"><span>Suburb</span><input name="suburb" autocomplete="address-level2" placeholder="e.g. Glandore" required></label>
      ${`<div class="qf-field qf-field--when">${chips("when", "When?", ["ASAP", "Next few months", "Just pricing"]).trim().replace(/^<div class="qf-field">|<\/div>$/g, "")}</div>`}
    </div>
    <p class="qf-err" role="alert" data-error hidden>Add your suburb so we can price it.</p>
    <div class="qf-acts">${back}<button class="btn btn--primary" type="button" data-next><span>Next</span>${next}</button></div>
  </fieldset>

  <fieldset class="qf-step" data-step="3" hidden>
    <legend>Where should we send your quote?</legend>
    <label class="field"><span>Your name</span><input name="name" autocomplete="name" required></label>
    <div class="form__row">
      <label class="field"><span>Mobile</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="04xx xxx xxx" required></label>
      <label class="field"><span>Email <small>(optional)</small></span><input name="email" type="email" autocomplete="email"></label>
    </div>
    <label class="field"><span>Anything else? <small>(optional)</small></span><textarea name="message" rows="2" placeholder="Sizes, timber, a plan you have, best time to call"></textarea></label>
    <label class="field field--hp" aria-hidden="true"><span>Company website</span><input name="website" tabindex="-1" autocomplete="off"></label>
    <p class="qf-err" role="alert" data-error hidden>Add your name and a number we can call.</p>
    <div class="qf-acts">${back}<button class="btn btn--primary" type="submit"><span>Get my quote</span>${next}</button></div>
    <p class="form__note">Answered in trading hours. Or ring <a href="${site.phoneHref}">${site.phone}</a>.</p>
  </fieldset>

  <div class="qf-done" data-done hidden tabindex="-1">
    <span class="qf-done__tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    <h3>Thanks<span data-done-name></span>.</h3>
    <p>Your enquiry is with the yard. We'll be in touch in trading hours.</p>
    <p>Need us sooner? Ring <a href="${site.phoneHref}">${site.phone}</a>.</p>
  </div>
  <p class="form__status" role="status" aria-live="polite" data-status></p>
</form>`;

// The quote section: how it works and how to reach the yard on the left, the form in a card on the right.
export const quoteSection = (source) => `
<section class="band band--ink quote" id="quote">
  <div class="quote__bg" aria-hidden="true"><img src="/images/slides/yard-end.webp" alt="" width="1920" height="1080" loading="lazy" decoding="async"></div>
  <div class="wrap quote__in">
    <div class="quote__copy">
      <p class="kicker kicker--light"><i class="dot"></i>Get a quote</p>
      <h2 class="h-xl" data-split>Let's price your job.</h2>
      <p class="lede">Send a rough size and what you have in mind, or a list of timber. You'll hear back from someone who builds them.</p>
      <ol class="steps">
        <li><span class="mono">01</span><strong>Tell us the job</strong><span>A few lines, a sketch or a timber list.</span></li>
        <li><span class="mono">02</span><strong>We come back to you</strong><span>By phone or email, in trading hours.</span></li>
        <li><span class="mono">03</span><strong>Design, quote, approvals</strong><span>Drawings and council paperwork if it needs them.</span></li>
      </ol>
      <div class="reach">
        <a class="reach__card" href="${site.phoneHref}"><i>${ico.phone}</i><span><small>Ring the yard</small>${site.phone}</span></a>
        <a class="reach__card" href="mailto:${site.email}"><i>${ico.mail}</i><span><small>Email</small>${site.email}</span></a>
        <a class="reach__card" href="${site.maps}" target="_blank" rel="noopener"><i>${ico.pin}</i><span><small>Display yard</small>${site.street}, ${site.suburb}</span></a>
      </div>
    </div>
    <div class="qcard" data-reveal>
      <div class="qcard__head"><h3>Free quote</h3><p>About a minute</p></div>
      ${quoteForm(source)}
    </div>
  </div>
</section>`;

// The room, advertised: a picture of it, one line, one big button. `slug` is the timber it opens on.
export const roomPromo = (slug = "spotted-gum", tone = "") => `
<section class="roompromo ${tone}">
  <div class="wrap roompromo__in">
    <a class="roompromo__pic frame" href="/timber-species" data-room="${slug}" data-reveal="photo" aria-label="Open the 3D room">
      ${img("room-promo", "A living room with a spotted gum floor, shown in the 3D room", { w: 1420, h: 940 })}
      <span class="roompromo__play"><i></i>Open the room</span>
    </a>
    <div class="roompromo__copy">
      <p class="kicker"><i class="dot"></i>The 3D room</p>
      <h2 class="h-lg" data-split>See the timber in a room</h2>
      <p>Pick any of our ${species.length} timbers and see its colour and grain on the floor, a door and the skirting of a real-sized room. Look around, then ask us about it.</p>
      <a class="btn btn--primary btn--xl" href="/timber-species" data-room="${slug}"><span>Open the room</span><i class="btn__cell">${arrow}</i></a>
    </div>
  </div>
</section>`;

// What room.js needs to know about each timber. Put it once on any page with [data-room] buttons.
export const roomData = `<script type="application/json" id="species-data">${JSON.stringify(species.map(({ slug, name, type, text }) => ({ slug, name, type, text })))}</script>`;

// Design, approvals, kits and trade: six short cards, with the brands on a slow strip underneath.
export const servicesGrid = (title = "Design, approvals, kits and trade", tone = "") => `
<section class="band band--tight svc ${tone}" id="services">
  <div class="wrap">
    <div class="svc__head"><h2 class="h-md" data-split>${title}</h2><a class="tlink" href="/contact#quote">Ask about a job ${arrow}</a></div>
    <ol class="svc__grid">
      ${services.map(([t, d], i) => `
      <li class="svc__card" data-reveal><div class="svc__top">${serviceIcons[i] || ""}<span class="mono">${String(i + 1).padStart(2, "0")}</span></div><h3>${t}</h3><p>${d}</p></li>`).join("")}
    </ol>
  </div>
  <div class="marquee" aria-label="Brands we build with: ${brands.join(", ")}">
    <div class="marquee__run" aria-hidden="true">${[0, 1].map(() => `<span>${brands.map((b) => `<b>${b}</b>`).join("<i></i>")}<i></i></span>`).join("")}</div>
  </div>
</section>`;

// The brochures, shown as their covers. Each opens the PDF.
export const catalogueShelf = (tone = "") => `
<section class="band band--tight shelf ${tone}" id="catalogues">
  <div class="wrap">
    <div class="svc__head"><h2 class="h-md" data-split>Catalogues</h2><p class="mono shelf__hint">PDF brochures · open or download</p></div>
    <ul class="shelf__row">
      ${catalogues.map((c, i) => `
      <li data-reveal style="--i:${i}">
        <a class="cover" href="/catalogues/${c.slug}.pdf" target="_blank" rel="noopener">
          <span class="cover__page${c.landscape ? " cover__page--wide" : ""}">${img(`catalogues/${c.slug}`, `Cover of the ${c.name} brochure`, { w: 720, h: c.landscape ? 511 : 1018 })}<span class="cover__tag mono">PDF</span></span>
          <span class="cover__name">${c.name}</span>
          <span class="cover__meta mono">${c.note} · ${c.pages} pages · ${c.size}</span>
        </a>
      </li>`).join("")}
    </ul>
  </div>
</section>`;
