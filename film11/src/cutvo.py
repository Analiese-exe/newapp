import json,numpy as np,soundfile as sf,librosa
x,sr=sf.read('narration.wav')
segs=[(0.01,2.61),(3.17,3.96),(4.73,5.69),(6.19,7.11),(7.46,8.33),(8.98,10.15),(10.84,11.26),(11.56,12.10),(12.51,13.53),(14.27,15.64),(16.18,17.20),(18.04,19.54),(20.25,23.03),(23.60,24.16),(24.74,25.41),(26.01,26.83),(27.32,27.79),(28.64,29.51),(29.82,30.38),(30.72,31.73),(32.51,33.10),(33.72,34.69),(35.09,36.23),(36.74,37.63),(38.33,40.96),(41.53,42.25),(42.69,43.65),(44.00,44.77),(45.45,47.23),(47.60,48.46),(49.43,51.05),(51.80,53.63)]
dtw={'s1':(0,2.69),'s1b':(3.13,4.09),'s2':(4.74,5.7),'s2b':(6.18,8.39),'s3':(9.13,10.31),'s3b':(10.82,11.32),'s3c':(11.56,12.25),'s3d':(12.5,13.59),'s4':(14.24,15.72),'s4b':(16.15,17.26),'s5':(18.04,19.72),'s6':(20.25,23.27),'s7':(23.58,24.24),'s7b':(24.74,25.52),'s7c':(25.93,26.89),'s7d':(27.26,28.0),'s8':(28.62,29.58),'s8b':(29.85,31.82),'s9':(32.49,34.74),'s9b':(35.08,36.35),'s9c':(36.74,37.7),'s10':(38.47,41.09),'s11':(41.51,42.37),'s11b':(42.63,43.75),'s11c':(44.0,44.94),'s12':(45.44,47.33),'s12b':(47.61,48.7),'s13':(49.37,51.34),'s14':(51.78,53.72)}
ch=json.load(open('chunks.json'));t=0.45;out=[];used=set()
for k,txt,gap in ch:
    a,b=dtw[k];mine=[s for s in segs if a-.05<=(s[0]+s[1])/2<=b+.05];used|=set(mine)
    s0,s1=max(0,mine[0][0]-.04),mine[-1][1]+.1
    y=x[int(s0*sr):int(s1*sr)].copy();f=int(.01*sr);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    sf.write(f'vo/{k}.wav',y,sr);d=round(len(y)/sr,3);out.append([k,txt,round(t,3),d]);print(k,len(mine),d,txt);t+=d+gap
print('unused',[s for s in segs if s not in used])
json.dump(out,open('timing.json','w'),indent=0,ensure_ascii=False);print('speech ends',round(t,2))
y,s=librosa.load('music.mp3',sr=22050);tempo,bt=librosa.beat.beat_track(y=y,sr=s);bt=librosa.frames_to_time(bt,sr=s)
json.dump({'tempo':float(np.atleast_1d(tempo)[0]),'beats':[round(float(v),3) for v in bt]},open('beats.json','w'));print('tempo',tempo,len(bt))
