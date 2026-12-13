# Assemble film15/index.html (D10 recap): CUES + styles + logo + body
import json,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
D=27.0
cues={'fps':30,'duration':D,'vo':{},'voT':{},
 'whoosh':[3.3,7.2,11.1,15.0,18.9,22.2],
 'pop':[0.3,0.6,0.9,10.2,10.34,10.48,15.95,16.5,17.05,20.0,20.18,20.36,24.1],
 'ding':[17.25,24.2],'beep':[]}
css=open(os.path.join(H,'style.css')).read();logo=open(os.path.join(H,'logo.js')).read()
body=''.join(open(os.path.join(H,f)).read()+'\n' for f in ['h14.js','head.js','d10.js'])
html=f'''<!doctype html>
<html><head><meta charset="utf-8"><title>PineLeap Your Invitation</title>
<script>window.CUES={json.dumps(cues)};</script>
<style>{css}</style></head><body><div id="stage"></div>
<script>{logo}
{body}</script></body></html>'''
open(os.path.join(R,'index.html'),'w').write(html);print('built',D)
