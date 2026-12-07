# C++ for Unreal Engine Academy (Vite + React)

## Setup
1. Install Node.js 18+ and a C++ compiler for real compiling:
   Windows: MSYS2/MinGW g++ (or WSL) · macOS: `xcode-select --install` · Linux: `sudo apt install g++`
2. `npm install`
3. `npm run dev` then open the URL Vite prints (usually http://localhost:5173).
   This starts Vite plus `server.js`, the local compile API (127.0.0.1 only).

Production build: `npm start` (builds, then serves on http://localhost:3000).

## Notes
- Edit or add lessons in `src/lessons.js`. Visual effects live in `src/effects.js`, styles in `src/styles.css`.
- Without the server, Compile & Run falls back to a basic in-browser interpreter (no classes/templates).
- Unreal code (UCLASS, AActor...) is structure-checked only; compile it inside your Unreal project.
- Progress auto-saves in the browser; use "Save progress as ZIP" / "Import progress" to back up.
