"""Per-line Kokoro voice with natural pauses: each sentence is spoken separately and joined with a
short breath, so the read never sounds rushed. Usage: make_takes.py <project> <voice> <speed>"""
import json, os, re, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

proj, voice, speed = sys.argv[1], sys.argv[2], float(sys.argv[3])
k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
lang = "en-us" if voice.startswith("a") else "en-gb"
if "+" in voice or ":" in voice:   # blend, e.g. am_onyx:0.6+am_fenrir:0.4
    parts_ = [p.split(":") for p in voice.split("+")]
    voice = sum(float(w) * k.get_voice_style(n) for n, w in parts_)
d = json.load(open(f"{proj}/script.json"))
os.makedirs(f"{proj}/audio/takes", exist_ok=True)
BREATH = float(os.environ.get("BREATH", 0.38))     # pause between sentences inside a line
GAP = float(os.environ.get("GAP", 0.6))         # silence between lines inside a take (cut point sits in it)
cuts = {}


def say(text):
    parts = [p.strip() for p in re.split(r"(?<=[.?!:;])\s+", text) if p.strip()]
    out, sr = [], 24000
    for i, p in enumerate(parts):
        a, sr = k.create(p, voice=voice, speed=speed, lang=lang)
        if i:
            out.append(np.zeros(int(sr * BREATH), dtype=a.dtype))
        out.append(a)
    return np.concatenate(out), sr


for t in d["takes"]:
    parts, pos = [], 0.3
    for i, l in enumerate(t["lines"]):
        a, sr = say(l["spoken"])
        if i:
            cuts[str(l["id"])] = round(pos - 0.15, 3)
        parts += [a, np.zeros(int(sr * GAP), dtype=a.dtype)]
        pos += len(a) / sr + GAP
    sil = np.zeros(int(sr * 0.3), dtype=parts[0].dtype)
    sf.write(f"{proj}/audio/takes/{t['take']}.wav", np.concatenate([sil] + parts), sr)
    print(t["take"], "ok")
json.dump({"cut_before": cuts}, open(f"{proj}/audio/overrides.json", "w"), indent=1)
