// ================= D08 · The whole workflow: one event, start to finish, as a timeline =================
IC.help='<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5v.01"/>';
IC.back='<path d="m15 18-6-6 6-6"/>';IC.bell='<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>';
IC.folder='<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>';IC.moon='<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
const AVU=n=>`assets/av/${n}.jpg`;
const TR=(k,d=.5)=>({k,d});
const ST8=[3.0,7.0,12.0,16.5,21.0,26.0,32.0];   // timeline steps (and the payoff after them)
const KS=.92,CX0=70,CY0=350;                       // card: 940x888 drawn at 92%
const CP=(x,y)=>[CX0+470+(x-470)*KS,CY0+y*KS];
const CARD=`left:${CX0}px;top:${CY0}px;width:940px;height:888px;border-radius:44px;overflow:hidden;transform-origin:470px 0`;
function head(par,time,cap,tc,cc,hc){const tm=kin(par,[[[time,tc]]],`top:62px;font-size:118px;letter-spacing:-.045em`);const c=kin(par,cap,`top:205px;font-size:62px;color:${cc}`);
 const ic=mk('div','a',par,`left:0;right:0;top:40px;display:flex;justify-content:center`,`<span style="height:34px;padding:0 16px;border-radius:17px;background:${hc};display:flex;align-items:center;gap:8px;font:600 15px Inter;letter-spacing:.14em;color:${tc}">${SV(time=='Evening'?'moon':'clock',16,tc,2.2)}MON 14 DEC</span>`);return {tm,c,ic};}
function rHead(h,t,a){rKin(h.tm,t,a+.2,999,.1);rKin(h.c,t,a+.42,999,.06);const k=EB(sg(t,a+.1,a+.45));h.ic.firstChild.style.transform=`scale(${k})`;h.ic.style.opacity=cl(k*2);}
function rCard(c,t,a){const k=EOQ(sg(t,a,a+.6));c.style.transform=`translateY(${lr(120,0,k)}px) scale(${(lr(.92,1,k)*KS).toFixed(4)}) rotate(${lr(3,0,k)}deg)`;}

// ===== S0 · HOOK =====
const S0=scene(0,CH);
blob(S0.c,250,300,520,'rgba(211,175,55,.22)',1);blob(S0.c,880,700,480,'rgba(166,138,224,.22)',1);blob(S0.c,380,1150,420,'rgba(34,160,107,.14)',1);
const BOK=[...Array(14)].map((_,i)=>mk('div','a',S0.c,`left:${hash(i*5)*1080}px;top:${hash(i*7+3)*1350}px;width:${30+hash(i)*70}px;height:${30+hash(i)*70}px;border-radius:50%;background:${[G1,C_PUR,CR][i%3]};opacity:.12;filter:blur(${4+hash(i+2)*8}px)`));
const HK=HL(S0.c,[[["Here's"],['what'],['your']],[['next'],['networking',G1]],[['event',G1],['could'],['look'],['like.']]],CR,104,420);

// ----- phones with the real Figma screens -----
function phone(par){const p=mk('div','ph',par);const s=mk('div','scr',p);mk('div','isl',p);mk('div','btn',p,'left:-4px;top:190px;height:64px');mk('div','btn',p,'left:-4px;top:272px;height:64px');mk('div','btn',p,'right:-4px;top:230px;height:100px');return {p,s};}
function scrImg(P,name,w,h){const k=402/w;return mk('div','a',P.s,`left:0;top:0;width:402px;height:${(h*k).toFixed(1)}px;background:url(assets/fig/${name}.png) 0 0/100% 100%`);}
function place(P,x,y,s,r=0){P.p.style.transform=`translate(${(x-215).toFixed(1)}px,${(y-451).toFixed(1)}px) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`;}
function chip(par,ic,col,t1,t2){return mk('div','a',par,`height:88px;padding:0 24px 0 12px;border-radius:44px;background:#fff;box-shadow:0 24px 50px rgba(60,45,10,.2);display:flex;align-items:center;gap:14px;white-space:nowrap;font-family:Inter;z-index:6`,
 `<span style="width:64px;height:64px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center">${SV(ic,30,'#fff',2.2)}</span><span><b style="display:block;font:600 23px Inter;color:#1C1C1C">${t1}</b><span style="font:500 18px Inter;color:#7A7368">${t2}</span></span>`);}

// ===== S1 · 9:15 READY: your QR code, ready on your phone =====
const S1=scene(ST8[0],CR,{k:'iris',x:540,y:1290,d:.55});
blob(S1.c,880,280,520,'rgba(211,175,55,.4)',1);blob(S1.c,150,1150,500,'rgba(166,138,224,.2)',1);
const H1=head(S1.c,'9:15',[[['Ready.']]],G2,CH,'rgba(184,148,42,.14)');
const PH1=phone(S1.c);scrImg(PH1,'o_qr',440,956);
const QG=mk('div','a',PH1.s,`left:${104*402/440}px;top:${275*402/440}px;width:${232*402/440}px;height:${232*402/440}px;border-radius:18px;box-shadow:0 0 0 3px ${G1}`);
const CH1=[chip(S1.c,'user',C_DOC,'Your details','Name, role, company'),chip(S1.c,'folder',C_PDF,'Your files','Reports, decks, links'),chip(S1.c,'cal',C_XLS,'Your booking link','30 min calls')];
const CH1P=[[36,500],[745,700],[36,960]];
const B1=BU(S1.c,540,620,[G1],ST8[0]+1.05,{R:300,n:0,seed:21});

