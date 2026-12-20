#!/bin/bash
# "Hype 3" finish (user-approved): loud, gritty, punchy. Big low end, grit via exciter + soft-clip saturation,
# crisp top, hard compression, loud master. No pitch shifting.
p=$1
FX="highpass=f=50,equalizer=f=100:t=q:w=1:g=5,equalizer=f=350:t=q:w=1.4:g=-2.5,equalizer=f=2800:t=q:w=1.2:g=3.5,equalizer=f=7000:t=q:w=1:g=2,aexciter=amount=2:drive=7:blend=0:freq=2000,volume=2.2,asoftclip=type=tanh:threshold=0.7:output=0.95,acompressor=threshold=-22dB:ratio=5:attack=3:release=90:makeup=5,loudnorm=I=-12:TP=-1:LRA=6"
ffmpeg -v error -y -i $p/audio/narration.m4a -af "$FX" -c:a aac -b:a 192k $p/audio/narration_fx.m4a && mv $p/audio/narration_fx.m4a $p/audio/narration.m4a && echo "hype fx applied"
