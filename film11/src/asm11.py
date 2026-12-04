import json,sys
S=sys.argv[1];OFF=1.6
tm=json.load(open('audio/timing.json'));bt=json.load(open('audio/beats.json'))['beats']
T={k:(a+OFF,d) for k,_,a,d in tm};end=tm[-1][2]+tm[-1][3]+OFF;dur=round(end+3.6,2)
hb=sorted(bt+[(bt[i]+bt[i+1])/2 for i in range(len(bt)-1)])
snap=lambda t:min(hb,key=lambda h:abs(h-t)) if min(abs(h-t) for h in hb)<.2 else t
wh=[snap(T[k][0]-.3) for k in ['s1b','s2','s3','s4','s5','s6','s8','s9','s9b','s9c','s10','s11','s11b','s11c','s12','s13','s14']]
import re as _re
def wt(k):
    txt=[c for c in tm if c[0]==k][0][1].replace('“','"').replace('”','"');ws=txt.split(' ');at,d=T[k];wg=[len(_re.sub(r"[^\w']",'',w))+2+(3 if _re.search(r'[,.?:]$',w) else 0) for w in ws];tot=sum(wg);acc=0;o=[]
    for w,g in zip(ws,wg): o.append((w,at+d*acc/tot-.04));acc+=g
    return o
def wA(k,f,n=0): return [t for w,t in wt(k) if f.lower() in w.lower()][n]
E=lambda k:T[k][0]+T[k][1]
wh.append(E('s8')+.45);wh.append(T['s8c'][0]-.1);wh.append(T['s8d'][0]-.05)
pp=[wA('s1','sales')+.15,wA('s6','opens')-.15,wA('s7','day')+.05,wA('s7b','time')+.05,E('s7b')+.2,wA('s7d','booked')-.05,wA('s8','meeting')-.05,T['s8c'][0]+1.0,T['s8c'][0]+1.5,T['s8d'][0]-.1,wA('s8d','talking'),wA('s10','link')-.1,wA('s10b','every')-.05,wA('s10b','want')-.2,wA('s12','right')+.1,wA('s12b','live')-.1,E('s14')+.55,E('s2')+.1]
cues={'fps':30,'duration':dur,'bpm':round(json.load(open('audio/beats.json'))['tempo'],2),'off':OFF,'beats':bt,'vo':{k:a+OFF for k,_,a,_ in tm},'ch':tm,'whoosh':[round(x,3) for x in sorted(set(wh))],'pop':[round(x,3) for x in pp]}
head=open(S+'/f6_head.html').read(); lib=open(S+'/f8_lib.js').read(); sc=open(S+'/f11_all.js').read()
extra="Object.assign(SVGI,{mail:'<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"m22 7-10 6L2 7\"/>',calendar:'<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/>',x:'<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>',chevR:'<path d=\"m9 18 6-6-6-6\"/>',clock:'<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>'});\n"
head=head.replace('</style>','.shot{position:absolute;inset:0;overflow:hidden;display:none}\n#cursor{width:52px!important;height:52px!important}\n.mc{position:absolute;border-radius:32px;overflow:hidden;box-shadow:0 40px 110px rgba(0,0,0,.3),inset 0 0 0 1px rgba(255,255,255,.06)}\n</style>',1)
html='<!doctype html>\n<html><head><meta charset="utf-8"><title>PineLeap Talk to Sales Advert</title>\n<script>window.CUES='+json.dumps(cues)+';</script>\n'+head+extra+lib+sc
open('index.html','w').write(html);print('duration',dur)
