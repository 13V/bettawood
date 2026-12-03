// Service-card drawings: small technical drawings, one per entry in `services` (data.mjs), same order.
// Same rules as draw.mjs: every stroked path has pathLength="1" so [data-draw] draws it in. On top of that:
//   .dwg__fine   second weight for detail
//   .acc         the one accent per drawing, stroked in the site red (--red)
//   .acc-fill    accent fill (red or amber), no stroke, so no pathLength; svc.css fades it in and moves it on hover
// Isometric ones are computed from three axes so every edge meets exactly.

const R = (n) => Math.round(n * 10) / 10;
const pts = (a) => a.map(([x, y]) => `${R(x)} ${R(y)}`);
const M = (a) => "M" + pts(a).join("L");            // open polyline
const Z = (a) => M(a) + "Z";                        // closed polygon
const iso = (o, u, v) => (a, b, h = 0) => [o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b - h];

const svg = (name, body) =>
  `<svg class="svc-ico svc-ico--${name}" viewBox="0 0 96 72" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-draw>${body}</svg>`;
const p = (d, cls = "") => `<path pathLength="1"${cls ? ` class="${cls}"` : ""} d="${d}"/>`;
const fine = (d) => p(d, "dwg__fine");
const acc = (d) => p(d, "acc");
const fill = (d, color = "var(--red)", op = 1) => `<path class="acc-fill" fill="${color}" fill-opacity="${op}" stroke="none" d="${d}"/>`;

// 1. Design: a pergola in isometric wireframe, a pencil laid beside it
const design = (() => {
  const P = iso([44, 64], [28, -14], [-28, -14]);       // (along, across, height)
  const H = 30;
  const feet = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)];
  const tops = [P(0, 0, H), P(1, 0, H), P(1, 1, H), P(0, 1, H)];
  let rafters = "";
  for (const t of [0.2, 0.4, 0.6, 0.8]) rafters += M([P(t, 0, H), P(t, 1, H)]);
  // pencil: tip at T, running up and to the right
  const T = [78, 58], u = [0.388, -0.922], n = [0.922, 0.388], w = 2.6;
  const at = (d, s) => [T[0] + u[0] * d + n[0] * s, T[1] + u[1] * d + n[1] * s];
  return svg("design",
    fine(Z(feet)) +                                                   // footprint on the ground
    p(M([feet[0], tops[0]]) + M([feet[1], tops[1]]) + M([feet[3], tops[3]])) +
    fine(M([feet[2], tops[2]])) +                                     // back post, behind
    p(Z(tops)) +
    fine(rafters) +
    fine(M([P(0.5, 0, 0), P(0.5, 0, 6)]) + M([P(0, 0.5, 0), P(0, 0.5, 6)])) + // little base plates
    p(Z([at(7, -w), at(7, w), at(34, w), at(34, -w)]) + M([at(0, 0), at(7, -w)]) + M([at(0, 0), at(7, w)])) +
    fine(M([at(9, 0), at(34, 0)])) +
    fill(Z([at(34, -w), at(34, w), at(39, w), at(39, -w)]), "var(--red)") +
    acc(Z([at(34, -w), at(34, w), at(39, w), at(39, -w)])) +
    fine(M([at(0, 0), at(2.6, 0)]) ));
})();

// 2. Council approvals: a drawing sheet with a title block and a stamp
const council = svg("council",
  p("M14 5H62L76 19V67H14Z") + fine("M62 5V19H76") +
  // the drawing: a deck plan with joists and a dimension line
  p("M22 14H50V34H22Z") + fine("M22 19H50M22 24H50M22 29H50") +
  fine("M22 38H50M22 36V40M50 36V40") +
  // title block
  p("M14 50H76") + fine("M45 50V67M14 58.5H45M45 58.5H76") +
  fine("M18 54.5H38M18 63H32M49 54.5H70M49 63H62") +
  // stamp, pressed over the corner of the drawing
  fill("M64 44.5A12.5 12.5 0 1 0 64.01 44.5Z", "var(--red)", 0.1) +
  acc("M64 31.5A12.5 12.5 0 1 0 64.01 31.5Z") + acc("M64 35A9 9 0 1 0 64.01 35Z").replace('class="acc"', 'class="acc dwg__fine"') +
  acc("M57.5 44L62.5 49L71 38.5"));

