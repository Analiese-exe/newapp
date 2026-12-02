import json, sys, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
M=sys.argv[1]
k=Kokoro(M+'/kokoro-v1.0.onnx', M+'/voices-v1.0.bin')
lines=json.load(open('vo_lines.json')); voice=sys.argv[2] if len(sys.argv)>2 else 'bf_emma'
durs={}
for key,txt in lines.items():
    a,sr=k.create(txt, voice=voice, speed=1.06, lang='en-us')
    a=np.asarray(a,dtype=np.float32)
    # trim silence
    thr=0.01; idx=np.nonzero(np.abs(a)>thr)[0]
    a=a[max(0,idx[0]-int(0.02*sr)):idx[-1]+int(0.06*sr)]
    sf.write(f'vo/{key}.wav',a,sr); durs[key]=round(len(a)/sr,3)
json.dump(durs,open('vo_durations.json','w'),indent=1); print(durs, sr)
