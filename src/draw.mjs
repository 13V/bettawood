// The drawings. Every stroke has pathLength="1" so [data-draw] can draw it in (site.css, "Motion").
// They are sections and elevations of what Bettawood builds and supplies, keyed by the category slugs in
// data.mjs: pergolas, carports, decking, stairs, fencing and supplies.

const svg = (body, box = "0 0 120 80") =>
  `<svg class="dwg" viewBox="${box}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-draw>${body}</svg>`;
const p = (d, cls = "") => `<path pathLength="1"${cls ? ` class="${cls}"` : ""} d="${d}"/>`;

export const drawings = {
  // pergola, elevation: two posts, a beam across them and the rafters laid over the beam
  pergolas: svg(
    p("M22 22V72M30 22V72M90 22V72M98 22V72") +
    p("M12 22H108V30H12Z") +
    p("M18 22V12H24V22M34 22V12H40V22M50 22V12H56V22M66 22V12H72V22M82 22V12H88V22M98 22V12H104V22", "dwg__fine") +
    p("M8 72H112", "dwg__dim")),
  // carport, elevation: a gable roof on steel posts, with a car outline underneath
  carports: svg(
    p("M8 30L60 8L112 30Z") + p("M16 30V72M104 30V72") +
    p("M28 72V62C28 58 30 56 34 55L44 46H76L86 55C90 56 92 58 92 62V72", "dwg__fine") +
    p("M38 72A5 5 0 0 0 48 72M72 72A5 5 0 0 0 82 72", "dwg__fine") +
    p("M6 72H114", "dwg__dim")),
  // decking boards, end on, with the gap between them
  decking: svg(
    p("M8 34C8 31 10 30 12 30H52C54 30 56 31 56 34V46C56 49 54 50 52 50H12C10 50 8 49 8 46Z") +
    p("M64 34C64 31 66 30 68 30H108C110 30 112 31 112 34V46C112 49 110 50 108 50H68C66 50 64 49 64 46Z") +
    p("M16 50V46M24 50V46M32 50V46M40 50V46M48 50V46M72 50V46M80 50V46M88 50V46M96 50V46M104 50V46", "dwg__fine") +
    p("M4 60H116M30 60V72M90 60V72", "dwg__dim")),
  // stair treads with a bullnose
  stairs: svg(
    p("M10 62H44V58C44 55 42 54 40 54H10") + p("M40 62V40H74V36C74 33 72 32 70 32H40") + p("M70 40V18H104V14C104 11 102 10 100 10H70") +
    p("M10 72H110", "dwg__dim")),
  // picket fence, elevation: pointed pickets fixed to two rails, between posts
  fencing: svg(
    p("M12 72V14M108 72V14") +
    p("M12 28H108M12 56H108", "dwg__fine") +
    p("M24 72V26L29 18L34 26V72Z") + p("M42 72V26L47 18L52 26V72Z") + p("M60 72V26L65 18L70 26V72Z") + p("M78 72V26L83 18L88 26V72Z") +
    p("M6 72H114", "dwg__dim")),
  // a stack of boards, end on, with stickers between the layers
  supplies: svg(
    p("M20 20H100V32H20Z") + p("M20 36H100V48H20Z") + p("M20 52H100V64H20Z") +
    p("M32 20V32M48 20V32M64 20V32M80 20V32M32 36V48M48 36V48M64 36V48M80 36V48M32 52V64M48 52V64M64 52V64M80 52V64", "dwg__fine") +
    p("M14 72H106", "dwg__dim")),
};

// The bench: one decking board, end on. site.js moves it through five states as the section scrolls (sawn,
// dressed, profiled, oiled, laid with gaps on joists); this markup is the finished, profiled board, which is
// what shows without JavaScript or with reduced motion.
const X0 = 296, X1 = 904, Y0 = 206, Y1 = 294, T1 = Y0 + 30, T2 = Y1 - 30, TG = 24;
const boardPts = (dx = 0) => [[X0, Y0], [X1, Y0], [X1, T1], [X1 + TG, T1], [X1 + TG, T2], [X1, T2], [X1, Y1], [X0, Y1], [X0, T2], [X0 + TG, T2], [X0 + TG, T1], [X0, T1]].map(([x, y]) => `${x + dx},${y}`).join(" ");
const rings = Array.from({ length: 11 }, (_, i) => `<circle cx="640" cy="560" r="${190 + i * 34}"/>`).join("");

export const bench = `
<svg class="bench__svg" viewBox="0 100 1200 300" role="img" aria-label="A decking board, end on: sawn hardwood, dressed to 135 by 32, profiled with pencil-round and reeded edges, oiled, then laid with gaps beside its neighbours." data-bench-svg>
  <defs><clipPath id="bench-clip"><polygon points="${boardPts()}" data-b-clip/></clipPath></defs>
  <g data-b-stage>
    <g class="b-nb" data-b-nb>
      ${[-2, -1, 1, 2].map((k) => `<polygon points="${boardPts(k * (X1 - X0))}" data-k="${k}"/>`).join("")}
    </g>
    <polygon class="b-fill" points="${boardPts()}" data-b-poly/>
    <g class="b-rings" clip-path="url(#bench-clip)" data-b-rings>${rings}</g>
    <polygon class="b-line" points="${boardPts()}" data-b-poly/>
    <path class="b-finish" pathLength="1" d="M${X0} ${Y0}H${X1}" data-b-finish/>
  </g>
  <g class="b-dims" data-b-dims>
    <path d="M${X0} 150H${X1}M${X0} 140V160M${X1} 140V160"/>
    <text x="600" y="134" text-anchor="middle">135</text>
    <path d="M240 ${Y0}V${Y1}M230 ${Y0}H250M230 ${Y1}H250"/>
    <text x="218" y="256" text-anchor="end">32</text>
  </g>
</svg>`;

// The ruler along the foot of the hero: a tick every 10 mm, a number every 100.
export const ruler = () => {
  let d = "", t = "";
  for (let i = 0; i <= 240; i++) {
    const x = i * 10;
    d += `M${x} 0V${i % 10 === 0 ? 18 : i % 5 === 0 ? 12 : 7}`;
    if (i % 10 === 0 && i) t += `<text x="${x + 5}" y="30">${i * 10}</text>`;
  }
  return `<svg class="ruler" viewBox="0 0 2400 34" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><path d="${d}"/>${t}</svg>`;
};
