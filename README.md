# ScamSim

ScamSim is a browser-based, interactive cybersecurity story game. Play through simulated scam scenarios, spot warning signs, and practice safer responses in a low-risk environment.

## Features

- 39 interactive stories, including cybersecurity case studies
- Search stories by title, scam type, setting, or keyword
- Inspect clues and choose how to respond
- English and Telugu interface options
- Light and dark themes
- Music, sound-effect, and spoken-dialogue controls
- Local nickname profile, progress tracking, report card, and daily challenge

ScamSim is an educational simulator. It does not contact scammers or perform real transactions.

## Run locally

ScamSim is a static website and does not require a build step or backend.

1. Download or clone this repository.
2. Open the project folder in a terminal.
3. Start a local web server:

   ```powershell
   py -m http.server 8000
   ```

4. Visit [http://localhost:8000](http://localhost:8000).

Alternatively, open `index.html` directly in a modern browser or use the VS Code Live Server extension.

## Live site

The deployed app is available at [https://scamsim-eta.vercel.app](https://scamsim-eta.vercel.app).

## Deploy your own copy

ScamSim is a static website and can be hosted on Vercel or another static web host. For Vercel, import this repository and deploy from the repository root; no build step is required.

## Privacy and saved progress

ScamSim does not have an account system or backend. Your nickname, theme, language, and game progress are saved in your browser's local storage on that device. They are not synced between devices. Avoid entering personal information as your nickname.

## Project structure

```text
.
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── audio.js
    ├── backgrounds.js
    ├── cases.js
    ├── engine.js
    ├── i18n.js
    ├── scenarios-core.js
    └── scenarios-more.js
```
