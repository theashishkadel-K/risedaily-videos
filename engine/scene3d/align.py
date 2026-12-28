# align.py story.json asr_words.json out.json : display words + caption chunks, timed from the recogniser
import json,sys,re,difflib
S=json.load(open(sys.argv[1]));A=json.load(open(sys.argv[2]))
n=lambda x:re.sub(r"[^a-z0-9']","",x.lower())
D=[];C=[]
for p in S['paras']:
    for c in p.get('show',p['text']).split('|'):
        w=c.split();D+=w;C.append(' '.join(w))
a=[n(x[0]) for x in A['words']];d=[n(x) for x in D];T=[None]*len(D)
for m in difflib.SequenceMatcher(None,a,d,autojunk=False).get_matching_blocks():
    for i in range(m.size): T[m.b+i]=A['words'][m.a+i][1]
if T[0] is None:T[0]=0.
i=0;miss=[]
while i<len(T):
    if T[i] is None:
        j=i
        while j<len(T) and T[j] is None:j+=1
        lo=T[i-1];hi=T[j] if j<len(T) else A['dur']-.8
        for k in range(i,j):T[k]=round(lo+(hi-lo)*(k-i+1)/(j-i+1),2);miss.append((D[k],T[k]))
        i=j
    else:i+=1
json.dump({'dur':A['dur'],'words':[[x,t] for x,t in zip(D,T)],'chunks':C},open(sys.argv[3],'w'))
print('dur',A['dur'],'wpm',round(len(D)/A['dur']*60),'interpolated:',miss)
print(' '.join(f'{x}@{t}' for x,t in zip(D,T)))
