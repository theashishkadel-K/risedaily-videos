import numpy as np, soundfile as sf, subprocess, json
from kokoro_onnx import Kokoro
k=Kokoro("/home/claude/tts/kokoro-v1.0.onnx","/home/claude/tts/voices-v1.0.bin")
st=.7*k.get_voice_style("am_onyx")+.3*k.get_voice_style("am_fenrir")
FX="highpass=f=45,equalizer=f=110:t=q:w=1:g=4,equalizer=f=350:t=q:w=1.4:g=-2,equalizer=f=3000:t=q:w=1.2:g=2,acompressor=threshold=-20dB:ratio=3:attack=8:release=150:makeup=3,aecho=0.9:0.5:45|90:0.12|0.07,loudnorm=I=-14:TP=-1.5:LRA=8"
import sys
for d,L in json.load(open("days.json")).items():
    if len(sys.argv)>1 and d not in sys.argv[1:]: continue
    o=[];t=0;T=[]
    for s,p in L:
        s=s.replace("|","").replace("“","").replace("”","").replace("1962","nineteen sixty two")
        ph=k.tokenizer.phonemize(s,"en-us").replace("vˈɜːɹæt","vɪɹˈɑːt");a,sr=k.create(ph,voice=st,speed=.97,lang="en-us",is_phonemes=True);a=a.squeeze()
        i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-600):i[-1]+1800]
        T.append([t,t+len(a)/sr]);o+=[a,np.zeros(int(sr*p),np.float32)];t+=len(a)/sr+p
    sf.write(f"n{d}.wav",np.concatenate(o),sr);json.dump({"T":T,"dur":t,"S":[x[0] for x in L]},open(f"t{d}.json","w"));print(d,round(t,2),[round(x[0],1) for x in T])
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"n{d}.wav","-af",FX,"-ar","44100","-b:a","192k",f"n{d}.m4a"],check=True)
