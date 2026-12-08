# Assemble film14/index.html (D04 voice-over cut): CUES (incl. VO timing) + styles + logo + body
import json,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
D=33.6
tm=json.load(open(os.path.join(R,'audio','timing.json')))
cues={'fps':30,'duration':D,'vo':{k:s for k,_,s,d in tm},'voT':{k:[s,round(s+d,3)] for k,_,s,d in tm},
 'whoosh':[2.95,3.35,8.45,14.35,18.45,21.95,24.95,29.05],
 'pop':[4.15,4.6,5.0,6.55,7.55,8.9,10.35,11.5,12.47,13.57,12.48,13.43,14.53,13.95,14.3,14.55,16.1,16.42,16.95,18.75,19.05,20.1,20.9,22.3,22.45,22.6,23.15,25.55,26.05,26.5,26.9,27.25,27.95,29.9],
 'ding':[21.02,28.25],'beep':[15.95]}
css=open(os.path.join(H,'style.css')).read();logo=open(os.path.join(H,'logo.js')).read();body=open(os.path.join(H,'body.js')).read()
html=f'''<!doctype html>
<html><head><meta charset="utf-8"><title>PineLeap Share Resources</title>
<script>window.CUES={json.dumps(cues)};</script>
<style>{css}</style></head><body><div id="stage"></div>
<script>{logo}
{body}</script></body></html>'''
open(os.path.join(R,'index.html'),'w').write(html);print('built',D)
