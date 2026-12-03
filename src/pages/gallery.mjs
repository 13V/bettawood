import { readdirSync } from "node:fs";
import { galleryCats } from "../data.mjs";
import { img, pageHead, quoteSection } from "../ui.mjs";

// Photos left out: portrait shots with black bars, a duplicate, and one that is a wall, not a project.
const skip = new Set(["balustrades-5", "balustrades-8", "balustrades-9", "fencing-7", "pergolas-3", "pergolas-4", "pergolas-15", "pergolas-19", "pergolas-24", "pergolas-29", "screening-1", "screening-4", "screening-8", "screening-16", "screening-22", "decking-13"]);
const alts = { pergolas: "Pergola or verandah by Bettawood", carports: "Carport by Bettawood", decking: "Deck by Bettawood", balustrades: "Balustrade by Bettawood", stairs: "Stairs by Bettawood", fencing: "Fence by Bettawood", screening: "Screen by Bettawood" };

const files = readdirSync(new URL("../../images/gallery/", import.meta.url));
const shots = [];
for (const [cat] of galleryCats) {
  files.filter((f) => f.startsWith(`${cat}-`) && f.endsWith(".webp")).map((f) => f.slice(0, -5))
    .filter((k) => !skip.has(k)).sort((a, b) => a.split("-")[1] - b.split("-")[1])
    .forEach((k) => shots.push({ cat, src: `gallery/${k}`, alt: alts[cat] }));
}
const cats = galleryCats.filter(([k]) => shots.some((s) => s.cat === k));

export default {
  title: "Gallery | Pergolas, Carports, Decks and Fences | Bettawood",
  description: "Pergolas, verandahs, carports, decks, balustrades, fences and screens designed and built by Bettawood in Adelaide.",
  body: `
${pageHead({ kicker: "Gallery", title: "Where it ended up", lede: "Pergolas, carports, decks, balustrades, fences and screens, designed and built by the Bettawood team." })}

<div class="wrap">
  <div class="filter" role="group" aria-label="Filter gallery" data-filter="gallery">
    <button class="chip" type="button" aria-pressed="true" data-value="all">All <span class="mono">${shots.length}</span></button>
    ${cats.map(([k, name]) => `<button class="chip" type="button" aria-pressed="false" data-value="${k}">${name} <span class="mono">${shots.filter((g) => g.cat === k).length}</span></button>`).join("")}
  </div>
  <div class="masonry" id="gallery">
    ${shots.map((g, i) => `
    <figure class="shot" data-item data-tags="${g.cat}">
      <button type="button" data-zoom aria-label="Enlarge: ${g.alt}"><span class="frame" data-reveal="photo" style="display:block">${img(g.src, g.alt, { w: 1200, h: 800, lazy: i > 3 })}</span></button>
      <figcaption>${g.alt}</figcaption>
    </figure>`).join("")}
  </div>
</div>

<dialog class="lightbox" data-lightbox aria-label="Photo">
  <button class="lightbox__close" type="button" data-close>Close</button>
  <img alt="">
  <p></p>
</dialog>

${quoteSection("gallery")}
`,
};
