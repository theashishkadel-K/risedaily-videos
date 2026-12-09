#!/bin/bash
# Clean finish, no pitch shifting (the shifter caused a wobble): de-mud, presence, gentle levelling, loudness.
p=$1
FX="highpass=f=75,equalizer=f=280:t=q:w=1.2:g=-2.5,equalizer=f=4200:t=q:w=1.2:g=3,acompressor=threshold=-18dB:ratio=2:attack=15:release=200:makeup=2,loudnorm=I=-15:TP=-1.5:LRA=9"
ffmpeg -v error -y -i $p/audio/narration.m4a -af "$FX" -c:a aac -b:a 192k $p/audio/narration_fx.m4a && mv $p/audio/narration_fx.m4a $p/audio/narration.m4a && echo "clean fx applied"
