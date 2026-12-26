# FivePlay game audit — 2026-12-26

## Working branch
- Branch: `fiveplay-game-audit-and-covers`
- Base: `main`
- Live `main` remains unchanged; this is a draft PR.

## Catalogue update
- The existing catalogue now contains 35 entries (including the original FivePlay games).
- Added browser-game candidates with source/demo information where available: Pocket Peak, Cimulity, Night Run · PixiJS, Fable Cities, Petalwake, Aetherfall, Flight Sim, OpenCity, HEXGL, Open City Streets, Hopper, Solar, Neon Racer 3D, Neon Rush 3D, Edelweiss, Turbo Kart Rally, SuperTuxKart Web, Luanti, Trigger Rally, Rigs of Rods and FlightGear.
- Cards with unverified demos, unclear redistribution rights, native-only builds, or missing mobile input are explicitly marked as needing checks. Clicking those cards opens a status page instead of pretending the game launched.
- Aetherfall is listed PC-first because touch controls are not documented.
- Existing cards prefer upstream screenshot URLs where a matching image path was identified; local FivePlay cover art remains as fallback.
- Current screenshot URLs were identified for Orbit / 07, 3D City Builder, Turbo Tour, Gökyüzü, Cayley Flight, San Verde, Meridian, Kestrel Head, Pocket Peak, Cimulity, Night Run · PixiJS, Fable Cities and Petalwake.

## Not ready to launch until verified
- Flight Sim: Next.js server project; hosted demo and mobile input need verification.
- OpenCity: Godot project, not a static browser build.
- HEXGL: browser game and MIT source; mobile touch controls are not verified.
- Open City Streets and Solar: exact project source and playable demo are not confirmed.
- Hopper: touch support is described, but redistribution license is unclear.
- Neon Racer 3D: MIT source and touch controls documented; stable hosted demo URL not confirmed.
- Neon Rush 3D: multiple similarly named projects; exact source and license need confirmation.
- Edelweiss: CC0 source, but Android joystick positioning issue is documented.
- Turbo Kart Rally: MIT source; keyboard/gamepad documented, touch controls not confirmed.
- SuperTuxKart Web: experimental browser port; large download/memory needs make mobile performance uncertain.
- Luanti, Rigs of Rods and FlightGear: native apps/simulators or experimental web builds, not confirmed as embeddable static browser games.
- Trigger Rally: browser source exists; current demo and touch controls need verification.

## Validation still required
- Open every ready-marked demo in a real browser and test it inside the FivePlay iframe.
- Test touch input, fullscreen/landscape, memory use and frame rate on a phone.
- Visually verify screenshot loading.
- No device test or complete live deployment is claimed yet.
- Do not merge until the browser and device tests pass.
