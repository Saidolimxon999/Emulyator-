# FivePlay game audit — 2026-12-26

## Branch and deployment
- Branch: `fiveplay-game-audit-and-covers`
- Draft PR: #4
- `main` and the live Pages site have not been changed.

## Catalogue cleanup
- Removed 15 entries that were not ready to launch in FivePlay: native-only projects, unverified demos, unclear redistribution rights, or missing/uncertain browser controls.
- Removed: FlightGear, Rigs of Rods, Trigger Rally, Luanti, SuperTuxKart Web, Turbo Kart Rally, Edelweiss, Neon Rush 3D, Neon Racer 3D, Solar, Hopper, Open City Streets, HEXGL, OpenCity and Flight Sim.
- The branch catalogue now has 20 entries, including the original games and six new browser-game candidates: Pocket Peak, Cimulity, Night Run · PixiJS, Fable Cities, Petalwake and Aetherfall.
- Aetherfall is desktop-first because documented touch controls are absent.
- Screenshot URLs are used where matching upstream images were identified, with local cover fallback.

## Still required before merge
- Test every remaining demo inside the FivePlay iframe; some hosts may block embedding.
- Test touch controls, fullscreen/landscape, screenshots, memory use and frame rate on a phone.
- No real-device test or live deployment is claimed.
- Do not merge until those checks pass.
