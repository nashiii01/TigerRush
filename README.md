# MVP RUSH — TIGER RUSH: Operation Safe Passage

> **NO HARM. ALL STRATEGY.**

A browser-based 3D story-driven wildlife rescue strategy game built with **React**, **TypeScript**, **Three.js / React Three Fiber**, **Zustand**, and **Tailwind CSS**.

An escaped tiger named **Raja** has moved beyond the boundary of Chennai Zoo. You cannot control Raja directly — instead, guide him safely across **3 connected mazes**, a **main highway crossing**, and a **wildlife deer reserve** back into the **Sanctuary Rescue Van** within **3:00 minutes**, protecting both Raja and every human and animal along the way.

---

## Features

### Story & Presentation
- **Cinematic 3D Home Screen:** Live 3D jungle scene with Raja in the foreground, the arched Chennai Zoo entrance gate, dynamic sky/weather, fireflies, and animated title.
- **Animated Graphic-Novel Comics:**
  - **Prologue Comic (6 pages)** introducing the escape before gameplay begins.
  - **Victory Ending Comic (4 pages)** and **Failure Ending Comic (2 pages)** with page-turn animations, narration captions, speech bubbles, SFX bursts, keyboard navigation, and `Skip Story`.
- **Illustrated 3-Page How to Play Guide:** Custom 3D-style artwork across 3 pages explaining the journey, limited tool supply, tool mechanics, mini-games, and crowd standoff rules.
- **Live World & Tiger Customization (`SETTINGS`):**
  - **Tiger Appearance:** `Bengal Tiger` (orange & black, amber eyes) or `White Tiger` (white & black, ice-blue eyes).
  - **Time of Day:** `Night` (stars, moon, fireflies), `Evening` (golden sunset), or `Day` (bright sunlight).
  - **Seasons:** `Summer` (sun motes), `Spring` (wildflower carpet & drifting petals), `Autumn` (amber canopies & falling leaves), or `Rainy` (overcast mist, animated raindrops & a 3D rainbow arch).
  - Settings persist in `localStorage`.
- **Procedural Web Audio Engine:** Ambient forest wind, crickets, traffic hum, unique relay/tool cues, page-turn rustle, alert, victory, and failure sounds with Master / Ambient / SFX volume controls and Mute.

### Gameplay & Strategy (`3:00` Max · `1,200 PTS` Budget)
- **Full 5-Stage Playable Arc:**
  1. **Maze 1 (West Forest Buffer):** Dead ends, shouting crowds, and a Water Trough.
  2. **Main Highway Crossing — `15s` `🥩 vs 🍗` Tic-Tac-Toe:** Win **or draw** against the CPU within 15 seconds to halt traffic and cross safely. Losing or timing out ends the mission.
  3. **Maze 2 (Middle Residential Corridor):** Dead ends, shouting crowd, and a second Water Trough.
  4. **Deer Reserve Clearing — `45s` Color Connect-the-Dots Puzzle:** Drag or click step-by-step to connect matching animal pairs (`Deer`, `Rabbit`, `Peacock`, `Songbird`). Completing all 4 pairs awards **`+150 PTS`** and clears the animals safely out of Raja's path.
  5. **Maze 3 (Final Sanctuary Approach) → Rescue Van:** Reach the glowing emerald Sanctuary Van to win.
- **3 Limited Strategic Tools (`3` uses each — no recharge):**
  - **`[1]` / `B` — Barricade (`-60 pts`, 3 max):** Physically blocks dead ends so Raja turns back. Placing it at the first entrance of a dead end earns **`+40` Early Block Bonus**.
  - **`[2]` / `M` — Mist Guide (`-40 pts`, 3 max):** Creates a glowing cool mist trail that attracts and calms Raja down your chosen fork.
  - **`[3]` / `S` — Sound Lure (`-50 pts`, 3 max):** Bird-audio beacon that overrides shouting crowds (**`+80` Crowd Diverted Bonus**) and rescues chased bystanders (**`+50` Save Bonus**).
- **Shouting Crowds, Panic Scattering & Officer Standoff:**
  - Active crowds emit amber shouting waves that naturally draw Raja toward them.
  - If Raja gets too close, the crowd scatters (`-90 pts`, `+18%` stress) and Raja stalks a stranded bystander.
  - Distract him in time with **`[3]` Sound Lure** or **`[2]` Mist Guide** to save the person and continue — otherwise an armed officer intervenes to protect the bystander and the mission ends.
