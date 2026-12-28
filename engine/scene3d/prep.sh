# prep.sh NN : voice, alignment, music, mix
set -e; n=$1; (cd /home/claude/vt && python3 voice2.py /home/claude/d3/s$n.json v$n 6 0.92 | head -1)
python3 align.py s$n.json /home/claude/vt/v${n}_words.json w$n.json; python3 score.py s$n.json w$n.json m$n.wav
ffmpeg -v error -y -i /home/claude/vt/v$n.wav -i m$n.wav -filter_complex "[0:a]aresample=44100,apad=pad_dur=0.1,asplit=2[v][k];[1:a]aresample=44100,volume=9dB[m];[m][k]sidechaincompress=threshold=0.05:ratio=2.5:attack=60:release=600[d];[v][d]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[o]" -map "[o]" -ar 44100 -c:a aac -b:a 192k a$n.m4a