// ===== S2 · 10:00 ONE SCAN: their camera finds your code =====
const S2=scene(ST8[1],'#15120D',TR('left'));
blob(S2.c,250,420,520,'rgba(211,175,55,.25)',1);blob(S2.c,880,1050,520,'rgba(166,138,224,.22)',1);
const BK2=[...Array(12)].map((_,i)=>mk('div','a',S2.c,`left:${hash(i*9)*1080}px;top:${300+hash(i*4+1)*1000}px;width:${30+hash(i+3)*60}px;height:${30+hash(i+3)*60}px;border-radius:50%;background:${[G1,C_PUR,CR][i%3]};opacity:.12;filter:blur(6px)`));
const H2=head(S2.c,'10:00',[[['One'],['scan.',G1]]],G1,CR,'rgba(211,175,55,.14)');
const PC=phone(S2.c);scrImg(PC,'o_qr',440,956);PC.p.style.boxShadow='0 60px 120px rgba(0,0,0,.6),inset 0 0 0 2px #2E2E2E';
const PW=phone(S2.c);PW.p.style.boxShadow='0 60px 120px rgba(0,0,0,.6),inset 0 0 0 2px #3A3A3A';
// Wei's camera
const CAM=mk('div','a',PW.s,'inset:0;background:#000;overflow:hidden');
mk('div','a',CAM,`inset:-30px;background:url(${AVU('sales')}) center/cover;filter:blur(14px) brightness(.45)`);
mk('div','a',CAM,'left:0;right:0;top:64px;text-align:center;font:600 15px Inter;letter-spacing:.16em;color:#FFD60A','QR CODE');
const VQ=mk('div','a',CAM,`left:${201-112}px;top:${400-112}px;width:224px;height:224px;border-radius:22px;background:#F5F1E8;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,.5)`,qrSVG(184,CH));
const BRK=mk('div','a',CAM,'left:201px;top:400px;width:0;height:0');
const BR=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([sx,sy])=>mk('div','a',BRK,`width:46px;height:46px;border:6px solid ${G1};border-${sx<0?'right':'left'}:none;border-${sy<0?'bottom':'top'}:none;border-radius:${sx<0&&sy<0?'16px 0 0 0':sx>0&&sy<0?'0 16px 0 0':sx<0?'0 0 0 16px':'0 0 16px 0'}`));
const LAS=mk('div','a',CAM,`left:${201-120}px;width:240px;height:4px;border-radius:2px;background:${G1};box-shadow:0 0 18px 4px rgba(211,175,55,.7)`);
const PILL=mk('div','a',CAM,`left:28px;right:28px;top:600px;height:78px;border-radius:39px;background:rgba(245,241,232,.96);display:flex;align-items:center;gap:12px;padding:0 10px 0 24px;font-family:Inter`,`${SV('link',22,'#1C1C1C',2.2)}<span style="font:600 20px Inter;color:#1C1C1C">pineleap.co/catherine</span><span style="margin-left:auto;height:58px;padding:0 22px;border-radius:29px;background:${G1};color:#141414;display:flex;align-items:center;font:600 20px Inter">Open</span>`);
mk('div','a',CAM,'left:0;right:0;bottom:56px;display:flex;justify-content:center',`<span style="width:78px;height:78px;border-radius:50%;border:5px solid #fff;display:flex;align-items:center;justify-content:center"><i style="width:60px;height:60px;border-radius:50%;background:#fff"></i></span>`);
const PRF=scrImg(PW,'g_profile',402,904);
const NOAPP=mk('div','a',S2.c,`height:70px;padding:0 26px;border-radius:35px;background:${G1};color:#141414;display:flex;align-items:center;gap:12px;font:600 25px Inter;white-space:nowrap;z-index:7;box-shadow:0 24px 50px rgba(0,0,0,.4)`,`${SV('check',24,'#141414',3)}No app. No sign-up.`);
const TAP2=mk('div','a',S2.c,'left:0;top:0;width:76px;height:76px;border-radius:50%;background:rgba(255,255,255,.3);border:3px solid rgba(255,255,255,.95);z-index:9');
const B2=BU(S2.c,720,760,[G1],ST8[1]+1.4,{R:260,n:0,seed:22});

// ===== S3 · 10:02 SHARED ON THE SPOT: your files open on their phone =====
const S3=scene(ST8[2],G1,TR('left'));
blob(S3.c,880,240,520,'rgba(255,255,255,.35)',1);blob(S3.c,140,1220,520,'rgba(242,107,58,.22)',1);
const H3=head(S3.c,'10:02',[[['Shared'],['on'],['the',CR],['spot.',CR]]],CH,CH,'rgba(14,14,14,.1)');
const PD=phone(S3.c);const DOCS=scrImg(PD,'g_docs',402,851);DOCS.style.height='874px';DOCS.style.backgroundSize='100% 851px';DOCS.style.backgroundRepeat='no-repeat';DOCS.style.backgroundColor='#1C1C1C';
const DOP=scrImg(PD,'g_docopen',402,1144);
const RHL=mk('div','a',DOCS,'left:12px;right:12px;top:208px;height:88px;border-radius:14px;background:rgba(211,175,55,.22);box-shadow:inset 0 0 0 2px #D3AF37');
const CH3=[chip(S3.c,'file',C_PDF,'Annual report','PDF · 28 pages'),chip(S3.c,'bars',C_XLS,'Sales forecast','XLSX · 12 sheets'),chip(S3.c,'img',C_PPT,'Portfolio','PPTX · 35 slides')];
const CH3P=[[36,460],[745,700],[36,960]];
const TAP3=mk('div','a',S3.c,'left:0;top:0;width:76px;height:76px;border-radius:50%;background:rgba(255,255,255,.3);border:3px solid rgba(255,255,255,.95);z-index:9');
const onPh=(x,y,s,r,sx,sy)=>{const dx=(sx+14-215)*s,dy=(sy+14-451)*s,c=Math.cos(r*Math.PI/180),n=Math.sin(r*Math.PI/180);return [x+dx*c-dy*n,y+dx*n+dy*c];};

