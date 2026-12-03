import { site } from "../data.mjs";
import { arrow, pageHead, quoteForm } from "../ui.mjs";

export default {
  title: "Contact Bettawood | Quotes and Advice, Glandore Adelaide",
  description: "Call (08) 8297 8844, email or visit Bettawood at 708 South Road, Glandore for pergola, carport, decking and fencing quotes and outdoor timber supplies.",
  body: `
${pageHead({ kicker: "Contact", title: "Ring, write or walk in", lede: "A quote, advice on a pergola, carport or deck, or a timber stock check. Send plans if you have them." })}

<section class="wrap contact" id="quote">
  <div class="contact__info">
    <dl class="cards">
      <div><dt>Ring</dt><dd><a href="${site.phoneHref}">${site.phone}</a></dd></div>
      <div><dt>Email</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
      <div><dt>Display yard</dt><dd>${site.street}, ${site.suburb} ${site.state} ${site.postcode}<br>Pergolas, carports and decking on display, with timber and building supplies.<br><a class="tlink" href="${site.maps}" target="_blank" rel="noopener">Open in Maps ${arrow}</a></dd></div>
      <div><dt>Trade accounts</dt><dd>Builders and trades can open an account with the yard. Ask when you ring or write.</dd></div>
    </dl>
    <h2 class="mono">Trading hours</h2>
    <dl class="hours hours--lg">${site.hours.map(([d, t]) => `<div><dt>${d}</dt><dd>${t}</dd></div>`).join("")}</dl>
    <p>Saturday trading stopped on 10 May 2025.</p>
  </div>
  <div class="docket">
    <p class="docket__head"><span>Quote request</span><span>Bettawood · Glandore</span></p>
    ${quoteForm("contact")}
  </div>
</section>
`,
};
