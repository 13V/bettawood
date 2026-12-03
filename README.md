# Bettawood

The redesigned website for Bettawood (Outdoor Timber & Building Supplies), 708 South Road, Glandore SA 5037.
Pergolas, verandahs, carports, decks, balustrades and fencing, built and supplied. Built by Lumen adl.
Static HTML, CSS and JS; one small build script, no dependencies.

## Working on it

    node build.mjs     # regenerate the .html pages
    node serve.mjs     # preview at http://127.0.0.1:4318 (serves clean URLs, like Vercel)

- Pages: `src/pages/<name>.mjs` become `<name>.html`. Never hand-edit the `.html` files.
- Facts (address, hours, categories, timbers, reviews, gallery): `src/data.mjs`. It lists what is still to
  confirm with Bettawood (hours, testimonials, social links) at the top.
- Header, footer and page shell: `build.mjs`. Shared sections and the form: `src/ui.mjs`.
- Styles: `site.css`. Behaviour: `site.js`. Drawings (product sections, the board, the hero ruler): `src/draw.mjs`.
- The idea is "sawn, machined, laid": planks lift off photos (`data-reveal="photo"`), headings rise word by
  word (`data-split`), hairlines and drawings draw in (`data-rule`, `data-draw`), one statement darkens as it is
  read (`data-words`). On the homepage a board is machined as you scroll (`#bench`) and the work photos run
  sideways (`#work`). With reduced motion or no JavaScript everything rests in its finished state and nothing pins.
- Enquiry form: posts to `api/enquiry.js` (Vercel function, emails through Resend). It needs
  `RESEND_API_KEY` and `ENQUIRY_EMAIL_FROM` set in Vercel (and optionally `ENQUIRY_EMAIL_TO`, default
  info@bettawood.com.au); until then the form tells people to call (08) 8297 8844.
- `images/og.jpg` (1200 x 630) is the share image, cropped from `images/photos/fullarton-verandah-complete.webp`.

## Before launch

- `PREVIEW` in `build.mjs` is `true`: every page is `noindex` and `robots.txt` blocks crawlers, so the
  preview can't compete with the live site. Set it to `false`, rebuild and open up `robots.txt`.
- `vercel.json` redirects the old Joomla addresses (`/index.php/index/about-us`, `/index.php/contact-us`,
  `/index.php/timber-sales-service`, `/index.php/building/...`, `/index.php/products/...`,
  `/index.php/trade-accounts`) to the new pages. Check them against the live site before the DNS switch.
- The brochure PDFs in `src/data.mjs` still link to files on bettawood.com.au. Move them into this repo first,
  or they will break when the old site goes.
- Settle the to-confirm list at the top of `src/data.mjs` (opening hours, testimonials, social links).
