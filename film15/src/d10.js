// ================= D10 · Your invitation: recap montage of the week, thank you, invitation =================
IC.help='<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5v.01"/>';
IC.back='<path d="m15 18-6-6 6-6"/>';IC.bub='<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>';
const AVU=n=>`assets/av/${n}.jpg`;
const TR=(k,d=.5)=>({k,d});
const FT=[3.3,7.2,11.1,15.0,18.9];               // feature scene starts (and the thank-you)
const CARD='left:70px;top:360px;width:940px;height:888px;border-radius:44px;overflow:hidden';
function tag(par,txt,bg,fg){return mk('div','a',par,`left:0;right:0;top:96px;display:flex;justify-content:center`,`<span class="tg" style="height:44px;padding:0 20px;border-radius:22px;background:${bg};color:${fg};display:flex;align-items:center;gap:10px;font:600 17px Inter;letter-spacing:.12em">${txt}</span>`);}
function rTag(d,t,a){const k=EB(sg(t,a,a+.4));d.firstChild.style.transform=`translateY(${lr(-30,0,k)}px) scale(${lr(.7,1,k)})`;d.style.opacity=cl(k*2);}
function rCard(c,t,a){const k=EOQ(sg(t,a,a+.6));c.style.transform=`translateY(${lr(120,0,k)}px) scale(${lr(.92,1,k)}) rotate(${lr(3,0,k)}deg)`;}

// ===== S0 · HOOK (dark): a crowd of faces you met, then they blur =====
const S0=scene(0,CH);
blob(S0.c,540,660,640,'rgba(211,175,55,.16)',1);
const FACES=['c1','c2','c3','c7','c9','c10','c11','c12','sam','con1','con2','consult','kd2','kd3','rv1','rv2','rv3','c8'];
const FPOS=[[110,150,150],[300,110,120],[490,175,135],[690,105,125],[880,165,150],[200,320,110],[790,330,115],[1000,320,95],[60,330,80],
 [120,1000,140],[320,1080,120],[520,1010,110],[730,1090,135],[930,1005,150],[220,1210,95],[620,1215,105],[1010,1200,90],[440,1230,80]];
const FC=FPOS.map((p,i)=>{const d=mk('div','a',S0.c,`left:${p[0]-p[2]/2}px;top:${p[1]-p[2]/2}px;width:${p[2]}px;height:${p[2]}px;border-radius:50%;background:url(${AVU(FACES[i])}) center 25%/cover;box-shadow:0 0 0 4px rgba(245,241,232,.9),0 18px 40px rgba(0,0,0,.5)`);d._t=.05+hash(i*3)*.75;d._f=hash(i+9)*6;return d;});
const HKA=HL(S0.c,[[['Your'],['next'],['event']],[['is'],['coming.',G1]]],CR,108,540);
const HKB=HL(S0.c,[[['Will'],['you'],['remember',G1]],[['who'],['you'],['meet?']]],CR,100,545);

// ===== S1 · DAY 2: one scan (the D02 clip) =====
const S1=scene(FT[0],CR,TR('left'));
blob(S1.c,900,300,520,'rgba(211,175,55,.35)',1);blob(S1.c,150,1200,500,'rgba(166,138,224,.22)',1);
const TG1=tag(S1.c,'DAY 2 · QR EXCHANGE',CH,CR);
const C1=HL(S1.c,[[['Share'],['your'],['details']],[['with'],['one',G2],['scan.',G2]]],CH,78,166);
const CD1=mk('canvas','a',S1.c,CARD+';box-shadow:0 50px 110px rgba(60,45,10,.28);background:#EFE9DD');CD1.width=940;CD1.height=888;