// 3. Building: a deck frame, joists, three posts, boards going down and one on its way
const building = (() => {
  const P = iso([40, 50], [36, -18], [-28, -18]);        // u runs to the right, v back and to the left
  const frame = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)];
  const dn = (a, h) => [a[0], a[1] + h];
  let joists = "";
  for (const t of [0.25, 0.5, 0.75]) joists += M([P(t, 0.44), P(t, 1)]);
  const board = (v0, v1, h) => Z([P(0, v0, h), P(1, v0, h), P(1, v1, h), P(0, v1, h)]);
  const post = (a) => M([[a[0] - 2, a[1] + 5], [a[0] - 2, a[1] + 17]]) + M([[a[0] + 2, a[1] + 5], [a[0] + 2, a[1] + 17]]);
  const foot = (a) => M([[a[0] - 5, a[1] + 17], [a[0] + 5, a[1] + 17]]);
  const l0 = P(0, 0.44, 15), l1 = P(1, 0.44, 15);
  return svg("building",
    p(Z(frame)) + p(M([frame[0], dn(frame[0], 5)]) + M([frame[1], dn(frame[1], 5)]) + M([frame[3], dn(frame[3], 5)]) +
      M([dn(frame[3], 5), dn(frame[0], 5), dn(frame[1], 5)])) +
    fine(joists) +
    p(post(frame[0]) + post(frame[1]) + post(frame[3])) + fine(foot(frame[0]) + foot(frame[1]) + foot(frame[3])) +
    p(board(0, 0.19, 2)) + p(board(0.225, 0.415, 2)) +
    fine(M([P(0, 0, 2), P(0, 0, 0)]) + M([P(1, 0, 2), P(1, 0, 0)])) +
    // the board being lowered, with its drop lines
    fill(board(0.5, 0.69, 16), "var(--red)", 0.14) + acc(board(0.5, 0.69, 16)) +
    fine(M([P(0, 0.5, 15), P(0, 0.5, 4)]) + M([P(1, 0.5, 15), P(1, 0.5, 4)]) + M([P(1, 0.5, 4), [P(1, 0.5, 4)[0] - 1.6, P(1, 0.5, 4)[1] - 2.6]]) + M([P(1, 0.5, 4), [P(1, 0.5, 4)[0] + 1.6, P(1, 0.5, 4)[1] - 2.6]])));
})();

// 4. DIY kits: a flat-pack bundle of boards, strapped, with a tag
const kits = (() => {
  const P = iso([22, 62], [50, -29], [-14, -8]);          // length to the right, width back, height as h
  const Hh = 19;
  const A = P(0, 0), B = P(1, 0), C = P(1, 1), D = P(0, 1);
  const up = (a, h = Hh) => [a[0], a[1] - h];
  let lines = "";
  for (const k of [1, 2]) lines += M([P(0, 0, (Hh * k) / 3), P(1, 0, (Hh * k) / 3)]);   // board seams, front
  for (const k of [1, 2, 3]) lines += M([P(0, k / 4, Hh), P(1, k / 4, Hh)]);            // board seams, top
  for (const k of [1, 2]) lines += M([P(0, 0, (Hh * k) / 3), P(0, 1, (Hh * k) / 3)]);   // board ends, left face
  for (const k of [1, 2, 3]) lines += M([P(0, k / 4, 0), P(0, k / 4, Hh)]);
  const strap = (a) => {
    const w = 0.045;
    return M([P(a, 0, 0), P(a, 0, Hh), P(a, 1, Hh)]) + M([P(a + w, 0, 0), P(a + w, 0, Hh), P(a + w, 1, Hh)]);
  };
  const s0 = P(0.3, 0, Hh * 0.55);
  const tag = [[s0[0] + 3, s0[1] + 4], [s0[0] + 11, s0[1] + 2], [s0[0] + 13, s0[1] + 13], [s0[0] + 5, s0[1] + 15]];
  const mid = (a, b, t = 0.5) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const hole = mid(tag[0], tag[1], 0.5);
  return svg("kits",
    p(Z([A, B, up(B), up(A)]) + Z([up(A), up(B), up(C), up(D)]) + M([A, D, up(D), up(A)])) +
    fine(lines) + p(strap(0.28)) + p(strap(0.7)) +
    fill(Z(tag), "var(--red)", 0.16) + acc(Z(tag)) +
    acc(M([[s0[0] + 1, s0[1] + 1.5], [hole[0] + 0.4, hole[1] + 2.4]]) ) +
    fine(M([mid(tag[3], tag[2], 0.2).map((v, i) => v + (i ? -3 : 1.6)), mid(tag[3], tag[2], 0.8).map((v, i) => v + (i ? -3 : -1.4))]) ) +
    fine(M([P(-0.04, -0.2, 0), P(1.06, -0.2, 0)]) ));
})();