// ===== S4 · 10:05 REMEMBER THE FACE (photo + note) =====
const S4=scene(ST8[3],'#141217',TR('left'));
blob(S4.c,880,260,520,'rgba(166,138,224,.32)',1);blob(S4.c,160,1180,520,'rgba(211,175,55,.2)',1);dots(S4.c,'rgba(255,255,255,.05)');
const H4=head(S4.c,'10:05',[[['Remember'],['the'],['face.',C_LAV]]],C_LAV,CR,'rgba(196,171,229,.14)');
const CD4=mk('div','a',S4.c,CARD+';background:#1C1C1C;box-shadow:0 50px 110px rgba(0,0,0,.55),inset 0 0 0 2px #2A2A2A;font-family:Inter;color:#F4F4F4');
CD4.innerHTML=`<div class="a" style="left:36px;top:30px;display:flex;align-items:center;gap:10px;font:500 22px Inter;color:#A3A3A3">${SV('back',24,'#A3A3A3',2)}Connection</div>
 <div class="a" style="left:36px;top:84px;width:868px;height:420px;border-radius:28px;overflow:hidden;background:#000">
  <div class="pr4 a" style="left:0;top:0;width:868px;height:420px;background:url(${AVU('c4')}) center 22%/cover"></div><div class="fl4 a" style="inset:0;background:#fff;opacity:0"></div>
  <div class="a" style="left:0;right:0;bottom:0;height:120px;background:linear-gradient(transparent,rgba(0,0,0,.55))"></div>
  <span class="a" style="right:20px;top:20px;height:40px;padding:0 16px;border-radius:20px;background:rgba(0,0,0,.6);display:flex;align-items:center;gap:8px;font:600 18px Inter">${SV('cam',18,'#fff',2)}<span class="pn4">Photo</span></span>
  <span class="pl4 a" style="left:22px;bottom:20px;height:44px;padding:0 18px;border-radius:22px;background:rgba(245,241,232,.95);color:#1C1C1C;display:flex;align-items:center;gap:8px;font:600 19px Inter">${SV('pin',20,'#1C1C1C',2)}North West Startup Summit · 10:05</span></div>
 <div class="a" style="left:36px;top:528px;font:600 38px Switzer;letter-spacing:-.02em">Wei Chen</div><div class="a" style="left:36px;top:576px;font:500 21px Inter;color:#A3A3A3">Head of Partnerships • Sequoia Capital · scanned at 10:00</div>
 <div class="a" style="left:36px;right:36px;top:630px;height:226px;border-radius:24px;background:#262626;box-shadow:inset 0 0 0 1px #333">
  <div class="a" style="left:26px;top:22px;display:flex;align-items:center;gap:10px;font:600 16px Inter;letter-spacing:.12em;color:${C_LAV}">${SV('note',20,C_LAV,2)}NOTES</div>
  <div class="tx4 a" style="left:26px;right:26px;top:60px;font:500 26px/1.4 Inter;color:#F4F4F4;white-space:normal"></div>
  <div class="a" style="left:26px;bottom:20px;display:flex;gap:10px">${[['Potential client',C_PUR],['Proposal',C_XLS],['Follow up Fri',G1]].map(c=>`<span class="ch4" style="height:40px;padding:0 16px;border-radius:20px;background:${c[1]}26;color:${c[1]};box-shadow:inset 0 0 0 1.5px ${c[1]}88;display:flex;align-items:center;font:600 18px Inter">${c[0]}</span>`).join('')}</div></div>`;
const FL4=CD4.querySelector('.fl4'),PR4=CD4.querySelector('.pr4'),PN4=CD4.querySelector('.pn4'),PL4=CD4.querySelector('.pl4'),TX4=CD4.querySelector('.tx4'),CH4=[...CD4.querySelectorAll('.ch4')];
const NOTE='Potential client. Wants a proposal by Friday.';

// ===== S5 · 10:06 NEXT MEETING BOOKED (from your booking link, on their phone) =====
const S5=scene(ST8[4],'#F1ECF8',TR('left'));
blob(S5.c,900,260,520,'rgba(166,138,224,.35)',1);blob(S5.c,150,1200,520,'rgba(211,175,55,.25)',1);
const H5=head(S5.c,'10:06',[[['Next'],['meeting',C_PUR],['booked.',C_PUR]]],C_PUR,CH,'rgba(166,138,224,.16)');
const DAYS=[['Tue','15'],['Wed','16'],['Thu','17'],['Fri','18'],['Mon','21']],SLOTS=['9:00','9:30','10:00','10:30','11:00','11:30'];
const CD5=mk('div','a',S5.c,CARD+';background:#FFFFFF;box-shadow:0 50px 110px rgba(60,40,90,.3);font-family:Inter;color:#1C1C1C');
CD5.innerHTML=`<div class="a" style="left:0;right:0;top:0;height:64px;background:#F3F1EC;display:flex;align-items:center;justify-content:center;gap:10px;font:500 20px Inter;color:#7A7368">${SV('lock',18,'#7A7368',2)}pineleap.co/catherine/call</div>
 <div class="a" style="left:40px;top:100px;display:flex;align-items:center;gap:20px"><span style="width:84px;height:84px;border-radius:50%;background:url(${AVU('cath')}) center 22%/cover"></span><span><b style="display:block;font:600 34px Switzer;letter-spacing:-.02em">Book a call with Catherine</b><span style="display:flex;align-items:center;gap:8px;font:500 21px Inter;color:#7A7368;margin-top:4px">${SV('clock',20,'#7A7368',2)}30 min · Google Meet</span></span></div>
 <div class="a" style="left:40px;top:226px;font:600 16px Inter;letter-spacing:.12em;color:#9C9586">DECEMBER 2026</div>
 ${DAYS.map((d,i)=>`<div class="dy5 a" style="left:${40+i*174}px;top:260px;width:160px;height:116px;border-radius:22px;background:#F5F1E8;box-shadow:inset 0 0 0 1.5px #E4DDCF;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px"><span style="font:500 19px Inter;color:#7A7368">${d[0]}</span><b style="font:600 38px Switzer">${d[1]}</b></div>`).join('')}
 <div class="a" style="left:40px;top:404px;font:600 16px Inter;letter-spacing:.12em;color:#9C9586">PICK A TIME</div>
 ${SLOTS.map((s,i)=>`<div class="sl5 a" style="left:${40+(i%3)*292}px;top:${438+Math.floor(i/3)*100}px;width:276px;height:86px;border-radius:20px;background:#F5F1E8;box-shadow:inset 0 0 0 1.5px #E4DDCF;display:flex;align-items:center;justify-content:center;font:600 28px Inter">${s}</div>`).join('')}
 <div class="bt5 a" style="left:40px;right:40px;top:676px;height:92px;border-radius:46px;background:#0E0E0E;color:#F5F1E8;display:flex;align-items:center;justify-content:center;gap:12px;font:600 28px Inter">${SV('cal',26,'#F5F1E8',2.2)}Book call</div>
 <div class="a" style="left:0;right:0;top:800px;text-align:center;font:500 19px Inter;color:#9C9586">Booking as Wei Chen · wei@sequoiacap.com</div>
 <div class="ok5 a" style="left:40px;right:40px;top:300px;height:380px;border-radius:32px;background:#0E0E0E;color:#F5F1E8;box-shadow:0 40px 90px rgba(0,0,0,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px">
  <div style="display:flex"><span style="width:96px;height:96px;border-radius:50%;background:url(${AVU('c4')}) center 22%/cover;box-shadow:0 0 0 5px #0E0E0E"></span><span style="width:96px;height:96px;border-radius:50%;margin-left:-22px;background:url(${AVU('cath')}) center 22%/cover;box-shadow:0 0 0 5px #0E0E0E"></span></div>
  <b style="display:flex;align-items:center;gap:12px;font:600 44px Switzer;letter-spacing:-.02em"><span class="ck5" style="width:46px;height:46px;border-radius:50%;background:${C_XLS};display:flex;align-items:center;justify-content:center">${SV('check',26,'#fff',3.2)}</span>Call booked</b>
  <span style="font:500 25px Inter;color:#BDBDBD">Thu 17 Dec · 10:00 · 30 min</span></div>`;
