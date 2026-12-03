import { site, categories, species, reviews, catalogues, services, brands } from "../data.mjs";
import { esc, arrow, btn, img, quoteSection, roomData, roomPromo } from "../ui.mjs";
import { drawings, ruler } from "../draw.mjs";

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

// The hero: a slide for what Bettawood builds, then the brands it builds with, as on the current site.
const slides = [
  { tab: "The yard", kicker: "708 South Road, Glandore", title: "Pergolas, decks and the timber to build them", video: true, dur: 9000, alt: "Flying down to the Bettawood timber yard on South Road",
    text: "A family owned South Australian business. We design and build pergolas, verandahs, decks and carports, and supply the timber from our Glandore yard for those who would rather build it themselves.", cta: "What we build", href: "/products" },
  { tab: "Pergolas and verandahs", kicker: "Designed and built by our team", title: "Pergolas and verandahs, built by us", img: null, alt: "A gabled verandah over a timber deck",
    text: "Gabled, flat and open pergolas, verandahs and gazebos, drawn up with you in 3D, approved by council and built by our own team.", cta: "Pergolas", href: "/products#pergolas" },
  { tab: "Boral hardwood", kicker: "Hardwood decking", title: "Decks in Australian hardwood", img: "decking", alt: "A blackbutt deck with a glass balustrade, looking out to sea", pos: "50% 70%",
    text: "Jarrah, blackbutt, spotted gum, merbau and karri, including Boral's 135 × 32 commercial boards. Built by us, or supplied as a DIY kit.", cta: "Decking", href: "/products#decking" },
  { tab: "Cedar Sales", kicker: "Western red cedar", title: "Cedar lining and cladding", img: "cedar", alt: "A ceiling lined in western red cedar boards", pos: "50% 40%",
    text: "Western red cedar from Cedar Sales for ceilings, walls and screens, including the Blackwash Expresswood finish.", cta: "Timber and supplies", href: "/products#supplies" },
  { tab: "Modwood", kicker: "Composite decking", title: "Composite decks that keep their colour", img: "modwood", alt: "A Modwood composite deck with a glass balustrade", pos: "50% 60%",
    text: "Modwood, Urbanline, Inex and TimberTech composite boards, for a deck that won't need oiling.", cta: "Decking", href: "/products#decking" },
  { tab: "Design Pine", kicker: "Pergola timber", title: "Design Pine pergolas", img: "design-pine", alt: "A large white Design Pine pergola on a rooftop", pos: "50% 30%",
    text: "Pre-primed Design Pine and laminated merbau for pergola frames, painted in our spray booth before they go up.", cta: "Pergolas", href: "/products#pergolas" },
];

// Under the hero: the range as five photos laid edge to edge like boards; the one you point at opens up.
const tiles = [
  ["Pergolas and verandahs", "/products#pergolas", "pergolas", "A timber pergola with a clear roof", "Designed with you and built by our own team."],
  ["Decking", "/products#decking", "decking", "A hardwood deck under a gabled verandah", "Hardwood or composite, built for you or packed as a DIY kit."],
  ["Carports", "/products#carports", "carports", "A gabled carport beside a brick house", "Steel posts, Colorbond roofs and roller doors."],
  ["Fencing and screens", "/products#fencing", "fencing", "A painted picket fence behind a new garden", "Pickets, heritage wire, battens and lattice."],
  ["Timber and supplies", "/products#supplies", "yard", "The Bettawood yard on South Road, Glandore", "The display yard on South Road, open weekdays."],
]

