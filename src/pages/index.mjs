import { site, categories, species, reviews, catalogues, services, brands } from "../data.mjs";
import { esc, arrow, btn, img, quoteSection } from "../ui.mjs";
import { drawings, bench, ruler } from "../draw.mjs";

const work = [
  ["A gabled verandah over a timber deck", "Verandahs"],
  ["Merbau deck steps", "Decking"],
  ["A heritage-style verandah with fretwork", "Verandahs"],
  ["Stainless wire balustrade on a deck", "Balustrades"],
  ["A hardwood deck, oiled", "Decking"],
  ["A gazebo with lattice panels", "Gazebos"],
  ["A gabled carport at the front of the house", "Carports"],
  ["A painted picket fence", "Fencing"],
  ["A pergola with a timber screen", "Pergolas"],
  ["A deck wrapped in horizontal boards", "Decking"],
];

const steps = [
  ["Sawn", "A hardwood decking board starts as sawn timber: jarrah, blackbutt, merbau, spotted gum or karri."],
  ["Dressed", "Planed square to a true size, here a 90 × 19 mm decking board."],
  ["Profiled", "Machined with eased edges, so it is comfortable underfoot."],
  ["Oiled", "A coat of oil brings out the colour and slows weathering. We use Lanotec and Intergrain."],
  ["Laid", "Fixed over a treated pine substructure, board after board, with a gap for drainage."],
];