const DY5=[...CD5.querySelectorAll('.dy5')],SL5=[...CD5.querySelectorAll('.sl5')],BT5=CD5.querySelector('.bt5'),OK5=CD5.querySelector('.ok5'),CK5=CD5.querySelector('.ck5');
const TAP5=mk('div','a',S5.c,'left:0;top:0;width:76px;height:76px;border-radius:50%;background:rgba(14,14,14,.18);border:3px solid rgba(14,14,14,.55);z-index:9');
const TST=mk('div','a',S5.c,`left:110px;right:110px;top:318px;height:104px;border-radius:30px;background:rgba(28,28,28,.96);box-shadow:0 30px 70px rgba(0,0,0,.35);display:flex;align-items:center;gap:18px;padding:0 24px;z-index:12;font-family:Inter;color:#F4F4F4`,
 `<span style="width:60px;height:60px;border-radius:16px;background:${G1};display:flex;align-items:center;justify-content:center;flex:none">${SV('bell',30,'#141414',2.2)}</span><span><b style="display:block;font:600 23px Inter">Wei Chen booked a call</b><span style="font:500 19px Inter;color:#A3A3A3">Thu 17 Dec · 10:00 · added to your calendar</span></span><span style="margin-left:auto;font:500 17px Inter;color:#8A8A8A">now</span>`);
const B5=BU(S5.c,540,700,[C_PUR],ST8[4]+1.95,{R:330,n:0,seed:41});

// ===== S6 · EVENING: everyone, in one place =====
const S6=scene(ST8[5],'#10131F',TR('left'));
blob(S6.c,860,220,560,'rgba(62,123,250,.25)',1);blob(S6.c,160,1180,520,'rgba(166,138,224,.22)',1);
const STARS=[...Array(26)].map((_,i)=>mk('div','a',S6.c,`left:${hash(i*11)*1080}px;top:${hash(i*13+1)*330}px;width:${2+hash(i)*3}px;height:${2+hash(i)*3}px;border-radius:50%;background:#fff`));
const H6=head(S6.c,'Evening',[[['Everyone,'],['in'],['one'],['place.',G1]]],G1,CR,'rgba(211,175,55,.14)');
const PPL=[['c4','Wei Chen','Head of Partnerships · Sequoia','Wants a proposal by Friday','Call Thu 10:00',C_XLS],
 ['c7','Amara Obi','Head of Marketing · Brightline','Needs a brand refresh in Q1','Follow up',G1],
 ['c10','Daniel Reyes','CTO · Fieldwork','Opened the annual report twice','Files opened',C_DOC],
 ['c2','Priya Shah','Partner · Kestrel Ventures','Met at the coffee bar, 11:40','Follow up',G1],
 ['kd3','Tom Reed','Ops Lead · Lumen Labs','Asked about pricing for 20 seats','Call Fri 14:00',C_XLS],
 ['c1','Sofia Marin','Founder · Haven Studio','Workshop idea for March','Note added',C_PUR]];
