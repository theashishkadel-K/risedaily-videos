import sherpa_onnx,sys,glob,subprocess,numpy as np,re,json,difflib
m=[g for g in glob.glob('/home/claude/vt/*parakeet*/')][0]
r=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=m+'encoder.int8.onnx',decoder=m+'decoder.int8.onnx',joiner=m+'joiner.int8.onnx',tokens=m+'tokens.txt',model_type='nemo_transducer',num_threads=2)
for f in sys.argv[1:]:
    n=(re.search(r'Day (\d+)',f) and str(int(re.search(r'Day (\d+)',f)[1])+30)) or '4'+re.search(r'Part (\d)',f)[1];y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    s=r.create_stream();s.accept_waveform(16000,y);r.decode_stream(s)
    c=lambda x:re.sub(r"[^a-z0-9' ]",'',x.lower()).split()
    a=c(' '.join(w[0] for w in json.load(open(f'/home/claude/d3/w{n}.json'))['words']));b=c(s.result.text)
    print(n,[(a[i:j],b[k:l]) for o,i,j,k,l in difflib.SequenceMatcher(None,a,b).get_opcodes() if o!='equal'])
