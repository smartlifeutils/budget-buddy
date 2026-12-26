# Wood You Stack website

The marketing, support and legal pages of the mobile game Wood You Stack, live at
<https://smartlifeutils.github.io/woodyoustack/>. Plain HTML, CSS and one small script; no build step.
The rules for the whole repo are in [`../AGENTS.md`](../AGENTS.md).

**The game is not released yet.** The pages say "coming to the App Store and Google Play" and
carry no store link, badge, date or price.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: how it plays, trailer and snow, customers, homes, modes, ads and money |
| `support.html` | Contact and FAQ. **Support URL** in both stores |
| `privacy.html` | **Privacy policy URL** in both stores and in the game |
| `terms.html` | Terms of use, linked from the game |
| `press.html` | Fact sheet, logo, icon, screenshots. Linked from the footer only |
| `play.html` | Share link `/woodyoustack/play`. Sends a phone to its store once the addresses are set. `noindex` |
| `404.html` | Reached through the root `404.html`. `noindex` |

Nav, footer and head are copied into every page: change one, change all. After a change to the CSS or
the script, raise `?v=` on every page.

## Launch day

1. `play.html`: fill in `APP_STORE` and `PLAY_STORE` at the top of the script. If only one store is
   live, fill in that one; the page then shows only that button. Test with `?platform=ios`,
   `?platform=android` and `?platform=none`. While both are empty the page shows "coming soon".
2. `index.html`: replace "Coming to the App Store and Google Play" (hero, closing section) with store
   badges. The other sites have the badge files: `../waverider/assets/img/badges/`.
3. `index.html` JSON-LD: remove `creativeWorkStatus`, add `offers` (price 0), `downloadUrl` and
   `sameAs` with the store links. Adjust the meta description.
4. Every page except `play.html`: add `<meta name="apple-itunes-app" content="app-id=…" />`.
5. `support.html`: the answers "When does Wood You Stack come out?" and "Is Wood You Stack free?", in
   the visible text **and** in the `FAQPage` JSON-LD.
6. `press.html`: the sentence "The game is in development", and State and Price in the facts.
7. Root files: `index.html` (entry with store links, intro, `ItemList`), `404.html`, `llms.txt`,
   `README.md`, `AGENTS.md`, and `lastmod` in `sitemap.xml`.
8. `python3 tools/check-site.py`.

`privacy.html` and `terms.html`: set "Last updated" and `dateModified` when their text changes. Check
the privacy policy against the release build before the first submission.

## Where the facts come from

The game project is `/Volumes/SSD/Projects/UnityProjects/WoodYouStack`.

| Fact | Source |
|---|---|
| Rules, woods, tools, modes, customers | `Docs/Design/`, `Docs/Release/store/en.json` |
| Names of buttons and settings, what customers say | `Assets/_Game/Resources/Localization/en.json` |
| Lowest iOS and Android version | `ProjectSettings/ProjectSettings.asset` |
| 28 languages | the files in `Assets/_Game/Resources/Localization/` |
| What data leaves the device | the ads, consent, analytics, crash and store code in `Assets/_Game/Scripts/` |

Numbers that are still being tuned (levels at which things open, coins, time limits, how often ads
come) are deliberately not on the pages.

If the game adds a service that sends data, change `privacy.html` first.

## Art

Everything is exported from the game, with Node and an installed Chrome:

```bash
node tools/build-assets.mjs /Volumes/SSD/Projects/UnityProjects/WoodYouStack <screenshots folder>
```

`tools/build-assets.html` says which file goes where and at what size. Without a screenshots folder,
the existing screenshots stay.

Put together from the game's own pieces, so not something the game shows in this form: the log heap in
the hero and in `og-image.jpg`, the loaded trailer (`art/trailer.webp`), and the wide scenes, whose
edges are mirrored to fill a desktop screen.

**Fonts:** `wys-display` (the game's version of Lilita One) and Baloo 2, both under the SIL Open Font
License, whose texts are beside them. `tools/build-fonts.py` makes them from the game's font files
and keeps only Latin letters. It needs `fonttools`.

### Screenshots

Six pictures from the running game, taken 26 December 2026, 1440x2560, English, no captions, named
`1.png` to `6.png`: 1 a log over its gap, 2 a round log, 3 the trailer ride, 4 snowstorm, 5 home,
6 Relax. They become `shots/` (pages) and `press/` (downloads). To replace them, export again with a new
folder and check the `alt` texts in `index.html` and `press.html`, which name levels.

### The app icon may still change

It is only in these files, all made by the export from `ArtSource/icon/stack/icon.png`:
`assets/img/brand/icon-32`, `-48`, `-180`, `-192`, `-512.png` and `icon-96.webp`. They are used in the
head and nav of every page, on `press.html`, and by the root `index.html` and `404.html`. After a new
icon: export again, and check the icon's `alt` text on `press.html`.

## Look

Painted wood from the game: cream carved letters, thick gold frames with an orange-brown edge, forest,
lake and mountains, on a plain cream page. No sparkles, blur, glow, glass, pastel gradients or fire.

Tapping a log in the hero makes it rock. It is decoration: the page is complete without the script,
and nothing moves when the visitor prefers reduced motion.