// ===== S2 · DAY 6: photos and notes (built) =====
const S2=scene(FT[1],'#141217',TR('left'));
blob(S2.c,880,280,520,'rgba(166,138,224,.32)',1);blob(S2.c,160,1180,520,'rgba(211,175,55,.22)',1);dots(S2.c,'rgba(255,255,255,.05)');
const TG2=tag(S2.c,'DAY 6 · PHOTOS &amp; NOTES',C_PUR,'#141217');
const C2=HL(S2.c,[[['Remember'],['faces']],[['and'],['context.',C_LAV]]],CR,78,166);
const CD2=mk('div','a',S2.c,CARD+';background:#1C1C1C;box-shadow:0 50px 110px rgba(0,0,0,.55),inset 0 0 0 2px #2A2A2A;font-family:Inter;color:#F4F4F4');
CD2.innerHTML=`<div class="a" style="left:36px;top:30px;display:flex;align-items:center;gap:10px;font:500 22px Inter;color:#A3A3A3">${SV('back',24,'#A3A3A3',2)}Connection</div>
 <div class="ph2 a" style="left:36px;top:84px;width:868px;height:420px;border-radius:28px;overflow:hidden;background:#000">
  <div class="pr2 a" style="left:0;top:0;width:868px;height:420px;background:url(${AVU('c4')}) center 22%/cover"></div><div class="fl2 a" style="inset:0;background:#fff;opacity:0"></div>
  <div class="a" style="left:0;right:0;bottom:0;height:120px;background:linear-gradient(transparent,rgba(0,0,0,.55))"></div>
  <span class="pc2 a" style="right:20px;top:20px;height:40px;padding:0 16px;border-radius:20px;background:rgba(0,0,0,.6);display:flex;align-items:center;gap:8px;font:600 18px Inter">${SV('cam',18,'#fff',2)}<span class="pn2">Photo</span></span>
  <span class="pl2 a" style="left:22px;bottom:20px;height:44px;padding:0 18px;border-radius:22px;background:rgba(245,241,232,.95);color:#1C1C1C;display:flex;align-items:center;gap:8px;font:600 19px Inter">${SV('pin',20,'#1C1C1C',2)}North West Startup Summit</span></div>
 <div class="a" style="left:36px;top:528px;font:600 38px Switzer;letter-spacing:-.02em">Wei Chen</div><div class="a" style="left:36px;top:576px;font:500 21px Inter;color:#A3A3A3">Angel investor • Sequoia Capital · met today</div>
 <div class="nt2 a" style="left:36px;right:36px;top:630px;height:226px;border-radius:24px;background:#262626;box-shadow:inset 0 0 0 1px #333">
  <div class="a" style="left:26px;top:22px;display:flex;align-items:center;gap:10px;font:600 16px Inter;letter-spacing:.12em;color:${C_LAV}">${SV('note',20,C_LAV,2)}NOTES</div>
  <div class="tx2 a" style="left:26px;right:26px;top:60px;font:500 26px/1.4 Inter;color:#F4F4F4;white-space:normal"></div>
  <div class="a" style="left:26px;bottom:20px;display:flex;gap:10px">${[['Investor',C_PUR],['Robotics',C_XLS],['Follow up Thu',G1]].map(c=>`<span class="ch2" style="height:40px;padding:0 16px;border-radius:20px;background:${c[1]}26;color:${c[1]};box-shadow:inset 0 0 0 1.5px ${c[1]}88;display:flex;align-items:center;font:600 18px Inter">${c[0]}</span>`).join('')}</div></div>`;
const FL2=CD2.querySelector('.fl2'),PR2=CD2.querySelector('.pr2'),PN2=CD2.querySelector('.pn2'),PL2=CD2.querySelector('.pl2'),TX2=CD2.querySelector('.tx2'),CH2=[...CD2.querySelectorAll('.ch2')];
const NOTE='Met at the summit. Into robotics, wants our financials. Follow up on Thursday.';

// ===== S3 · DAY 4: share on the spot (the D04 clip) =====
const S3=scene(FT[2],G1,TR('left'));
blob(S3.c,880,260,520,'rgba(255,255,255,.35)',1);blob(S3.c,140,1220,520,'rgba(242,107,58,.25)',1);
const TG3=tag(S3.c,'DAY 4 · SHARE RESOURCES',CH,G1);
const C3=HL(S3.c,[[['Share'],['your'],['files']],[['on'],['the',CR],['spot.',CR]]],CH,78,166);
const CD3=mk('canvas','a',S3.c,CARD+';box-shadow:0 50px 110px rgba(60,45,10,.35);background:#0E0E0E');CD3.width=940;CD3.height=888;