export default {
  title: "Bettawood | Pergolas, Verandahs, Decks and Outdoor Timber, Adelaide",
  description: "Family owned Adelaide designers and builders of pergolas, verandahs, decks, carports and fencing, and suppliers of outdoor timber. Glandore display yard. Ask for a quote.",
  overlay: true,
  preload: `<link rel="preload" as="image" href="/images/hero-wide.webp" media="(min-width: 700px)">
<link rel="preload" as="image" href="/images/hero-tall.webp" media="(max-width: 699px)">`,
  body: `
<section class="hero" data-hero>
  <picture class="hero__photo" data-hero-photo>
    <source media="(max-width: 699px)" srcset="/images/hero-tall.webp" width="1000" height="1600">
    <img src="/images/hero-wide.webp" alt="A gabled verandah over a timber deck" width="1920" height="1200" fetchpriority="high">
  </picture>
  <div class="hero__planks" aria-hidden="true">${"<i></i>".repeat(9)}</div>
  <div class="wrap hero__in">
    <p class="kicker kicker--light"><i class="dot"></i>708 South Road, Glandore <span class="open" data-open-now></span></p>
    <h1 class="h-mega" data-split>Pergolas, decks and the timber to build them</h1>
    <div class="hero__row">
      <p class="hero__lede">Bettawood is a family owned South Australian business. We design and build pergolas, verandahs, decks and carports, and supply the outdoor timber for those who would rather build it themselves.</p>
      <div class="hero__cta">
        ${btn("Get a quote", "/contact#quote", "light")}
        ${btn("What we build", "/products", "line-light")}
      </div>
    </div>
  </div>
  <p class="hero__cap">A verandah and deck, built by our team</p>
  ${ruler()}
</section>

<section class="band statement">
  <div class="wrap">
    <p class="statement__text" data-words>Bettawood started by selling outdoor treated pine. It is now one of South Australia’s leading suppliers and builders in the outdoor building industry. We design it, build it or supply it as a kit, and we handle the council approval. Timber is our passion.</p>
    <div class="statement__foot" data-rule>
      <p>Come and see the display yard at ${site.street}, ${site.suburb}. Open Monday to Friday.</p>
      ${btn("About Bettawood", "/about", "line")}
    </div>
  </div>
</section>

<section class="band band--ink rack" id="species">
  <div class="wrap rack__head">
    <h2 class="h-xl" data-split>In the rack</h2>
    <p class="lede">The timbers we build decks, stairs, screens and fences with. Pick one and ask us about it.</p>
  </div>
  <div class="rack__boards" data-rack role="list">
    ${species.map((s, i) => `
    <a class="board${i === 0 ? " is-open" : ""}" role="listitem" href="/timber-species#${s.slug}" style="--i:${i}" data-board>
      <img src="/images/timber/${s.slug}-v.webp" alt="" width="1200" height="2122" loading="lazy" decoding="async">
      <span class="board__tag"><i class="dot"></i>${s.name}</span>
      <span class="board__info">
        <span class="mono">${String(i + 1).padStart(2, "0")} · ${s.type}</span>
        <strong>${s.name}</strong>
        <span>${s.text}</span>
        <span class="board__uses">${s.uses.join(" · ")}</span>
        <span class="board__go">Ask about ${s.name} ${arrow}</span>
      </span>
    </a>`).join("")}
  </div>
  <div class="wrap rack__foot">
    <p class="mono"><span data-rack-count>01 / ${species.length}</span><span class="rack__hint"> · swipe along the boards, tap one to open it</span></p>
    <a class="tlink tlink--light" href="/timber-species">Compare all timbers ${arrow}</a>
  </div>
</section>

<section class="band range" id="range">
  <div class="wrap range__in">
    <div class="range__side">
      <h2 class="h-lg" data-split>What we build and supply</h2>
      <p>Designed with you, built by our own team or supplied as a kit. If it is not on the list, ask.</p>
      ${btn("See the full range", "/products", "primary")}
    </div>
    <ul class="range__list">
      ${categories.map((c) => `
      <li data-rule data-reveal>
        <a class="rrow" href="/products#${c.slug}">
          <span class="rrow__dwg">${drawings[c.slug]}</span>
          <span class="rrow__name">${c.name}</span>
          <span class="rrow__blurb">${c.blurb}</span>
          <span class="rrow__n mono">${c.items[0]}</span>
          <span class="rrow__photo">${img(c.img, "", { w: 1200, h: 1500 })}</span>
          ${arrow}
        </a>
      </li>`).join("")}
    </ul>
  </div>
</section>

<section class="band band--tight cats services" id="services">
  <div class="wrap cats__in">
    <h2 class="h-md" data-split>Design, approvals, kits and trade</h2>
    <ul class="cats__list">
      ${services.map(([t, d]) => `
      <li data-rule data-reveal><a href="/contact#quote"><span><strong>${t}</strong><br>${d}</span><span></span>${arrow}</a></li>`).join("")}
    </ul>
    <p class="mono">We build with ${brands.join(" · ")}</p>
  </div>
</section>

<section class="bench band--ink" id="bench" data-bench>
  <div class="bench__pin">
    <div class="wrap bench__in">
      <div class="bench__head">
        <h2 class="h-lg" data-split>One board, start to deck</h2>
        <p class="mono bench__count" data-bench-count>01 / 05</p>
      </div>
      <div class="bench__stage">${bench}</div>
      <ol class="bench__steps">
        ${steps.map(([t, d], i) => `<li${i === 2 ? ` class="is-on"` : ""} data-bench-step><span class="mono">${String(i + 1).padStart(2, "0")}</span><h3>${t}</h3><p>${d}</p></li>`).join("")}
      </ol>
    </div>
  </div>
</section>

<section class="work" id="work" data-track>
  <div class="work__pin">
    <div class="wrap work__head">
      <h2 class="h-xl" data-split>Where it ended up</h2>
      <p class="mono" data-track-count>01 / ${work.length}</p>
    </div>
    <div class="work__view">
      <ol class="work__track" data-track-run>
        <li class="work__intro">
          <p>Pergolas, verandahs, decks and more, built around Adelaide.</p>
          <a class="tlink" href="/gallery">Open the gallery ${arrow}</a>
        </li>
        ${work.map(([t, c], i) => `
        <li class="tk">
          <div class="frame" data-reveal="photo">${img(`work-${i + 1}`, t, { w: 900, h: 1200 })}</div>
          <p class="tk__cap"><strong>${t}</strong><span>${c}</span></p>
        </li>`).join("")}
        <li class="work__end">
          <p class="h-md">Got a job like these in mind?</p>
          ${btn("Get a quote", "/contact#quote", "primary")}
        </li>
      </ol>
    </div>
    <div class="wrap"><div class="work__bar"><i data-track-bar></i></div></div>
  </div>
</section>

${reviews.length ? `<section class="band band--sand said">
  <div class="wrap said__in">
    <figure class="said__main">
      <p class="kicker"><i class="dot"></i>From our customers</p>
      <blockquote><p data-words>${esc(reviews[0].quote)}</p></blockquote>
      <figcaption><strong>${esc(reviews[0].name)}</strong>${reviews[0].where ? `, ${esc(reviews[0].where)}` : ""}, after ${esc(reviews[0].job)}</figcaption>
    </figure>
    <div class="said__more">
      ${reviews.slice(1).map((r) => `
      <figure data-rule data-reveal>
        <blockquote><p>${esc(r.quote)}</p></blockquote>
        <figcaption><strong>${esc(r.name)}</strong>${r.where ? `, ${esc(r.where)}` : ""}${r.job ? `, after ${esc(r.job)}` : ""}</figcaption>
      </figure>`).join("")}
    </div>
  </div>
</section>

` : ""}<section class="band calc" id="calculator">
  <div class="wrap calc__in">
    <div class="calc__copy">
      <h2 class="h-lg" data-split>How many metres is that?</h2>
      <p>Decking boards are sold by the lineal metre. Give us the deck area and a board width and we'll turn it into metres, with a tenth added for cuts.</p>
      <div class="calc__fields">
        <label class="field"><span>Area to cover</span>
          <span class="calc__area"><input type="range" min="4" max="200" value="40" step="1" data-calc-area aria-label="Area in square metres"><output class="mono" data-calc-area-out>40 m²</output></span>
        </label>
        <label class="field"><span>Board</span>
          <select data-calc-width>
            <option value="140" data-name="Merbau decking 140 × 19">Merbau decking, 140 wide</option>
            <option value="135" data-name="Boral blackbutt decking 135 × 32">Boral blackbutt decking, 135 wide</option>
            <option value="90" data-name="Ironash decking 90 × 19">Ironash decking, 90 wide</option>
            <option value="86" data-name="Spotted gum decking 86 × 19">Spotted gum decking, 86 wide</option>
            <option value="86" data-name="Jarrah decking 86 × 19">Jarrah decking, 86 wide</option>
          </select>
        </label>
      </div>
      <p class="calc__small">A guide only. Board sizes vary with the species and the profile, and decking needs gaps, so we confirm the figure in your quote.</p>
    </div>
    <div class="calc__out" data-reveal>
      <div class="calc__floor" data-calc-floor aria-hidden="true"></div>
      <div class="calc__result">
        <p class="calc__num"><output data-calc-out>315</output><span>lineal metres</span></p>
        <a class="btn btn--primary" href="#quote" data-calc-send><span>Price this</span><i class="btn__cell">${arrow}</i></a>
      </div>
    </div>
  </div>
</section>

<section class="band band--tight cats">
  <div class="wrap cats__in">
    <h2 class="h-md">Catalogues</h2>
    <ul class="cats__list">
      ${catalogues.map((c) => `
      <li data-rule data-reveal><a href="${c.href}" target="_blank" rel="noopener"><strong>${c.name}</strong><span class="mono">${c.size}</span>${arrow}</a></li>`).join("")}
    </ul>
  </div>
</section>

${quoteSection("home")}
`,
};
