// Everything on the site that is a fact about Bettawood lives here, taken from bettawood.com.au (Dec 2026).
// Change it here, run `node build.mjs`, commit the regenerated pages.
//
// To confirm with Bettawood before launch:
// - Hours: the current homepage says 7.00am, the contact page 7.30am. We show 7.30am.
// - Testimonials: four on the current site, names as printed there.
// - Social links: none on the current site, so none here.

export const site = {
  name: "Bettawood",
  trading: "Outdoor Timber & Building Supplies",
  tagline: "For better results, it's Bettawood",
  url: "https://www.bettawood.com.au",
  phone: "(08) 8297 8844",
  phoneHref: "tel:+61882978844",
  phoneE164: "+61882978844",
  email: "info@bettawood.com.au",
  street: "708 South Road",
  suburb: "Glandore",
  state: "SA",
  postcode: "5037",
  maps: "https://www.google.com/maps/search/?api=1&query=Bettawood+708+South+Road+Glandore+SA+5037",
  hours: [
    ["Monday to Thursday", "7.30am – 5pm"],
    ["Friday", "7.30am – 4pm"],
    ["Saturday and Sunday", "Closed"],
    ["Public holidays", "Closed"],
  ],
  // For the JSON-LD and the "open now" badge in site.js.
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "07:30", closes: "17:00" },
    { days: ["Friday"], opens: "07:30", closes: "16:00" },
  ],
};