// ===== S4 · DAY 8: book the next meeting (built) =====
const S4=scene(FT[3],'#F1ECF8',TR('left'));
blob(S4.c,900,280,520,'rgba(166,138,224,.35)',1);blob(S4.c,150,1200,520,'rgba(211,175,55,.25)',1);
const TG4=tag(S4.c,'DAY 8 · BOOK MEETINGS',C_PUR,'#fff');
const C4=HL(S4.c,[[['Book'],['the'],['next'],['meeting']],[['before'],['you',C_PUR],['leave.',C_PUR]]],CH,78,166);
const DAYS=[['Mon','14'],['Tue','15'],['Wed','16'],['Thu','17'],['Fri','18']],SLOTS=['9:00','9:30','10:00','10:30','11:00','11:30'];
const CD4=mk('div','a',S4.c,CARD+';background:#1C1C1C;box-shadow:0 50px 110px rgba(60,40,90,.35),inset 0 0 0 2px #2A2A2A;font-family:Inter;color:#F4F4F4');
CD4.innerHTML=`<div class="a" style="left:40px;top:40px;display:flex;align-items:center;gap:20px"><span style="width:84px;height:84px;border-radius:50%;background:url(${AVU('c4')}) center 22%/cover"></span><span><b style="display:block;font:600 34px Switzer;letter-spacing:-.02em">Meet Wei Chen</b><span style="display:flex;align-items:center;gap:8px;font:500 21px Inter;color:#A3A3A3;margin-top:4px">${SV('clock',20,'#A3A3A3',2)}30 min · in person or Google Meet</span></span></div>
 <div class="a" style="left:40px;top:170px;font:600 16px Inter;letter-spacing:.12em;color:#8A8A8A">DECEMBER 2026</div>
 ${DAYS.map((d,i)=>`<div class="dy4 a" style="left:${40+i*174}px;top:206px;width:160px;height:120px;border-radius:22px;background:#262626;box-shadow:inset 0 0 0 1.5px #333;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px"><span style="font:500 19px Inter;color:#A3A3A3">${d[0]}</span><b style="font:600 38px Switzer">${d[1]}</b></div>`).join('')}
 <div class="a" style="left:40px;top:362px;font:600 16px Inter;letter-spacing:.12em;color:#8A8A8A">PICK A TIME</div>
 ${SLOTS.map((s,i)=>`<div class="sl4 a" style="left:${40+(i%3)*292}px;top:${398+Math.floor(i/3)*104}px;width:276px;height:88px;border-radius:20px;background:#262626;box-shadow:inset 0 0 0 1.5px #333;display:flex;align-items:center;justify-content:center;font:600 28px Inter">${s}</div>`).join('')}
 <div class="bt4 a" style="left:40px;right:40px;top:640px;height:92px;border-radius:46px;background:${G1};color:#141414;display:flex;align-items:center;justify-content:center;gap:12px;font:600 28px Inter">${SV('cal',26,'#141414',2.2)}Book meeting</div>
 <div class="a" style="left:0;right:0;top:770px;text-align:center;font:500 19px Inter;color:#7A7A7A">An invite goes to both calendars</div>
 <div class="ok4 a" style="left:40px;right:40px;top:300px;height:380px;border-radius:32px;background:#F5F1E8;color:#141414;box-shadow:0 40px 90px rgba(0,0,0,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px">
  <div style="display:flex"><span style="width:96px;height:96px;border-radius:50%;background:url(${AVU('cath')}) center 22%/cover;box-shadow:0 0 0 5px #F5F1E8"></span><span style="width:96px;height:96px;border-radius:50%;margin-left:-22px;background:url(${AVU('c4')}) center 22%/cover;box-shadow:0 0 0 5px #F5F1E8"></span></div>
  <b style="display:flex;align-items:center;gap:12px;font:600 44px Switzer;letter-spacing:-.02em"><span class="ck4" style="width:46px;height:46px;border-radius:50%;background:${C_XLS};display:flex;align-items:center;justify-content:center">${SV('check',26,'#fff',3.2)}</span>Meeting booked</b>
  <span style="font:500 25px Inter;color:#6B6455">Thu 17 Dec · 10:00 · 30 min</span></div>`;