const CD6=mk('div','a',S6.c,CARD+';background:#1C1C1C;box-shadow:0 50px 110px rgba(0,0,0,.6),inset 0 0 0 2px #2A2A2A;font-family:Inter;color:#F4F4F4');
CD6.innerHTML=`<div class="a" style="left:36px;top:32px;font:600 36px Switzer;letter-spacing:-.02em">Connections</div>
 <div class="n6 a" style="left:36px;top:80px;font:500 21px Inter;color:#A3A3A3"></div>
 <div class="a" style="right:36px;top:36px;height:46px;padding:0 18px;border-radius:23px;background:#262626;display:flex;align-items:center;gap:8px;font:600 18px Inter;color:#BDBDBD">${SV('cal',18,'#BDBDBD',2)}Today</div>
 ${PPL.map((p,i)=>`<div class="rw6 a" style="left:24px;right:24px;top:${134+i*124}px;height:112px;border-radius:22px;background:#242424;display:flex;align-items:center;gap:18px;padding:0 20px">
   <span style="width:72px;height:72px;border-radius:50%;background:url(${AVU(p[0])}) center 22%/cover;flex:none;box-shadow:0 0 0 3px #1C1C1C,0 0 0 5px ${p[5]}"></span>
   <span style="min-width:0;flex:1"><b style="display:block;font:600 25px Inter;white-space:nowrap">${p[1]} <span style="font-weight:500;color:#8A8A8A;font-size:19px">· ${p[2]}</span></b><span style="display:flex;align-items:center;gap:8px;font:500 20px Inter;color:#BDBDBD;margin-top:6px;white-space:nowrap">${SV('note',18,'#8A8A8A',2)}${p[3]}</span></span>
   <span class="ch6" style="height:40px;padding:0 14px;border-radius:20px;background:${p[5]}26;color:${p[5]};box-shadow:inset 0 0 0 1.5px ${p[5]}88;display:flex;align-items:center;font:600 17px Inter;white-space:nowrap;flex:none">${p[4]}</span></div>`).join('')}`;
const RW6=[...CD6.querySelectorAll('.rw6')],N6=CD6.querySelector('.n6'),CH6=[...CD6.querySelectorAll('.ch6')];

// ===== S7 · PAYOFF =====
const S7=scene(ST8[6],CH,TR('up',.55));
blob(S7.c,540,700,640,'rgba(211,175,55,.16)',1);
const PO=[['card','No lost cards.',ST8[6]+.1],['folder','No digging for files.',ST8[6]+.85],['help','No guessing who was who.',ST8[6]+1.6]].map((p,i)=>{
 const y=300+i*250;const ic=mk('div','a',S7.c,`left:${540-60}px;top:${y}px;width:120px;height:120px;border-radius:34px;background:#1E1E1E;box-shadow:inset 0 0 0 2px #333;display:flex;align-items:center;justify-content:center`,SV(p[0],56,'#8A8A8A',2)+`<i class="a" style="left:14px;top:57px;width:92px;height:7px;border-radius:4px;background:#E5484D;transform-origin:0 50%;transform:rotate(-38deg) scaleX(0)"></i>`);
 ic.style.transformOrigin='50% 50%';const k=kin(S7.c,[[[p[1],i==2?G1:CR]]],`top:${y+140}px;font-size:66px`);return {ic,k,t:p[2],st:ic.querySelector('i')};});

// ===== S8 · END =====
const S8=scene(35.5,CH,TR('up',.55));
blob(S8.c,540,1350,820,'rgba(211,175,55,.22)',1);
const LS=.3,LX=540-LOCK_W*LS/2,LY=250;
S8.c.insertAdjacentHTML('beforeend',`<svg class="a" width="1080" height="1350" style="left:0;top:0;overflow:visible"><defs><clipPath id="ewc"><rect id="ewr" x="0" y="-60" width="0" height="440"/></clipPath></defs><g transform="translate(${LX},${LY}) scale(${LS})"><g id="eA"><path d="${A_TOP} L ${A_BOT.slice(2)} L ${A_END.slice(2)}Z" fill="${CR}"/></g><g id="eB"><path d="${B_TOP} L ${B_BOT.slice(2)} L ${B_END.slice(2)}Z" fill="${CR}"/></g><g id="eT"><path d="${TICK}" transform="translate(116.3 0.06)" fill="${G1}"/></g><g clip-path="url(#ewc)"><path d="${WORD}" fill="${CR}" transform="translate(${WOX},${WOY}) scale(${WS})"/></g></g></svg>`);
const EK=kin(S8.c,[[['Try'],['PineLeap'],['at']],[['your'],['next'],['event.',G1]]],`top:520px;font-size:96px;color:${CR};line-height:1.05`);
const CTA=mk('div','a',S8.c,`left:0;right:0;top:820px;display:flex;justify-content:center`,`<span style="height:104px;padding:0 50px;border-radius:52px;background:${G1};color:#141414;display:flex;align-items:center;gap:16px;font:600 38px Inter;box-shadow:0 30px 70px rgba(211,175,55,.35)">pineleap.com${SV('arr',34,'#141414',2.4)}</span>`);
const ENB=BU(S8.c,540,872,[G1],37.15,{R:420,n:0,seed:160});

// ----- the day's timeline along the bottom -----
const RL=mk('div','a',ST,'left:90px;right:90px;top:1236px;height:90px;z-index:50');
const RLN=mk('div','a',RL,'left:0;right:0;top:62px;height:4px;border-radius:2px');const RLF=mk('div','a',RL,'left:0;top:62px;height:4px;border-radius:2px;width:0');
const RLBL=['9:15','10:00','10:02','10:05','10:06','Evening'];
const RN=RLBL.map((l,i)=>{const x=i*900/5;const d=mk('div','a',RL,`left:${x-11}px;top:53px;width:22px;height:22px;border-radius:50%`);d._l=mk('div','a',RL,`left:${x-80}px;width:160px;top:12px;text-align:center;font:600 20px Inter;letter-spacing:-.01em`,l);d._x=x;return d;});

// ================= RENDER =================
function trIn(s,t){const tr=s.tr;if(!tr){s.style.clipPath='';s.style.transform='';return;}const k=sg(t,s.a,s.a+tr.d);
 if(tr.k=='iris'){s.style.clipPath=k<1?`circle(${(EIO(k)*1800).toFixed(1)}px at ${tr.x}px ${tr.y}px)`:'';}
 else if(tr.k=='up'){const e=EOQ(k);s.style.transform=k<1?`translateY(${(1350*(1-e)).toFixed(1)}px)`:'';s.style.clipPath=k<1?`inset(0 round ${(60*(1-e)).toFixed(1)}px ${(60*(1-e)).toFixed(1)}px 0 0)`:'';}
 else if(tr.k=='left'){const e=EOQ(k);s.style.transform=k<1?`translateX(${(1080*(1-e)).toFixed(1)}px)`:'';s.style.clipPath=k<1?`inset(0 round ${(60*(1-e)).toFixed(1)}px 0 0 ${(60*(1-e)).toFixed(1)}px)`:'';}}
