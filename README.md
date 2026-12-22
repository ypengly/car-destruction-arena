# Car Destruction Arena (core build)
Three.js demolition derby. No build step; Three.js loads from a pinned CDN.

## Run locally
`npx serve .` then open the printed URL (ES modules need a server, not file://).

## Deploy
Vercel/Netlify: import the repo, framework "Other", no build command, output directory `.`.

## Controls
Desktop: W/S accelerate/reverse, A/D steer, Space handbrake, Shift nitro, E shockwave, Esc pause.
Mobile: on-screen buttons (landscape recommended), multi-touch.

## Included
Classic demolition and Survival (waves), 3 vehicles, 3 upgrades (engine, armor, bumper), coins, shop, LocalStorage save with validation, 4-zone damage, sparks/smoke/explosions, AI types (aggressive, tactical, heavy), boundary and barrel hazards, 3 quality levels.

## Not yet built
Other modes and arenas, boss, audio, garage preview, missions/achievements, daily rewards, Rapier physics (arcade circle physics used instead).
