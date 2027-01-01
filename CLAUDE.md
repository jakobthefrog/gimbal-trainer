# Gimbal Trainer

Offline web app (PWA) that teaches Jakob the Hohem iSteady MT3 Pro with a Canon R5 and 24-105mm f/4.
Runs on a Google Pixel 9a. Live at https://jakobthefrog.github.io/gimbal-trainer/

Read `docs/gimbal-trainer-brief.md` for the full brief and `docs/mt3-pro-facts.md` for checked gimbal facts.

## Rules
- Never invent balance numbers, scale markings or gimbal functions. Every claim has a `status`:
  `confirmed` (with a source), `starting` (a starting point to test) or `unverified`.
- Lessons are short, teach one thing, have one end result, and say when to use it.
- Items marked Required in the brief stay unless Jakob agrees to a change.
- Build in the order of section 12 of the brief.
- Jakob approved the card format of the "Push in" lesson on 2026-12-31. Every lesson uses it: result card, three
  picture cards for when to use it, mode card and action tiles, R5 tiles, step cards, mistake cards, practice card.
- Jakob shoots 25 fps, has the standard MT3 Pro (not the Kit), and works under both 50 Hz and 60 Hz lights.
- Never put Jakob's location, travel plans or other personal details in this repository.
- Bundle no YouTube videos. Every clip needs a redistributable licence and a line in `media/CREDITS.md`.
- This repository is public. `reference/` (Jakob's photos, the manual) is ignored by git and exists only on the Mac.

## Code
- `src/content/`: all lesson text. A new lesson is a file in `lessons/` plus one line in `lessons/index.ts`.
- `src/components/art/`: the pictures. `covers.tsx` has one lit scene per chapter (240 x 300), showing its effect. Keep what matters between y 50 and 250, because cards crop it. `paints.tsx` holds the shared gradients. Yellow always means movement. A new chapter needs a cover, and `scenery.tsx`
  holds the skies, places and people, `figure.tsx` the person walking with the gimbal. Section C's pictures are in
  `shots.tsx` (ids `s/...`), section D's in `skills.tsx` (ids `k/...`). Section A's setup pictures
  are detailed (320 x 220, ids `d/...`): `mt3.tsx` draws the gimbal from the side, behind and above plus the close-ups, `detail.tsx` holds the
  pictures. Yellow there also marks the part to touch. `basics.tsx` keeps the small icons.
  Section B's pictures are in `modes.tsx` (ids `m/...`, same canvas): `View` shows what the camera films.
- `src/components/GimbalDemo.tsx`: the hands-on axis and balance demos. They teach direction only, never numbers.
- `src/components/ShotAnimation.tsx`: one moving demo per shot (camera view, side, above). The field card shows the same one. A new shot needs an entry.
- `src/content/modes.ts`: which axes follow in each mode. `src/components/ModeDemo.tsx` is the try-it demo built on it.
- Look: cream paper, near-black ink, one amber accent (`--accent` for fills, `--amber` for text), Playfair Display headings, Inter for the rest.
  Colours are variables at the top of `src/styles.css`, with a dark set. Yellow stays inside pictures. Amber is for labels, pills and badges.
- Home is titled sections of picture cards, three per row on the phone. Shots has two per row. Jakob likes card layouts.
- `src/screens/`: the four tabs. `src/lib/db.ts`: on-device storage (IndexedDB). Bump the version to change stores.
- Axis readings are stored as text, because units are not confirmed.
- `npm run dev`, `npm test`, `npm run build`. Pushing to `main` tests and publishes the app.

## Working from phone and Mac
GitHub holds the shared copy. Run `git pull` before starting on the Mac. Phone sessions work on a branch: merging it
into `main` publishes the change, and the app then offers the update.
