# Wave Rider — Website

The marketing and support site for **Wave Rider: Boat Stunt Racing**, a physics boat game for iOS
and Android. Plain static HTML, CSS and JS: no build step at runtime, no dependencies, hosted on
GitHub Pages inside the `smartlifeutils.github.io` repo, next to `../inkbounce`.

It is built to look like the game, not like a web template. Everything on it is the game's own
art, exported from the Unity repo by one script, and every number on it is read from the game's
assets or design docs.

## Pages

| File | URL | Purpose |
|---|---|---|
| `index.html` | `/waverider/` | Home: the boot splash, the trailer, a playable live sea, the screenshot gallery, tricks, a short boat line-up (the full story is on `boats.html`), the seas board, the garage, the Style shop, daily goals and the four-week streak, download |
| `play.html` | `/waverider/play` | **The link to share**: a phone goes straight to its store (Android to Play, iPhone and iPad to the App Store); desktops, Fire tablets and anything unknown see a download card. `?platform=ios\|android\|none` forces a branch for testing. `?s=tiktok` (or `insta`, `youtube`, `reddit`) tags the store link: App Store `pt=128500296&ct=<s>&mt=8`, Play `referrer=utm_source=<s>&utm_medium=social`. Without `s` the links stay plain |
| `boats.html` | `/waverider/boats.html` | Every boat in depth, built around the All Boats Showcase YouTube video: role, where it does best, stock vs upgraded meters |
| `seas.html` | `/waverider/seas.html` | Every sea in depth (water, hazards, view, locals, unlock) and the boat × sea fit table, from the game's `06_WORLD_CATALOG.md` and `07_BOAT_WORLD_MATRIX.md` (launch seas only). Room for a seas video when one exists |
| `garage.html` | `/waverider/garage.html` | The upgrade lanes and a stock vs upgraded table, built around the Garage YouTube video, whose chapters seek the player (`data-seek` in `main.js`) |
| `support.html` | `/waverider/support.html` | **Store-required support URL**: contact, FAQ, bug reports. The FAQ answers what players ask (free? remove ads? offline? iPad? new phone? restore? kids?) and is mirrored word for word in its `FAQPage` JSON-LD |
| `press.html` | `/waverider/press.html` | Press kit for writers and video makers: fact sheet, key features, the trailer (with a download link) and the two YouTube videos, every screenshot with links to the full files, press contact. Linked from every footer. No release date, quotes, awards, ratings or download numbers |
| `privacy.html` | `/waverider/privacy.html` | **Store-required privacy policy** (same text as the in-game one) |
| `terms.html` | `/waverider/terms.html` | Terms of service (same text as the in-game one) |
| `404.html` | direct hits only | GitHub Pages serves the repo-root 404 for unknown paths |

Store submission URLs are the ones in the game repo's `Docs/Release/01_IDENTITY.md`:
`https://smartlifeutils.github.io/waverider/privacy.html`, `…/terms.html`, and the support page.
`app-ads.txt` lives at the repo root, shared by every SmartLife app.

`live/sale.json` is read by the game itself (`SaleService`): it lists the coin-pack sales by `id`,
`theme` (`holiday` or anything else for a plain SALE), `start`/`end` in UTC and `percent`. The
game shows a sale only while the store price really is lower, so change the App Store and Play
prices for the same dates. `{"sales": []}` ends every sale; keep the file, never delete it.

## Local preview

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The only absolute URLs are the `canonical`, `og:url`,
`og:image` and JSON-LD tags in each `<head>`, and `sitemap.xml`.

## Search

- `sitemap.xml` lists the indexable pages (home, boats, seas, garage, support, privacy, terms,
  press) plus the home page's screenshots and the Seas cards. `robots.txt` lives at the repo root (crawlers only read it there) and points to it.
  **Bump `<lastmod>` on a page whenever its content changes**, and add a `<url>` for any new page.
