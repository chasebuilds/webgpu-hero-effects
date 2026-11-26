# WebGPU hero effects

![WebGPU hero effects](docs/preview.png)

**[Open the live demo](https://chasebuilds.github.io/webgpu-hero-effects/)**

Six live backgrounds for the top of a website, written as WebGPU shaders. Drop one behind a headline and it moves, reacts to the mouse or a finger, and falls back to a still picture where WebGPU is missing.

| Effect | Looks like |
|---|---|
| `aurora` | Slow amber and rose bands behind a headline |
| `glass` | Soft blobs that melt together and follow the mouse |
| `embers` | Sparks rising through dark |
| `prism` | A beam split into a rainbow, aimed with the mouse |
| `periwinkle`, `periwinkleNight` | Soft color clouds, the live backdrop on [chasebuilds.github.io](https://chasebuilds.github.io) |

## Use it

```html
<canvas id="hero" style="background:#1b1714"></canvas>
<script type="module">
  import { mountHero } from "https://chasebuilds.github.io/webgpu-hero-effects/hero.js";
  const hero = await mountHero(document.getElementById("hero"), "embers");
  // hero.use("prism") switches effects; hero is null when the browser has no WebGPU
</script>
```

No build step. The canvas keeps its CSS background as the fallback, so always give it one.

## Built to be light

- Draws only while the canvas is on screen and the tab is visible, so scrolling past it on a phone costs nothing.
- Renders at 1x pixel density on touch screens, up to 2x on desktop.
- Pointer and touch both steer the effects.

## Files

- `effects.js`: the six shaders (WGSL) and their names.
- `hero.js`: `mountHero(canvas, name)`, the loader.
- `index.html`: the demo page.
- `node test.mjs`: checks every shader and the pinned dependency; runs on every push.

## Credits

Rendering runs on [vgpu](https://github.com/vercel-labs/vgpu) by Vercel Labs (MIT), loaded from a CDN at a pinned version. The shaders, loader and demo here are Chase Builds' own work.

MIT license. Made by [Chase Builds](https://chasebuilds.github.io).
