# Optimal Health clinic, in miniature (site)

The built viewer for the isometric model of the Optimal Health clinic in Barrie, served by GitHub Pages:

**https://optimal-research-team.github.io/optimal-clinic-iso-site/**

It runs a simulated clinic day in the browser. Rooms light up and their doors close while they are in use, the
sun crosses the floor, and the lamps take over at dusk. Small figures with arms, legs and hair walk the day:
clinicians in green, admin in navy, patients in coral, switched on and off with **People** (top right, or the
P key). Seated ones lean in to type, sit back and look round. Point at one
and a line over its head says who it is and what it is doing: a role and a few plain words, never a name. Two
views: a lit model and a green ink sketch.

**Nothing shown is real clinic data.** The day's bookings are invented and the page says "A simulated day. Not
live clinic data." at all times. The figures stand for nobody: they have no faces and no names, and each is
placed by the invented bookings.

## Options

Add to the address: `?t=16:30` start time, `?speed=4`, `?paused=1`, `?view=model|sketch`, `?quality=low|high`,
`?intro=0` (no arrival animation), `?people=0|1` (the figures off or on), `?embed=1` (a bare band for a web
page; the figures are off there unless asked for).

```html
<iframe src="https://optimal-research-team.github.io/optimal-clinic-iso-site/?embed=1&t=16:20"
        title="The Optimal Health clinic in miniature" loading="lazy"
        style="width:100%;height:min(70vh,640px);border:0"></iframe>
```

## About this repository

This repository holds build output only; do not edit it by hand. The source (plan, Blender scripts, viewer) is
kept in a private repository, and this folder is replaced from it on every release:

```bash
cd web && npm run build && cd .. && tools/publish_site.sh
```

The page carries a `noindex` tag, so search engines are asked not to list it.
