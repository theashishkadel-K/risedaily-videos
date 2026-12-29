# splice.py base new cut keepParas : keep base voice up to `cut` seconds, add new last paragraphs from tails.json
import json,sys,subprocess,soundfile as sf,numpy as np
b,n,cut,k=sys.argv[1],sys.argv[2],float(sys.argv[3]),int(sys.argv[4]);V='/home/claude/vt/'
T=json.load(open('tails.json'))[n];json.dump({'paras':T['paras']},open(f'/tmp/t{n}.json','w'))
print(subprocess.run(['python3','voice3.py',f'/tmp/t{n}.json',f't{n}','6','0.92'],cwd=V,capture_output=True,text=True).stdout.split('\n')[0])
a,sr=sf.read(V+f'v{b}.wav');t,_=sf.read(V+f't{n}.wav');a=a[:int(cut*sr)];f=int(.03*sr);a[-f:]*=np.linspace(1,0,f)
sf.write(V+f'v{n}.wav',np.concatenate([a,t]),sr)
w=json.load(open(V+f'v{b}_words.json'))['words'];x=json.load(open(V+f't{n}_words.json'))
json.dump({'dur':(len(a)+len(t))/sr,'words':[q for q in w if q[1]<cut-.05]+[[q[0],round(q[1]+cut,2)] for q in x['words']]},open(V+f'v{n}_words.json','w'))
s=json.load(open(f's{b}.json'));json.dump({'paras':s['paras'][:k]+T['paras'],'music':[m for m in s['music'] if m[0] not in T['drop']]+T['music']},open(f's{n}.json','w'),ensure_ascii=False)
