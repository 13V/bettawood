// Shared pieces the pages are built from.
import { site, categories, species, services, brands, catalogues } from "./data.mjs";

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

export const quoteForm = (source) => `
<form class="form" data-enquiry data-source="${source}" novalidate>
  <div class="form__row">
    <label class="field"><span>Name</span><input name="name" autocomplete="name" required></label>
    <label class="field"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>
  </div>
  <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>
  <label class="field"><span>What are you after?</span>
    <select name="interest">
      <option value="">Choose one</option>
      ${categories.map((c) => `<option>${c.name}</option>`).join("")}
      <option>DIY kit</option>
      <option>Trade account</option>
      <option>Something else</option>
    </select>
  </label>
  <label class="field"><span>The job</span><textarea name="message" rows="4" placeholder="What you're building, rough sizes, or the timber and quantities you need." required></textarea></label>
  <label class="field field--hp" aria-hidden="true"><span>Company website</span><input name="website" tabindex="-1" autocomplete="off"></label>
  <div class="form__foot">
    <button class="btn btn--primary" type="submit"><span>Send it to Bettawood</span><i class="btn__cell">${arrow}</i></button>
    <p class="form__note">Answered in trading hours. Or ring <a href="${site.phoneHref}">${site.phone}</a>.</p>
  </div>
  <p class="form__status" role="status" aria-live="polite" data-status></p>
</form>`;

export const quoteSection = (source) => `
<section class="band band--ink quote" id="quote">
  <div class="wrap quote__in">
    <div class="quote__copy">
      <h2 class="h-xl" data-split>What are you building?</h2>
      <p class="lede">Send a rough size and what you have in mind, or a list of timber. You'll hear back from someone who builds them.</p>
      <dl class="lines" data-rule>
        <div><dt>Ring</dt><dd><a href="${site.phoneHref}">${site.phone}</a></dd></div>
        <div><dt>Email</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
        <div><dt>Yard</dt><dd><a href="${site.maps}" target="_blank" rel="noopener">${site.street}, ${site.suburb}</a></dd></div>
      </dl>
    </div>
    <div class="docket" data-reveal>
      <p class="docket__head"><span>Quote request</span><span>Bettawood · Glandore</span></p>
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
      <li class="svc__card" data-reveal><span class="mono">${String(i + 1).padStart(2, "0")}</span><h3>${t}</h3><p>${d}</p></li>`).join("")}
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
