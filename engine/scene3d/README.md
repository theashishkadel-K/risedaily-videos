# 3D story engine + "Story" voice (from 28 Dec 2026)
Worked example: bradbury.js (Day 20). Every video needs its OWN world, figures, colours, HUD and camera moves; reuse lib.js, never a finished scene.

STORY RULE (user feedback 29 Dec, STRONGEST RULE, applies to EVERY video, never ask or be told again): "where are the hooks, emotional story connect... do I have to tell you always". The Day 21-26 first versions were rejected because one narrator listed facts. Every video must be told like the Shackleton series and v51-v56:
- Tell it as SCENES, not a summary: a person wants something, something goes wrong, someone else speaks or acts, it gets worse, then the turn.
- At least two characters on screen, and one to three short SPOKEN LINES in their own voice (`"sid"` per paragraph in voice3.py: narrator 6; men 5, 7, 8; women 1, 4). Quotes must be real and sourced; otherwise the narrator paraphrases. Never invent dialogue.
- Hook = one person in trouble plus an open question, never a trivia line. Good: "The phone rings. It's the job that could save him. But he can't go. He has no shoes." / "His father died this morning. He's 18. And he's going out to bat." Bad: "Guess how much it wins."
- Find the small human DETAIL nobody knows (the wrong alarm, the $1.50 shoes, the broken crayon promise) and build the story on it. Search for it before writing.
- A new question every 8-12 seconds. One silent, close, vulnerable moment. The payoff is a person's kindness or meaning, not the trophy. If the name is a surprise, reveal it late.
- Length: 40-55 s for single stories from 4 Jan 2027 (see AUDIENCE RULES); 150-160 words per minute.
- Series: natural cliffhanger that cuts to black mid-action. No "PART x" labels on screen; part number only in title and caption.
- Worked examples: scripts_v2.py + v51-v56.js (single stories), scripts_series.py + ser.js + v41-v45.js (series). `bash voi.sh NN` = voice, timings, mix. `bash sheet.sh NN` = contact sheet; LOOK at it before the full render.

AUDIENCE RULES (user approved 30 Dec after comparing with similar channels; apply to every video from 4 Jan 2027, together with the STORY RULE; where lengths differ, these win):
1. LENGTH 40-55 s finished, about 100-135 spoken words. Keep the same slow voice; cut words, never speed up. Why: similar Shorts that broke out ran 30-60 s; ours at 75 s held viewers for only 38%. (Shackleton parts keep their own length.)
2. TWO PEOPLE: build the story on the bond between two people (father and son, mother and daughter, rivals, coach and player, friends). Not just "he failed, then he won". The bond is the hook and the payoff.
3. LESS-USED STORIES: before choosing, search YouTube for "<name> animation shorts". Skip the story if 10 or more similar Shorts exist, unless there is a true angle nobody has used. Prefer Nepali and South Asian true stories when well sourced. Calendar topics that fail this test: propose a replacement to the user, do not swap silently.
4. FIRST FRAME: an object or action that explains the trouble with the sound off (like an empty chair with a name card), already moving from frame 0. Never one sad person standing still.
5. PINNED QUESTION: give one short personal question per video, ready to paste as the pinned YouTube comment.
6. LANGUAGE: English only (user, 30 Dec). No Hindi or Nepali versions.

Setup (copy this folder to a working dir such as /home/claude/d3):
- `npm i three@0.170 playwright-core esbuild`; `pip install --break-system-packages sherpa-onnx soundfile scipy numpy`
- into /home/claude/vt download and untar from https://github.com/k2-fsa/sherpa-onnx/releases/download/ :
  `tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2` (voice, MIT) and
  `asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8.tar.bz2` (word timings)
