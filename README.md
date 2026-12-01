# GINTAMA PROFILES

A pure HTML5, CSS3, and vanilla JavaScript fan site celebrating the hilarious, action-packed universe of **Gintama**, created by Hideaki Sorachi. Built around the original three-page flow (**Home → About → Profiles**), expanded with rich canon content, interactive discovery tools, bespoke Edo-styled SVG character artwork, and three switchable themes—all working **100% offline** with zero build steps or external dependencies.

![gintama2](https://github.com/user-attachments/assets/3b17ca34-09ff-44bb-87cf-808f22746c8a)

---

## Highlights & Features

### Home (`index.html`)
- **Welcome Hero & Series Stats** — Preserves the original welcome experience with direct navigation to Profiles & About plus an at-a-glance Gintama series strip (`2003–2019`, `704` chapters, `367` episodes, `13` character profiles).
- **Featured Characters Quick-Jump** — Preview cards for Yorozuya, the Shinsengumi, and the Jouishishi that deep-link straight to each character on `profiles.html#<id>`.
- **Interactive Yorozuya Quote Board** — 24 curated quotes filterable by **All / Comedy / Serious**, non-repeating quote shuffling, one-click clipboard copy (with offline `file://` fallback), and direct profile links.

### Character Profiles (`profiles.html`)
- **13 Iconic Characters** — Starting with the original Yorozuya trio (**Gintoki Sakata**, **Kagura Yato**, **Shinpachi Shimura**), plus **Sadaharu**, **Toshiro Hijikata**, **Sougo Okita**, **Isao Kondo**, **Kotaro Katsura**, **Shinsuke Takasugi**, **Tatsuma Sakamoto**, **Tae Shimura (Otae)**, **Tsukuyo**, and **Taizo Hasegawa (MADAO)**.
- **Preserved Carousel + Discovery Tools** — Prev/Next buttons, keyboard navigation (`←` / `→`), touch swipe support, instant search, faction filter pills, **Favorites (`★`)** persistence, **Yorozuya Roulette** random picker, Quick-Jump Roster rail, and URL deep-linking (`profiles.html#hijikata`, `profiles.html?faction=shinsengumi`).
- **Tabbed Details & Smart Media** — Overview & Quick Facts + Trivia & Key Arcs tabs, bespoke Edo SVG portrait banners, and Voice Line showcase cards with an optional Web Audio API Edo shamisen chime—automatically upgrading if you add local image/MP3 files.

### About & Interactive Lore (`about.html`)
- **Editorial Fan Guide** — Preserves *About This Website*, *What You'll Find Here*, *A Brief History of Gintama*, and *About the Creator*.
- **Factions of Kabukicho & Edo** — Five faction cards with live profile counts linking straight into filtered `profiles.html?faction=...` views.
- **Major Story Arcs Timeline** — 10 chronological arcs filterable by **All / Serious / Comedy / Hybrid** with clickable character chips.
- **Gintama Trivia Mini-Quiz** — 8 canon questions with instant explanations, best-score tracking, and official Yorozuya rank evaluations.

### Site-Wide Polish
- **3 Persistent Themes** — Switch anytime in the header between **Yorozuya** (default Edo slate-teal), **Kabukicho** (midnight neon), and **Edo Light** (Shinsengumi high-contrast light parchment).
- **Accessible & Responsive** — Mobile drawer navigation, skip-to-content links, ARIA live announcements, `prefers-reduced-motion` support, and clean layouts from `320px` to `1440px+`.

---

## Running Locally

No installation or build tools required:
- **Direct file open:** Double-click `index.html` in your file explorer (works completely offline over `file://`).
- **Local HTTP server (optional):** Run any static server from the project root, e.g.:
  ```powershell
  python -m http.server 8080
  ```
  Then visit `http://localhost:8080`.

---

## Adding Custom Images & Voice Clips (Optional)

Every character already renders a bespoke Edo SVG portrait and a Voice Line showcase card out of the box. If you have your own local artwork or MP3 voice clips, drop them into `images/` and `audio/` using the filenames below and the site will automatically detect and display/play them:

| Character | Optional Portrait Path | Optional Audio Clip Path |
| :--- | :--- | :--- |
| Site Background | `images/house.jpg` | — |
| Gintoki Sakata | `images/gintamaanime2017.jpg` | `audio/scared_gintoki.mp3` |
| Kagura Yato | `images/kagura1.jpg` | `audio/help me.mp3` |
| Shinpachi Shimura | `images/af79f352c02e955ff45e4b90700fb205.jpg` | `audio/shinpachi.mp3` |
| Sadaharu | `images/sadaharu.jpg` | `audio/sadaharu.mp3` |
| Toshiro Hijikata | `images/hijikata.jpg` | `audio/hijikata.mp3` |
| Sougo Okita | `images/okita.jpg` | `audio/okita.mp3` |
| Isao Kondo | `images/kondo.jpg` | `audio/kondo.mp3` |
| Kotaro Katsura | `images/katsura.jpg` | `audio/katsura.mp3` |
| Shinsuke Takasugi | `images/takasugi.jpg` | `audio/takasugi.mp3` |
| Tatsuma Sakamoto | `images/sakamoto.jpg` | `audio/sakamoto.mp3` |
| Tae Shimura (Otae) | `images/otae.jpg` | `audio/otae.mp3` |
| Tsukuyo | `images/tsukuyo.jpg` | `audio/tsukuyo.mp3` |
| Taizo Hasegawa (MADAO) | `images/hasegawa.jpg` | `audio/hasegawa.mp3` |

---

## Credits

Unofficial fan project created for personal enjoyment by [rhoii](https://github.com/rhoii). *Gintama* and all characters belong to Hideaki Sorachi, Shueisha, and Bandai Namco Pictures.
