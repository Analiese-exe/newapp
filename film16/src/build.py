# Assemble film15/index.html (D08 workflow): CUES + styles + logo + body
import json,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
D=40.0
cues={'fps':30,'duration':D,'vo':{},'voT':{},
 'whoosh':[3.0,7.0,12.0,16.5,21.0,26.0,32.0,35.5],
 'pop':[4.35,4.57,4.79,8.45,9.2,12.65,12.85,13.05,13.5,17.1,21.75,22.2,22.65,32.1,32.85,33.6,37.1],
 'ding':[8.35,22.8,23.7],'beep':[]}
css=open(os.path.join(H,'style.css')).read();logo=open(os.path.join(H,'logo.js')).read()
body=''.join(open(os.path.join(H,f)).read()+'\n' for f in ['h14.js','head.js','d08.js'])
html=f'''<!doctype html>
<html><head><meta charset="utf-8"><title>PineLeap The Whole Workflow</title>
<script>window.CUES={json.dumps(cues)};</script>
<style>{css}</style></head><body><div id="stage"></div>
<script>{logo}
{body}</script></body></html>'''
open(os.path.join(R,'index.html'),'w').write(html);print('built',D)
