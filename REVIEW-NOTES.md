# Review notes

One entry per change, newest first. Each entry is a list of things to check before the change goes live, so whoever publishes it can give Chris a test checklist.

## Dec 23, 2026: New headline hero and timeline icons (pushed to `main`)

What changed
- The hero is now "Senior PRODUCT DESIGNER" set large: "Senior" in dots, a working switch for the O, a mountain photo for the I, and the Pantrii app icon as a sticker that jumps down to the Pantrii tile.
- On load the dots gather into "Senior". With a mouse, the dots and the background specks move away from the cursor.
- Flipping the switch shows the headline as a wireframe, and the mountain photo turns into a line drawing of the same view. The Pantrii icon goes to outlines too.
- "I design things that actually ship." and a shorter version of the intro sit at the top right (under the headline on a phone).
- The brand strip moved up from below Experience to right under the headline.
- The headline and switch use the site's blue.
- The brand strip uses the full Windows of Heaven logo, the same one as its card.
- Added UPS to the brand strip (`img/logos/ups-white.svg`).
- Experience: each company's icon now sits to the left of its dot, replacing the faint logos on the right (and their slide-out).
- "Chris Downs" in the header uses the title font (Archivo).
- New font: Bricolage Grotesque (headline letters only).
- `site.css` v68, `site.js` v42.

Things to check
1. Home page in a private window: after the loading screen, the dots gather into "Senior" in about a second.
2. Click the switch, then use Tab and Space: the letters turn to outlines and back.
3. Move the mouse over "Senior": the dots part and spring back.
4. Turn on Reduce Motion: the word is simply there and nothing drifts.
5. On a laptop, the headline and brand strip fit on the first screen. Check Safari and a phone too.

## Dec 23, 2026: New CD logo, footer mark, company logos (pushed to `main`)

What changed
- The new CD logo replaces the old mark in the header (both pages, a bit bigger), the loading screen, the favicon and `img/cd-mark.svg`.
- A faint CD mark rises from behind the footer on both pages. It draws itself in the first time it scrolls into view. The "Let's work together" section has more space below it to make room.
- Experience: each job has its company's logo as a faint watermark that slides out as you scroll to it, once per page load.
- "Brands and teams I've designed for": added PLS, U.S. Bank, Costco, DentalQore, Elavon, Hangar and Marketwise. Coyote and Ascend are logos instead of text. All logos are sized to cover about the same area, set by `--k` in the HTML.
- New files are in `img/logos/`. Costco and U.S. Bank are white images made from PNGs, not vectors.
- `site.css` v55, `site.js` v40, `favicon.svg` v3.

Things to check
1. Home page in a private window: the loading screen draws the new logo, then slides away.
2. Scroll through Experience: each watermark slides out on the right and never makes the text hard to read. Check a tablet and a phone too; on a phone the logos sit behind the text.
3. The brand strip scrolls smoothly and loops with no jump.
4. Bottom of both pages: the CD mark draws in above the footer line and doesn't show inside the footer. Check work.html closely; the mark sits near the last row of tiles there.
5. Turn on Reduce Motion: the logos and footer mark are simply there, and the strip is a static list.
6. The browser tab shows the new logo.

## Dec 15, 2026: Inbox opens on Open Beta, and the BambooHR card deck shuffles

What changed
- The Inbox prototype now opens on Open Beta (`inbox/#/inbox-open-beta`) instead of Future. The other versions are still in the view bar.
- The two placeholder cards in the home page's BambooHR tile are now a deck of three, one per project. The Inbox card is a screenshot of Open Beta, in front.
- Hovering or tabbing to "Inbox, redesigned" pulls the Inbox card out of the deck and drops it back on top, lifted; the other cards step forward and settle behind it. Any future link with `data-card="answers"` or `data-card="agents"` gets the same shuffle for its card.
- The work page thumbnail is the Open Beta screenshot too.
- `site.css` and `site.js` versions bumped to 25.

Things to check
1. Open christopherdowns.com/inbox/ in a private window: it lands on Open Beta, and the view bar shows Open Beta selected.
2. Home page, BambooHR tile: hover "Inbox, redesigned"; the card slides up out of the deck and lands back in front, lifted. Move off it and the card settles.
3. Tab to the link with the keyboard: the same shuffle plays.
4. Turn on Reduce Motion: no shuffle, the card just stays in front.
5. On a phone, the deck sits under the project list and the screenshot reads clearly.

## Dec 15, 2026: Inbox prototype (branch `add-inbox-prototype`)

