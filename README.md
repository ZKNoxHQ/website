# ZKNOX Website

Official website for ZKNOX — Hardware Security & Cryptography.

## Quick Start

The tool engines (ZKNOX Blue, ZKNOX Orange) are git submodules, pinned to an exact commit:

```bash
git clone --recurse-submodules https://github.com/ZKNoxHQ/website.git
cd website
npx serve .
```

Already cloned without submodules: `git submodule update --init`.

To pick up a new engine release:

```bash
git submodule update --remote zknox-blue    # or zknox-orange
git commit -am 'bump zknox-blue'
```

Every tool's **page** lives here at the site root (`official-apps.html`,
`sideloader.html`, `unchained.html`) so it shares `styles.css` and `nav.js`; the
submodules supply only what each page loads — JS bundles, app binaries, images.
All behaviour lives in the engine bundles (for ZKNOX Orange: `FirmwareUpdater`,
`FirmwareUi`); a page only wires buttons to them, so the script of
`official-apps.html` is identical to the one in the ZKNOXblue repo apart from the
bundle path. Serve over HTTP (`npx serve .`), not `file://`, or the root-relative
`/nav.js` and the ES-module imports will fail.

The catalog apps offered by the sideloader (privacy, EC/ML-DSA, 7702 Unchained)
are fetched at runtime from `ZKNoxHQ/ZKNOX-HW-PRIVACY`, `ZKNoxHQ/ecml-signer`
and `ZKNoxHQ/7702_Unchained`, each at a commit pinned in `sideloader.html`.

## Directory Structure

```
website/
│
├── index.html              # Home
├── services.html           # Services: what we do, with the work behind each offer
├── demo.html               # Demo: Ledger official apps, Ledger ZKNOX apps, Rust Railgun wallet, PQ 4337 wallet
├── media.html              # Timeline, newest first: one entry per event, talk videos embedded
├── team.html               # The three of us, one page
├── 404.html                # Not-found page; also redirects the old page addresses
│
├── official-apps.html      # Ledger official apps (engine: ZKNOX Blue) - official app installer
├── sideloader.html         # Ledger ZKNOX apps (engine: ZKNOX Orange) - sideloader
├── unchained.html          # 7702 Unchained - EIP-7702 delegation UI (linked from the Ledger ZKNOX apps catalog)
│
├── styles.css              # Global stylesheet
├── nav.js                  # Shared navigation and footer (all pages)
├── fonts/                  # Self-hosted Archivo + IBM Plex Mono (SIL OFL, see fonts/OFL.txt)
│
├── zknox-mark.svg          # Logo symbol, square, transparent (hero, footer)
├── zknox-mark.png          # Logo symbol on black, 1024x1024 (social previews, avatars)
├── favicon.svg             # Logo symbol on black
├── apple-touch-icon.png    # 180x180
├── zknox-logo.png          # Wordmark + symbol (navigation)
├── photo-*.png             # Team photos
├── partner-*               # Partner logos
├── logos/                  # Event logos for the Media timeline (white, shown on black tiles)
│
├── zknox-blue/             # ZKNOX Blue - engine (submodule ZKNoxHQ/ZKNOXblue)
└── zknox-orange/           # ZKNOX Orange - engine & app catalog (submodule ZKNoxHQ/ZKNOXorange)
```

## Editing content

- **Navigation and footer** are defined once in `nav.js` (`LINKS`, `renderFooter`).
- **Media**: one `<li class="moment">` per event in `media.html`, newest first under its year;
  the month is written only on the first event of that month.
  - A talk is a `<figure class="video">` inside its event, with the YouTube id in `data-yt`.
    The player loads only when someone presses play.
  - Slides: a "Slides" link in the talk's `figcaption`, to the PDF in
    [ZKNoxHQ/Communications](https://github.com/ZKNoxHQ/Communications). A talk without a recording
    goes in the event's `<ul class="talks">` list (title, speaker, slides) instead of a video.
  - Logos: put a white logo in `logos/` and replace the item's `<span class="event-name">…</span>`
    with `<img src="logos/NAME.svg" alt="…">`. A logo with dark artwork (the ETHGlobal city logos)
    goes on a white tile: add `moment-logo-light` to its `.moment-logo`. EthCC and Devconnect
    still show their name as text.
- **Old addresses** (`research.html`, `talks.html`, `team-simon.html`, ...) are sent to
  their new place by the small redirect map in `404.html`.

## Tools

### ZKNOX Blue
Official Ledger application installer using ZKNOX's HSM infrastructure. The page is
`official-apps.html` at the site root; the `zknox-blue/` submodule supplies the JS bundle.
- Install official Ledger apps
- USB or Bluetooth (Nano X / Stax / Flex)
- WebHID / Web Bluetooth (Chrome/Edge)

### ZKNOX Orange
Development sideloader for custom Ledger applications. The page is `sideloader.html`
at the site root; the `zknox-orange/` submodule supplies the JS bundle and the app catalog.
- Push Custom CA
- Load custom .hex applications
- SCP v3 protocol implementation
- Firmware check and update through Ledger's HSM, without Ledger Live; bootloader recovery
- For developers only

## Pages Overview

| Page | Description |
|------|-------------|
| `index.html` | Home: hero, partners |
| `services.html` | Services: signer apps, post-quantum migration, security reviews |
| `demo.html` | Ledger official apps, Ledger ZKNOX apps, Rust Railgun wallet and PQ 4337 wallet |
| `official-apps.html` | Ledger official apps installer (ZKNOX Blue engine, reads `zknox-blue/`) |
| `sideloader.html` | Ledger ZKNOX apps sideloader (ZKNOX Orange engine, reads `zknox-orange/`) |
| `unchained.html` | 7702 Unchained EIP-7702 delegation tool |
| `media.html` | Talks (with embedded videos) and hackathons, newest first |
| `team.html` | Nicolas, Renaud and Simon |

## Tech Stack

- Pure HTML5 & CSS3
- JavaScript (ES Modules) for tools
- Fonts: Archivo (variable) and IBM Plex Mono, self-hosted in `fonts/`
- Responsive design (mobile-first)
- WebHID API for Ledger communication

## Design

- Black band at the top of every page (nav + title), white content below
- Brand violet from the logo: `#730093`, with `#d08cf2` for violet on black
- Archivo, wide and heavy for headings (echoing the wordmark), regular for text
- Hairline-ruled lists rather than cards; one accent colour per tool (blue for Ledger official apps, orange for Ledger ZKNOX apps)

## External Links

- GitHub: https://github.com/ZKNoxHQ
- X/Twitter: https://x.com/zknoxHQ
- Blog: https://zknox.eth.limo
- PQbeat: https://pqbeat.xyz
- Kohaku: https://github.com/ethereum/kohaku

## License

© 2026 ZKNOX. All rights reserved.