- **Water Troughs / Cool Rest Spots:** Routing Raja past a stone water trough when stress is elevated lowers stress by **`-15%`** and grants **`+35 PTS`**.
- **Operation Report & Local Leaderboard:** Displays Final Score, Time, Stress, Tools Used (`X/3`), Early Blocks, Crowds Diverted/Scattered, Bystanders Saved, Water Stops, Wildlife Rescued, `S/A/B/C/F` rating, coaching feedback, and top 5 runs saved in `localStorage`.

---

## Controls

| Key / Action | Effect |
| :--- | :--- |
| `1` or `B` | Select **Barricade** (`-60 pts`, 3 max), then click a maze path |
| `2` or `M` | Select **Mist Guide** (`-40 pts`, 3 max), then click a maze path |
| `3` or `S` | Select **Sound Lure** (`-50 pts`, 3 max), then click a safe path away from crowds |
| `Z` | Toggle **Map Overview** (zoom out to inspect all 3 mazes) |
| `F` | Toggle camera auto-follow |
| `Drag` / `Scroll` | Orbit, pan, and zoom the 3D camera |
| `Right-click` / `Esc` | Cancel active tool (or pause when no tool is selected) |
| `P` | Pause / Resume |
| `ArrowLeft` / `ArrowRight` / `Enter` | Navigate comic book pages |

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 5, Tailwind CSS
- **3D Rendering:** Three.js, React Three Fiber, Drei
- **State Management:** Zustand
- **Icons:** Lucide React
- **Audio:** Web Audio API (procedural synthesis — no external audio files required)

---

## Project Structure

```text
├── public/
│   └── howto/                    # Illustrated 3D How to Play artwork
├── src/
│   ├── components/
│   │   ├── comic/
│   │   │   ├── ComicArtwork.tsx  # Animated graphic-novel SVG panels
│   │   │   └── ComicViewer.tsx   # Page-turn comic reader
│   │   ├── three/
│   │   │   ├── EnvironmentFX.tsx # Sky, lights, rain, petals, leaves, rainbow (InstancedMesh)
│   │   │   ├── GameWorld.tsx     # 3 mazes, highway, deer reserve, crowds, officer, van
│   │   │   ├── HomeScene.tsx     # Live 3D start screen background
│   │   │   ├── TigerModel.tsx    # Articulated procedural tiger (Bengal & White variants)
│   │   │   └── textures.ts       # Procedural fur, seasonal ground, road, and sign textures
│   │   └── ui/
│   │       ├── ForestConnectPuzzle.tsx # 45s 4×4 Color Connect-the-Dots mini-game
│   │       ├── GameHUD.tsx             # Timer, points, stress, radar, tool pips & banners
│   │       ├── HomeScreen.tsx          # Main menu & best record badge
│   │       ├── MiniMap.tsx             # Live radar showing M1 | ROAD | DEER | VAN
│   │       ├── MissionReport.tsx       # Performance stats, feedback & leaderboard
│   │       ├── Modals.tsx              # 3-page visual How to Play & customization Settings
│   │       └── TicTacToeCrossing.tsx   # 15s 🥩 vs 🍗 Tic-Tac-Toe road crossing mini-game
│   ├── game/
│   │   ├── audio.ts              # Procedural Web Audio synthesizer
│   │   ├── leaderboard.ts        # localStorage top-5 score/time persistence
│   │   ├── store.ts              # Zustand store & real-time simulation loop / Tiger AI
│   │   ├── types.ts              # Shared TypeScript interfaces
│   │   └── worldData.ts          # Maze graph, traffic, trees, tool limits & comic scripts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Run Locally

### Prerequisites
- Node.js `18+` and `npm`

### Commands
```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (default: `http://localhost:5173/`).

### Production Build
```bash
npm run build
npm run preview
```

---

## Deploy on Render (Static Site)

1. Push this repository to GitHub (excluding `node_modules` and `dist` via `.gitignore`).
2. On [render.com](https://render.com), click **New + → Static Site** and connect the repository.
3. Configure:
   - **Branch:** `main`
   - **Root Directory:** *(leave blank)*
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Click **Create Static Site**.

---

## License

Built as a portfolio/prototype rescue-strategy game. Fictional layout — does not represent real-world Chennai Zoo pathways or operations.
