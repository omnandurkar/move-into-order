# Move Into Order

**Move Into Order** is a client-side, editorial moving companion. It guides a person from planning, through moving day and arrival, to settling into a new home.

## What is included

The project contains the homepage, move planner, move-day handoff, packing-label studio, arrival sequence, box finder, settling rhythm, home-signals guide, Today Board, and keyboard command navigation. The visual system uses a combination of React, Tailwind CSS, Framer Motion, GSAP, and a lightweight Three.js hero scene.

> **Current product model:** This build is frontend-only. Its interactive states are for demonstration and reset on refresh. Accounts, saved data, reminders, uploads, and shared plans need a backend before real users rely on them.

## Run locally

Install Node.js 20 or later and pnpm, then run the following commands from this project directory:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open the local address shown in the terminal. To create a production build, run:

```bash
pnpm build
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Editorial homepage and moving overview |
| `/planner` | Room-based move planner |
| `/move-day` | Handoff and move-day runbook |
| `/labels` | Interactive packing-label studio |
| `/arrival` | First-night arrival sequence |
| `/find` | Box finder and unpacking state |
| `/settle` | First-week settling rhythm |
| `/signals` | Essential home systems guide |
| `/now` | Daily focus dashboard |

Use `/` or `Cmd/Ctrl + K` to open the in-product route navigator.

## Asset slots

Four optional visual slots are prepared in `client/src/lib/visualAssets.ts`. To use your own assets on Vercel, place the files under `client/public/assets/` and set the corresponding entry in `imageSlots` to a root-relative path such as `/assets/mio-01-hero.webp`.

| Slot | Suggested local file |
| --- | --- |
| `heroBox` | `client/public/assets/mio-01-hero.webp` |
| `roomMap` | `client/public/assets/mio-02-room-map.webp` |
| `completeHome` | `client/public/assets/mio-03-settled-home.webp` |
| `logoMark` | `client/public/assets/mio-04-logo-mark.png` |

See [`image_prompts.md`](./image_prompts.md) for the complete asset brief.

## Deployment

The project includes [`vercel.json`](./vercel.json) so direct navigation to any client route resolves to the application shell on Vercel. See [`DEPLOY_TO_VERCEL.md`](./DEPLOY_TO_VERCEL.md) for a step-by-step local, GitHub, and Vercel handoff.