const DY4=[...CD4.querySelectorAll('.dy4')],SL4=[...CD4.querySelectorAll('.sl4')],BT4=CD4.querySelector('.bt4'),OK4=CD4.querySelector('.ok4'),CK4=CD4.querySelector('.ck4');
const TAP4=mk('div','a',S4.c,'left:0;top:0;width:76px;height:76px;border-radius:50%;background:rgba(255,255,255,.35);border:3px solid rgba(255,255,255,.95);z-index:9');
const B4=BU(S4.c,540,850,[G1],17.2,{R:330,n:0,seed:41});

// ===== S5 · THANK YOU =====
const S5=scene(FT[4],CR,TR('iris'));S5.tr.x=540;S5.tr.y=1250;
blob(S5.c,540,420,620,'rgba(211,175,55,.35)',1);blob(S5.c,140,1230,420,'rgba(166,138,224,.25)',1);blob(S5.c,960,1150,380,'rgba(34,160,107,.18)',1);
const TY=HL(S5.c,[[['Thank',CH],['you.',G2]]],CH,168,250);
const TYS=kin(S5.c,[[['To'],['everyone'],['who'],['voted,']],[['commented'],['and'],['asked'],['questions.']]],`top:500px;font-size:56px;color:#3B372F;line-height:1.2;letter-spacing:-.025em`);
const BD=[['bars',C_DOC,'Voted'],['bub',C_PUR,'Commented'],['help',G1,'Asked']].map((b,i)=>{const x=220+i*320;
 const d=mk('div','a',S5.c,`left:${x-100}px;top:780px;width:200px;height:250px;display:flex;flex-direction:column;align-items:center;gap:18px`,`<span style="width:160px;height:160px;border-radius:50%;background:${b[1]};display:flex;align-items:center;justify-content:center;box-shadow:0 30px 60px ${b[1]}55">${SV(b[0],76,'#fff',2.2)}</span><span style="font:600 30px Switzer;color:#1C1C1C;letter-spacing:-.02em">${b[2]}</span>`);
 d._b=BU(S5.c,x,860,[b[1]],20.0+i*.18,{R:200,n:0,seed:60+i});return d;});
const TYL=mk('div','a',S5.c,`left:0;right:0;top:1120px;text-align:center;font:500 30px Inter;color:#6B6455`,'Your answers have been genuinely useful to our team.');

// ===== S6 · END: invitation =====
const S6=scene(22.2,CH,TR('up',.55));
blob(S6.c,540,1350,820,'rgba(211,175,55,.22)',1);
const LS=.3,LX=540-LOCK_W*LS/2,LY=250;
S6.c.insertAdjacentHTML('beforeend',`<svg class="a" width="1080" height="1350" style="left:0;top:0;overflow:visible"><defs><clipPath id="ewc"><rect id="ewr" x="0" y="-60" width="0" height="440"/></clipPath></defs><g transform="translate(${LX},${LY}) scale(${LS})"><g id="eA"><path d="${A_TOP} L ${A_BOT.slice(2)} L ${A_END.slice(2)}Z" fill="${CR}"/></g><g id="eB"><path d="${B_TOP} L ${B_BOT.slice(2)} L ${B_END.slice(2)}Z" fill="${CR}"/></g><g id="eT"><path d="${TICK}" transform="translate(116.3 0.06)" fill="${G1}"/></g><g clip-path="url(#ewc)"><path d="${WORD}" fill="${CR}" transform="translate(${WOX},${WOY}) scale(${WS})"/></g></g></svg>`);
const EK=kin(S6.c,[[['Make'],['your'],['next']],[['connection'],['count.',G1]]],`top:520px;font-size:92px;color:${CR};line-height:1.05`);
const EURL=kin(S6.c,[[['pineleap.com',G1]]],`top:760px;font-size:58px;color:${G1}`);
const CTA=mk('div','a',S6.c,`left:0;right:0;top:900px;display:flex;justify-content:center`,`<span style="height:104px;padding:0 50px;border-radius:52px;background:${G1};color:#141414;display:flex;align-items:center;gap:16px;font:600 34px Inter;box-shadow:0 30px 70px rgba(211,175,55,.35)">Create your free account today${SV('arr',32,'#141414',2.4)}</span>`);
const ENB=BU(S6.c,540,952,[G1],24.15,{R:420,n:0,seed:160});