HOOK RULES (user feedback 28 Dec: "I don't see any hook"; these override any weaker hook advice):
- Never open with a statement that is already complete ("He was dead last"). Open with a PROMISE or QUESTION the viewer can only settle by watching: "Watch the guy in last place. In ten seconds, he wins Olympic gold."
- Show the promise: a pointer on the thing to watch and a live countdown or counter that really hits zero on the payoff.
- Two open loops: when the first one closes (about second 10), open the second in the same breath ("But it wasn't just luck.") and close it only in the last 6 seconds with a true twist.
- The whole hook sentence is on screen at frame 0. The ending cuts back to the opening shot so the replay feels continuous.
- The promise must be literally true: check the countdown against the final timings, and never tease something the video doesn't deliver.
ENDING (user feedback 28 Dec): last 6 seconds = the twist, then one short quotable line that turns it into a lesson ("You don't have to be the fastest. Just be the last one standing."), then ask for a share with a specific friend in mind ("Send this to the friend who never quits."). Vary the wording and the final shot per video. Put the either-or question in the caption, not the last line.
EMOTION (user feedback 28 Dec: "I am not able to connect emotionally"). Every video must make the viewer feel something:
- After the hook, stop listing facts and go inside ONE vulnerable moment the person really described (fear, shame, loneliness), told as they felt it.
- Show faces: lib.js figures have face({open,sad,smile,look,tear}) and bare(true) to take the helmet off. Hold a close-up on the face in the hardest moment and in the payoff. Show the person alone and small before showing them win.
- The payoff is what it MEANT to them (their own sourced words, paraphrased), not the trophy.
- Then turn to the viewer once: "So if you feel like ... right now, ...".
- Music: music.py (needs `apt-get install fluidsynth fluid-soundfont-gm`, `pip install mido`): soft piano, strings only rising at the payoff, silence before the turn. Write new chords and cue words per story; duck it under the voice and re-run the speech recogniser on the final mix.
- Slower, softer delivery in the tender lines (speed 0.85-0.88 per paragraph in the script json). Length 40-55 s (AUDIENCE RULES).
Steps:
1. Voice: script like brad.json (1-2 sentences per paragraph, pause 0.3-0.6 s after each). `python3 voice2.py brad.json b6 6 0.92` writes b6.wav and b6_words.json. Speaker 6, speed 0.92. PACE (user feedback 28 Dec: "voice over is too fast"): 150-165 words per minute over the whole file including pauses; compute it and fix the script or speed if it is above 165. Never speed the voice up to hit a length: cut words, up to 55 s at most. Read the printed transcript: it must match the script. Never pitch-shift.
2. Timings: copy b6_words.json to w.json, fix spellings, add "chunks" (caption phrases of 2-5 words, same word count in order; use _ for a space inside one token).
3. Scene: write <name>.js exporting make(W) -> t => draw. Time every hit from W.words. Bundle: `npx esbuild <name>.js --bundle --format=iife --global-name=S --outfile=b.js`
4. Stills: `node r.js w.json s1 0,1,2...` (LOOK at them), then full: `node r.js w.json v.mp4` (about 4 frames/s; set BR to a local Chrome headless shell if the default path is missing).
5. Sound: `python3 amb.py b6.wav a.m4a "0,11.9;19.6,26.7" 9.76,23.5` (quiet crowd bed only; no whoosh/boom), then mux at crf 20.
Figures are abstract and jointed: no real person's likeness, no logos, no flags, nothing gory.

FASTER BATCH (from 28 Dec): kit.js (stage, world, props, crowd, confetti, poses, put, blink) + v21.js..v26.js as worked examples; each still needs its own world.
- `scripts.py` writes sNN.json (paras + music cues). `bash prep.sh NN` = voice, timings, piano score, mix (wNN.json, aNN.m4a). It re-makes the voice every time: always render AFTER the last prep run, and check aNN.m4a exists before rendering, or captions drift.
- `bash bld.sh NN vNN stills 0,2,4...` then LOOK; `bash bld.sh NN vNN full "Day NN Name"`. Captions sit at 63-74% height: keep faces and key props above them, and big numbers clear of heads.
- Backlit faces go black: put the sun or a fill light in front of the figure.
- Never overwrite an approved video, and send every new one for approval.

## TWO-PERSON RULE (user, 30 Dec 2026, upset that it was missing)
A second person who only appears is not a two-person story. In every script:
- BOTH people are in the opening lines and in the first shot or two.
- BOTH speak, each in their own voice, with real sourced words. If only one has a findable quote, choose another story.
- They do something to or for each other, and the other one reacts. The turning point happens between them, not to one of them.
- The closing line is about the two of them ("One girl fell. Two girls finished.").
Before voicing, ask: if I cut the second person, does the story still work? If yes, rewrite it.
Worked examples: scripts_n2.py.
