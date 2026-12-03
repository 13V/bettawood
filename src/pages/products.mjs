import { categories, services, brands, catalogues } from "../data.mjs";
import { arrow, btn, photo, pageHead, quoteSection } from "../ui.mjs";
import { drawings } from "../draw.mjs";

export default {
  title: "Pergolas, Carports, Decking and Fencing | Bettawood Adelaide",
  description: "What Bettawood designs and builds in Adelaide: pergolas, verandahs, carports, decking, balustrades, stairs, fencing and screening, plus outdoor timber and building supplies from Glandore.",
  body: `
${pageHead({ kicker: "Design, build and supply", title: "What we build", lede: "Pergolas, carports, decks, balustrades, stairs, fences and screens, designed with you and built by our own team. Timber and building supplies from the yard at Glandore." })}

<nav class="chips wrap" aria-label="What we build">
  ${categories.map((c) => `<a class="chip" href="#${c.slug}">${c.name}</a>`).join("")}
</nav>

<div class="wrap ranges">
  ${categories.map((c, i) => `
  <section class="prod" id="${c.slug}" data-rule>
    ${photo(c.img, c.alt, { w: c.w, h: c.h, lazy: i > 0 })}
    <div class="prod__copy">
      <div class="prod__top"><p class="mono">${String(i + 1).padStart(2, "0")} / ${String(categories.length).padStart(2, "0")}</p>${drawings[c.slug] || ""}</div>
      <h2 class="h-lg" data-split>${c.name}</h2>
      <p class="lede">${c.blurb}</p>
      <ul class="ticks">${c.items.map((t) => `<li><i class="dot"></i>${t}</li>`).join("")}</ul>
      <p class="specie__acts">${btn(`Ask about ${c.name.toLowerCase()}`, "#quote", "primary", `data-interest="${c.name}"`)}${c.gallery ? ` <a class="tlink" href="/gallery#${c.gallery}">See the gallery</a>` : ""}</p>
    </div>
  </section>`).join("")}
</div>

<section class="band band--tight band--sand cats" id="how-a-job-runs">
  <div class="wrap cats__in">
    <h2 class="h-md">How a job runs</h2>
    <ul class="cats__list">
      ${services.map(([t, d]) => `
      <li data-rule data-reveal><strong>${t}</strong><span>${d}</span></li>`).join("")}
    </ul>
  </div>
</section>

<section class="band band--tight">
  <div class="wrap">
    <h2 class="h-md">Brands we build with</h2>
    <p class="lede">${brands.join(" · ")}</p>
  </div>
</section>

<section class="band band--tight band--sand cats">
  <div class="wrap cats__in">
    <h2 class="h-md">Catalogues</h2>
    <ul class="cats__list">
      ${catalogues.map((c) => `
      <li data-rule data-reveal><a href="${c.href}" target="_blank" rel="noopener"><strong>${c.name}</strong><span class="mono">${c.size}</span>${arrow}</a></li>`).join("")}
    </ul>
  </div>
</section>

${quoteSection("products")}
`,
};
