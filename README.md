# Gintama Profiles

A static HTML, CSS, and vanilla JavaScript fan site for **Gintama** (created by Hideaki Sorachi). Runs offline with no build step or dependencies.

![gintama2](https://github.com/user-attachments/assets/3b17ca34-09ff-44bb-87cf-808f22746c8a)

## Pages

- **Home (`index.html`)** — Intro hero, featured cast cards linking straight to each character, and a random Kabukicho quote board with copy support.
- **Profiles (`profiles.html`)** — 13 character profiles with dual portraits, quick facts, quotes, trivia, key arcs, voice clips, search, faction filters, favorites, random picker, keyboard/swipe navigation, and URL deep links (`#gintoki`, `?faction=shinsengumi`).
- **About (`about.html`)** — Series overview, Edo factions grid, filterable story arcs timeline, and an 8-question trivia quiz with local best-score tracking.

## Project Structure

```text
├── index.html          # Home page
├── about.html          # About, factions, arcs & quiz
├── profiles.html       # Character profiles carousel
├── home.html           # Redirect to index.html
├── css/
│   ├── base.css        # Variables, reset, typography, animations
│   ├── layout.css      # Header, nav, shared panels, buttons, footer
│   └── pages.css       # Home, Profiles & About styles + responsive rules
├── js/
│   ├── shared.js       # Storage, DOM helper, clipboard, audio cleanup, mobile nav
│   ├── home.js         # Featured cast & quote board
│   ├── profiles.js     # Carousel, filters, search, favorites & deep links
│   └── about.js        # Factions, story arcs & trivia quiz
├── data/
│   ├── characters.js   # 13 character entries
│   ├── lore.js         # Factions, story arcs & quiz questions
│   └── quotes.js       # Curated character quotes
├── assets/             # Favicon
├── images/             # Character portraits & background
└── audio/              # Character voice clips (MP3)
```

## Running Locally

Open `index.html` directly in a browser, or serve the folder locally:

```powershell
python -m http.server 8080
```

## Credits

Unofficial fan project by [rhoii](https://github.com/rhoii). *Gintama* belongs to Hideaki Sorachi, Shueisha, and Bandai Namco Pictures.
