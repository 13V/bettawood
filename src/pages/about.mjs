import { site } from "../data.mjs";
import { btn, photo, pageHead, quoteSection } from "../ui.mjs";
import { bench } from "../draw.mjs";

export default {
  title: "About Bettawood | Family Owned Outdoor Timber and Building, Adelaide",
  description: "Bettawood is a family owned South Australian business that designs and builds pergolas, verandahs and decks, and supplies outdoor timber from Glandore.",
  body: `
${pageHead({ kicker: "About Bettawood", title: "Timber is our passion", lede: "Bettawood is a family owned and operated South Australian business. We design and build outdoor structures, and we supply the timber to build them." })}

<div class="wrap">${photo("about", "The Bettawood display yard on South Road, Glandore", { w: 1400, h: 933, lazy: false, frame: "banner" })}</div>

<section class="band statement">
  <div class="wrap">
    <p class="statement__text" data-words>We started out selling outdoor treated pine. Today we are one of South Australia’s leading suppliers and builders in the outdoor building industry, and we still run it as a family business.</p>
    <div class="about-cols">
      <div data-rule>
        <h2>Supply and build</h2>
        <p>Builders, trades and homeowners can buy timber and building supplies from the yard, or have our own team design and build the job: pergolas, verandahs, gazebos, carports, decks, balustrades, stairs, fencing and screening. Trade accounts are available.</p>
      </div>
      <div data-rule>
        <h2>Experience</h2>
        <p>We have designed and built pergolas and verandahs for over 20 years, and decks for over 25. Between them our team has 60 years of experience. We are Adelaide’s decking specialists, and Adelaide’s No. 1 DIY decking kit supplier.</p>
      </div>
      <div data-rule>
        <h2>Design and council approvals</h2>
        <p>We design on site, with 3D drawings on request so you can see the job before it is built, and we prepare and lodge the council application. We are HIA members.</p>
      </div>
    </div>
  </div>
</section>

<section class="band band--ink">
  <div class="wrap bench__in">
    <div class="bench__head"><h2 class="h-lg" data-split>Sawn, dressed, profiled, oiled</h2></div>
    <div class="bench__stage">${bench}</div>
    <p class="lede">A hardwood decking board, end on. We build decks in jarrah, blackbutt, merbau, spotted gum and karri, in Ironash treated Victorian ash and in composites, and we supply the same boards as DIY kits, cut and packed.</p>
  </div>
</section>

<section class="band">
  <div class="wrap visit">
    <div>
      <h2 class="h-lg" data-split>${site.street}, ${site.suburb}</h2>
      <p class="lede">Walk through the display yard, see the timbers and finishes in the flesh and go through your job at the counter. For better results, it’s Bettawood.</p>
      ${btn("Get directions", site.maps, "primary", `target="_blank" rel="noopener"`)}
    </div>
    <dl class="hours hours--lg">${site.hours.map(([d, t]) => `<div><dt>${d}</dt><dd>${t}</dd></div>`).join("")}</dl>
  </div>
</section>

${quoteSection("about")}
`,
};
