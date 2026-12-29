"""Voice 2 ("Story"): Supertonic 3 (MIT), voice id 6, whole paragraphs read in one breath so the intonation flows.
usage: voice2.py script.json out_prefix [sid] [speed]   script.json = {"paras":[{"text":..,"pause":0.35},...]}"""
import sherpa_onnx,glob,soundfile as sf,sys,json,numpy as np,subprocess,os
H='/home/claude/vt/'
d=H+'sherpa-onnx-supertonic-3-tts-int8-2026-05-11'
src,out=sys.argv[1:3]; sid=int(sys.argv[3]) if len(sys.argv)>3 else 6; sp=float(sys.argv[4]) if len(sys.argv)>4 else 1.08
c=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(supertonic=sherpa_onnx.OfflineTtsSupertonicModelConfig(duration_predictor=d+'/duration_predictor.int8.onnx',text_encoder=d+'/text_encoder.int8.onnx',vector_estimator=d+'/vector_estimator.int8.onnx',vocoder=d+'/vocoder.int8.onnx',tts_json=d+'/tts.json',unicode_indexer=d+'/unicode_indexer.bin',voice_style=d+'/voice.bin'),num_threads=2))
t=sherpa_onnx.OfflineTts(c); parts=[]
for p in json.load(open(src))['paras']:
    g=sherpa_onnx.GenerationConfig();g.sid=p.get('sid',sid);g.num_steps=24;g.speed=p.get('speed',sp);g.extra={'lang':'en'}
    x=t.generate(p['text'],g);a=np.array(x.samples,dtype=np.float32);sr=x.sample_rate
    i=np.where(abs(a)>.012)[0];a=a[max(0,i[0]-int(.03*sr)):i[-1]+int(.12*sr)]
    f=int(.02*sr);a[:f]*=np.linspace(0,1,f);a[-f:]*=np.linspace(1,0,f)
    parts+=[a,np.zeros(int(sr*p.get('pause',.3)),np.float32)]
sf.write(out+'_raw.wav',np.concatenate(parts),sr)
FX="highpass=f=60,equalizer=f=140:t=q:w=1:g=1.5,equalizer=f=3500:t=q:w=1.2:g=1.5,acompressor=threshold=-20dB:ratio=2.2:attack=15:release=180:makeup=2,loudnorm=I=-14:TP=-1.5:LRA=9"
subprocess.run(['ffmpeg','-v','error','-y','-i',out+'_raw.wav','-af',FX,'-ar','44100','-ac','1',out+'.wav'],check=True)
# word timings
import scipy.signal as S
m=H+'sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
r=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=m+'encoder.int8.onnx',decoder=m+'decoder.int8.onnx',joiner=m+'joiner.int8.onnx',tokens=m+'tokens.txt',model_type='nemo_transducer',num_threads=2)
x,sr=sf.read(out+'.wav',dtype='float32');y=S.resample_poly(x,16000,sr).astype(np.float32)
s=r.create_stream();s.accept_waveform(16000,y);r.decode_stream(s);q=s.result
W=[]
for tok,tm in zip(q.tokens,q.timestamps):
    if tok.startswith(' ') or tok.startswith('▁') or not W: W.append([tok.strip(' ▁'),round(tm,2)])
    else: W[-1][0]+=tok
json.dump({'dur':len(x)/sr,'words':W},open(out+'_words.json','w'));print(round(len(x)/sr,2),q.text);print(W)