const pressAt=(t,ps)=>Math.max(0,...ps.map(p=>1-Math.abs(t-p)/.12));
function tapPath(el,t,P,presses,end){const tv=t>=P[0][0]&&t<end+.15;vis(el,tv);if(!tv)return;let x=P[0][1],y=P[0][2];
 for(let j=0;j<P.length-1;j++)if(t>=P[j][0]){const k=EIO(sg(t,P[j][0],P[j+1][0]));x=lr(P[j][1],P[j+1][1],k);y=lr(P[j][2],P[j+1][2],k);}
 el.style.transform=`translate(${x-38}px,${y-38}px) scale(${1-.25*pressAt(t,presses)})`;el.style.opacity=cl(sg(t,P[0][0],P[0][0]+.15))*(1-sg(t,end,end+.15));}
function render(t){
 SC.forEach((s,i)=>{const nx=SC[i+1];const end=nx?nx.a+nx.tr.d:99;const on=t>=s.a&&t<end;vis(s,on);if(on)trIn(s,t);
  if(on&&nx&&nx.tr.k=='left'&&t>nx.a){const e=EOQ(sg(t,nx.a,nx.a+nx.tr.d));s.style.transform=`translateX(${(-320*e).toFixed(1)}px) scale(${lr(1,.94,e).toFixed(3)})`;s.style.filter=`brightness(${lr(1,.7,e).toFixed(3)})`;}
  else if(on)s.style.filter='';});
 BURSTS.forEach(([b,t0,d])=>rBurst(b,t,t0,d));
 // timeline
 {const on=t>2.2&&t<32.4;vis(RL,on);if(on){let st=-1;ST8.slice(0,6).forEach((a,i)=>{if(t>=a+.3)st=i;});
  const dk=t<ST8[0]+.3||t>=ST8[1]+.3&&t<ST8[2]+.3||t>=ST8[3]+.3&&t<ST8[4]+.3||t>=ST8[5]+.3;const ink=dk?CR:'#0E0E0E',acc=t>=ST8[2]+.3&&t<ST8[3]+.3?'#0E0E0E':dk?G1:G2;
  RL.style.opacity=(sg(t,2.2,2.6)*(1-sg(t,32.0,32.4))).toFixed(3);RLN.style.background=dk?'rgba(245,241,232,.18)':'rgba(14,14,14,.14)';RLF.style.background=acc;
  const fx=st<0?0:RN[st]._x+(st<5?(RN[st+1]._x-RN[st]._x)*.5*EIO(sg(t,ST8[st]+.3,ST8[st+1])):0);RLF.style.width=(st<0?0:fx).toFixed(1)+'px';
  RN.forEach((d,i)=>{const pre=EB(sg(t,2.25+i*.07,2.6+i*.07));const act=i==st,done=i<st;const pk=act?EB(sg(t,ST8[i]+.3,ST8[i]+.7)):1;
   d.style.background=act||done?acc:(dk?'#2A2A2A':'#E4DDCF');d.style.boxShadow=act?`0 0 0 ${(8*pk).toFixed(1)}px ${dk?'rgba(211,175,55,.28)':'rgba(14,14,14,.1)'}`:'none';
   d.style.transform=`scale(${(pre*(act?lr(1.6,1.25,pk):1)).toFixed(3)})`;d._l.style.color=act?(dk?CR:'#0E0E0E'):(dk?'rgba(245,241,232,.45)':'rgba(14,14,14,.4)');d._l.style.opacity=pre;d._l.style.fontWeight=act?700:600;});}}
 // ---- S0 hook
 if(t<3.7){S0.c.style.transform=`scale(${(1+.05*sg(t,0,3.0)).toFixed(4)})`;BOK.forEach((b,i)=>b.style.transform=`translate(${Math.sin(t*.6+i)*20}px,${Math.cos(t*.5+i*2)*20}px)`);rKin(HK,t,.15,999,.085);}
 // ---- S1 9:15: your phone with your QR code
 if(t>ST8[0]-.05&&t<ST8[1]+.6){const a=ST8[0];rHead(H1,t,a);
  const k=EOQ(sg(t,a+.1,a+.75));place(PH1,540,800+lr(700,0,k)+Math.sin(t*1.2)*5,.94,lr(-10,-2,k)+Math.sin(t*.9)*.6);
  const g=.5+.5*Math.sin((t-a)*5);QG.style.boxShadow=`0 0 0 3px ${G1},0 0 ${(20+24*g).toFixed(0)}px ${(4+6*g).toFixed(0)}px rgba(211,175,55,${(.35+.35*g).toFixed(2)})`;QG.style.opacity=sg(t,a+.9,a+1.2);
  CH1.forEach((c,i)=>{const p=EB(sg(t,a+1.3+i*.22,a+1.75+i*.22));c.style.left=CH1P[i][0]+'px';c.style.top=CH1P[i][1]+'px';c.style.transform=`translateY(${(lr(40,0,p)+Math.sin(t*1.6+i*2)*6).toFixed(1)}px) scale(${lr(.5,1,p).toFixed(3)})`;c.style.opacity=cl(p*2);});}
 // ---- S2 10:00: the scan
 if(t>ST8[1]-.05&&t<ST8[2]+.6){const a=ST8[1];rHead(H2,t,a);BK2.forEach((b,i)=>b.style.transform=`translate(${Math.sin(t*.6+i)*18}px,${Math.cos(t*.5+i*2)*18}px)`);
  const k=EOQ(sg(t,a+.1,a+.7)),go=EIO(sg(t,a+2.35,a+2.9));
  place(PC,lr(330,-120,go)+lr(-300,0,k),810,.8,lr(-14,-7,k));PC.p.style.opacity=1-go;
  place(PW,lr(720,540,go)+lr(500,0,EOQ(sg(t,a+.2,a+.8))),lr(820,800,go),lr(.86,.94,go),lr(7,0,go)+lr(12,0,EOQ(sg(t,a+.2,a+.8))));
  // brackets close in and lock onto the code
  const lk=EIO(sg(t,a+.75,a+1.3)),half=lr(170,128,lk),fl=Math.max(0,1-Math.abs(t-(a+1.35))/.15);
  BR.forEach((b,i)=>{const sx=i%2?1:-1,sy=i<2?-1:1;b.style.transform=`translate(${(sx*half-(sx<0?0:46)).toFixed(1)}px,${(sy*half-(sy<0?0:46)).toFixed(1)}px) scale(${1+.15*fl})`;b.style.borderColor=fl>0?'#FFE9A0':G1;});
  BRK.style.opacity=sg(t,a+.5,a+.7);const ls=((t-a-.5)*1.6)%1;vis(LAS,t>a+.5&&t<a+1.35);LAS.style.top=(400-110+220*Math.abs(1-2*ls)).toFixed(1)+'px';
  VQ.style.transform=`perspective(600px) rotateY(${lr(18,6,lk)}deg) rotate(${lr(-6,-2,lk)}deg) scale(${lr(.82,1,lk)})`;VQ.style.boxShadow=`0 20px 50px rgba(0,0,0,.5),0 0 0 ${(10*fl).toFixed(1)}px rgba(211,175,55,.6)`;
  const pl=EB(sg(t,a+1.45,a+1.85));PILL.style.transform=`translateY(${lr(80,0,pl)}px) scale(${lr(.7,1,pl)})`;PILL.style.opacity=cl(pl*2);
  const tp=a+2.2,op=EOQ(sg(t,tp+.08,tp+.5));vis(PRF,t>=tp+.08);PRF.style.transform=`translateY(${lr(874,0,op).toFixed(1)}px)`;
  {const [x1,y1]=onPh(720,820,.86,7,330,639),x0=x1+300,y0=1300;tapPath(TAP2,t,[[a+1.7,x0,y0],[tp-.05,x1,y1],[tp+.25,x1,y1]],[tp],tp+.2);}
  const n=EB(sg(t,a+3.0,a+3.4));NOAPP.style.left='600px';NOAPP.style.top='1070px';NOAPP.style.transform=`translateX(${lr(80,0,n)}px) scale(${lr(.6,1,n)}) rotate(-3deg)`;NOAPP.style.opacity=cl(n*2);}
 // ---- S3 10:02: documents, then the report opens
 if(t>ST8[2]-.05&&t<ST8[3]+.6){const a=ST8[2];rHead(H3,t,a);
  const k=EOQ(sg(t,a+.1,a+.7));place(PD,540,800+lr(700,0,k)+Math.sin(t*1.2)*5,.94,lr(8,0,k));
  const tp=a+1.5,op=EOQ(sg(t,tp+.08,tp+.5));RHL.style.opacity=sg(t,tp-.1,tp)*(1-sg(t,tp+.3,tp+.5));
  vis(DOP,t>=tp+.08);DOP.style.transform=`translateX(${lr(402,0,op).toFixed(1)}px) translateY(${(-270*EIO(sg(t,a+2.4,a+3.6))).toFixed(1)}px)`;
  {const x1=540+(200-201)*.94,y1=800+(266-451+14)*.94;tapPath(TAP3,t,[[a+.9,880,1300],[tp-.05,x1,y1],[tp+.25,x1,y1]],[tp],tp+.2);}
  CH3.forEach((c,i)=>{const p=EB(sg(t,a+.6+i*.2,a+1.05+i*.2));c.style.left=CH3P[i][0]+'px';c.style.top=CH3P[i][1]+'px';c.style.transform=`translateY(${(lr(40,0,p)+Math.sin(t*1.6+i*2)*6).toFixed(1)}px) scale(${lr(.5,1,p).toFixed(3)})`;c.style.opacity=cl(p*2);});}
 // ---- S4 10:05 photo and note
 if(t>ST8[3]-.05&&t<ST8[4]+.6){const a=ST8[3];rHead(H4,t,a);rCard(CD4,t,a+.1);
  const sh=a+.6,f=sg(t,sh,sh+.08)*(1-sg(t,sh+.08,sh+.45));FL4.style.opacity=f.toFixed(3);const fo=sg(t,sh,sh+.12);
  PR4.style.filter=fo<1?`blur(${(16*(1-fo)).toFixed(1)}px) brightness(${lr(.55,1,fo).toFixed(2)})`:'';PR4.style.transform=`scale(${(lr(1.18,1,EOQ(sg(t,sh,sh+.6)))*(1+.04*sg(t,sh,a+4.5))).toFixed(4)})`;PN4.textContent=t>=sh+.1?'Photo · just now':'Photo';
  const pl=EB(sg(t,a+1.0,a+1.4));PL4.style.transform=`translateY(${lr(30,0,pl)}px) scale(${lr(.8,1,pl)})`;PL4.style.opacity=cl(pl*2);
  const ty=sg(t,a+1.2,a+2.7),n=Math.round(NOTE.length*ty);TX4.innerHTML=NOTE.slice(0,n)+(ty<1?`<i style="display:inline-block;width:3px;height:30px;margin-left:2px;vertical-align:-5px;background:${C_LAV};opacity:${Math.sin(t*16)>-.3?1:0}"></i>`:'');
  CH4.forEach((c,i)=>{const k=EB(sg(t,a+2.75+i*.14,a+3.1+i*.14));c.style.transform=`scale(${k})`;c.style.opacity=cl(k*2);});}
 // ---- S5 10:06 booking
 if(t>ST8[4]-.05&&t<ST8[5]+.6){const a=ST8[4];rHead(H5,t,a);rCard(CD5,t,a+.1);
  const td=a+.75,ts=a+1.2,tb=a+1.65,to=a+1.8;
  DY5.forEach((d,i)=>{const on=i==2&&t>=td;d.style.background=on?C_PUR:'#F5F1E8';d.style.color=on?'#fff':'#1C1C1C';d.firstChild.style.color=on?'#fff':'#7A7368';d.style.transform=`scale(${i==2?press(t,td)*(on?lr(1.1,1,EOQ(sg(t,td,td+.3))):1):1})`;});
  SL5.forEach((d,i)=>{const on=i==2&&t>=ts;const k=EOQ(sg(t,a+.55+i*.05,a+.85+i*.05));d.style.opacity=k;d.style.background=on?C_PUR:'#F5F1E8';d.style.color=on?'#fff':'#1C1C1C';d.style.transform=`translateY(${lr(20,0,k)}px) scale(${i==2?press(t,ts)*(on?lr(1.1,1,EOQ(sg(t,ts,ts+.3))):1):1})`;});
  BT5.style.transform=`scale(${press(t,tb)})`;
  const ok=EB(sg(t,to,to+.5));vis(OK5,t>=to);OK5.style.transform=`translateY(${lr(200,0,EOQ(sg(t,to,to+.5)))}px) scale(${lr(.7,1,ok)})`;OK5.style.opacity=cl(ok*2);CK5.style.transform=`scale(${EB(sg(t,to+.3,to+.65))})`;
  const p1=CP(40+2*174+80,260+58),p2=CP(40+2*292+138,438+43),p3=CP(470,676+46);
  tapPath(TAP5,t,[[a+.45,860,1250],[td-.05,...p1],[td+.15,...p1],[ts-.05,...p2],[ts+.15,...p2],[tb-.05,...p3],[to,...p3]],[td,ts,tb],to);
  const n=EB(sg(t,a+2.7,a+3.2)),no=EI(sg(t,a+4.4,a+4.8));vis(TST,t>=a+2.7);TST.style.transform=`translateY(${(lr(-260,0,EOQ(sg(t,a+2.7,a+3.2)))-300*no).toFixed(1)}px) scale(${lr(.8,1,n)})`;TST.style.opacity=cl(n*2)*(1-no);}
 // ---- S6 evening list
 if(t>ST8[5]-.05&&t<ST8[6]+.7){const a=ST8[5];rHead(H6,t,a);rCard(CD6,t,a+.1);STARS.forEach((s,i)=>s.style.opacity=(.25+.5*Math.abs(Math.sin(t*1.5+i))).toFixed(2));
  let n=0;RW6.forEach((r,i)=>{const k=EB(sg(t,a+.5+i*.2,a+.95+i*.2));if(t>=a+.65+i*.2)n++;r.style.transform=`translateX(${lr(200,0,k).toFixed(1)}px) scale(${lr(.85,1,k).toFixed(3)})`;r.style.opacity=cl(k*2);
   const c=EB(sg(t,a+.8+i*.2,a+1.15+i*.2));CH6[i].style.transform=`scale(${c})`;
   const hl=i==0?EIO(sg(t,a+2.6,a+3.0))*(1-EIO(sg(t,a+5.0,a+5.5))):0;r.style.boxShadow=`inset 0 0 0 ${(2*hl).toFixed(1)}px ${G1},0 ${20*hl}px ${50*hl}px rgba(0,0,0,${.5*hl})`;r.style.background=hl>0?`rgb(${lr(36,44,hl)|0},${lr(36,40,hl)|0},${lr(36,30,hl)|0})`:'#242424';r.style.zIndex=hl>0?3:1;
   if(i==0)r.style.transform+=` scale(${(1+.035*hl).toFixed(4)})`;});
  N6.textContent=`North West Startup Summit · ${n} new today`;}
 // ---- S7 payoff
 if(t>ST8[6]-.05&&t<36.2){PO.forEach((p,i)=>{const k=EB(sg(t,p.t,p.t+.45));p.ic.style.transform=`scale(${k}) rotate(${lr(-12,0,k)}deg)`;p.ic.style.opacity=cl(k*2);
   p.st.style.transform=`rotate(-38deg) scaleX(${EOQ(sg(t,p.t+.45,p.t+.75)).toFixed(3)})`;rKin(p.k,t,p.t+.15,999,.09);});}
 // ---- S8 end
 if(t>35.4){const a=35.85;const m_=EB(sg(t,a,a+.6));const g=$('eA'),gb=$('eB'),tk=$('eT');
  g.setAttribute('transform',`translate(${lr(-120,0,m_)} 0)`);g.style.opacity=cl(m_*2);gb.setAttribute('transform',`translate(${lr(-120,0,EB(sg(t,a+.1,a+.7)))} 0)`);gb.style.opacity=cl(sg(t,a+.1,a+.35));
  const tkk=EB(sg(t,a+.5,a+1.0));tk.setAttribute('transform',`translate(0 ${lr(-500,0,tkk)})`);tk.style.opacity=cl(tkk*3);
  $('ewr').setAttribute('width',EIO(sg(t,a+.8,a+1.5))*1900);
  rKin(EK,t,36.4,999,.1);const c=EB(sg(t,37.1,37.55));CTA.style.transform=`translateY(${lr(60,0,c)}px) scale(${(lr(.6,1,c)*(1+.025*Math.max(0,Math.sin((t-37.6)*4)))).toFixed(4)})`;CTA.style.opacity=cl(c*2);}
}
window.seek=t=>render(t);
const ldImg=u=>new Promise(r=>{const i=new Image();i.onload=()=>i.decode().then(()=>r(i),()=>r(i));i.onerror=()=>r(i);i.src=u;});
window.ready=async()=>{await document.fonts.ready;await Promise.all(['c4','cath','c7','c10','c2','kd3','c1'].map(n=>ldImg(AVU(n))));await Promise.all(['o_qr','g_profile','g_docs','g_docopen'].map(n=>ldImg(`assets/fig/${n}.png`)).concat([ldImg(AVU('sales'))]));render(0);};
