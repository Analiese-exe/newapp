# Music bed + whoosh/pop/notification/scan accents, -14 LUFS (no narration).
import json, re, subprocess, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
H=os.path.dirname(os.path.abspath(__file__)); SR=48000
C=json.loads(re.search(r'window\.CUES=(\{.*?\});</script>',open(os.path.join(H,'..','index.html')).read(),re.S).group(1))
D=C['duration']; N=int(D*SR); rng=np.random.default_rng(5)
m=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',os.path.join(H,'..','..','film11','audio','music.mp3'),'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).reshape(-1,2).T[:, :N].copy()
m[:, -int(2.5*SR):]*=np.linspace(1,0,int(2.5*SR)); m[:, :int(.2*SR)]*=np.linspace(0,1,int(.2*SR))
fx=np.zeros(N,np.float32)
def put(t,x,g):
    i=int(t*SR);
    if i<0 or i>=N: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
def bn(n,lo,hi): return sosfilt(butter(2,[lo,hi],btype='band',fs=SR,output='sos'),rng.standard_normal(n)).astype(np.float32)
for t in C['whoosh']:
    n=int(.55*SR); put(t-.3,bn(n,500,6000)*np.sin(np.linspace(0,np.pi,n))**2,.08)
for t in C['pop']:
    n=int(.18*SR); tt=np.arange(n)/SR; put(t,(np.sin(2*np.pi*(900+1800*np.exp(-tt*40))*tt)*np.exp(-tt*28)).astype(np.float32),.13)
for t in C['ding']:
    n=int(1.0*SR); tt=np.arange(n)/SR; x=sum(np.sin(2*np.pi*f*tt)*np.exp(-tt*d)*a for f,d,a in [(1318.5,5,1),(2637,8,.35),(1975.5,6,.5)])
    x[int(.09*SR):]+=(np.sin(2*np.pi*1760*tt)*np.exp(-tt*5))[:n-int(.09*SR)]*.8; put(t,x.astype(np.float32),.09)
for t in C['beep']:
    n=int(.22*SR); tt=np.arange(n)/SR; x=np.sin(2*np.pi*2350*tt)*np.minimum(1,tt*400)*np.exp(-tt*16); put(t,x.astype(np.float32),.1)
mix=m*0.55+np.stack([fx,fx]); mix/=np.abs(mix).max()/0.8
raw=os.path.join(H,'raw.wav'); sf.write(raw,mix.T,SR)
r=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr; j=json.loads(r[r.rfind('{'):r.rfind('}')+1])
subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",'-ar','48000',os.path.join(H,'mix.wav')],check=True); os.remove(raw)
v=subprocess.run(['ffmpeg','-hide_banner','-i',os.path.join(H,'mix.wav'),'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr; print('LUFS',re.findall(r'I:\s+(-?[\d.]+) LUFS',v)[-1])