- Internal links to the home page use `./`, never `index.html`, so only one home address exists.
- `index.html` carries JSON-LD: the game (`VideoGame` + `MobileApplication`, free, both store
  links), the publisher (`Organization` `https://smartlifeutils.github.io/#org`, the same `@id`,
  description, country and `sameAs` developer pages as the root homepage's) and the trailer
  (`VideoObject`, its `duration` and `uploadDate` must follow `trailer.mp4`). Every other indexable
  page has a `WebPage` + `BreadcrumbList` pointing back at the game and the site; `support.html`
  adds a `FAQPage` whose questions and answers are its visible FAQ text, word for word (change both
  together). Check them at <https://search.google.com/test/rich-results> after editing.
- Every indexable page has `<meta name="apple-itunes-app" content="app-id=6819839167">`, Safari's
  smart app banner for the App Store listing (it shows nothing while the listing isn't live).
  Not on `play.html` or `404.html`.
- Share images: `og:image` is a JPEG or the YouTube thumbnail on every page, because Facebook,
  LinkedIn and iMessage handle JPEG best. Seas uses `assets/img/shots/seas-1600.jpg` (EXPLORE WILD WATERS),
  a JPEG copy of the store shot (`build-assets.py` doesn't write it, so redo it when the shot changes). Every page also sets
  `og:image:alt`, `og:site_name`, `og:locale` and `twitter:card`.
- The first section's pictures load eagerly; everything below it has `loading="lazy"`.
- `play.html` and `404.html` are `noindex` on purpose.
- Topic pages (`boats.html`, `seas.html`, `garage.html`) each carry one YouTube video, embedded from
  `youtube-nocookie.com`, described by a `VideoObject` (plus `Clip`s for chapters) and by a
  `<video:video>` entry in the sitemap. Their stats repeat the home page's, so change both together.
  A new video gets its own topic page the same way: one video per page, plenty of text around it.
- Google Search Console: meant to be a URL-prefix property for
  `https://smartlifeutils.github.io/waverider/`, but **the verification file is not in the repo**
  (no `google*.html` here or in the git history). Verify it again from Search Console (the HTML
  file into this folder, or a `google-site-verification` meta tag on `index.html`), commit what
  Google issues, and never delete it. Then submit `sitemap.xml` there.

**After changing any CSS or JS, bump `?v=` on its links in every page** (one find-and-replace).
GitHub Pages lets browsers keep assets for 10 minutes, so without a new version a fresh page can
load next to the old stylesheet and show half old, half new.

## What the site shows, and what it doesn't

The site names **only the launch set**. Content that hasn't shipped never appears, so an update can
be announced rather than walked back:

| | Shown |
|---|---|
| Boats | Motor Dinghy (free), Speedboat, Jet Ski, Rescue RIB, Airboat (1.2.0) |
| Seas | Calm Lake, Nile, Loch Ness, Pacific, Caribbean, Bayou (1.2.0) |

No hippo, Nessie or gator on the site (the owner's rule for promo, 2026-12-08): their actor art stays in
`assets/img/actors/` but no page shows it. The live sea's picker still offers only the 1.0 boats and seas;
adding the Airboat and Bayou there needs their `BOATS` / `SEAS` rows in `sea.js` (see below).

Counts are never printed ("4 boats" reads small next to the genre). Each list ends on a locked
**?** card, the same reveal-a-window trick the game's own world carousel uses. If the Caribbean
does not make 1.0, delete its `<article class="tile tile--carib">` and its picker button in `index.html`,
and re-place the remaining tiles in the `.tile--*` grid rules in `style.css` so the board has no empty cell.

### Adding a boat or sea when it ships

1. Add it to `BOATS` / `WORLDS` / `ACTORS` in `tools/build-assets.py` and re-run the script.
2. In `index.html`, add an `<li>` to the `.fleet` line-up in `#boats` (before the **?** item; the
   grid is five across, so widen `.fleet` too) and a row to `boats.html`, or a tile to the `#seas`
   board (copy a neighbour and give it a place in the `.tile--*` grid rules).
3. Add its picker button under the live sea, and a row to `BOATS` or `SEAS` in `assets/js/sea.js`
   (copy a neighbouring row and take its fields from the game's assets, see *The live sea* below).

### Where the numbers come from

| On the page | Source in the game repo |
|---|---|
| Boat unlock order ("2nd unlock"…) and sea prices | `unlockCost` on `BoatDefinition_*.asset` (the garage sorts by it) and on `WorldDefinition_*.asset`. Every sea opens by coins only since 2026-10-08 (D/09 *Unlocks*); the free path is dormant |
| Boat promises | `Docs/Design/04_BOAT_CATALOG.md` |
| Stat pips (1–10): `--v` stock, `--m` fully upgraded | The game's garage meters (`Docs/Design/05_UPGRADES.md` *The garage meters*). Copy them from the log of the EditMode test `BoatStatsTests.MeterTable` — never re-derive them here |
| Sea signatures, stars, actors and their lines | `Docs/Design/06_WORLD_CATALOG.md`, `mutatorLabel` / `mutatorHint` on each world |
| Trick names and payouts | `Docs/Design/01_CORE_LOOP_AND_CONTROLS.md` *Scoring* (only the fixed numbers: +50/s air, +200 flip, +300 the big one) |
| Garage demo | The Rescue RIB as of 1.2.0: ten levels a lane, PlaningWork totals from `05_UPGRADES.md`, cost = 2,050 × 1.48ⁿ + 4,100, rounded per `UpgradeTable.RoundCost`; starts at the UPGRADE YOUR BOAT store shot's levels |
| Missions, streak, ranks | `09_META_AND_ECONOMY.md`, `DailyLoginService.Rewards` (the week-one ladder), `BadgeBook.RankTitles` |

Coin prices for boats and seas are deliberately left off: they are balance numbers that move
with every tuning pass, and six-figure prices next to coin packs read as grind to someone who
hasn't played. The garage demo keeps its costs, since it is showing the upgrade loop itself.

Re-check these against the game before each release; the game wins any disagreement.

## Art: `tools/build-assets.py`

Every file under `assets/img/` (except `badges/`, `shots/seas-1600.jpg` and the 2026-12-08 one-off exports, see *Screenshots*) and
`assets/fonts/` is generated from the Unity repo. Re-run it whenever the game's art changes:

```bash
pip install pillow fonttools brotli
python3 tools/build-assets.py ~/Projects/UnityProjects/WaveRider
```

It exports the splash, icon and an `og:image` crop of the splash; lifts the **WAVE RIDER** title
off the splash's sky into a transparent logo; crops the boats, skipper, actors, UI icons and pedals
to their pixels; copies the world cards, backdrop strips and UI skin plates; draws the three
seamless water tiles that roll under the hero (`surf/*.svg`: the Pacific's water colours, Gerstner
crests, the game's rim and crest lines, foam on the peaks); subsets Lilita One
(the game's font) and Nunito (body text, OFL, found via `$NUNITO_DIR`) to latin woff2; and writes
`assets/js/art.js`, the crop box of each sprite so the live sea can place a cropped hull exactly
where the game places the full PNG.

The official store badges in `assets/img/badges/` are not generated. Apple's has an opaque white
corner, so `.badge img` rounds it.

## The live sea: `assets/js/sea.js`

A small toy, not a port of the game, built from the game's data:

- each sea's palette, swell and backdrop strips come from its `WorldDefinition`, `WaterBiome` and
  `WaveProfile` assets, with the swell scaled to what a mid-run sea looks like;
- each hull is fitted the way `BoatVisual` fits it (PNG width = `hullLength × hullSpriteScale`
  metres; the skipper's canvas = 1.35 m × `captainScale`, centred at the deck line +
  `captainOffset`; drawn over, under or not at all per `captainDraw`);
- the controls and the trick names are D/01's.

It pauses off screen and in a background tab, and with *reduce motion* on it only runs while a
pedal is held. `window.__waveToy.tick(seconds)` steps it by hand for testing (a hidden tab gets
no animation frames).

## Screenshots and trailer

**Screenshots** (2026-12-08): the v2 store set approved on 7 Dec, from the game repo's
`fastlane/metadata/android/en-US/images/phoneScreenshots/01–08.png` (1920×1080, captions in the frame), exported
as 1600 and 480 wide WebP to `assets/img/shots/`: `jump` (JUMP HUGE WAVES), `crash` (FLIP. FLY. CRASH.),
`upgrade` (UPGRADE YOUR BOAT), `boats` (UNLOCK NEW BOATS), `seas` (EXPLORE WILD WATERS, plus `seas-1600.jpg` for
og:image), `physics` (REAL WATER PHYSICS), `style` (CUSTOMIZE YOUR SKIPPER), `anywhere` (PLAY ANYWHERE). They fill
the `#screenshots` gallery and the press kit; URLs carry `?v=20261208`. The two `#tricks` shots
(`jetski-backflip`, `dinghy-capsize`) are the older plain captures and stay. `build-assets.py`'s `SCREENSHOTS`
table still names the old set; the 2026-12-08 export was a one-off Pillow script with the same `fit_width` and
qualities, as were `boats/airboat.webp` and the six world cards (re-exported because 1.2.0 redrew them). Update
the script before its next full run. Captures must show released content only.

**Gameplay loops** (2026-12-09): `assets/video/loop-wipeout`, `loop-style` and `loop-crash` (`.mp4` + poster
`.jpg`) are silent 4 s cuts of Trailer V2 (3.6 s, 10.6 s and 23.0 s in), 960×444 at 30 fps, CRF 27, 250–470 KB
each. `#tricks` plays the wipeout, `#style` the Style swap; the press kit offers all three for download, and the
sitemap lists them. `main.js` plays a `video[data-loop]` only while it is on screen and never under reduced motion
(the poster stays). Cut new ones only from approved, released footage with no hippo, Nessie or gator:

    ffmpeg -ss 10.6 -t 3.6 -i V00v2_trailer_1920x886_60fps.mp4 -an -vf "scale=960:-2,fps=30" -c:v libx264 -preset slow \
      -crf 27 -profile:v high -pix_fmt yuv420p -movflags +faststart loop-style.mp4

**Trailer**: `#trailer` is the first thing under the hero ("This is the game."), ahead of the
live sea ("Now you try") and the gallery ("The real sea is bigger"), because most visitors
decide on the first screen. The hero's TRAILER pill scrolls to it and starts it. `assets/video/trailer.mp4` is Trailer V2 (2026-11-27, 28.5 s,
YouTube https://youtu.be/CUe1tymaIxg), the game repo's
`Docs/Branding/Listing/youtube/V00v2_trailer/V00v2_trailer_1920x886_60fps.mp4` re-encoded for the web (1920×886 at
60 fps, about 16 MB; `.trailer video` has `aspect-ratio: 1920 / 886`):

    ffmpeg -i V00v2_trailer_1920x886_60fps.mp4 -c:v libx264 -preset slow -crf 23 -maxrate 7M -bufsize 14M \
      -profile:v high -level 4.2 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart trailer.mp4

`trailer-poster.jpg` is the frame at 1.0 s (the App Store poster frame: the Jet Ski on the Pacific face under JUMP HUGE WAVES), 1600×738.
`main.js` swaps the poster's play button for native controls on the first click and shows the
end card (store badges, Watch again) when it finishes; with JS off it is a plain `<video>`.

## Design rules (from the game's `UI_DESIGN_SYSTEM.md`)

- **One display face**, Lilita One, always uppercase, white with a heavy ink keyline and a hard
  drop (`.gt`, `.h-display`). Nunito is only for sentences.
- **Panels are the game's card**: `.frame` slices `skin/card.webp` with `border-image`, the same
  9-slice the game uses (slice numbers are `UiSkinMenu.Pieces`' border fractions × sprite size).
- **Plates follow the game's colour rule**: green (`.plate--go`) is the priority action only,
  blue (`aria-pressed="true"` / `.plate--here`) is "you are here", steel is everything else.
- Flat colour blocks joined by wave edges (`.sec::before`). No glows, no gradients on chrome,
  no outline-only icons. Copy follows the store listing's voice: concrete, warm, no em dashes.

The page layout (the 2026-10-26 redesign):

- **The ink keyline belongs to the type.** Panels, pictures and boxes carry no ink outline and no
  hard drop shadow; they are flat fields told apart by colour, with one corner radius (`--radius`,
  28px). The game's own interface pieces (the live sea, the garage lanes, the store card) keep their
  look and are marked `data-ui`.
- **A small set of type sizes**, as tokens: `--fs-display` (section titles), `--fs-title`,
  `--fs-lead`, `--fs-body` and `--fs-small`. Headings
  stay on two lines at every width.
- **Sections vary their layout** (title beside the trailer, the gallery, the trick list beside its
  shots, the seas board), left-aligned on one grid with `--gutter` margins. The one exception is
  the hero, which is the game's boot splash as it was before the redesign.
- **Subpages** open with the same sky intro (`.page-hero`) but their own art: the four boats on
  Boats, the Airboat on Seas, the Rescue RIB on Garage, the skipper on Support and the legal pages, the logo on the press kit.
  Section titles sit left with their sentence beside them (`.head`), videos carry their notes and
  chapters beside them (`.watch`), and the legal pages keep an "On this page" list beside the text
  (`.legal`; each numbered `<h2>` has an `id` of `s` plus its number).
- **Gold pill** (`.kicker`): the "Now you try" badge over the live sea. Keep it rare so it stays loud.
- **Section colour fields** keep white keyline titles readable: dark fields for most sections,
  `--sea` for the download section.
- **Motion**: sections enter once as they scroll in
  (`data-reveal`, in `main.js`), and under *reduce motion* nothing moves.

## Before launch

- [x] **Store links.** The hero and `#download` badges link to the App Store
      (`id6819839167`) and Google Play (`com.smartlife.waverider`); the copy says "Out now", and
      `play.html` is the one link to share. On 2026-10-27 both listing URLs still answered 404 to
      the public, so check them before sharing anything. The site gives no release date until they work.
- [ ] **Leaderboards.** The Captain rank tile mentions leaderboards; `STORE_LISTING.md` says to cut
      them if the Play Games ids are still `REPLACE_ME` at 1.0.
- [ ] **Firebase.** The privacy policy (here and in `legal_content.json`) names Firebase Analytics
      and Crashlytics, which are not installed (`02_MONETIZATION.md`, open decision). Ship it or
      take it out of both copies.
- [ ] **Notification example.** Both copies of the policy say a reminder might be "that your fuel
      is topped off"; the game's reminders are about the daily streak (`09_META_AND_ECONOMY.md`).
- [x] **Trailer**, above.