// ----- progress across the four features -----
const PRG=mk('div','a',ST,'left:0;right:0;top:1290px;display:flex;justify-content:center;gap:14px;z-index:50');
const PSG=[0,1,2,3].map(()=>{const s=mk('div','',PRG,'position:relative;width:120px;height:8px;border-radius:4px;overflow:hidden;background:rgba(14,14,14,.14)');s._f=mk('div','a',s,'left:0;top:0;bottom:0;width:0;border-radius:4px;background:#0E0E0E');return s;});

// ----- clip frames: drawn onto canvases from preloaded images -----
const SEQ={d02:[...Array(117)].map((_,i)=>`assets/clips/d02/${String(i+1).padStart(3,'0')}.jpg`),
 d04:[...Array(51)].map((_,i)=>`assets/clips/d04/a${String(i+1).padStart(3,'0')}.jpg`).concat([...Array(66)].map((_,i)=>`assets/clips/d04/b${String(i+1).padStart(3,'0')}.jpg`))};
const IMG={};
function drawClip(cv,k,t,a){const L=IMG[k];if(!L)return;const i=Math.max(0,Math.min(L.length-1,Math.floor((t-a)*30)));if(cv._i===i)return;cv._i=i;cv.getContext('2d').drawImage(L[i],0,0,940,888);}

// ================= RENDER =================
function trIn(s,t){const tr=s.tr;if(!tr){s.style.clipPath='';s.style.transform='';return;}const k=sg(t,s.a,s.a+tr.d);
 if(tr.k=='iris'){s.style.clipPath=k<1?`circle(${(EIO(k)*1800).toFixed(1)}px at ${tr.x}px ${tr.y}px)`:'';}
 else if(tr.k=='up'){const e=EOQ(k);s.style.transform=k<1?`translateY(${(1350*(1-e)).toFixed(1)}px)`:'';s.style.clipPath=k<1?`inset(0 round ${(60*(1-e)).toFixed(1)}px ${(60*(1-e)).toFixed(1)}px 0 0)`:'';}
 else if(tr.k=='left'){const e=EOQ(k);s.style.transform=k<1?`translateX(${(1080*(1-e)).toFixed(1)}px)`:'';s.style.clipPath=k<1?`inset(0 round ${(60*(1-e)).toFixed(1)}px 0 0 ${(60*(1-e)).toFixed(1)}px)`:'';}}