export default {
  title: "Bettawood | Pergolas, Verandahs, Decks and Outdoor Timber, Adelaide",
  description: "Family owned Adelaide designers and builders of pergolas, verandahs, decks, carports and fencing, and suppliers of outdoor timber. Glandore display yard. Ask for a quote.",
  overlay: true,
  preload: `<link rel="preload" as="image" href="/images/slides/yard-start.webp">`,
  body: `
<section class="hero hero--slides" data-hero data-slides>
  <div class="hero__slides">
    ${slides.map((sl, i) => `
    <figure class="slide${i === 0 ? " is-on" : ""}" data-slide data-dur="${sl.dur || 7000}" aria-hidden="${i === 0 ? "false" : "true"}">
      ${sl.video
        ? `<div class="slide__photo"><video data-slide-video muted playsinline preload="auto" autoplay poster="/images/slides/yard-start.webp" data-end="/images/slides/yard-end.webp" aria-label="${esc(sl.alt)}">
        <source src="/media/yard-drone-720.mp4" type="video/mp4" media="(max-width: 899px)">
        <source src="/media/yard-drone-1080.mp4" type="video/mp4">
      </video></div>`
        : sl.img === null
        ? `<picture class="slide__photo">
        <source media="(max-width: 699px)" srcset="/images/hero-tall.webp" width="1000" height="1600">
        <img src="/images/hero-wide.webp" alt="${esc(sl.alt)}" width="1920" height="1200" loading="lazy" decoding="async">
      </picture>`
        : `<div class="slide__photo"><img src="/images/slides/${sl.img}.webp" alt="${esc(sl.alt)}" width="1920" height="1072" loading="lazy" decoding="async" style="object-position:${sl.pos || "50% 50%"}"></div>`}
    </figure>`).join("")}
  </div>
  <div class="hero__planks" aria-hidden="true">${"<i></i>".repeat(9)}</div>
  <div class="wrap hero__in">
    <h1 class="kicker kicker--light"><i class="dot"></i>Bettawood, Glandore · outdoor timber &amp; building <span class="open" data-open-now></span></h1>
    <div class="hero__copy" aria-live="polite">
      ${slides.map((sl, i) => `
      <div class="slide__copy${i === 0 ? " is-on" : ""}" data-slide-copy${i === 0 ? "" : " hidden"}>
        <p class="slide__k mono">${sl.kicker}</p>
        <p class="h-mega"${i === 0 ? " data-split" : ""}>${sl.title}</p>
        <div class="hero__row">
          <p class="hero__lede">${sl.text}</p>
          <div class="hero__cta">
            ${btn(sl.cta, sl.href, "light")}
            ${btn("Get a quote", "/contact#quote", "line-light")}
          </div>
        </div>
      </div>`).join("")}
    </div>
  </div>
  <div class="hero__tabs" role="tablist" aria-label="Featured">
    ${slides.map((sl, i) => `<button type="button" role="tab" class="htab" aria-selected="${i === 0}" data-slide-tab><span class="mono">0${i + 1}</span>${sl.tab}<i class="htab__bar"></i></button>`).join("")}
  </div>
</section>

<section class="band boards-band" aria-labelledby="idx-h">
  <div class="wrap boards__head">
    <h2 class="h-lg" id="idx-h" data-split>Built by us, or picked up from the yard</h2>
    <p class="mono boards__hint">Point at a board</p>
  </div>
  <div class="wrap">
    <ol class="boards" data-idx>
      ${tiles.map(([name, href, file, alt, line], i) => `
      <li class="boards__li">
        <a class="bd${i === 0 ? " is-on" : ""}" href="${href}" data-idx-row="${i}">
          ${img(`tiles/${file}`, alt, { w: 720, h: 900 })}
          <span class="bd__n mono">${String(i + 1).padStart(2, "0")}</span>
          <span class="bd__text">
            <span class="bd__name">${name}</span>
            <span class="bd__line">${line}</span>
          </span>
          <span class="bd__go">${arrow}</span>
        </a>
      </li>`).join("")}
    </ol>
  </div>
</section>

<section class="band band--ink rack" id="species">
  <div class="wrap rack__head">
    <h2 class="h-xl" data-split>In the rack</h2>
    <p class="lede">The timbers we build decks, stairs, screens and fences with. Tap one to see it laid in a room.</p>
  </div>
  <div class="rack__boards" data-rack role="list">
    ${species.map((s, i) => `
    <a class="board${i === 0 ? " is-open" : ""}" role="listitem" href="/timber-species#${s.slug}" style="--i:${i}" data-board data-room="${s.slug}">
      <img src="/images/timber/${s.slug}-v.webp" alt="" width="1200" height="2122" loading="lazy" decoding="async">
      <span class="board__tag"><i class="dot"></i>${s.name}</span>
      <span class="board__info">
        <span class="mono">${String(i + 1).padStart(2, "0")} · ${s.type}</span>
        <strong>${s.name}</strong>
        <span>${s.text}</span>
        <span class="board__uses">${s.uses.join(" · ")}</span>
        <span class="board__go">See it in a room ${arrow}</span>
      </span>
    </a>`).join("")}
  </div>
  <div class="wrap rack__foot">
    <p class="mono"><span data-rack-count>01 / ${species.length}</span><span class="rack__hint"> · swipe along the boards, tap one to open it</span></p>
    <a class="tlink tlink--light" href="/timber-species">Compare all timbers ${arrow}</a>
  </div>
  ${roomData}
</section>

${roomPromo("spotted-gum")}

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
