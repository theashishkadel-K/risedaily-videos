# soft piano + strings under a story. music.py words.json out.wav ; cues from word times
import mido,json,sys,subprocess
w=json.load(open(sys.argv[1]));W=w['words'];f=lambda n,k=0:[t for a,t in W if a.lower().strip('.,')==n][k]
tY,tN,tB,tW,tT,tS,tE=f('years')-.5,f('then',1)-.2,f('came')-.25,f('when')-.2,f('it')-.1,f('so')-.1,f('send')-.1;end=w['dur']
ev=[]
def note(ch,n,t,d,v): ev.append((t,1,ch,n,v));ev.append((t+d,0,ch,n,0))
def chord(t,d,bass,notes,v=46,arp=.0,st=0):
    note(0,bass,t,d+.6,v-4)
    for i,n in enumerate(notes): note(0,n,t+arp*(i+1),d+.5-arp*i,v-6+2*i)
    if st:
        for n in [bass+12]+notes[:3]: note(1,n,t,d+.25,st)
# low unease under the race
for n in(38,45): note(1,n,0.05,f('gold',1)-.3,34)
D=tN-tY  # ice: sparse, lonely
for i,(b,c) in enumerate([(45,[64,69,72]),(41,[65,69,72]),(38,[62,65,69]),(40,[64,68,71])]): chord(tY+i*D/4,D/4,b,c,40,.32)
D=tB-tN
for i,(b,c) in enumerate([(45,[64,69,76]),(41,[60,65,72])]): chord(tN+i*D/2,D/2,b,c,42,.3,26)
chord(tB,tW-tB,43,[62,67,71],46,.22,34)
D=tT-tW
for i,(b,c) in enumerate([(48,[64,67,72]),(43,[62,67,74])]): chord(tW+i*D/2,D/2,b,c,50,.24,40)
D=tS-tT
for i,(b,c) in enumerate([(45,[64,69,76]),(41,[65,69,77])]): chord(tT+i*D/2,D/2,b,c,62,.14,62)
D=tE-tS
for i,(b,c) in enumerate([(48,[64,67,76]),(43,[62,67,74]),(45,[60,64,72])]): chord(tS+i*D/3,D/3,b,c,54,.2,48)
D=end-tE
chord(tE,D*.42,41,[65,69,72],54,.18,50);chord(tE+D*.42,D*.5,48,[64,67,72,76],52,.16,46)
m=mido.MidiFile(ticks_per_beat=1000);tr=mido.MidiTrack();m.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=1000000))
tr.append(mido.Message('program_change',channel=0,program=0));tr.append(mido.Message('program_change',channel=1,program=48))
for c,(r,v) in {0:(75,100),1:(90,92)}.items(): tr.append(mido.Message('control_change',channel=c,control=91,value=r));tr.append(mido.Message('control_change',channel=c,control=7,value=v))
p=0
for t,on,ch,n,v in sorted(ev): k=round(t*1000);tr.append(mido.Message('note_on' if on else 'note_off',channel=ch,note=n,velocity=max(1,min(110,v)),time=k-p));p=k
m.save('/tmp/m.mid');subprocess.run(['fluidsynth','-ni','-q','-g','0.9','-r','44100','-F','/tmp/mus.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2','/tmp/m.mid'],check=True,stdout=subprocess.DEVNULL)
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/mus.wav','-af',f'highpass=f=45,equalizer=f=2600:t=q:w=1:g=-3,atrim=0:{end},afade=t=out:st={end-1.1}:d=1.1',sys.argv[2]],check=True)