// 5. Painting and oiling: a board on trestles, the coat going on
const painting = (() => {
  const T = [57, 37], d = [0.55, -0.83], n = [0.83, 0.55];
  const at = (a, s) => [T[0] + d[0] * a + n[0] * s, T[1] + d[1] * a + n[1] * s];
  return svg("painting",
    p("M6 34H90V56H6Z") +
    fine("M8 40C26 38 40 42 60 40S80 39 88 40M8 45.5C20 47 36 44 56 46S78 47 88 45.5M8 51C28 49 44 52 64 50S82 51 88 50.5") +
    fine("M16 56V68M80 56V68M10 68H22M74 68H86") +
    // the coat, with its wet edge
    fill("M6 34H52C54.5 37 51 40 53.5 44C55.5 47.5 51.5 51 52.5 56H6Z", "#e3a857", 0.86) +
    p("M52 34C54.5 37 51 40 53.5 44C55.5 47.5 51.5 51 52.5 56", "acc acc--amber") +
    // the brush
    `<g class="svc-ico__brush">` +
    p(Z([at(0, -4.5), at(0, 4.5), at(9, 5.6), at(9, -5.6)])) + fine(M([at(2.5, -3), at(10, -2)]) + M([at(2.5, 0), at(10, 0)]) + M([at(2.5, 3), at(10, 2)]).replace(/^/, "")) +
    p(Z([at(9, -5.6), at(9, 5.6), at(17, 5.6), at(17, -5.6)])) + fine(M([at(12, -5.6), at(12, 5.6)])) +
    p(Z([at(17, -3.2), at(17, 3.2), at(40, 2.4), at(40, -2.4)])) +
    `</g>`);
})();

// 6. Trade accounts: a stack of boards on bearers, and the account docket
const trade = (() => {
  let d = "M58 6H90V64";
  for (let i = 1; i <= 10; i++) d += `L${R(90 - i * 3.4)} ${i % 2 ? 61 : 64}`;
  d += "Z";
  let rows = "";
  for (const y of [19, 25, 31, 37]) rows += `M62 ${y}H72M80 ${y}H86`;
  return svg("trade",
    p("M6 34H50V43H6Z") + p("M6 46H50V55H6Z") + p("M6 58H50V67H6Z") +
    fine("M17 34V43M28 34V43M39 34V43M17 46V55M28 46V55M39 46V55M17 58V67M28 58V67M39 58V67") +
    fine("M2 70H54") +
    p(d) + p("M62 12H78") + fine(rows) + fine("M62 43H86") +
    acc("M70 50H86M70 54.5H86") + fine("M62 51H66") +
    fill("M87.6 12.4A2.2 2.2 0 1 0 87.61 12.4Z", "var(--red)", 1));
})();

export const serviceIcons = [design, council, building, kits, painting, trade];
