# Blitzmetronom

A visual & audio **flash metronome** for smartphones, tablets, and desktops: flashes the entire screen (or a center pulse) in lockstep with a synthesized click sound — powered purely by the Web Audio clock (`AudioContext.currentTime`) and an inline Web Worker, with zero backend and full offline PWA support.

**Live Demo:**
- **Blitzmetronom:** https://sturmju.github.io/blitzmetronom/
- **Making-of & Chat Log (German):** https://sturmju.github.io/blitzmetronom/entstehung.html

> **Language note:** The app UI and making-of log are in **German**.

## Backstory

Born on July 29, 2026 as the portable, zero-server spin-off of my rehearsal-room DMX stage-light metronome. Instead of requiring a DMX controller and stage lights, anyone in the band can simply open Blitzmetronom on their phone, prop it on a music stand in stage mode, and see & hear the beat — even completely offline.

## Highlights

- **Audio-clock precision:** Look-ahead scheduling on `AudioContext.currentTime` driven by an inline **Web Worker** (prevents browser background timer throttling) — measured at **0.000 ms** audio-clock drift over 6 seconds at 150 BPM.
- **Synchronized visual flash:** Full-screen or center-circle flash tied to the exact same audio clock, with separate colors for downbeat vs. beat, adjustable brightness and flash duration.
- **Flexible tempo & meter:** Slider, ±1 / ±5 buttons, numeric entry, tap tempo, quick presets, 1–12 beats per bar, subdivisions (eighths, triplets, sixteenths), and accented downbeats.
- **Stage-ready:** Fullscreen stage mode with large BPM display, Screen Wake Lock, optional Android vibration, synthesized click/woodblock/beep sounds, keyboard shortcuts (`Space` / arrow keys), and `localStorage` persistence.
- **Offline PWA & zero tracking:** Installable on iOS/Android home screens with no external network requests.

## Running Locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/ in your browser.

## Author & License

- **Author:** Jürgen Sturm — https://jsturm.de/
- **License:** MIT — see [`LICENSE`](LICENSE).
