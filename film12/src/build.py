# Assemble film12/index.html from src (CUES + styles + logo geometry + body)
import json,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
D=31.4
cues={'fps':30,'duration':D,
 'whoosh':[0.95,2.45,8.25,10.6,11.9,14.7,17.05,18.1,21.25,23.95,25.7,27.3],
 'pop':[.15,.25,.35,1.65,3.75,4.95,5.45,9.8,10.45,12.8,13.1,16.95,17.95,23.15,23.8,25.6,28.75],
 'ding':[21.9],'beep':[9.4]}
css=open(os.path.join(H,'style.css')).read()
logo=open(os.path.join(H,'logo.js')).read()
body=open(os.path.join(H,'body.js')).read()
html=f'''<!doctype html>
<html><head><meta charset="utf-8"><title>PineLeap QR Exchange Demo</title>
<script>window.CUES={json.dumps(cues)};</script>
<style>{css}</style></head><body><div id="stage"></div>
<script>{logo}
{body}</script></body></html>'''
open(os.path.join(R,'index.html'),'w').write(html);print('built',D)
