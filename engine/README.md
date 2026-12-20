# RiseDaily reel engine

How each daily video is made (shotcraft × Manim remix, "Hype 3" voice):

1. **Voice — "Hype 3" (approved by the user on 10 Dec 2026; never change it)** (`tts/`): Kokoro TTS, voice blend
   `am_michael:0.5+am_fenrir:0.5`, lang en-us, speed 1.12: high-energy coach, fast and punchy.
   `BREATH=0.2 GAP=0.35 python3 make_takes.py <project> "am_michael:0.5+am_fenrir:0.5" 1.12`, then the
   cinematic-film skill's `split_takes.py`, `PACE=0.5,0.45,0.32 python3 pace.py <project>`,
   `build_narration.py --lead 0.12 --tail 1.6`, then `voice_fx.sh <project>` (loud, gritty, punchy master;
   NO pitch shifting). Scripts should be written to be shouted: short sentences, exclamations on key words.
2. **Diagrams** (`manim/clips.py`): Manim scenes rendered transparent (`manim -t --format webm`), 1080x1080,
   each exactly as long as its shot (read from the project's `audio/timing.json`).
3. **Kinetic type + assembly** (`remotion/`): `kit.tsx` holds the video-shotcraft motion grammar (type entrance,
   marker underline, outline-word-fill, list reveal, word roll) and `ManimLayer`; `DayNR.tsx` files are worked
   examples. `npm install`, put clips in `public/m/`, copy timing to `src/tNN.json`, then
   `npx remotion render src/index.ts DayNR out/DayNR.mp4 --muted` (needs a Chrome; ALWAYS add --concurrency=1: higher concurrency produced blank glitch frames).
4. **Finish**: cinematic-film `burn_captions.py --style highlighter` with the narration, libx264 crf 23.
No whoosh/riser/boom transition sounds.
