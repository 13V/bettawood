import { species } from "../data.mjs";
import { arrow, photo, pageHead, quoteSection, roomData, roomPromo } from "../ui.mjs";

const n = (t) => species.filter((s) => s.type === t).length;

export default {
  title: "Decking and Outdoor Timbers | Hardwood and Pine | Bettawood Adelaide",
  description: "The timbers Bettawood builds decks, stairs, screens and fences with: jarrah, blackbutt, merbau, spotted gum, Victorian ash, karri, kapur, cypress pine and treated pine.",
  body: `
${pageHead({ kicker: "Timber", title: "The timbers we use", lede: "Hardwoods and softwoods for decks, stairs, screens, fences and pergolas. Grain and colour change from board to board, so come and see the real thing in the yard." })}

${roomPromo("spotted-gum", "roompromo--top")}

<div class="wrap">
  <div class="filter" role="group" aria-label="Filter timbers" data-filter="species">
    <button class="chip" type="button" aria-pressed="true" data-value="all">All <span class="mono">${species.length}</span></button>
    <button class="chip" type="button" aria-pressed="false" data-value="Hardwood">Hardwood <span class="mono">${n("Hardwood")}</span></button>
    <button class="chip" type="button" aria-pressed="false" data-value="Softwood">Softwood <span class="mono">${n("Softwood")}</span></button>
  </div>
  <ul class="species" id="species">
    ${species.map((s, i) => `
    <li class="specie" id="${s.slug}" data-item data-tags="${s.type}">
      ${photo(`timber/${s.slug}`, `${s.name} grain`, { w: 1600, h: 1000 })}
      <div class="specie__body">
        <p class="mono">${String(i + 1).padStart(2, "0")} · ${s.type}</p>
        <h2>${s.name}</h2>
        <p>${s.text}</p>
        <p class="specie__uses">${s.uses.join(" · ")}</p>
        <p class="specie__acts"><a class="btn btn--primary btn--sm" href="/contact#quote" data-room="${s.slug}"><span>See it in a room</span><i class="btn__cell">${arrow}</i></a><a class="tlink" href="#quote" data-interest="Decking" data-ask="${s.name}">Ask for a price</a></p>
      </div>
    </li>`).join("")}
  </ul>
  <p class="lede">Prefer a composite? We also supply Modwood, Urbanline, TimberTech and Inex decking and screening. Ask us how they compare with timber for your job.</p>
</div>

${roomData}
${quoteSection("timber-species")}
`,
};
