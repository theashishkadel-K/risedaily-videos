"""Set the pauses between lines in audio/segments.json: a long beat after the hook, a breath after
every other line, a beat before the closing question."""
import json, os, sys
HOOK, LAST, MID = (float(x) for x in os.environ.get("PACE", "1.1,0.9,0.7").split(","))
p = sys.argv[1] + "/audio/segments.json"
d = json.load(open(p))
segs = d["segments"] if isinstance(d, dict) else d
for i, s in enumerate(segs):
    s["gap_after"] = HOOK if i == 0 else (LAST if i == len(segs) - 2 else MID)
json.dump(d, open(p, "w"), indent=1)
print("gaps:", [s["gap_after"] for s in segs])
