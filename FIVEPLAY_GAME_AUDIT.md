# FivePlay game audit — 2026-12-26

## Working branch
- Branch: `fiveplay-game-audit-and-covers`
- Base: `main`
- The live `main` branch has not been changed.

## Changes made on the working branch
- Added five browser-game cards to the existing `premiumGames` catalogue:
  - Pocket Peak — MIT; browser/WebGL 2; touch joystick and jump controls documented.
  - Cimulity — MIT; browser city builder; touch, drag and pinch zoom documented.
  - Night Run · PixiJS — MIT; browser game; touch controls documented.
  - Fable Cities — MIT source; CC0 assets; desktop recommended; first load about 160 MB.
  - Petalwake — MIT; WebGL 2; desktop browser recommended; first load about 95 MB.
  - Aetherfall — MIT; browser 3D platformer; hosted demo verified; keyboard controls only, so it is listed as PC-first until touch controls are added.
- Added screenshot URLs from each project's own repository for those five cards.
- Added real repository screenshot URLs for existing cards where the upstream project supplies a suitable image: Orbit / 07, 3D City Builder, Turbo Tour, Gökyüzü, Cayley Flight, San Verde, Meridian and Kestrel Head.
- Updated both the library cards and the home-console shelf/featured panel to prefer the screenshot URL, while retaining the existing local cover as fallback.

## Not yet considered ready for integration
- Flight Sim: browser-based source exists, but the project is a Next.js server app; a compatible hosted demo and mobile input still need verification.
- OpenCity: source is a Godot project, not a static browser build.
- HEXGL: browser game and MIT source, but mobile touch controls are not verified.
- Hopper: browser demo and touch support are described, but a clear redistribution license file was not found.
- Neon Racer 3D: MIT source and touch controls are documented; a live hosted demo URL still needs verification.
- Neon Rush 3D: multiple similarly named projects exist; the exact intended source and redistribution license need confirmation.
- Neon Racer 3D: MIT source and mobile touch controls are documented, but a stable hosted demo URL has not been confirmed; keep out of the launch catalogue until that is verified.
- Edelweiss: CC0 source and a hosted demo are documented, but the README records an Android joystick-position issue; do not list as phone-ready until corrected.
- Luanti: official Android builds exist, but it is a native app rather than an embeddable browser game.
- Trigger Rally: browser source exists; current hosted demo and touch controls still need verification.
- Edelweiss: CC0 source and mobile adaptation are documented, but a mobile joystick-position issue is recorded and has not been fixed.
- SuperTuxKart: the browser port is experimental and has a very large first download and memory requirement; mobile performance is unverified.
- Luanti: browser/WebAssembly builds are experimental; a supported, stable mobile demo is not verified.
- Trigger Rally: browser source exists; mobile controls and current demo availability are not verified.
- Rigs of Rods and FlightGear: native simulator projects, not ready to embed as static browser games.
- Solar and Open City Streets: exact source repositories and playable demos have not been verified.

## Validation still required
- The games' live demos must be opened in a real browser and tested in the FivePlay iframe.
- Touch input, fullscreen/landscape behavior, memory use and frame rate must be tested on a phone.
- Screenshot URLs must be visually checked in the deployed page.
- No claim of device testing or full integration is made in this audit.
