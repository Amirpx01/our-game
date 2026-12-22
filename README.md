# MOROCCO 360° — The Journey Through Morocco

A local, third-person 3D exploration adventure for desktop Chrome. Discover six inspired environments, meet guides, visit landmarks, solve a different interactive challenge in each world and restore the Heritage Gateway.

This is an independent game concept. The environments are artistic interpretations, and the future city is speculative. They are not exact reconstructions or maps to scale.

## Run on Windows 11

1. Install **Node.js 22 LTS** from [nodejs.org](https://nodejs.org/) if Node.js and npm are not already installed. VS Code and Chrome are recommended.
2. Extract the ZIP to a folder you can write to, such as `Documents\Morocco360`. Open the `morocco-360-game` folder in VS Code.
3. Choose **Terminal → New Terminal**. The terminal should be in the folder containing `package.json`.
4. Run the following commands, one at a time.

   ```powershell
   npm install
   npm run dev
   ```

5. Open `http://localhost:5173` in Chrome. Vite may show a different local port if 5173 is already in use. Use the address printed in the terminal.
6. Select **Start Journey**. To stop the server, return to the terminal and press `Ctrl+C`.

The initial installation needs internet access to download npm packages. Once installed, the game runs locally without an internet connection. The models, textures, fonts, sound and music are generated or stored locally. No account, hosting or payment is needed.

## Controls

| Input | Action |
| --- | --- |
| W A S D or arrow keys | Move |
| Mouse | Look around after clicking the game view |
| Shift | Run |
| Space | Jump, or skip a scenic reveal |
| E | Interact with a nearby object or person |
| Esc | Release the pointer and pause |
| M | World map |
| Tab | Collection journal |

Starting or resuming requests pointer capture. Click the game view to capture it again. If pointer locking is unavailable, hold the left mouse button and drag to look. Use the mouse wheel to move between close, standard and wide views. The interface buttons also work with the mouse and keyboard.

## Play the journey

Follow the gold objective and the minimap. In each world, speak to the guide, visit both marked landmarks, open the challenge, then collect the restored seal. Follow the path to the northern gateway to travel onward. Small discoveries are optional and increase your score. After six seals, activate the final gateway. The journal shows seals, discoveries, achievements and progress.

Progress and settings are saved in Chrome's local storage. Use the same browser and local address to continue. A different port or browser has a separate save. Starting a new journey asks before replacing an existing save. If browser storage is disabled or cleared, the save cannot be restored.

## Graphics and sound

Open **Settings** from the menu or pause screen. Choose Low, Medium or High, or adjust shadows, texture quality, resolution, ambient particles and anti-aliasing individually. The initial preset is Low on devices reporting limited memory or CPU cores. Low and Medium can temporarily reduce render resolution when the measured frame rate stays below 20 FPS. Changing a setting resets this adjustment. If movement feels slow, select Low. Adjust the master, music and effects sliders or mute all audio. Chrome may require a click before playing sound.

Third-person settings include mouse sensitivity, distance, vertical inversion, smoothing and optional auto-follow. The camera checks the world’s collision footprints and moves inward near obstacles. The player can orbit while standing still. Nearby characters turn toward the player and animate during text dialogue. Speech motion is synthesized from timing and has no recorded voice track.

## Character studio

Open `http://localhost:5173/characters.html` while the development server is running to inspect the eight local characters. Select a movement or expression, drag to orbit, and use the wheel to zoom. The same page is included in the production build.

The game uses distinct male and female characters for visitors, guides, a working craftsperson, a merchant and a city historian. Each has a modeled face, individual hair and clothes, and a 69-bone rig. The facial system combines eye and brow deformation with jaw motion. Walking, running, jumping, idle and greeting clips blend with timed stride, turn, landing, breathing and blinking motion. Guides turn to the player and make small speaking gestures. Characters turn and speak while their dialogue is open. A detailed model stays near the player, with a fully faced lower-detail model loaded at greater distance. Movement animation follows the character's current speed. Clothing details are original interpretations for this fictional setting. The optional studio lets you inspect each profile and move or orbit the camera. See [character asset credits](CHARACTER_ASSETS.md) for sources and limitations.

WebGL support is required. If the canvas fails to start, update Chrome and check that graphics acceleration is available in Chrome's settings. Restart Chrome after changing that setting. Performance depends on the PC and browser.

## Optional production build

```powershell
npm run build
npm run preview
```

Open the local address printed by Vite. The generated `dist` folder contains the production files. The development and preview addresses have separate browser saves if their ports differ.

## Connect the tourism website

To enable the final **EXPLORE MOROCCO 360°** link, create `.env.local` next to `package.json` and add your actual website address.

```text
VITE_PROJECT_URL=https://your-website.example
```

Restart `npm run dev` or rebuild for the value to take effect. Without an address, the link is shown as unavailable. The optional link opens an external website and is not needed for play.

## Project files

- `src/game/` contains the renderer, original procedural environments, character animation, movement, puzzles, sound and save logic.
- `public/characters/` contains the local rigged character models and distance variants.
- `characters.html` and `src/character-preview.js` provide the optional character studio.
- `src/data/` contains the six worlds and cultural field notes.
- `src/ui/` contains the menus, HUD and challenge panels.
- `public/audio/` and `public/fonts/` contain local assets and font licenses.
- `scripts/generate_audio.py` regenerates the original synthesized WAV audio using Python's standard library. Python is optional for playing or building the game.
- `tests/` contains the automated game-logic tests. Run `npm test`.
- `screenshots/` contains views captured from the playable game.
- `SOURCES.md` lists cultural references and asset credits.
- `licenses/` contains the licenses for bundled JavaScript libraries.

The browser version is the deliverable. No standalone Windows executable is included.
