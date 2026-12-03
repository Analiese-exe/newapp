# Male VO, one clip per phrase; phrases butt together with short gaps (no dead air). Writes timings for the film.
import json, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M=sys.argv[1]; voice=sys.argv[2] if len(sys.argv)>2 else 'am_michael'
k=Kokoro(M+'/kokoro-v1.0.onnx', M+'/voices-v1.0.bin')
ch=json.load(open('chunks.json')); t=0.45; out=[]
for key,txt,gap in ch:
    a,sr=k.create(txt.replace('Talk to Sales','Talk-to-Sales'), voice=voice, speed=1.04, lang='en-us'); a=np.asarray(a,dtype=np.float32)
    idx=np.nonzero(np.abs(a)>0.01)[0]; a=a[max(0,idx[0]-int(.02*sr)):idx[-1]+int(.05*sr)]
    sf.write(f'vo/{key}.wav',a,sr); d=round(len(a)/sr,3); out.append([key,txt,round(t,3),d]); t+=d+gap
json.dump(out,open('timing.json','w'),indent=0); print('speech ends',round(t,2))