What changed
- The Inbox prototype export lives in `inbox/` and opens at christopherdowns.com/inbox/. It is a static build (about 33 MB), with made-up people and numbers.
- Home page: "Inbox, redesigned" in the BambooHR tile links to it, labelled "Try the prototype", in a new tab.
- Work page: the inbox card links to it, with a screenshot thumbnail (`img/bhr/inbox-prototype.webp`).
- `site.css` version bumped to 24 for the new link style.

Things to check
1. Home page, BambooHR tile: hover "Inbox, redesigned"; the "Try the prototype" label brightens. Click it: the prototype opens in a new tab.
2. Work page: the inbox card shows the screenshot and opens the prototype.
3. In the prototype: switch Groups and List, open a few items, approve one, and try the Ask chat with one of its set-up questions.
4. Check it on a phone.
5. Known: one image in the bundle's mobile preview (`/mobile-preview/clair-lockup.svg`) was not in the export; it does not show on the Inbox screens.

## Dec 15, 2026: CD monogram as the brand mark (branch `cd-logo`)

What changed
- The circle mark is replaced by the CD monogram everywhere it appeared: the header on both pages, the loading screen and the favicon.
- The mark is rebuilt as clean vector paths (one arc for the C, one path for the D), not a trace of the image. It uses the site's ink color, so it follows `--ink`.
- `img/cd-mark.svg` is the standalone mark in the original charcoal (#313a41) for use outside the site.
- The loading screen draws the mark in: the C writes from its top end around to its bottom end, then the D writes from the stem up, over the bowl and back along the base. About 1.2 seconds in total, inside the same 2 second intro as before.
- `site.css` and `site.js` versions bumped to 23, and the favicon link to `favicon.svg?v=2`, so browsers pick up the new files.

Things to check
1. Open the home page in a fresh tab or private window: the loading screen draws the C, then the D, with "Hey, I'm Chris" fading in underneath, then slides away.
2. Reload in the same tab: no loading screen (it shows once per visit, as before).
3. Click or press any key during the loading screen: it still skips straight to the page.
4. Turn on Reduce Motion (macOS: System Settings > Accessibility > Display; iOS: Accessibility > Motion): no loading screen, page shows at once.
5. Header on index.html and work.html: the CD mark sits left of "Chris Downs", crisp, same height as before, not clipped at the top of the C or the bottom of the D.
6. Browser tab icon shows the CD mark on a dark rounded tile. If the old icon still shows, clear the cache; Safari holds favicons longest.
7. Compare the header mark with the original image side by side: stroke weight, the gap between the C's top end and the D, and the D's base lining up with its stem.
8. Check on a phone (Safari and Chrome): the draw-in is smooth and the D's top left corner is a sharp corner, not rounded.

## Dec 15, 2026: Employee Snapshot and a stepper for the BambooHR tile (pushed to `main`)

What changed
- New prototype: `employee-snapshot/` is the Employee Snapshot export, as delivered (README.txt left out). It opens on the People list with a snapshot open.
- `img/bhr/employee-snapshot.webp` is its screenshot, used on the home deck and on a new work page card.
- BambooHR tile copy rewritten: "Making everyday HR work easier", a one-line subtitle, then the project showing: its name, a one-line description, and "Try the prototype" with an external-link icon (or "Case study soon").
- The deck no longer moves on its own. Up and down arrows on the tile's right edge step through the four projects; a line per project between them shows where you are, and clicking a line jumps there. The arrows fade out at the first and last project.
- Stepping down sends the front card to the back, so the next card is always the one right behind it.
- Without JavaScript, all four projects show as a list and the stepper stays hidden.
- `site.css` v37 and `site.js` v36.

Things to check
1. Home page, BambooHR tile: step down through all four projects and back up; the front card, the text and the long line always match.
2. Click a line to jump to a project two away.
3. "Try the prototype" opens Inbox and Employee Snapshot in a new tab; hovering it lifts the front card.
4. In Employee Snapshot: hover a name in the People list to see their snapshot.
5. Check it on a phone: the stepper sits beside the cards at the bottom of the tile.

## Dec 15, 2026: Employee Snapshot stat and a rating star (pushed to `main`)

What changed
- BambooHR tile, Employee Snapshot: the description adds its usage stat (one of the most-used people interactions, tens of thousands of users a month across thousands of companies).
- Windows of Heaven tile: a yellowish-orange star (#ffb02e) follows the 5.0 rating. Screen readers skip it.
- `site.css` v39.

Things to check
1. Home page, BambooHR tile: step to Employee Snapshot and read the stat; it doesn't run into the cards on desktop or a phone.
2. Windows of Heaven tile: the star sits after 5.0, lined up with the number.
