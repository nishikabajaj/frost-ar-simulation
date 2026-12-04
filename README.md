# FROST Reactor Simulation

Static site, no build step. Two modes:

- **Simulation** (default, laptop and iPhone): the 8-step reactor flow loops with a caption and a step progress bar.
- **AR** (iPhone and Android): camera overlay anchored to AR.js markers. The printed reactor remains visible; AR adds only the animated liquid and gas flow.

## Deploy to GitHub Pages

1. Create a GitHub repo and push the contents of this folder to the repo root (`index.html` must be at the top level).
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
3. After about a minute the site is live at `https://<user>.github.io/<repo>/`. Pages serves HTTPS, which iPhone camera access requires.

## Test locally

`python3 -m http.server 8000`, then open `http://localhost:8000`. Simulation works fully. The AR button is disabled on desktop; add `?ar=1` to the URL to test AR with a laptop webcam (localhost counts as secure). Camera on an iPhone needs the deployed HTTPS site.

## Set up AR markers

Print the Hiro and Kanji markers at **4 cm square**, including the black border. `markers/hiro.png` is the Hiro artwork; generate or download the matching standard AR.js Kanji marker for `markers/patt.kanji`. Attach one flat marker near each valve end, facing the same side of the reactor. Keep at least one marker visible while moving between views. Avoid wrapping a marker around the curved printed surface.

Open the deployed HTTPS site, tap **AR → Start camera**, and point at either marker. If the flow overlay is displaced, adjust the corresponding `offsetCm` in `js/ar-config.js`. These values are initial estimates based on the simulation dimensions and valve positions; final alignment depends on the printed marker placement.

AR uses the existing 2D flow animation as a transparent, marker-locked overlay. It deliberately omits the vessel shell, valves, dimensions, and bead artwork so the camera shows the actual printed parts. The overlay is not a full 3D model; marker tracking and viewing angle can affect alignment, especially if a marker is viewed edge-on.

## Files

- `js/sim.js`: the animation. Every frame is a pure function of loop time; AR uses its flow-only rendering option.
- `js/app.js`: UI, mode switch, caption.
- `js/ar.js`, `js/ar-config.js`: AR.
- `vendor/`: A-Frame 1.3.0 and AR.js 3.4.5, hosted locally so the demo doesn't depend on a CDN.

## Adjust timing

`STEPS` at the top of `js/sim.js` holds each step's duration and caption. The valve and flow timings are derived from the step start times (`START`), so edit durations there first.
