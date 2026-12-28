# score.py story.json words.json out.wav : piano + strings. story["music"]=[[word,k,offset,"Am F C G",vel,strings,arp],...]
import mido,json,sys,subprocess,re
S=json.load(open(sys.argv[1]));w=json.load(open(sys.argv[2]));W=w['words'];end=w['dur']
f=lambda n,k=0:[t for a,t in W if re.sub(r"[^a-z0-9']","",a.lower())==n][k]
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def ch(s):
    m=re.match(r'([A-G])([#b]?)(m?)(7?|sus)(?:/([A-G])([#b]?))?$',s);r=N[m[1]]+{'#':1,'b':-1,'':0}[m[2]];q=[0,3 if m[3] else 4,7]
    if m[4]=='7':q.append(10 if True else 11)
    if m[4]=='sus':q=[0,5,7]
    b=N[m[5]]+{'#':1,'b':-1,'':0}[m[6] or ''] if m[5] else r
    b=36+b%12;b+=0 if b>=40 else 12
    v=sorted({60+(r+x)%12 for x in q});return b,[x if x>=62 else x+12 for x in v]
ev=[]
def note(c,n,t,d,v): ev.append((t,1,c,n,v));ev.append((t+d,0,c,n,0))
M=S['music'];T=[0 if m[0]=='' else max(0,f(m[0],m[1])+m[2]) for m in M]+[end-.2]
for i,m in enumerate(M):
    if not m[3]: continue
    cs=m[3].split();d=(T[i+1]-T[i])/len(cs);v,st,ar=m[4],m[5],m[6]
    for j,c in enumerate(cs):
        t=T[i]+j*d;b,n=ch(c);n=sorted(n)
        if v:
            note(0,b,t,d+.5,v-4)
            for q,x in enumerate(n): note(0,x,t+ar*(q+1),d+.4-ar*q,v-5+2*q)
            if d>2.4 and ar: note(0,n[-1]+(0 if n[-1]>74 else 12),t+ar*(len(n)+2),d-ar*(len(n)+2)+.3,v-9)
        if st:
            for x in [b+12]+n: note(1,x,t,d+.25,st)
m=mido.MidiFile(ticks_per_beat=1000);tr=mido.MidiTrack();m.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=1000000))
for c,p,r,v in((0,0,75,100),(1,48,90,92)):
    tr.append(mido.Message('program_change',channel=c,program=p));tr.append(mido.Message('control_change',channel=c,control=91,value=r));tr.append(mido.Message('control_change',channel=c,control=7,value=v))
p=0
for t,on,c,n,v in sorted(ev):k=round(t*1000);tr.append(mido.Message('note_on' if on else 'note_off',channel=c,note=n,velocity=max(1,min(110,v)),time=k-p));p=k
o=sys.argv[3];m.save(o+'.mid');subprocess.run(['fluidsynth','-ni','-q','-g','0.9','-r','44100','-F',o+'.raw.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',o+'.mid'],check=True,stdout=subprocess.DEVNULL)
subprocess.run(['ffmpeg','-v','error','-y','-i',o+'.raw.wav','-af',f'highpass=f=45,equalizer=f=2600:t=q:w=1:g=-3,atrim=0:{end},afade=t=out:st={end-1.1}:d=1.1',o],check=True)