function render(T){const t=T;
 SC.forEach((s,i)=>{const nx=SC[i+1];const end=nx?nx.a+nx.tr.d:99;const on=t>=s.a&&t<end;vis(s,on);if(on)trIn(s,t);
  // the outgoing scene drifts left while the next one slides in
  if(on&&nx&&nx.tr.k=='left'&&t>nx.a){const e=EOQ(sg(t,nx.a,nx.a+nx.tr.d));s.style.transform=`translateX(${(-320*e).toFixed(1)}px) scale(${lr(1,.94,e).toFixed(3)})`;s.style.filter=`brightness(${lr(1,.7,e).toFixed(3)})`;}
  else if(on)s.style.filter='';});
 BURSTS.forEach(([b,t0,d])=>rBurst(b,t,t0,d));
 // progress
 {const on=t>3.4&&t<19.3;vis(PRG,on);if(on){const dk=t>=FT[1]+.25&&t<FT[2]+.25;PRG.style.opacity=(sg(t,3.4,3.8)*(1-sg(t,18.9,19.3))).toFixed(3);
  PSG.forEach((s,i)=>{s.style.background=dk?'rgba(245,241,232,.2)':'rgba(14,14,14,.14)';s._f.style.background=dk?CR:'#0E0E0E';s._f.style.width=(100*sg(t,FT[i]+.15,FT[i+1])).toFixed(1)+'%';});}}
 // ---- S0 hook
 if(t<3.9){S0.c.style.transform=`scale(${(1+.05*sg(t,0,3.3)).toFixed(4)})`;
  const bl=EIO(sg(t,1.55,2.2));
  FC.forEach((d,i)=>{const p=EB(sg(t,d._t,d._t+.45));const f=Math.sin(t*1.3+d._f)*6;d.style.transform=`translateY(${(lr(40,0,p)+f).toFixed(1)}px) scale(${lr(.4,1,p).toFixed(3)})`;
   d.style.opacity=(cl(p*2)*(1-.72*bl)).toFixed(3);d.style.filter=bl>0?`grayscale(${bl.toFixed(2)}) blur(${(9*bl).toFixed(1)}px)`:'';});
  rKin(HKA,t,.2,1.45,.1);rKin(HKB,t,1.6,99,.12);}
 // ---- S1 day 2
 if(t>FT[0]-.05&&t<FT[1]+.6){const a=FT[0];rTag(TG1,t,a+.25);rKin(C1,t,a+.3,99,.07);rCard(CD1,t,a+.15);drawClip(CD1,'d02',t,a+.2);}
 // ---- S2 day 6: photos swipe, the note types itself, tags pop
 if(t>FT[1]-.05&&t<FT[2]+.6){const a=FT[1];rTag(TG2,t,a+.25);rKin(C2,t,a+.3,99,.08);rCard(CD2,t,a+.15);
  const sh=a+.75,f=sg(t,sh,sh+.08)*(1-sg(t,sh+.08,sh+.45));FL2.style.opacity=f.toFixed(3);const fo=sg(t,sh,sh+.12);PR2.style.filter=fo<1?`blur(${(16*(1-fo)).toFixed(1)}px) brightness(${lr(.55,1,fo).toFixed(2)})`:'';PR2.style.transform=`scale(${(lr(1.18,1,EOQ(sg(t,sh,sh+.6)))*(1+.04*sg(t,sh,a+3.9))).toFixed(4)})`;PN2.textContent=t>=sh+.1?'Photo · just now':'Photo';
  const pl=EB(sg(t,a+1.75,a+2.15));PL2.style.transform=`translateY(${lr(30,0,pl)}px) scale(${lr(.8,1,pl)})`;PL2.style.opacity=cl(pl*2);
  const ty=sg(t,a+1.5,a+3.05),n=Math.round(NOTE.length*ty);TX2.innerHTML=NOTE.slice(0,n)+(ty<1?`<i style="display:inline-block;width:3px;height:30px;margin-left:2px;vertical-align:-5px;background:${C_LAV};opacity:${Math.sin(t*16)>-.3?1:0}"></i>`:'');
  CH2.forEach((c,i)=>{const k=EB(sg(t,a+3.0+i*.14,a+3.35+i*.14));c.style.transform=`scale(${k})`;c.style.opacity=cl(k*2);});}
 // ---- S3 day 4
 if(t>FT[2]-.05&&t<FT[3]+.6){const a=FT[2];rTag(TG3,t,a+.25);rKin(C3,t,a+.3,99,.07);rCard(CD3,t,a+.15);drawClip(CD3,'d04',t,a+.2);}
 // ---- S4 day 8: pick a day, pick a time, book
 if(t>FT[3]-.05&&t<FT[4]+.6){const a=FT[3];rTag(TG4,t,a+.25);rKin(C4,t,a+.3,99,.06);rCard(CD4,t,a+.15);
  const td=a+.95,ts=a+1.5,tb=a+2.05,to=a+2.2;
  DY4.forEach((d,i)=>{const on=i==3&&t>=td;d.style.background=on?G1:'#262626';d.style.color=on?'#141414':'#F4F4F4';d.firstChild.style.color=on?'#141414':'#A3A3A3';d.style.transform=`scale(${i==3?press(t,td)*(on?lr(1.1,1,EOQ(sg(t,td,td+.3))):1):1})`;});
  SL4.forEach((d,i)=>{const on=i==2&&t>=ts;const k=EOQ(sg(t,a+.55+i*.05,a+.85+i*.05));d.style.opacity=k;d.style.background=on?G1:'#262626';d.style.color=on?'#141414':'#F4F4F4';d.style.transform=`translateY(${lr(20,0,k)}px) scale(${i==2?press(t,ts)*(on?lr(1.1,1,EOQ(sg(t,ts,ts+.3))):1):1})`;});
  BT4.style.transform=`scale(${press(t,tb)})`;BT4.style.boxShadow=`0 0 0 ${(16*sg(t,tb,tb+.4)).toFixed(1)}px rgba(211,175,55,${(.5*(1-sg(t,tb,tb+.4))).toFixed(2)})`;
  const ok=EB(sg(t,to,to+.5));vis(OK4,t>=to);OK4.style.transform=`translateY(${lr(200,0,EOQ(sg(t,to,to+.5)))}px) scale(${lr(.7,1,ok)})`;OK4.style.opacity=cl(ok*2);CK4.style.transform=`scale(${EB(sg(t,to+.3,to+.65))})`;
  // the tap: card origin 70,360
  const P=[[a+.6,820,1250],[td-.05,70+40+3*174+80,360+266],[td+.15,70+40+3*174+80,360+266],[ts-.05,70+40+2*292+138,360+398+44],[ts+.15,70+40+2*292+138,360+398+44],[tb-.05,540,360+686],[to,540,360+686]];
  const tv=t>=P[0][0]&&t<to+.15;vis(TAP4,tv);if(tv){let x=P[0][1],y=P[0][2];for(let j=0;j<P.length-1;j++)if(t>=P[j][0]){const k=EIO(sg(t,P[j][0],P[j+1][0]));x=lr(P[j][1],P[j+1][1],k);y=lr(P[j][2],P[j+1][2],k);}
   const pr=Math.max(0,...[td,ts,tb].map(p=>1-Math.abs(t-p)/.12));TAP4.style.transform=`translate(${x-38}px,${y-38}px) scale(${1-.25*pr})`;TAP4.style.opacity=cl(sg(t,P[0][0],P[0][0]+.15))*(1-sg(t,to,to+.15));}}
 // ---- S5 thank you
 if(t>FT[4]-.05&&t<23){const a=FT[4];S5.c.style.transform=`scale(${(1.04-.04*EOQ(sg(t,a,a+1))).toFixed(4)})`;
  rKin(TY,t,a+.25,99,.12);rKin(TYS,t,a+.7,99,.07);
  BD.forEach((d,i)=>{const k=EB(sg(t,20.0+i*.18,20.45+i*.18));d.style.transform=`translateY(${lr(80,0,k)+Math.sin(t*2+i)*5}px) scale(${lr(.5,1,k)})`;d.style.opacity=cl(k*2);});
  const l=EOQ(sg(t,20.7,21.1));TYL.style.opacity=l;TYL.style.transform=`translateY(${lr(20,0,l)}px)`;}
 // ---- S6 end
 if(t>22.1){const a=22.55;const m_=EB(sg(t,a,a+.6));const g=$('eA'),gb=$('eB'),tk=$('eT');
  g.setAttribute('transform',`translate(${lr(-120,0,m_)} 0)`);g.style.opacity=cl(m_*2);gb.setAttribute('transform',`translate(${lr(-120,0,EB(sg(t,a+.1,a+.7)))} 0)`);gb.style.opacity=cl(sg(t,a+.1,a+.35));
  const tkk=EB(sg(t,a+.5,a+1.0));tk.setAttribute('transform',`translate(0 ${lr(-500,0,tkk)})`);tk.style.opacity=cl(tkk*3);
  $('ewr').setAttribute('width',EIO(sg(t,a+.8,a+1.5))*1900);
  rKin(EK,t,23.2,99,.1);rKin(EURL,t,23.85,99,.1);
  const c=EB(sg(t,24.1,24.55));CTA.style.transform=`translateY(${lr(60,0,c)}px) scale(${(lr(.6,1,c)*(1+.025*Math.max(0,Math.sin((t-24.6)*4)))).toFixed(4)})`;CTA.style.opacity=cl(c*2);}
}
window.seek=t=>render(t);
window.ready=async()=>{await document.fonts.ready;
 const ld=u=>new Promise(r=>{const i=new Image();i.onload=()=>i.decode().then(()=>r(i),()=>r(i));i.onerror=()=>r(i);i.src=u;});
 for(const k in SEQ)IMG[k]=await Promise.all(SEQ[k].map(ld));
 await Promise.all(FACES.concat(['c4','cath']).map(n=>ld(AVU(n))));render(0);};
