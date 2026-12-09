# RiseDaily reel engine

How each daily video is made (shotcraft × Manim remix, Lewis voice):

1. **Voice** (`tts/`): Kokoro TTS, voice blend `bm_lewis:0.7+bm_daniel:0.3`, speed 0.95, lang en-gb.
   `BREATH=0.32 GAP=0.5 python3 make_takes.py <project> "bm_lewis:0.7+bm_daniel:0.3" 0.95`, then the
   cinematic-film skill's `split_takes.py`, `PACE=1.0,0.75,0.55 python3 pace.py <project>`,
   `build_narration.py --lead 0.15 --tail 1.8`, then `voice_fx.sh <project>` (clean EQ, NO pitch shifting —
   the user disliked the wobble it caused).
2. **Diagrams** (`manim/clips.py`): Manim scenes rendered transparent (`manim -t --format webm`), 1080x1080,
   each exactly as long as its shot (read from the project's `audio/timing.json`).
3. **Kinetic type + assembly** (`remotion/`): `kit.tsx` holds the video-shotcraft motion grammar (type entrance,
   marker underline, outline-word-fill, list reveal, word roll) and `ManimLayer`; `DayNR.tsx` files are worked
   examples. `npm install`, put clips in `public/m/`, copy timing to `src/tNN.json`, then
   `npx remotion render src/index.ts DayNR out/DayNR.mp4 --muted` (needs a Chrome; concurrency 2).
4. **Finish**: cinematic-film `burn_captions.py --style highlighter` with the narration, libx264 crf 23.
No whoosh/riser/boom transition sounds.
