# Assemble film13/index.html from src (CUES + styles + logo geometry + body)
import json,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
D=38.6
cues={'fps':30,'duration':D,
 'whoosh':[2.75,7.7,9.65,11.85,13.05,14.5,16.75,18.65,21.1,23.7,25.75,27.2,33.45],
 'pop':[.15,.3,1.6,1.8,1.9,2.0,2.35,3.4,3.65,3.9,5.65,5.9,9.5,10.9,11.7,12.25,12.9,13.4,16.0,16.6,18.75,19.1,20.45,20.95,23.55,24.05,25.6,29.7,34.0],
 'ding':[28.2],'beep':[15.6]}
css=open(os.path.join(H,'style.css')).read()
logo=open(os.path.join(H,'logo.js')).read()
body=open(os.path.join(H,'body.js')).read()
html=f'''<!doctype html>
<html><head><meta charset="utf-8"><title>PineLeap Share Resources</title>
<script>window.CUES={json.dumps(cues)};</script>
<style>{css}</style></head><body><div id="stage"></div>
<script>{logo}
{body}</script></body></html>'''
open(os.path.join(R,'index.html'),'w').write(html);print('built',D)
