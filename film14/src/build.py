# Assemble film14/index.html (D04 voice-over cut): CUES (incl. VO timing) + styles + logo + body
import json,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
D=32.85
tm=json.load(open(os.path.join(R,'audio','timing.json')))
cues={'fps':30,'duration':D,'vo':{k:s for k,_,s,d in tm},'voT':{k:[s,round(s+d,3)] for k,_,s,d in tm},
 'whoosh':[3.05,3.35,7.95,13.726,17.826,21.326,24.2,26.3,28.295],
 'pop':[1.75,1.95,2.15,2.75,3.55,4.05,4.85,5.65,6.55,8.4,9.85,10.8,11.68,12.56,12.98,11.42,12.3,13.18,13.15,13.25,13.62,13.926,15.476,15.796,16.326,18.126,18.426,19.476,20.276,21.676,21.826,21.976,22.526,24.95,25.25,25.55,25.85,27.42,27.5,29.145],
 'voseg':[[0.143, 2.767, 0.39], [3.257, 5.674, 3.873], [5.983, 7.067, 6.361], [7.554, 9.655, 8.293], [9.829, 10.86, 10.39], [10.86, 11.325, 11.414], [11.325, 12.77, 12.102], [13.216, 15.324, 13.79], [15.779, 17.359, 16.09], [17.993, 19.062, 18.024], [19.285, 20.565, 19.362], [21.147, 22.354, 21.525], [22.374, 23.058, 22.831], [23.448, 25.107, 24.307], [25.107, 26.648, 26.252], [27.278, 29.305, 28.446]],
 'ding':[20.396,28.0],'beep':[15.326]}
css=open(os.path.join(H,'style.css')).read();logo=open(os.path.join(H,'logo.js')).read();body=open(os.path.join(H,'body.js')).read()
html=f'''<!doctype html>
<html><head><meta charset="utf-8"><title>PineLeap Share Resources</title>
<script>window.CUES={json.dumps(cues)};</script>
<style>{css}</style></head><body><div id="stage"></div>
<script>{logo}
{body}</script></body></html>'''
open(os.path.join(R,'index.html'),'w').write(html);print('built',D)
