# Cut the user's narration (narration_v18.wav) into script lines by pauses; writes vo/*.wav and timing.json.
import json,numpy as np,soundfile as sf
x,sr=sf.read('narration_v18.wav');x=x.mean(1) if x.ndim>1 else x
H=int(sr/100);e=np.array([np.sqrt(np.mean(x[i:i+H]**2)) for i in range(0,len(x),H)]);th=300/32768
on=e>th;segs=[];st=None;gap=0
for i,v in enumerate(on):
    if v:
        if st is None:st=i
        gap=0;end=i
    elif st is not None:
        gap+=1
        if gap>30:segs.append([st,end]);st=None
if st is not None:segs.append([st,end])
lo=th/4
for s in segs:
    for _ in range(35):
        if s[0]>0 and e[s[0]-1]>lo:s[0]-=1
    for _ in range(30):
        if s[1]<len(e)-1 and e[s[1]+1]>lo:s[1]+=1
def split(s,a,b):  # split a segment at its quietest 120 ms between a..b seconds
    i0,i1=int(a*100),int(b*100);w=np.convolve(e,np.ones(12)/12,'same');j=i0+int(np.argmin(w[i0:i1]));return [[s[0],j-4],[j+4,s[1]]]
K=['s1','s1b','s2','s2b','s3','s3b','s3c','s3d','s4','s4b','s5','s6','s7','s7b','s7c','s7d','s8','s8b','s8c','s8d','s9','s9b','s9c','s10','s11','s11b','s11c','s12','s13','s14']
assert len(segs)==len(K),len(segs)
S=dict(zip(K,segs));a,b=split(S['s10'],42.0,43.0);S['s10'],S['s10b']=a,b;a,b=split(S['s12'],49.8,51.0);S['s12'],S['s12b']=a,b
ch=json.load(open('chunks.json'));t=0.45;out=[]
GAP={'s8':1.7,'s8c':.6}
for k,txt,gap in ch:
    s0,s1=S[k];y=x[max(0,s0*H-int(.03*sr)):(s1+1)*H+int(.08*sr)].copy();f=int(.01*sr);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    sf.write(f'vo/{k}.wav',y,sr);d=round(len(y)/sr,3);out.append([k,txt,round(t,3),d]);print(f'{k:5} {s0/100:6.2f}-{s1/100:6.2f} {d:5.2f} {txt}');t+=d+GAP.get(k,gap)
json.dump(out,open('timing.json','w'),indent=0,ensure_ascii=False);print('speech ends',round(t,2))
