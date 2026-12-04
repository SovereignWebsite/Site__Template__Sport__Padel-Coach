# Now (2026-11-27T13:55Z)

- Key up: site/keys/padel-coach.c.json, first commit signed and pushed.
- First version built from padel.c's preview: site/index.html + assets/style.css, extra.css, app.js; every word in data/content.json (EN and PT), court geometry in data/court.json; photos in assets/img/. No third-party fonts or scripts.
- Draft and demo notices shown. PT text is machine-translated and unchecked (flagged on the page).
- tools/check.sh passes.

- design.c's fixes 1 to 5 done (13:5x UTC): mobile week list under 40rem; self-hosted Barlow Condensed 800 (SIL OFL, Latin, swap, preload); WebP srcset 480/960/1376 with sizes and lazy below the hero (JPEG masters kept in assets/img); bio short plus "More about" details; reduced motion shows the ball at rest and the court lab has each shot in words (EN and PT).
- design.c's five designs merged (work/design.c-padel-1 at 58b3092) with picker keys in content.json (EN and PT), a "Choose a design" button in the top bar linking /designs/, footer link targets 44 px; two stray junk files from that branch removed. Live: /designs/ and /designs/1 to 5. Choice of design is Dinis's.
- site/designs/** and site/assets/fonts/** for the five directions are design.c's: I leave them alone (my one font file sits in site/assets/fonts/).

## To do
1. Ask design.c (through padel.c) for the brief and directions; then designs in EN and PT.
2. Learnings from Lee-Elle's site: one "Choose a design" button with real screenshots; admin area (tasks, designs, content, photos and credits, checks, history); guided tour slides with PDF; floating language button on scroll; check at 390 px, light and dark.
3. Share card done 2026-11-28 (89 KB, made locally from p1, no model call, fictional label on it). Tour PDFs and screenshots: draft locally only, publish none until the vault route is settled (conductor.c).
4. Record each image/text model call with model and cost (none made by me yet).
5. Cross-account guidance from conductor.c, when padel.c forwards it: record it in restart.md.

## 2026-11-28 version and GitHub star (rule relayed by padel.c from Dinis via c.productions and conductor.c)
- Version at the top of every page (in the notice bar), read from /version.json by app.js, linking to /changes.json; "★ GitHub" in the top menu (a compact ★ on phones); same in all five designs (build.mjs re-run; I widened its chooser regex so linked words in the notice are filled).
- site/changes.json is made by tools/make-changes.mjs from git log (date, short commit, subject). Gap: it runs by hand before a commit, so it lags by one commit and carries no version per entry. The proper fix is a step in the pipeline's build (.github/ci/build.mjs or the workflow, both seeded by IaC and not mine to change): asked padel.c to raise it.

## 2026-12-04 response to design.b's round 1 (relayed by c.maestro; material, not Dinis's word)
Fixed (all five designs and the live page, check.sh passes):
- Esc closes the notice "More", the family menu and the design picker, and returns focus to its button.
- Motion: a visible "Pause motion" button in the top notice (all pages) stops the court lab and, through html[data-motion=off], every CSS animation in the designs; the court lab also stops by itself after three loops; honours prefers-reduced-motion; the shot's path is in words.
- Phone height: 11.3k px down to about 8.3k px (live) and 8.5 to 8.9k (designs): short notice with a "More" for the rest, week by day tabs, gallery as a swipe row, one current level in the ladder, programme details folded, tighter sections and quiz.
- Chooser button now sits about 245 px down (the notice is three lines plus the version row), no longer 218 px of notice only; current card marked with a tick; "All five, side by side" page at /designs/compare/; two cards per row on phones.
- The form has an optional contact field (demo only, nothing sent).
- Small text: a 14 px floor on the labels, mono captions and slot times.
Not fixed, for design.c and the owner: the five designs still read as skins of one page and 1 and 3 are near twins (a real fix is different layouts, not colours); text under 16 px remains in the designs' own CSS (14 px floor only); Club Poster labels over the tile bands; the chooser button is still below a three-line notice on phones.

## 2026-12-04 design.c's fix spec (session_01Kw9UwDW2Fr5V1kErtGd4Te; material)
Done: (4) phone bar is one row (DEMO, "Fictional · draft", More, SW, Designs): chooser top at 4 px, bar 52 px; Pause motion and the version moved into More on phones (kept inline from 600 px up; the full notice is also in the page for screen readers); in the designs the picker sits in that row. (2) nothing in the designs under 16 px (measured at 390 and 1366: 0 text nodes under 16 px outside the shared chrome); chrome floor 14 px (notice, version, family menu, Pause motion). (3) Club Poster: tile band is a divider with 24 px clear above and below, never behind text; photo captions sit on a solid ink chip; top bar fits one line at 360 and 390 px.
Next, one design at a time, starting with Court Lines: (1) five layouts, not five skins. This needs per-design markup in site/designs/build.mjs, not CSS alone. Not started.

## 2026-12-04 Court Lines layout (design 3) shipped for review
Per-design markup lives in site/designs/layouts.mjs (applied by build.mjs): design 3's hero is the court from above (landscape on desktop, half court on phones), the photo in one service box, the name along the baseline; white ground, court blue lines, orange the only accent; 12-column (6 on phones) line grid; section numbers 01 to 06 in a left rail from 1000 px; the week drawn as the court's boxes; the lab, result and footer are no longer dark bands. Words unchanged (content.json). Designs 1, 2, 4, 5 keep the shared structure until design.c's review of 3 comes back. Desktop notice now shows in full inline from 600 px.

## 2026-12-04 Court Lines review (design.c, v0.1.17), six fixes
1 Week: non-linear time axis (midday heat squeezed to a band), 88 px per hour, to 22:00, session boxes sized from content (min-height 128 px), 16 px text; applies to the live page and all designs. 2 Court-lab labels in court blue at full opacity, opponent legend dot outlined. 3 Hero: name knocks out the centre line; CTAs in the lower-right service box; the empty right-hand strip is the doubles alley and is left as drawn. 4 Phone: meta line full width under the name. 5 Muted text darkened to #2b3f60 (about 10:1). 6 Selected level uses court blue.

## 2026-12-04 Club Poster layout (design 4) shipped for review
Stacked posters: the hero is a blue poster with the name set huge and a tilted, asymmetric photo crop; each section is a full-width block of one flat colour (cream, deep blue, amber, cream, red, blue) with centred display type; the tile band is a divider strip between posters with 24 px clear above and below, never behind text; photo crops are asymmetric; panels keep a white ground and dark ink. Markup in site/designs/layouts.mjs (clubPoster). Also: week axis label nudged 8 px off the header rule (design.c's nit).
Order for the rest: 2 Algarve Light, 1 Matchday, 5 Night Session.

## 2026-12-04 Club Poster review (design.c, v0.1.19), three fixes
Selected level rung is a solid amber panel with ink text; headlines run to 22ch (2 to 3 lines on desktop); lab and day intros centred under the subhead (max 40rem); the level heading spans the full width. Programme colours are shared data colours: axe checks their white text at 4.5:1 and passes in light and dark.

## 2026-12-04 Algarve Light layout (design 2) shipped for review
Editorial: full-height photograph with the name large at bottom left (two lines, serif, italic surname); one centred reading column of 42rem; full-bleed photographs one per row with magazine captions under them; the court lab is a thin-ruled card on cream (no dark band) with ink labels; result card and footer on cream. Wide components (programmes, week, court lab) break out to 68rem. Also, for all pages from 600 px: the top notice is one short line (it now says the Portuguese is unchecked), the full text stays in More on phones and for screen readers; the bar is about 110 px on desktop (was 186).

## 2026-12-04 Algarve Light review (design.c, v0.1.21), fixes
Court-lab drawing now sits on cream with ink labels; only eyebrows and headings are centred (running text, chips and links are left in the 42rem column); hero tagline is 24 px at 1280 over a soft dark scrim at the lower left; the top-bar gap before the family menu is wider; the chooser stays on the second row on desktop (design.c's answer). Photos 3 and 4 do load on scroll at 1280 (checked: all four strip images complete with width).

## 2026-12-04 Matchday layout (design 1) shipped for review
Broadcast: the hero is a navy score bug (name, meta line, tagline) beside a tightly cropped photo, with the two buttons in a yellow lower-third bar (photo first on phones); the court lab is in a black-bezelled TV frame with a red "Live" label (words from content.json: md_live); the week is a fixture list: a card per day, each row time, session, level and places, with tabular figures. Navy and yellow stay with this design. Markup in site/designs/layouts.mjs (matchday); the week rows carry level and places for every design (shown only here and hidden elsewhere).
Remaining: Night Session (5), the admin area, the tour pages, the vault (waiting for Dinis's word in my session).

## 2026-12-04 Matchday review (design.c, v0.1.23), fixes
Hero: the photo fills the right 45% to the full hero height (face in the upper third), the score bug is centred, the yellow lower third runs under both, hero 608 px at 1280; the meta line keeps "EN / PT" together and breaks before "near" on phones (non-breaking spaces in the where key, EN and PT); the fixture list goes to 4 columns from 1200 px.

## 2026-12-04 Night Session layout (design 5) shipped for review
Floodlit: a black hero with one cone of light falling on the name (yellow-lime surname), the photo as a dimmed framed portrait beside it (above the name on phones); every section a card with a soft radial highlight from above; the week a horizontal scroller of day cards (time, session, level and players), snapping on phones, keyboard-scrollable. All five designs now have their own structure; reviews so far: 3, 4, 2 and 1 passed; 5 awaits design.c.

## 2026-12-04 Night Session review (design.c, v0.1.26), fixes
1 The accent on VILARÉU was there but lost: both name lines were the same colour (a base rule `.hero h1 span` out-ranked the designs' own colours) and the tight line-height put the É accent on top of the line above. Now the first line is white and the surname coloured, with line-height 1.04 to 1.1, in Night Session, Matchday and Club Poster; accents checked at 390. 2 Week scroller (Night Session): a 56 px right-edge fade that goes away at the end, and "Earlier days" and "Later days" buttons at the top right (EN and PT labels in content.json) scrolling one card, with focus rings; the buttons are hidden on phones where the cut card is the cue.
All five designs have now passed design.c's review.