export const nav = [
  ["What we build", "/products"],
  ["Timber", "/timber-species"],
  ["Gallery", "/gallery"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

// What Bettawood designs, builds and supplies. `img` is in images/, `gallery` is the gallery category shown with it.
export const categories = [
  {
    slug: "pergolas", name: "Pergolas and verandahs", img: "photos/fullarton-verandah-complete", w: 1200, h: 799, gallery: "pergolas",
    alt: "A finished verandah in Fullarton",
    blurb: "Custom pergolas, verandahs, gazebos and blinds, designed with you and built by our own team. 3D drawings on request, council approvals handled.",
    items: ["Design Pine and laminated Merbau (Magna Glulam) frames", "SolarSpan and Insulroof insulated roofing", "Gabled, flat and open pergolas", "Gazebos, 4, 6 or 8 sided, and garden arbours", "Shade houses in 70% and 90% cloth", "Spray-painted in Wattyl Sunfast before it goes up", "DIY pergola kits"],
  },
  {
    slug: "carports", name: "Carports", img: "photos/carport-display", w: 1800, h: 1508, gallery: "carports",
    alt: "A display carport in the Glandore yard",
    blurb: "Freestanding and attached carports on Duragalv steel posts, designed on site to suit the house, in flat, gable, Dutch gable and hip roofs.",
    items: ["90, 100 or 125 mm Duragalv posts", "Welded beam cut-outs", "Colorbond roofing in your colours", "Roller and panel-lift doors (B&D)", "Onsite design consultation"],
  },
  {
    slug: "decking", name: "Decking", img: "photos/fullarton-blackbutt-lanotec-deck-low", w: 1200, h: 799, gallery: "decking",
    alt: "A blackbutt deck in Fullarton, oiled with Lanotec",
    blurb: "Adelaide's decking specialists: hardwood, treated pine and composite decks, built by us or supplied as a DIY kit with the council approval handled.",
    items: ["Jarrah, blackbutt, merbau, spotted gum, karri", "Ironash H3 treated Victorian ash", "Boral 135 × 32 commercial boards", "Modwood, Inex, Urbanline and TimberTech composites", "H3 and H4 treated pine substructures", "DIY deck kits", "Staining and oiling"],
  },
  {
    slug: "stairs", name: "Balustrades and stairs", img: "gallery/balustrades-1", w: 1200, h: 800, gallery: "balustrades",
    alt: "Stainless wire balustrade on a timber deck",
    blurb: "Stainless steel wire balustrade supplied and installed with Pro Rig, handrails and stairs to finish the deck.",
    items: ["Stainless wire balustrade (Pro Rig)", "Laminated merbau and Victorian ash handrails", "Painted Design Pine and stainless tube rails", "Stairs in treated pine, merbau or Ironash"],
  },
  {
    slug: "fencing", name: "Fencing and screening", img: "photos/mitcham-picket-fence-pic-1-fg", w: 1600, h: 1067, gallery: "fencing",
    alt: "A picket fence in Mitcham",
    blurb: "Picket and heritage fences, privacy screens and lattice, supplied or built, with DIY fence kits for the weekend.",
    items: ["Pickets in jarrah, treated pine and capped Design Pine", "Big Red heritage wire fencing and gates", "Paling fences", "Vertical batten screens: kapur, hardwood, Victorian ash", "Modwood and hardwood screening", "Lattice panels", "Colorbond letterboxes"],
  },
  {
    slug: "supplies", name: "Timber and building supplies", img: "photos/timberandbuild1", w: 1200, h: 800, gallery: null,
    alt: "Timber racks in the Bettawood yard",
    blurb: "A display yard of outdoor timber and building supplies for builders, trades and DIYers. Trade accounts available.",
    items: ["Treated pine, Design Pine and LVL", "Hardwoods and speciality timbers", "Decking, screening and cladding", "Sleepers and treated pine round posts", "Cement fibre and Shadow Clad", "Roofing", "Timber finishes (Intergrain, Lanotec)", "Builders hardware", "Internal feature walling"],
  },
];

// The timbers Bettawood builds decks, stairs, screens and fences with.
// `img` is the texture in images/timber/ (<slug>.webp wide and <slug>-v.webp tall).
export const species = [
  { slug: "jarrah", name: "Jarrah", type: "Hardwood", text: "Dense West Australian hardwood in deep reds. A classic Adelaide deck, and the timber for pickets and sleepers.", uses: ["Decking", "Pickets", "Sleepers"] },
  { slug: "blackbutt", name: "Blackbutt", type: "Hardwood", text: "Pale golden-brown hardwood, hard-wearing and fire resistant. Boral's commercial boards come in it.", uses: ["Decking", "Stairs", "Structural"] },
  { slug: "merbau", name: "Merbau", type: "Hardwood", text: "Rich reddish-brown and very stable. Laminated merbau makes our pergola beams and handrails.", uses: ["Decking", "Handrails", "Pergolas"] },
  { slug: "spotted-gum", name: "Spotted gum", type: "Hardwood", text: "High-strength timber with lively natural colour variation, from cream to chocolate.", uses: ["Decking", "Screening", "Structural"] },
  { slug: "victorian-ash", name: "Victorian ash (Ironash)", type: "Hardwood", text: "Clean, light hardwood. As Ironash it is H3 treated for outdoor use, with a 25 year guarantee.", uses: ["Decking", "Stairs", "Screening"] },
  { slug: "karri", name: "Karri", type: "Hardwood", text: "Strong, durable West Australian hardwood with reddish hues.", uses: ["Decking", "Pickets", "Structural"] },
  { slug: "kapur", name: "Kapur", type: "Hardwood", text: "Dense hardwood that suits vertical batten screens and heavy-use decks.", uses: ["Screening", "Decking", "Posts"] },
  { slug: "cypress-pine", name: "Cypress pine", type: "Softwood", text: "Naturally termite resistant. Sleepers and posts for garden edges and retaining.", uses: ["Sleepers", "Posts", "Fencing"] },
  { slug: "radiata-pine", name: "Treated pine", type: "Softwood", text: "H3 and H4 treated plantation pine for substructures, posts and framing, with a 25 year limited guarantee against termites and rot.", uses: ["Substructures", "Posts", "Framing"] },
];

// Testimonials from the current site (bettawood.com.au, testimonials page), quoted word for word, whole
// sentences only. Names as printed; "Coln" is printed that way, confirm the spelling with Bettawood.
export const reviews = [
  { name: "Natalie Doolan", job: "a pergola, deck and blinds", quote: "We are thrilled with our new pergola, deck and blinds. Our living space has been transformed and is of highest quality." },
  { name: "Chris", where: "O'Halloran Hill", job: "a verandah and carport extension", quote: "The final result exceeded my expectations and I would be happy to use BettaWood for further projects." },
  { name: "John V Turner", job: "a verandah", quote: "I highly recommend Bettawood if you're wanting to create an outdoor living area." },
  { name: "Coln and Wendy", where: "Hawthorn", job: "a pergola", quote: "We recently had a pergola erected and supplied by Bettawoods and were extremely happy with the finished product." },
];

// Brochures on the current site.
export const catalogues = [
  { name: "Ironash H3 treated hardwood", note: "Product brochure", size: "PDF", href: "https://www.bettawood.com.au/images/media-2017/IronAsh%20Product%20Brochure-min.pdf" },
  { name: "Stainless steel balustrade systems", note: "Bettawood brochure", size: "PDF", href: "https://www.bettawood.com.au/images/media-2018/Bettawood_Stainless_Steel_Balustrade_Systems_A4_Brochure_2018_optimised2-min.pdf" },
  { name: "Boral blackbutt decking", note: "Product brochure", size: "PDF", href: "https://www.bettawood.com.au/images/media-aug-2016/Boral_Blackbutt_Decking_Brochure.pdf" },
  { name: "Big Red heritage fencing", note: "Product brochure", size: "PDF", href: "https://www.bettawood.com.au/images/media-aug-2016/Big_Red_Fencing.compressed.pdf" },
  { name: "Modwood composite decking", note: "Product brochure", size: "PDF", href: "https://www.bettawood.com.au/images/PDFs_/ModWood-Brochure-2013.compressed.pdf" },
];

// Brands Bettawood builds with (shown as a list, not logos).
export const brands = ["Design Pine", "Magna Glulam", "SolarSpan", "Colorbond", "Boral Timber", "Modwood", "Urbanline", "Cedar Sales", "AKD Treated Pine", "Suntuf", "Pro Rig", "Intergrain", "Lanotec", "SPAX", "B&D Doors"];

export const services = [
  ["Design", "Onsite consultation and 3D drawings, so you see the pergola or deck before it's built."],
  ["Council approvals", "We prepare and lodge the drawings. Decks over 500 mm high or within 900 mm of a boundary need one."],
  ["Building", "Our own team builds it: over 20 years building pergolas and verandahs, over 25 years building decks."],
  ["DIY kits", "Pergola, deck and fence kits, cut and packed, with the approval sorted."],
  ["Painting and oiling", "Two coats of Wattyl Sunfast in our spray booth before erection; decks stained and oiled."],
  ["Trade accounts", "Builders and trades can open an account with the yard."],
];

// The gallery: photos from the current site's project galleries, in images/gallery/<cat>-<n>.webp (1200 × 800).
export const galleryCats = [
  ["pergolas", "Pergolas and verandahs", 29],
  ["carports", "Carports", 19],
  ["decking", "Decking", 16],
  ["balustrades", "Balustrades", 13],
  ["stairs", "Stairs", 9],
  ["fencing", "Fencing", 13],
  ["screening", "Screening", 23],
];
