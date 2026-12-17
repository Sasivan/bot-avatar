# Ecosystem & Integration References

Curated SDKs, open-source avatar projects, animation/hitbox libraries, and tracking/OBS guides for extending `bot-avatar`.

## Gemini & AI Integration

- **Google GenAI JS/TS SDK (`@google/genai`)** — Official SDK for Gemini chat, structured JSON, and function calling — [github.com/googleapis/js-genai](https://github.com/googleapis/js-genai)
- **Live API Web Console** — Official React starter for real-time Gemini voice + tool calling — [github.com/google-gemini/live-api-web-console](https://github.com/google-gemini/live-api-web-console)
- **Gemini Live API Examples** — Ephemeral token auth, raw WebSockets, LiveKit, and Pipecat voice agents — [github.com/google-gemini/gemini-live-api-examples](https://github.com/google-gemini/gemini-live-api-examples)
- **Gemini API Cookbook** — Copy-paste recipes for TTS voices, Nano Banana image generation, and AI Studio applets — [github.com/google-gemini/cookbook](https://github.com/google-gemini/cookbook)
- **Gemini Skills** — Coding agent plugin so AI assistants generate up-to-date `@google/genai` code — [github.com/google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills)
- **Firebase Extensions for Gemini** — Zero-backend chatbots and persistent user/preset storage — [extensions.dev/extensions?q=gemini](https://extensions.dev/extensions?q=gemini)

## Open-Source Web Avatar & PNGTuber Repos

- **VTuber Stage (`livliv-dev`)** — Open-source TypeScript browser stage with real-time voice, face tracking, and OBS output — [github.com/livliv-dev/vtuber-stage](https://github.com/livliv-dev/vtuber-stage)
- **2.5D Character Player (`livliv-dev`)** — Lightweight web 2.5D avatar player with lip-sync and webcam tracking — [github.com/livliv-dev/player](https://github.com/livliv-dev/player)
- **OBS PNGTuber (React)** — Quick 2D avatar directly in OBS Studio written in React — [github.com/dungodoot/obs-pngtuber](https://github.com/dungodoot/obs-pngtuber)
- **PngtubeStudioProject** — Open-source React + TypeScript + Electron studio for PNG avatars — [github.com/PintoDev64/PngtubeStudioProject](https://github.com/PintoDev64/PngtubeStudioProject)
- **Pixi Live2D Display** — Reference for 2D canvas hit-testing, gaze tracking, and expression layering — [github.com/guansss/pixi-live2d-display](https://github.com/guansss/pixi-live2d-display)

## Stage Animation, Hitboxes & Camera

- **Motion (Framer Motion)** — Spring physics for idle breathing loops and 2.5D mouse-tracking parallax — [motion.dev](https://motion.dev/)
- **GSAP** — High-performance timeline animations for complex multi-layer character actions — [gsap.com](https://gsap.com)
- **Konva.js (`react-konva`)** — Interactive HTML5 Canvas hitboxes (headpat, poke, drag) for layered sprites — [github.com/konvajs/konva](https://github.com/konvajs/konva)
- **react-zoom-pan-pinch** — Smooth camera framing presets (Close-up, Bust, Full) with zoom and pan — [github.com/BetterTyped/react-zoom-pan-pinch](https://github.com/BetterTyped/react-zoom-pan-pinch)
- **Mo.js** — Lightweight burst/sparkle/heart micro-effects on hitbox clicks — [mojs.github.io](https://mojs.github.io/)
- **Typed.js** — Typewriter dialogue effect for manga-style floating speech bubbles — [github.com/mattboldt/typed.js](https://github.com/mattboldt/typed.js)
- **tsParticles** — Modular TypeScript particle ecosystem with presets (snow, stars, bubbles, confetti) and Vue/React wrappers — [github.com/tsparticles/tsparticles](https://github.com/tsparticles/tsparticles)
- **canvas-confetti** — High-performance lightweight HTML5 Canvas celebration and burst confetti — [github.com/catdad/canvas-confetti](https://github.com/catdad/canvas-confetti)
- **Anime.js** — Lightweight JavaScript animation engine for timeline choreography, SVG morphing, and staggers — [animejs.com](https://animejs.com/)
- **Sparticles** — Lightweight canvas falling atmospheric particles (snow, leaves, dust) — [github.com/simeydotme/sparticles](https://github.com/simeydotme/sparticles)

## Webcam Face Tracking & OBS

- **MediaPipe Face Landmarker (Web)** — In-browser 478-point face mesh and 52 expression blendshapes via webcam — [developers.google.com/edge/mediapipe/solutions/vision/face_landmarker](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker)
- **MediaPipe Web Samples** — Official TypeScript reference for running Face Landmarker in a Web Worker — [github.com/google-ai-edge/mediapipe-samples-web](https://github.com/google-ai-edge/mediapipe-samples-web)
- **OBS Transparent Overlay Guide** — Setting up alpha-channel transparent browser sources for streaming — [allstreamstools.com/guides/transparent-overlays-in-obs](https://allstreamstools.com/guides/transparent-overlays-in-obs)

## Final 12 Stage Overlays

| # | Overlay | Mood / Vibe | Resource |
| --- | --- | --- | --- |
| 1 | Sakura Petals | Calm, spring, aesthetic | [Sakura Rain Engine](https://github.com/j494zhu/sakura-rain-extension) (Canvas Bezier petals + wind gust noise) |
| 2 | Rain & Lightning | Moody, dramatic, night | [React Rainfall](https://github.com/jason1642/react-rainfall/) (Canvas droplets, splashes, tilt, lightning flashes) |
| 3 | Snowfall | Winter, cozy, soft | `@tsparticles/preset-snow` ([tsparticles/presets](https://github.com/tsparticles/presets)) |
| 4 | Fireflies | Night, forest, mystical | `@tsparticles/preset-firefly` ([tsparticles/presets](https://github.com/tsparticles/presets)) |
| 5 | Rising Embers | Battle, fire, intense | `@tsparticles/preset-fire` ([tsparticles/presets](https://github.com/tsparticles/presets)) |
| 6 | Sparkles / Stars | Happy, magic, cute | `@tsparticles/preset-stars` ([tsparticles/presets](https://github.com/tsparticles/presets)) |
| 7 | Hydro Orbs / Bubbles | Water, ethereal, chill | `@tsparticles/preset-bubbles` ([tsparticles/presets](https://github.com/tsparticles/presets)) |
| 8 | Crow Feathers | Dark, shinobi, gothic | `tsParticles` Custom SVG Shape (`roll`/`wobble` tumble physics) |
| 9 | Mirror Shards | Crystal, shatter, domain | `@tsparticles/preset-triangles` ([tsparticles/presets](https://github.com/tsparticles/presets)) |
| 10 | Anime Speedlines | Action, hype, shock | [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) (Canvas manga focus lines & speedlines) |
| 11 | Magic Aura | Power-up, fantasy, arcane | `tsParticles` Rising Wisps (`mix-blend-mode: screen`) + CSS pulsing radial aura behind avatar |
| 12 | Autumn Leaves | Warm, nostalgic, cozy | [WeatherFx](https://docs.once-ui.com/effects/weatherFx) / [react-snowfall](https://github.com/cahilfoley/react-snowfall) (50/50 split front & back maple leaves) |
