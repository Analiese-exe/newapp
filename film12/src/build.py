# Assemble film12/index.html from src (CUES + styles + logo geometry + body)
import json,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
D=43.0
cues={'fps':30,'duration':D,
 'whoosh':[1.2,3.05,10.3,13.5,15.4,20.45,22.8,30.2,33.55,37.9],
 'pop':[.2,.32,.44,2.05,4.42,5.95,6.45,12.45,13.3,16.6,17.0,25.05,31.9,33.15,36.25,38.95,40.75],
 'ding':[31.05],'beep':[11.95]}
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
