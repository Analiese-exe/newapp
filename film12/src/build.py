# Assemble film12/index.html from src (CUES + styles + logo geometry + body)
import json,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
D=40.0
cues={'fps':30,'duration':D,
 'whoosh':[1.2,2.95,10.2,13.2,15.0,18.8,21.75,23.45,27.15,29.6,32.15,34.95],
 'pop':[.2,.32,.44,2.05,4.55,5.95,6.5,12.15,13.0,15.8,16.2,21.6,23.3,32.0,36.45],
 'ding':[29.0],'beep':[11.7]}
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
