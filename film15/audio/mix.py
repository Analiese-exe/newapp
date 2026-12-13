# Music bed + Kokoro narration + whoosh/pop/ding/beep accents, music ducked under the voice, -14 LUFS.
import json, re, subprocess, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, lfilter
H=os.path.dirname(os.path.abspath(__file__)); SR=48000
src=open(os.path.join(H,'..','index.html')).read(); _m=re.search(r'window\.CUES=(\{.*?\});</script>',src,re.S).group(1)
try: C=json.loads(_m)
except Exception: C=json.loads(re.sub(r'(\w+):',r'"\1":',_m))
D=C['duration']; N=int(D*SR); rng=np.random.default_rng(3)
m=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss','6.8','-i',os.path.join(H,'music.mp3'),'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).reshape(-1,2).T[:, :N].copy()
m[:, -int(2.5*SR):]*=np.linspace(1,0,int(2.5*SR)); m[:, :int(.3*SR)]*=np.linspace(0,1,int(.3*SR))
vo=np.zeros(N,np.float32); act=np.zeros(N,np.float32)
for k,at in ([] if C.get('voseg') else C['vo'].items()):
    x,sr=sf.read(os.path.join(H,'vo',k+'.wav'),dtype='float32'); x=np.interp(np.arange(0,len(x),sr/SR),np.arange(len(x)),x).astype(np.float32)
    x/=np.sqrt(np.mean(x**2))/0.1; i=int(at*SR); x=x[:N-i]; vo[i:i+len(x)]+=x; act[i:i+len(x)]=1
if C.get('voseg'):
    x,sr=sf.read(os.path.join(H,'narration.wav'),dtype='float32'); x=x.mean(1) if x.ndim>1 else x; x=np.interp(np.arange(0,len(x),sr/SR),np.arange(len(x)),x).astype(np.float32)
    g=0.1/np.sqrt(np.mean(x[np.abs(x)>0.01]**2)); f=int(.01*SR)
    for a0,a1,at in C['voseg']:
        y=x[int(a0*SR):int(a1*SR)].copy()*g; y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f); i=int(at*SR); y=y[:N-i]; vo[i:i+len(y)]+=y; act[i:i+len(y)]=1
a=np.exp(-2*np.pi*4/SR); duck=1-0.6*np.clip(lfilter([1-a],[1,-a],act),0,1)
fx=np.zeros(N,np.float32)
if C.get('sfxFilm'):
    from scipy.interpolate import PchipInterpolator
    W=np.array(C['warp']); tt=np.linspace(0,D,20000); ff=PchipInterpolator(W[:,0],W[:,1])(tt)
    f2t=lambda v:float(np.interp(v,ff,tt)); C['whoosh']=[f2t(v) for v in C['whoosh']]; C['pop']=[f2t(v) for v in C['pop']]
def bn(n,lo,hi): return sosfilt(butter(2,[lo,hi],btype='band',fs=SR,output='sos'),rng.standard_normal(n)).astype(np.float32)
for t in C['whoosh']:
    n=int(.55*SR); x=bn(n,500,6000)*np.sin(np.linspace(0,np.pi,n))**2; i=int((t-.3)*SR); fx[i:i+n]+=x[:N-i]*.025
for t in C['pop']:
    n=int(.18*SR); tt=np.arange(n)/SR; x=np.sin(2*np.pi*(900+1800*np.exp(-tt*40))*tt)*np.exp(-tt*28); i=int(t*SR); fx[i:i+n]+=x.astype(np.float32)[:N-i]*.12
for t in C.get('ding',[]):
    n=int(1.0*SR); tt=np.arange(n)/SR; x=sum(np.sin(2*np.pi*f*tt)*np.exp(-tt*d)*a for f,d,a in [(1318.5,5,1),(2637,8,.35),(1975.5,6,.5)])
    x[int(.09*SR):]+=(np.sin(2*np.pi*1760*tt)*np.exp(-tt*5))[:n-int(.09*SR)]*.8; i=int(t*SR); fx[i:i+n]+=x.astype(np.float32)[:N-i]*.07
for t in C.get('beep',[]):
    n=int(.22*SR); tt=np.arange(n)/SR; x=np.sin(2*np.pi*2350*tt)*np.minimum(1,tt*400)*np.exp(-tt*16); i=int(t*SR); fx[i:i+n]+=x.astype(np.float32)[:N-i]*.08
fx*=0.15
mix=m*duck*0.3+np.stack([vo,vo])+np.stack([fx,fx])
va=act>0;rm=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);print('dB vo',round(rm(vo[va]),1),'music under vo',round(rm((m[0]*duck*0.3)[va]),1),'music alone',round(rm((m[0]*duck*0.3)[~va]),1),'fx peak',round(20*np.log10(np.abs(fx).max()),1),'vo peak',round(20*np.log10(np.abs(vo).max()),1)); mix/=np.abs(mix).max()/0.8
raw=os.path.join(H,'raw.wav'); sf.write(raw,mix.T,SR)
r=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr; j=json.loads(r[r.rfind('{'):r.rfind('}')+1])
subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",'-ar','48000',os.path.join(H,'mix.wav')],check=True); os.remove(raw)
v=subprocess.run(['ffmpeg','-hide_banner','-i',os.path.join(H,'mix.wav'),'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr; print('LUFS',re.findall(r'I:\s+(-?[\d.]+) LUFS',v)[-1])
