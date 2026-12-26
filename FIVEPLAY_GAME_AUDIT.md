# FivePlay game audit — 2026-12-26

## Working branch
- Branch: `fiveplay-game-audit-and-covers`
- Base: `main`
- The live `main` branch has not been changed.

## Added to the existing catalogue on this branch
- Pocket Peak — MIT; browser/WebGL 2; touch joystick and jump controls documented.
- Cimulity — MIT; browser city builder; touch, drag and pinch zoom documented.
- Night Run · PixiJS — browser game; touch controls documented; game-specific license scope should be rechecked before copying assets.
- Fable Cities — MIT code; CC0 assets; desktop recommended; first load about 160 MB.
- Petalwake — MIT; WebGL 2; desktop browser recommended; first load about 95 MB.
- Aetherfall — MIT; hosted browser demo verified; keyboard controls only, so listed as PC-first until touch controls are added.
- Screenshot URLs from upstream repositories are used for the five cards where matching images were identified. Aetherfall currently uses FivePlay's existing local cover fallback.
- Existing catalogue screenshot URLs were added for Orbit / 07, 3D City Builder, Turbo Tour, Gökyüzü, Cayley Flight, San Verde, Meridian and Kestrel Head.
- Library cards, home-console shelf and featured panel prefer screenshot URLs and retain the existing local cover as fallback.

## Candidates still needing checks before being marked ready
- Flight Sim: browser source exists, but it is a Next.js server app; compatible hosted demo and mobile input need verification.
- OpenCity: Godot project, not a static browser build.
- HEXGL: browser game and MIT source; mobile touch controls are not verified.
- Hopper: browser demo and touch support are described, but redistribution licensing is unclear.
- Neon Racer 3D: MIT source and mobile touch controls are documented; a stable hosted demo URL has not been confirmed.
- Neon Rush 3D: multiple similarly named projects exist; exact source and redistribution license need confirmation.
- Edelweiss: CC0 source and hosted demo are documented, but an Android joystick-position issue is recorded and has not been fixed.
- Luanti: official Android builds exist, but it is a native app rather than an embeddable browser game; web builds remain experimental.
- Trigger Rally: browser source exists; current hosted demo and touch controls need verification.
- SuperTuxKart browser port: experimental, with a large initial download and memory requirement; mobile performance is unverified.
- Rigs of Rods and FlightGear: native simulators, not static browser games.
- Solar and Open City Streets: exact source repositories and playable demos have not been verified.

## Validation still required
- Open each hosted demo in a real browser and test it inside the FivePlay iframe.
- Test touch input, fullscreen/landscape behavior, memory use and frame rate on a phone.
- Visually verify screenshot loading in the deployed page.
- No claim of device testing or complete integration is made in this audit.
