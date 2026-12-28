# 3D story engine + "Story" voice (from 28 Dec 2026)
Worked example: bradbury.js (Day 20). Every video needs its OWN world, figures, colours, HUD and camera moves; reuse lib.js, never a finished scene.

Setup (copy this folder to a working dir such as /home/claude/d3):
- `npm i three@0.170 playwright-core esbuild`; `pip install --break-system-packages sherpa-onnx soundfile scipy numpy`
- into /home/claude/vt download and untar from https://github.com/k2-fsa/sherpa-onnx/releases/download/ :
  `tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2` (voice, MIT) and
  `asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8.tar.bz2` (word timings)
Steps:
1. Voice: script like brad.json (2-3 natural sentences per paragraph). `python3 voice2.py brad.json b6 6 1.08` writes b6.wav and b6_words.json. Speaker 6, speed 1.08. Read the printed transcript: it must match the script. Never pitch-shift.
2. Timings: copy b6_words.json to w.json, fix spellings, add "chunks" (caption phrases of 2-5 words, same word count in order; use _ for a space inside one token).
3. Scene: write <name>.js exporting make(W) -> t => draw. Time every hit from W.words. Bundle: `npx esbuild <name>.js --bundle --format=iife --global-name=S --outfile=b.js`
4. Stills: `node r.js w.json s1 0,1,2...` (LOOK at them), then full: `node r.js w.json v.mp4` (about 4 frames/s; set BR to a local Chrome headless shell if the default path is missing).
5. Sound: `python3 amb.py b6.wav a.m4a "0,11.9;19.6,26.7" 9.76,23.5` (quiet crowd bed only; no whoosh/boom), then mux at crf 20.
Figures are abstract and jointed: no real person's likeness, no logos, no flags, nothing gory.
