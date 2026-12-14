# Assemble film15/index.html (D08 workflow): CUES + styles + logo + body
import json,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
D=63.5
cues={'fps':30,'duration':D,'vo':{},'voT':{},
 'whoosh':[4.2,13.3,19.2,26.4,32.6,40.0,50.0,56.5],
 'pop':[27.3,33.6,34.2,34.8,50.45,51.65,52.85,58.4],
 'ding':[34.95,36.2],'beep':[]}
css=open(os.path.join(H,'style.css')).read();logo=open(os.path.join(H,'logo.js')).read()
body=''.join(open(os.path.join(H,f)).read()+'\n' for f in ['h14.js','head.js','d08.js'])
html=f'''<!doctype html>
<html><head><meta charset="utf-8"><title>PineLeap The Whole Workflow</title>
<script>window.CUES={json.dumps(cues)};</script>
<style>{css}</style></head><body><div id="stage"></div>
<script>{logo}
{body}</script></body></html>'''
open(os.path.join(R,'index.html'),'w').write(html);print('built',D)
