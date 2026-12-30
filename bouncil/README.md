# Bouncil website

The home, support, legal and press pages of the mobile game Bouncil. Plain HTML, CSS and one small script; no build step.
**Keep the folder name and the address `/bouncil/`**: both stores and the game link to them. (Before 2.0.0 it was `/inkbounce/`.)
The rules for the whole repo are in [`../AGENTS.md`](../AGENTS.md).

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: video, how it plays, rooms and bosses, balls, endless and daily tower, download |
| `support.html` | Contact, questions, bug reports. **Support URL** in both stores |
| `privacy.html` | **Privacy policy URL** in both stores and in the game |
| `terms.html` | Terms of service |
| `press.html` | Facts, features, video and clips, clean captures, bosses, icon, logo. Linked from the footer only |
| `play.html` | **The link to share** (`/bouncil/play`): sends a phone to its store. `?platform=ios`, `android` or `none` forces a branch, `?s=tiktok` tags the store link. `noindex` |
| `404.html` | Reached through the root `404.html`. `noindex` |

Nav, footer and head are copied into every page: change one, change all. After a change to the CSS or the script, raise `?v=` on every page.
The questions in `support.html` stand twice, in the visible text and in the `FAQPage` JSON-LD. Change both.

## Publish together with the game

These pages describe Bouncil 2.0.0. They must be online before 2.0.0 is sent to Apple, because the App Store draft links to them. Until it is out, the store buttons lead to the previous game.
The old pages in `../inkbounce/` stay until release day, because the live game and store pages link to them. On release day delete that folder except `app-ads.txt`, without forwards, and take `inkbounce` out of the list in the root `404.html`.
On release day set the release date in `privacy.html` and `terms.html` ("Last updated" and `dateModified`), in the game's `legal_content.json` (two dates) and as `lastmod` in the root `sitemap.xml`.
The same legal facts stand in the game: `Assets/_Game/Resources/Legal/legal_content.json`. Change both together.

## Where the facts come from

The game project is `/Volumes/SSD/Projects/UnityProjects/InkBounce`.

| Fact | Source |
|---|---|
| Rules, towers, bosses, daily tower | `Docs/Climb/LEVELS.md`, `BOSSES.md` |
| Balls, coins, ads for something in return | `Docs/Climb/ECONOMY.md`, `Climb/Meta/OrbCatalog.cs` |
| Names of rooms, bosses, buttons | `Assets/_Game/Climb/Resources/Climb/Loc/en.*.json` |
| 28 languages | the same folder |
| 13 and older, App Store 9+ | `Docs/Climb/AUDIENCE_13_PLUS.md` |
| Lowest iOS and Android version | `ProjectSettings/ProjectSettings.asset` |

Prices in coins, metres and other numbers that may still change are not on the pages.

## Art

Everything is drawn or cut from the game:

```bash
node tools/build-assets.mjs /Volumes/SSD/Projects/UnityProjects/InkBounce /Volumes/SSD/Projects/Videos/Bouncil-raw
```

Add `art` or `video` at the end for only one half. The two ball pictures have the page colour `--paper` behind them.
Fonts: Lilita One and Baloo 2, both under the SIL Open Font License (texts in `assets/fonts/`).
