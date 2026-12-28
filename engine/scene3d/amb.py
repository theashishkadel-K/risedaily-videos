# quiet crowd bed (filtered noise) that swells at given times; amb.py voice.wav out.m4a "t0,t1;..." swell_time
import sys,numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt
v,sr=sf.read(sys.argv[1]);n=len(v);r=np.random.default_rng(3);t=np.arange(n)/sr
a=sosfilt(butter(2,[250,1500],'band',fs=sr,output='sos'),r.standard_normal(n));m=sosfilt(butter(1,3,fs=sr,output='sos'),r.standard_normal(n));a*=1+.5*m/m.std()*.5;a/=np.sqrt((a**2).mean())
g=np.zeros(n)
for s in sys.argv[3].split(';'):
    p,q=map(float,s.split(','));g=np.maximum(g,np.clip((t-p)/.25+ (1 if p==0 else 0),0,1)*np.clip((q-t)/.3,0,1))
for z in map(float,sys.argv[4].split(',')): g*=1+1.6*np.exp(-((t-z-.5)/.9)**2)
sf.write('/tmp/m.wav',v+a*g*10**(-37/20),sr)
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/m.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar','44100','-c:a','aac','-b:a','192k',sys.argv[2]],check=True)
