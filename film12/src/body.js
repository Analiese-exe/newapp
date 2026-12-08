'use strict';
// ===== PineLeap D02 · QR exchange demo (1080x1350, pure function of time via window.seek) =====
const W=1080,H=1350,CH='#0E0E0E',CR='#F5F1E8',G1='#D3AF37',G2='#B8942A',GD='#9A7B1F';
function bez(x1,y1,x2,y2){const cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
 const sx=t=>((ax*t+bx)*t+cx)*t,sy=t=>((ay*t+by)*t+cy)*t,dx=t=>(3*ax*t+2*bx)*t+cx;
 return x=>{if(x<=0)return 0;if(x>=1)return 1;let t=x;for(let i=0;i<8;i++){const e=sx(t)-x,d=dx(t);if(Math.abs(e)<1e-6||Math.abs(d)<1e-6)break;t-=e/d;}return sy(t);};}
const EIO=bez(.65,0,.35,1),EO=bez(.2,.8,.2,1),EI=bez(.4,0,1,1),EB=bez(.34,1.56,.64,1),EOQ=bez(.16,1,.3,1),ECAM=bez(.5,0,.18,1);
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sg=(t,a,b)=>cl((t-a)/(b-a)),lr=(a,b,k)=>a+(b-a)*k;
const $=id=>document.getElementById(id);
function mk(tag,cls,parent,css,html){const e=document.createElement(tag);if(cls)e.className=cls;if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;if(parent)parent.appendChild(e);return e;}
const vis=(e,v)=>{e.style.visibility=v?'inherit':'hidden';};
const hash=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
// keyframe track: keys [[t,{...}],...] eased between with ease (default EIO)
function kf(t,keys,e=EIO){if(t<=keys[0][0])return {...keys[0][1]};
 for(let i=0;i<keys.length-1;i++){const [t0,a]=keys[i],[t1,b]=keys[i+1];if(t<=t1){const k=(keys[i+1][2]||e)(sg(t,t0,t1));const o={};for(const n in a)o[n]=lr(a[n],b[n]??a[n],k);return o;}}
 return {...keys[keys.length-1][1]};}

// ---------- icons ----------
const IC={qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
 cam:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3.5"/>',
 chevR:'<path d="m9 18 6-6-6-6"/>',chevD:'<path d="m6 9 6 6 6-6"/>',check:'<path d="M20 6 9 17l-5-5"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
 play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',aur:'<path d="M7 17 17 7M8 7h9v9"/>',arr:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 bldg:'<rect x="4" y="3" width="10" height="18" rx="1"/><path d="M14 9h5a1 1 0 0 1 1 1v11H14M8 7h2M8 11h2M8 15h2"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 conn:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 8v6M14 11h6"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 flash:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
 img:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
 note:'<path d="M4 4h16v16H4zM8 9h8M8 13h8M8 17h5"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
 cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
 phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',dl:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>'};
const SV=(n,s,c,w=2)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="display:block;color:${c}">${IC[n]}</svg>`;
const MARK=(f,g=G1)=>`<path d="${A_TOP} L ${A_BOT.slice(2)} L ${A_END.slice(2)}Z" fill="${f}"/><path d="${B_TOP} L ${B_BOT.slice(2)} L ${B_END.slice(2)}Z" fill="${f}"/><path d="${TICK}" transform="translate(116.3 0.06)" fill="${g}"/>`;
const LOGO=(h,fc='#F4F4F4',ts=19)=>`<div style="display:flex;align-items:center;gap:${Math.round(h*.3)}px;font:600 ${ts}px Inter;color:${fc}"><svg width="${(h*MW/MH).toFixed(1)}" height="${h}" viewBox="0 0 188 277">${MARK(fc)}</svg>PineLeap</div>`;
const QRG=['111111101011101111111','100000100000101000001','101110101110101011101','101110101000001011101','101110101010101011101','100000101001101000001','111111101100101111111','000000001000100000000','111001100010111100111','001000110100001010001','100111100101110001000','110010011110011101111','101011001010000011001','000000000010100111000','111111101111101010001','100000101100000011111','101110100111010101001','101110101000010001000','101110101111110111001','100000101000011100100','111111101101010110111'];
function qrSVG(size,fg){const m=size/21;let r='';QRG.forEach((row,y)=>[...row].forEach((v,x)=>{if(v=='1')r+=`<rect x="${(x*m).toFixed(2)}" y="${(y*m).toFixed(2)}" width="${(m+.4).toFixed(2)}" height="${(m+.4).toFixed(2)}"/>`;}));return `<svg width="${size}" height="${size}" fill="${fg}" style="display:block">${r}</svg>`;}
// animated QR: modules as divs, finder squares first, then a sweep from the centre
function qrLive(parent,size,fg){const box=mk('div','a',parent,`width:${size}px;height:${size}px`);const m=size/21;const cells=[];
 QRG.forEach((row,y)=>[...row].forEach((v,x)=>{if(v!='1')return;const fin=(x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13);
  const d=mk('div','a',box,`left:${(x*m).toFixed(2)}px;top:${(y*m).toFixed(2)}px;width:${(m+.4).toFixed(2)}px;height:${(m+.4).toFixed(2)}px;background:${fg}`);
  const dist=Math.hypot(x-10,y-10)/14;cells.push([d,fin?hash(x*31+y)*.12:.2+dist*.55+hash(x*7+y*13)*.18]);}));box._c=cells;return box;}
function rQR(box,p){box._c.forEach(([d,o])=>{const k=EB(cl((p-o)/.25));d.style.transform=`scale(${k})`;d.style.opacity=cl(k*1.4);});}

// ---------- stage ----------
const ST=$('stage');
const BG=mk('div','a',ST,'inset:0;background:radial-gradient(900px 700px at 80% 8%,rgba(211,175,55,.13),transparent 70%),radial-gradient(900px 800px at 0% 100%,rgba(184,148,42,.09),transparent 70%),'+CR);
const GRID=mk('div','a',ST,`inset:-200px;opacity:.5;background-image:radial-gradient(rgba(14,14,14,.10) 1.4px,transparent 1.6px);background-size:36px 36px`);
const WORLD=mk('div','a',ST,'left:0;top:0;width:1080px;height:1350px;transform-origin:0 0');
const TOPF=mk('div','a',ST,`left:0;top:0;width:1080px;height:420px;background:linear-gradient(${CR} 0%,${CR} 76%,${CR}00 100%)`);
const CAPL=mk('div','a',ST,'inset:0');

// phone
function phone(parent){const p=mk('div','ph',parent);const s=mk('div','scr',p);mk('div','isl',p);mk('div','btn',p,'left:-4px;top:190px;height:64px');mk('div','btn',p,'left:-4px;top:272px;height:64px');mk('div','btn',p,'right:-4px;top:230px;height:100px');return {p,s};}
function placeP(P,o){P.p.style.transform=`translate(${o.x-215}px,${o.y-451}px) perspective(2200px) rotateY(${o.ry||0}deg) rotateZ(${o.rz||0}deg) scale(${o.s})`;P.p.style.filter=o.b>.3?`blur(${o.b.toFixed(1)}px)`:'';vis(P.p,o.x>-400&&o.x<1500);}
const SB=(c='#fff')=>`<div class="sbt" style="color:${c}">9:41</div><div class="sbi"><svg width="18" height="12"><rect x="0" y="8" width="3" height="4" rx="1" fill="${c}"/><rect x="5" y="5" width="3" height="7" rx="1" fill="${c}"/><rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="${c}"/><rect x="15" y="0" width="3" height="12" rx="1" fill="${c}"/></svg><svg width="17" height="12" viewBox="0 0 17 12"><path d="M8.5 11.5 6 8.8a3.6 3.6 0 0 1 5 0zM3.6 6.5a7 7 0 0 1 9.8 0l-1.4 1.5a5 5 0 0 0-7 0zM1 3.9a10.6 10.6 0 0 1 15 0l-1.4 1.5a8.6 8.6 0 0 0-12.2 0z" fill="${c}"/></svg><svg width="27" height="13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="${c}" stroke-opacity=".4"/><rect x="2" y="2" width="18" height="9" rx="2" fill="${c}"/><rect x="25" y="4.5" width="1.6" height="4" rx=".8" fill="${c}" fill-opacity=".4"/></svg></div>`;
const AVU=n=>`assets/av/${n}.jpg`;
function touch(P){return mk('div','tch',P.s);}
function rTouch(d,t,path,taps){let q=null;for(let i=0;i<path.length-1;i++)if(t>=path[i][0]&&t<path[i+1][0])q=[path[i],path[i+1]];
 if(!q){vis(d,false);return;}vis(d,true);const k=EIO(sg(t,q[0][0],q[0][0]+Math.min(.45,q[1][0]-q[0][0])));const x=lr(q[0][1],q[1][1],k),y=lr(q[0][2],q[1][2],k);
 let pr=0;taps.forEach(p=>{pr=Math.max(pr,1-Math.abs(t-p)/.12);});const fi=Math.min(sg(t,path[0][0],path[0][0]+.2),1-sg(t,path[path.length-1][0]-.2,path[path.length-1][0]));
 d.style.transform=`translate(${x-30}px,${y-30}px) scale(${1-.25*cl(pr)})`;d.style.opacity=fi;
 const rp=taps.map(p=>sg(t,p,p+.45)).find(v=>v>0&&v<1);d.style.boxShadow=rp?`0 0 0 ${(rp*26).toFixed(1)}px rgba(255,255,255,${(.35*(1-rp)).toFixed(2)})`:'none';}

// ================= YOUR PHONE (owner) =================
const P1=phone(WORLD);
// home screen
const HOME=mk('div','a',P1.s,'inset:0;background:radial-gradient(420px 380px at 80% 10%,#5B4A22 0%,transparent 70%),radial-gradient(460px 420px at 10% 90%,#3A3226 0%,transparent 70%),linear-gradient(170deg,#2A2620,#141312)');
mk('div','ps a',HOME,'inset:0',SB());
const APPS=[['Calendar','cal','#E8E3D8','#C2412D'],['Photos','img','#2C2C2E','#F2C14E'],['Camera','cam','#3A3A3C','#E5E5E5'],['Mail','mail','#2F6FDB','#fff'],['Notes','note','#E9C94A','#3A2F0B'],['Maps','map','#4C8C5A','#fff'],['Wallet','card','#1F1F1F','#E5E5E5'],['Music','music','#D9435A','#fff'],['Weather','cloud','#3E7BD6','#fff'],['PineLeap','pl','#0E0E0E','#F5F1E8'],['Clock','clock','#1A1A1A','#fff'],['Settings','gear','#6B6B70','#fff']];
const HIC=[];APPS.forEach((a,i)=>{const c=i%4,r=Math.floor(i/4);const x=27+c*92,y=96+r*104;const ic=mk('div','a hic',HOME,`left:${x}px;top:${y}px;width:68px;height:68px;border-radius:17px;background:${a[2]};display:flex;align-items:center;justify-content:center;${a[1]=='pl'?'box-shadow:inset 0 0 0 1px #3a3a3a':''}`,a[1]=='pl'?`<svg width="26" height="38" viewBox="0 0 188 277">${MARK(CR)}</svg>`:SV(a[1],32,a[3],2));
 mk('div','a',HOME,`left:${x-12}px;top:${y+74}px;width:92px;text-align:center;font:500 12px Inter;color:#F2F2F2`,a[0]);HIC.push(ic);});
const DOCK=mk('div','a',HOME,'left:14px;right:14px;bottom:18px;height:96px;border-radius:34px;background:rgba(255,255,255,.14);backdrop-filter:blur(20px)');
[['phone','#34C759'],['compass','#2F80ED'],['msg','#34C759'],['music','#FA2D48']].forEach((d,i)=>mk('div','a',DOCK,`left:${16+i*92}px;top:14px;width:68px;height:68px;border-radius:17px;background:${i==1?'#F2F2F7':d[1]};display:flex;align-items:center;justify-content:center`,SV(d[0],32,i==1?'#2F80ED':'#fff',2)));
const PLI={x:27+1*92,y:96+2*104}; // PineLeap icon rect (68x68)

// app: connections list
const APP=mk('div','a',P1.s,'inset:0;background:#1C1C1C;transform-origin:0 0');
const APPI=mk('div','a',APP,'inset:0');
mk('div','ps a',APPI,'inset:0',SB());
const AH=mk('div','a',APPI,'left:20px;top:60px;font:600 30px Switzer;letter-spacing:-.02em;color:#fff','Connections');
const MYQR=mk('div','a',APPI,`right:18px;top:62px;height:40px;padding:0 14px 0 11px;border-radius:20px;border:1.5px solid ${G1};display:flex;align-items:center;gap:7px;font:600 15px Inter;color:#fff;background:rgba(211,175,55,.08)`,SV('qr',18,G1,2)+'My QR');
const SRCH=mk('div','a',APPI,'left:20px;right:20px;top:118px;height:42px;border-radius:12px;background:#262626;display:flex;align-items:center;gap:9px;padding:0 13px;font:400 15px Inter;color:#7D7D7D',SV('search',17,'#7D7D7D',2)+'Search connections');
const CHIPS=mk('div','a',APPI,'left:20px;top:174px;display:flex;gap:8px;font:500 13px Inter');
const CHP=[['All · 24',1],['New',0],['Follow up',0],['Events',0]].map(c=>mk('div','',CHIPS,`padding:7px 13px;border-radius:16px;${c[1]?'background:#F2F2F2;color:#141414':'background:#262626;color:#C9C9C9'}`,c[0]));
const LIST=mk('div','a',APPI,'left:0;right:0;top:220px;height:560px;overflow:hidden');
const ROWS=[['kd2','Aisha Rahman','Partnerships · Lumen Health','Viewed your deck','2d'],['rv2','Diego Alvarez','Founder · Tidepool','Booked a call','3d'],['rv3','Hannah Moore','Investor · Northgate','Watched intro video','1w'],['c12','Grace Lin','COO · Brightside','Opened your link','1w'],['c10','Tom Becker','Sales lead · Vantage','Met at SaaS Connect','2w'],['c2','Rosa Mendes','Designer · Fieldnote','Met at Web Summit','3w']];
function rowHTML(r,isNew){return `<div class="a rav" style="background-image:url(${AVU(r[0])})"></div><div class="a" style="left:80px;top:15px;font:600 16px Inter;color:#fff">${r[1]}</div><div class="a" style="left:80px;top:37px;font:400 13px Inter;color:#9A9A9A;white-space:nowrap">${r[2]}</div><div class="a" style="right:18px;top:16px;font:500 12px Inter;color:${isNew?G1:'#7A7A7A'}">${r[4]}</div>`;}
const RW=ROWS.map((r,i)=>{const d=mk('div','a lrow',LIST,`top:${i*78}px`,rowHTML(r));mk('div','a',d,'left:80px;right:16px;bottom:0;height:1px;background:#2A2A2A');return d;});
// the new connection row
const NEWR=mk('div','a lrow nrow',LIST,'top:0;height:78px',rowHTML(['c4','Marcus Bell','Head of Partnerships · Arclight','','Just now'],1));
mk('div','a',NEWR,`left:0;top:12px;width:3px;height:54px;border-radius:2px;background:${G1}`);
const NEWP=mk('div','a',NEWR,`right:18px;top:38px;padding:3px 9px;border-radius:9px;background:rgba(211,175,55,.16);color:${G1};font:600 12px Inter`,'New');
const NDET=mk('div','a',NEWR,'left:80px;right:16px;top:74px;height:130px;overflow:hidden');
const ND=[['qr','Scanned your QR code','9:41 AM'],['eye','Opened “Product overview”','9:42 AM']].map((q,i)=>mk('div','a',NDET,`left:0;right:0;top:${i*30}px;height:26px;display:flex;align-items:center;gap:9px;font:500 13px Inter;color:#D4D4D4`,`<span style="width:24px;height:24px;border-radius:7px;background:#2A2A2A;display:flex;align-items:center;justify-content:center">${SV(q[0],14,G1,2)}</span>${q[1]}<span style="margin-left:auto;color:#7A7A7A;font-size:12px">${q[2]}</span>`));
const FUB=mk('div','a',NDET,`left:0;top:70px;height:40px;padding:0 16px;border-radius:12px;background:${G1};color:#141414;display:flex;align-items:center;gap:8px;font:600 14px Inter`,SV('send',16,'#141414',2.2)+'Follow up');
const NOTEB=mk('div','a',NDET,'left:132px;top:70px;height:40px;padding:0 14px;border-radius:12px;background:#2A2A2A;color:#E5E5E5;display:flex;align-items:center;gap:8px;font:500 14px Inter',SV('note',16,'#BDBDBD',2)+'Add note');
const TAB=mk('div','a',APPI,'left:0;right:0;bottom:0;height:86px;background:#161616;border-top:1px solid #262626;display:flex;justify-content:space-around;padding-top:10px');
[['home','Home'],['target','Goals'],['conn','Connections'],['cal','Events'],['user','Me']].forEach((q,i)=>mk('div','',TAB,`display:flex;flex-direction:column;align-items:center;gap:4px;font:500 10.5px Inter;color:${i==2?'#fff':'#777'}`,SV(q[0],22,i==2?G1:'#777',2)+q[1]));
mk('div','a',APP,'left:50%;bottom:8px;width:134px;height:5px;margin-left:-67px;border-radius:3px;background:#E5E5E5;z-index:5');
// QR sheet
const DIM=mk('div','a',P1.s,'inset:0;background:#000;pointer-events:none');
const SHEET=mk('div','a',P1.s,'left:0;right:0;top:44px;height:830px;border-radius:30px 30px 0 0;background:#1E1E1E;box-shadow:0 -10px 40px rgba(0,0,0,.4)');
mk('div','a',SHEET,'left:50%;top:7px;width:38px;height:5px;margin-left:-19px;border-radius:3px;background:#4A4A4A');
mk('div','a',SHEET,'right:18px;top:18px;width:30px;height:30px;border-radius:15px;background:#2C2C2C;display:flex;align-items:center;justify-content:center',SV('x',15,'#BDBDBD',2.4));
const SAV=mk('div','a',SHEET,`left:157px;top:36px;width:88px;height:88px;border-radius:50%;background:url(${AVU('cath_lg')}) center 22%/cover;box-shadow:0 0 0 3px #1E1E1E,0 0 0 5px rgba(211,175,55,.6)`);
const SNM=mk('div','a',SHEET,'left:0;right:0;top:136px;text-align:center;font:600 25px Inter;color:#fff;letter-spacing:-.01em','Catherine Johnson');
const SRL=mk('div','a',SHEET,'left:0;right:0;top:170px;text-align:center;font:400 14px Inter;color:#A3A3A3','Founder · Nova Robotics');
const QRC=mk('div','a',SHEET,`left:86px;top:206px;width:230px;height:230px;border-radius:18px;border:1.5px solid ${G1};background:#232323`);
const QRL=qrLive(QRC,180,'#FFFFFF');QRL.style.left='24px';QRL.style.top='24px';
const QSH=mk('div','a',QRC,'inset:0;border-radius:17px;overflow:hidden');const QSL=mk('div','a',QSH,'top:-40px;width:70px;height:320px;background:linear-gradient(90deg,rgba(211,175,55,0),rgba(246,222,138,.55),rgba(211,175,55,0));transform:rotate(18deg)');
const STX=mk('div','a',SHEET,'left:0;right:0;top:458px;text-align:center;font:500 15.5px Inter;color:#F2F2F2','Scan this QR code to view my profile.');
const SLK=mk('div','a',SHEET,'left:26px;right:26px;top:494px;height:40px;border-radius:11px;background:#262626;border:1px solid #333;display:flex;align-items:center;padding:0 13px;font:400 14px Inter;color:#CFCFCF;justify-content:space-between','pineleap.co/r/x8j9q2'+SV('copy',16,'#BDBDBD',2));
const SAD=mk('div','a',SHEET,'left:14px;right:14px;top:668px;height:56px;border-radius:14px;background:#262626;display:flex;align-items:center;gap:12px;padding:0 14px',`<span style="width:32px;height:32px;border-radius:8px;background:#333;display:flex;align-items:center;justify-content:center">${SV('cam',16,'#D4D4D4',2)}</span><span style="font:500 14px Inter;color:#fff;line-height:1.25">Add photos &amp; notes<br><span style="font:400 12px Inter;color:#9A9A9A">For anyone who’s scanned your code</span></span><span style="margin-left:auto">${SV('chevD',16,'#BDBDBD',2)}</span>`);
const SDN=mk('div','a',SHEET,'left:14px;right:14px;top:736px;height:48px;border-radius:13px;background:#E6E6E6;color:#161616;display:flex;align-items:center;justify-content:center;font:500 16px Inter','Done');
const SEL=[SAV,SNM,SRL,QRC,STX,SLK,SAD,SDN];
// notification banner
const BAN=mk('div','a',P1.s,'left:10px;right:10px;top:10px;height:78px;border-radius:22px;background:rgba(58,58,60,.92);backdrop-filter:blur(18px);box-shadow:0 12px 30px rgba(0,0,0,.35);z-index:8',`<div class="a" style="left:12px;top:15px;width:44px;height:44px;border-radius:11px;background:#0E0E0E;box-shadow:inset 0 0 0 1px #3a3a3a;display:flex;align-items:center;justify-content:center"><svg width="17" height="25" viewBox="0 0 188 277">${MARK(CR)}</svg></div><div class="a" style="left:66px;top:15px;font:600 14px Inter;color:#fff">New connection</div><div class="a" style="right:14px;top:16px;font:400 12px Inter;color:#A8A8A8">now</div><div class="a" style="left:66px;top:36px;font:400 13.5px/1.3 Inter;color:#E2E2E2;width:300px">Marcus Bell scanned your QR code and<br>opened your profile.</div>`);
const T1=touch(P1);

// ================= GUEST PHONE =================
const P2=phone(WORLD);
const CAM=mk('div','a',P2.s,'inset:0;background:#000');
const VF=mk('div','a',CAM,'left:0;right:0;top:96px;height:620px;overflow:hidden;background:radial-gradient(160px 120px at 20% 18%,rgba(255,196,120,.55),transparent 70%),radial-gradient(200px 160px at 85% 30%,rgba(255,220,170,.35),transparent 70%),radial-gradient(260px 200px at 60% 95%,rgba(120,90,60,.6),transparent 70%),linear-gradient(180deg,#4A3A2C,#2A221C 60%,#1C1712)');
const BOK=mk('div','a',VF,'inset:-40px');[[60,90,70,'rgba(255,210,150,.35)'],[330,60,50,'rgba(255,240,210,.3)'],[300,520,90,'rgba(255,190,120,.22)'],[40,470,60,'rgba(255,225,180,.2)'],[200,40,40,'rgba(255,255,255,.18)']].forEach(b=>mk('div','a',BOK,`left:${b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[2]}px;border-radius:50%;background:${b[3]};filter:blur(6px)`));
const HELD=mk('div','a',VF,'left:96px;top:70px;width:210px;height:440px;border-radius:34px;background:#0B0B0B;padding:7px;box-shadow:0 20px 40px rgba(0,0,0,.5);filter:blur(.3px)');
const HS=mk('div','a',HELD,'inset:7px;border-radius:28px;background:#1E1E1E;overflow:hidden');
mk('div','a',HS,`left:78px;top:30px;width:40px;height:40px;border-radius:50%;background:url(${AVU('cath_lg')}) center 22%/cover`);
mk('div','a',HS,'left:0;right:0;top:78px;text-align:center;font:600 11.5px Inter;color:#fff','Catherine Johnson');
const HQ=mk('div','a',HS,`left:43px;top:104px;width:110px;height:110px;border-radius:9px;border:1px solid ${G1};background:#232323`);mk('div','a',HQ,'left:12px;top:12px',qrSVG(86,'#fff'));
mk('div','a',HS,'left:14px;right:14px;top:232px;height:18px;border-radius:5px;background:#2A2A2A');mk('div','a',HS,'left:8px;right:8px;top:352px;height:22px;border-radius:7px;background:#E6E6E6');
const CORN=mk('div','a',VF,'left:0;top:0;width:150px;height:150px');['l t','r t','l b','r b'].forEach(c=>{const [h,v]=c.split(' ');mk('div','a',CORN,`${h=='l'?'left':'right'}:0;${v=='t'?'top':'bottom'}:0;width:28px;height:28px;border-${h=='l'?'left':'right'}:4px solid #FFD60A;border-${v=='t'?'top':'bottom'}:4px solid #FFD60A;border-${v}-${h=='l'?'left':'right'}-radius:10px`.replace(`border-t-l-radius`,'border-top-left-radius').replace(`border-t-r-radius`,'border-top-right-radius').replace(`border-b-l-radius`,'border-bottom-left-radius').replace(`border-b-r-radius`,'border-bottom-right-radius'));});
const QCH=mk('div','a',CAM,'left:121px;top:598px;height:38px;padding:0 15px 0 11px;border-radius:19px;background:#FFD60A;color:#1A1A1A;display:flex;align-items:center;gap:7px;font:600 15px Inter;z-index:3',SV('compass',18,'#1A1A1A',2.2)+'pineleap.co');
mk('div','a',CAM,'left:0;right:0;top:0;height:96px;background:#000',`<div class="ps">${SB()}</div><div class="a" style="left:26px;top:58px">${SV('flash',20,'#fff',2)}</div><div class="a" style="left:50%;top:56px;margin-left:-14px;width:28px;height:28px;border-radius:14px;background:#262626;display:flex;align-items:center;justify-content:center">${SV('chevD',14,'#fff',2.4)}</div>`);
mk('div','a',CAM,'left:0;right:0;top:716px;bottom:0;background:#000',`<div class="a" style="left:0;right:0;top:12px;text-align:center;font:600 12.5px Inter;letter-spacing:.08em;color:#9A9A9A;word-spacing:18px">VIDEO <span style="color:#FFD60A">PHOTO</span> PORTRAIT</div><div class="a" style="left:50%;top:42px;width:72px;height:72px;margin-left:-36px;border-radius:50%;border:4px solid #fff;padding:4px"><div style="width:100%;height:100%;border-radius:50%;background:#fff"></div></div><div class="a" style="left:40px;top:56px;width:44px;height:44px;border-radius:9px;background:#3A3226"></div>`);
// browser
const BR=mk('div','a',P2.s,'inset:0;background:#1C1C1C');
const PG=mk('div','a',BR,'left:0;right:0;top:46px;height:1100px');
const PE=[];const pe=(css,html)=>{const d=mk('div','a',PG,css,html);PE.push(d);return d;};
pe('left:20px;top:14px',LOGO(26,'#F4F4F4',19));
pe('right:20px;top:12px;height:32px;padding:0 12px;border-radius:16px;border:1px solid #444;background:#262626;display:flex;align-items:center;gap:6px;font:600 14px Inter;color:#EDEDED',SV('shield',16,'#EDEDED',2)+'Verified');
const PHC=pe(`left:20px;right:20px;top:62px;height:372px;border-radius:18px;overflow:hidden;background:url(${AVU('cath_lg')}) center 18%/cover`,`<div class="a" style="left:0;right:0;bottom:0;height:170px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.78))"></div><div class="a" style="left:18px;bottom:52px;font:500 25px Inter;color:#fff;display:flex;align-items:center;gap:8px">Catherine Johnson <svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 1.5l2.6 2 3.2-.3.9 3.1 2.8 1.6-1.1 3 1.1 3-2.8 1.6-.9 3.1-3.2-.3-2.6 2-2.6-2-3.2.3-.9-3.1L2.4 14l1.1-3-1.1-3 2.8-1.6.9-3.1 3.2.3z" fill="${G1}"/><path d="m8 12 2.6 2.6L16 9.4" stroke="#1C1C1C" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg></div><div class="a" style="left:18px;bottom:22px;font:500 15px Inter;color:#EDEDED">Founder&nbsp; • &nbsp;Nova Robotics</div>`);
const PR=[['bldg','Industry','Enterprise software'],['users','Team','12 people'],['pin','Location','San Francisco, CA']].map((r,i)=>pe(`left:20px;right:20px;top:${446+i*70}px;height:62px;border-radius:13px;border:1px solid #333;background:#202020`,`<div class="a" style="left:12px;top:12px;width:38px;height:38px;border-radius:9px;background:#2A2A2A;display:flex;align-items:center;justify-content:center">${SV(r[0],20,G1,1.8)}</div><div class="a" style="left:64px;top:11px;font:400 12px Inter;color:#9A9A9A">${r[1]}</div><div class="a" style="left:64px;top:29px;font:500 16px Inter;color:#fff">${r[2]}</div><div class="a" style="right:14px;top:21px">${SV('chevR',18,'#9A9A9A',2)}</div>`));
pe('left:22px;top:668px;font:600 12px Inter;letter-spacing:.1em;color:#8E8E8E','SHARED WITH YOU');
const SH1=pe(`left:20px;right:20px;top:694px;height:74px;border-radius:14px;background:#252525;border:1px solid #3A3A3A`,`<div class="a" style="left:12px;top:13px;width:48px;height:48px;border-radius:11px;background:rgba(211,175,55,.14);display:flex;align-items:center;justify-content:center">${SV('link',22,G1,2)}</div><div class="a" style="left:74px;top:15px;font:600 15.5px Inter;color:#fff">Nova Robotics product overview</div><div class="a" style="left:74px;top:39px;font:400 13px Inter;color:#9A9A9A">novarobotics.com/overview</div><div class="a" style="right:14px;top:26px">${SV('aur',18,'#CFCFCF',2)}</div>`);
const SH2=pe(`left:20px;right:20px;top:778px;height:74px;border-radius:14px;background:#252525;border:1px solid #3A3A3A`,`<div class="a" style="left:12px;top:13px;width:48px;height:48px;border-radius:11px;background:rgba(211,175,55,.14);display:flex;align-items:center;justify-content:center">${SV('play',20,G1,1.5)}</div><div class="a" style="left:74px;top:15px;font:600 15.5px Inter;color:#fff">Intro video · 2 min</div><div class="a" style="left:74px;top:39px;font:400 13px Inter;color:#9A9A9A">A quick hello from Catherine</div><div class="a" style="right:14px;top:26px">${SV('aur',18,'#CFCFCF',2)}</div>`);
const BKB=pe('left:20px;right:20px;top:872px;height:52px;border-radius:13px;background:#E6E6E6;color:#161616;display:flex;align-items:center;justify-content:center;gap:10px;font:500 17px Inter','Book an intro call'+SV('arr',18,'#161616',2));
pe('left:30px;right:30px;top:936px;text-align:center;font:400 12px/1.45 Inter;color:#7A7A7A','You’re seeing this because you scanned a PineLeap QR code.<br>No app or account needed.');
const SKL=mk('div','a',BR,'left:0;right:0;top:46px;height:740px');[[20,62,362,372],[20,446,362,62],[20,516,362,62],[20,586,362,62]].forEach(r=>mk('div','a skl',SKL,`left:${r[0]}px;top:${r[1]+14}px;width:${r[2]}px;height:${r[3]}px`));
const URL=mk('div','a',BR,'left:0;right:0;bottom:0;height:96px;background:rgba(28,28,30,.96);border-top:1px solid #2A2A2A');
const UP=mk('div','a',URL,'left:16px;right:16px;top:10px;height:46px;border-radius:14px;background:#2C2C2E;display:flex;align-items:center;justify-content:center;gap:7px;font:500 16px Inter;color:#fff;overflow:hidden',SV('lock',14,'#CFCFCF',2.2)+'pineleap.co');
mk('div','a',UP,'left:12px;top:13px;font:600 15px Inter;color:#fff','<span style="font-size:12px">A</span>A');mk('div','a',UP,'right:12px;top:13px',SV('refresh',18,'#fff',2));
const LBAR=mk('div','a',UP,'left:0;bottom:0;height:3px;background:#2F80ED;width:0');
mk('div','a',URL,'left:50%;bottom:8px;width:134px;height:5px;margin-left:-67px;border-radius:3px;background:#E5E5E5');
mk('div','ps a',BR,'left:0;right:0;top:0;height:46px;background:#1C1C1C',SB());
const T2=touch(P2);

// floating chips around the guest phone
const FCH=[['No app to download',235,690],['No sign-up',860,960]].map(c=>{const d=mk('div','a fchip',WORLD,'',`<span class="ck">${SV('check',18,'#141414',3)}</span>${c[0]}`);d._x=c[1];d._y=c[2];return d;});

// ================= HOOK =================
const HK=mk('div','a',ST,`inset:0;background:radial-gradient(900px 700px at 50% 105%,rgba(211,175,55,.16),transparent 70%),${CH};overflow:hidden`);
const BC=[['Jordan Hale','Brand Studio · Lagos','#F5F1E8',-9,330],['Sam Okoro','Okoro & Co.','#EDE6D6',6,560],['Lena Park','Northwind Labs','#FFFFFF',-3,790]].map((c,i)=>mk('div','a bcard',HK,'',`<div class="a" style="left:26px;top:26px;width:34px;height:34px;border-radius:9px;background:${['#C2412D','#2F6FDB','#2E7D57'][i]}"></div><div class="a" style="left:26px;top:84px;font:600 25px Switzer;color:#1C1C1C;letter-spacing:-.01em">${c[0]}</div><div class="a" style="left:26px;top:118px;font:500 15px Inter;color:#7A7368">${c[1]}</div><div class="a" style="left:26px;top:152px;width:150px;height:6px;border-radius:3px;background:#DDD5C4"></div><div class="a" style="left:26px;top:166px;width:110px;height:6px;border-radius:3px;background:#DDD5C4"></div>`));
function kin(parent,lines,css){const d=mk('div','a kin',parent,css);d.innerHTML=lines.map(l=>'<div>'+l.map(w=>`<span class="m"><span class="w" style="${w[1]?'color:'+w[1]:''}">${w[0]}</span></span>`).join(' ')+'</div>').join('');d._w=[...d.querySelectorAll('.w')];return d;}
function rKin(d,t,a,b,st=.07){const v=t>=a&&t<b+.7;vis(d,v);if(!v)return;d._w.forEach((s,i)=>{const k=EB(sg(t,a+i*st,a+i*st+.6));const o=EI(sg(t,b+i*.04,b+i*.04+.34));
 s.style.transform=`translateY(${lr(115,0,k)+lr(0,-125,o)}%) rotate(${lr(8,0,k)+lr(0,-4,o)}deg)`;});}
const HK1=kin(HK,[[['Business'],['cards']],[['get'],['lost.']]],`top:300px;font-size:124px;color:${CR}`);
const HK2=kin(HK,[[['A'],['scan']],[['doesn’t.',G1]]],`top:280px;font-size:150px;color:${CR}`);
const HQR=mk('div','a',HK,`left:410px;top:720px;width:260px;height:260px;border-radius:30px;border:3px solid ${G1};background:#191919;display:flex;align-items:center;justify-content:center`);const HQL=qrLive(HQR,190,CR);HQL.style.left='35px';HQL.style.top='35px';
const HSL=mk('div','a',HQR,'inset:0;border-radius:28px;overflow:hidden');const HBM=mk('div','a',HSL,`left:0;right:0;height:4px;background:${G1}`);

// ================= CAPTIONS =================
const CAPS=[['1',[[['Open'],['your']],[['QR',G2],['code',G2]]],3.55,10.05],['2',[[['They'],['scan.']],[['No',G2],['app',G2],['needed.',G2]]],10.4,19.95],['3',[[['Your'],['details,']],[['instantly',G2]]],20.35,29.95],['4',[[['Saved'],['for']],[['follow-up',G2]]],30.4,37.85]].map(c=>{
 const lab=mk('div','a stp',CAPL,'',`<span>${c[0]}</span>STEP ${c[0]} OF 4`);const k=kin(CAPL,c[1],`top:112px;font-size:100px;color:${CH}`);return {lab,k,a:c[2],b:c[3]};});

// ================= END CARD =================
const END=mk('div','a',ST,`inset:0;background:radial-gradient(1000px 800px at 50% 110%,rgba(211,175,55,.18),transparent 70%),${CH};overflow:hidden`);
const LS=.34,LX=540-LOCK_W*LS/2,LY=330;
END.insertAdjacentHTML('beforeend',`<svg class="a" width="1080" height="1350" style="left:0;top:0;overflow:visible"><defs><clipPath id="ewc"><rect id="ewr" x="0" y="-60" width="0" height="440"/></clipPath></defs><g transform="translate(${LX},${LY}) scale(${LS})"><g id="eA"><path d="${A_TOP} L ${A_BOT.slice(2)} L ${A_END.slice(2)}Z" fill="${CR}"/></g><g id="eB"><path d="${B_TOP} L ${B_BOT.slice(2)} L ${B_END.slice(2)}Z" fill="${CR}"/></g><g id="eT"><path d="${TICK}" transform="translate(116.3 0.06)" fill="${G1}"/></g><g clip-path="url(#ewc)"><path d="${WORD}" fill="${CR}" transform="translate(${WOX},${WOY}) scale(${WS})"/></g></g></svg>`);
const EK=kin(END,[[['Free'],['account:']],[['pineleap.com',G1]]],`top:520px;font-size:104px;color:${CR}`);
const EUL=mk('div','a',END,`left:290px;top:752px;height:6px;border-radius:3px;background:${G1};width:0`);
const ECT=mk('div','a',END,'left:0;right:0;top:812px;text-align:center;font:500 34px Inter;color:rgba(245,241,232,.78);line-height:1.35','Create your free account and<br>scan your first connection.');
const EBT=mk('div','a',END,`left:50%;top:950px;height:84px;padding:0 44px;border-radius:42px;background:${CR};color:${CH};display:flex;align-items:center;gap:14px;font:600 32px Switzer;transform:translateX(-50%)`,'Get started free'+SV('arr',30,CH,2.6));

// ================= RENDER =================
const CAMK=[[0,{x:540,y:675,s:1}],[7.55,{x:540,y:675,s:1}],[8.35,{x:540,y:640,s:1.42}],[10.0,{x:540,y:644,s:1.46}],[10.8,{x:540,y:675,s:1}],
 [20.35,{x:540,y:675,s:1}],[21.15,{x:540,y:700,s:1.34}],[22.7,{x:540,y:712,s:1.36}],[23.8,{x:540,y:846,s:1.34}],[27.3,{x:540,y:852,s:1.38}],[28.2,{x:540,y:675,s:1}],
 [33.5,{x:540,y:675,s:1}],[34.3,{x:540,y:664,s:1.6}],[36.9,{x:540,y:672,s:1.58}],[37.7,{x:540,y:675,s:1}]];
const P1K=[[3.05,{x:540,y:1820,s:.98,ry:0,rz:9,b:0}],[3.95,{x:540,y:860,s:1,ry:0,rz:0,b:0},EOQ],[10.2,{x:540,y:860,s:1,ry:0,rz:0,b:0}],[11.0,{x:318,y:880,s:.8,ry:16,rz:-3,b:0}],
 [15.3,{x:326,y:884,s:.8,ry:16,rz:-3,b:0}],[16.1,{x:-330,y:900,s:.74,ry:24,rz:-8,b:6},EI],[30.15,{x:-330,y:900,s:.74,ry:24,rz:-8,b:6}],[30.8,{x:540,y:860,s:1,ry:0,rz:0,b:0},EOQ],[43,{x:540,y:860,s:1,ry:0,rz:0,b:0}]];
const P2K=[[10.25,{x:1480,y:900,s:.9,ry:-24,rz:9,b:6}],[11.15,{x:770,y:872,s:.9,ry:-12,rz:3,b:0},EOQ],[15.3,{x:762,y:868,s:.9,ry:-12,rz:3,b:0}],[16.2,{x:540,y:860,s:1,ry:0,rz:0,b:0}],
 [30.1,{x:540,y:860,s:1,ry:0,rz:0,b:0}],[30.7,{x:1500,y:880,s:.9,ry:-20,rz:10,b:7},EI],[43,{x:1500,y:880,s:.9,ry:-20,rz:10,b:7}]];
function render(t){
 // camera + gentle float so nothing sits still
 const c=kf(t,CAMK,ECAM);const fl=Math.sin(t*1.3)*5;
 WORLD.style.transform=`translate(${540-c.x*c.s}px,${675-c.y*c.s+fl}px) scale(${c.s})`;GRID.style.transform=`translate(${-t*6%36}px,${-t*4%36}px)`;
 const p1=kf(t,P1K),p2=kf(t,P2K);p1.rz+=Math.sin(t*.9)*.5;p2.rz+=Math.sin(t*.8+1)*.5;placeP(P1,p1);placeP(P2,p2);vis(P1.p,t>3&&p1.x>-400);vis(P2.p,t>10.2&&p2.x<1500);
 // --- P1 screens
 const la=4.55; // app launch
 vis(HOME,t<la+.55);const hk=EOQ(sg(t,la,la+.5));HOME.style.transform=`scale(${1+.12*hk})`;HOME.style.transformOrigin=`${PLI.x+34}px ${PLI.y+34}px`;HOME.style.filter=hk>0?`brightness(${1-.5*hk})`:'';
 HIC.forEach((ic,i)=>{const k=EB(sg(t,3.35+i*.03,3.85+i*.03));ic.style.transform=`scale(${lr(.6,1,k)})`;ic.style.opacity=cl(k*1.5);});
 HIC[9].style.transform+=` scale(${1-.1*Math.max(0,1-Math.abs(t-4.42)/.12)})`;
 vis(APP,t>=la);if(t>=la){const k=hk;const ix=PLI.x,iy=PLI.y;APP.style.clipPath=`inset(${lr(iy,0,k)}px ${lr(402-ix-68,0,k)}px ${lr(874-iy-68,0,k)}px ${lr(ix,0,k)}px round ${lr(17,52,k)}px)`;
  APPI.style.transform=`translate(${lr(ix+34-201,0,k)}px,${lr(iy+34-437,0,k)}px) scale(${lr(.35,1,k)})`;APPI.style.transformOrigin='201px 437px';}
 // list build
 [AH,MYQR,SRCH,CHIPS].forEach((e,i)=>{const k=EOQ(sg(t,la+.3+i*.06,la+.8+i*.06));e.style.opacity=k;e.style.transform=`translateY(${lr(14,0,k)}px)`;});
 const ins=EOQ(sg(t,32.7,33.3)); // new row insertion
 const ex=EIO(sg(t,34.5,35.2)); // new row expands
 RW.forEach((r,i)=>{const k=EOQ(sg(t,la+.45+i*.07,la+.95+i*.07));r.style.opacity=k;r.style.transform=`translateY(${lr(24,0,k)+ins*78+ex*120}px)`;});
 vis(NEWR,t>=32.6);NEWR.style.height=(78+ex*120)+'px';NEWR.style.transform=`translateX(${lr(60,0,ins)}px)`;NEWR.style.opacity=ins;
 NEWR.style.background=`rgba(211,175,55,${(.07*ins).toFixed(3)})`;NEWP.style.transform=`scale(${EB(sg(t,33.1,33.5))})`;
 ND.forEach((d,i)=>{const k=EOQ(sg(t,34.8+i*.15,35.3+i*.15));d.style.opacity=k;d.style.transform=`translateX(${lr(16,0,k)}px)`;});
 [FUB,NOTEB].forEach((d,i)=>{const k=EB(sg(t,35.2+i*.12,35.7+i*.12));d.style.transform=`scale(${lr(.7,1,k)*(1-.07*Math.max(0,1-Math.abs(t-36.25)/.12)*(i==0))})`;d.style.opacity=cl(k*1.4);d.style.transformOrigin='0 50%';});
 CHP[1].style.background=t>33.2?'rgba(211,175,55,.18)':'#262626';CHP[1].style.color=t>33.2?G1:'#C9C9C9';CHP[1].textContent=t>33.2?'New · 1':'New';
 MYQR.style.transform+=` scale(${1-.08*Math.max(0,1-Math.abs(t-5.95)/.12)})`;
 // sheet: up at 6.05, down at 31.95
 const su=EOQ(sg(t,6.05,6.6)),sd=EIO(sg(t,31.95,32.45)),sv=su*(1-sd);
 vis(SHEET,sv>0);SHEET.style.transform=`translateY(${lr(860,0,sv)}px)`;DIM.style.opacity=.55*sv;vis(DIM,sv>0);
 APPI.style.filter=sv>0?`brightness(${1-.25*sv})`:'';if(t>=la+.5){APPI.style.transform=`scale(${1-.06*sv})`;APPI.style.transformOrigin='201px 0';APPI.style.borderRadius=(sv*24)+'px';}
 SEL.forEach((e,i)=>{if(e===QRC)return;const k=EOQ(sg(t,6.12+i*.045,6.6+i*.045));e.style.opacity=k;e.style.transform=`translateY(${lr(16,0,k)}px)`;});
 {const k=EB(sg(t,6.2,6.75));QRC.style.transform=`scale(${lr(.8,1,k)})`;QRC.style.opacity=cl(k*1.5);rQR(QRL,sg(t,6.35,7.5));}
 QSL.style.transform=`translateX(${lr(-120,330,EIO(sg(t,8.45,9.35)))}px) rotate(18deg)`;vis(QSL,t>8.4&&t<9.4);
 QRC.style.borderColor=G1;
 // banner
 const bi=EB(sg(t,31.05,31.55)),bo=EI(sg(t,32.55,32.9));vis(BAN,bi>0&&bo<1);BAN.style.transform=`translateY(${lr(-110,0,bi)+lr(0,-110,bo)}px)`;
 rTouch(T1,t,[[3.95,330,560],[4.42,PLI.x+34,PLI.y+40],[4.7,PLI.x+34,PLI.y+40],[5.5,250,140],[5.95,330,83],[6.2,330,83]],[4.42,5.95]);
 if(t>31){rTouch(T1,t,[[31.5,250,900],[31.9,201,804],[32.2,201,804]],[31.9]);}
 if(t>35.6){rTouch(T1,t,[[35.6,330,520],[36.25,140,384],[36.7,140,384]],[36.25]);}
 // --- P2 screens: camera → browser
 const bx=EOQ(sg(t,13.45,13.95));vis(CAM,t<13.95);vis(BR,t>=13.45);
 const hj=Math.sin(t*2.1)*4,hj2=Math.cos(t*1.7)*3;HELD.style.transform=`translate(${hj}px,${hj2}px) rotate(${-5+Math.sin(t*1.3)*1.2}deg) perspective(900px) rotateX(${8+Math.sin(t)*2}deg)`;
 BOK.style.transform=`translate(${hj*1.6}px,${hj2*1.6}px)`;
 const cc=EB(sg(t,11.95,12.35));vis(CORN,t>11.9);CORN.style.left=(126+hj)+'px';CORN.style.top=(161+hj2)+'px';CORN.style.transform=`scale(${lr(1.6,1,cc)})`;CORN.style.opacity=cl(cc*2);
 const qc=EB(sg(t,12.4,12.85));QCH.style.transform=`scale(${qc*(1-.08*Math.max(0,1-Math.abs(t-13.3)/.12))})`;QCH.style.opacity=cl(qc*2);
 if(t>=13.45){BR.style.clipPath=`inset(${lr(598,0,bx)}px ${lr(402-121-170,0,bx)}px ${lr(874-636,0,bx)}px ${lr(121,0,bx)}px round ${lr(19,52,bx)}px)`;}
 LBAR.style.width=(EIO(sg(t,13.9,14.7))*100)+'%';LBAR.style.opacity=1-sg(t,14.7,14.9);
 vis(SKL,t<14.9);SKL.style.opacity=1-sg(t,14.6,14.9);
 PE.forEach((e,i)=>{const k=EOQ(sg(t,14.55+i*.09,15.15+i*.09));e.style.opacity=k;e.style.transform=`translateY(${lr(26,0,k)}px)`;});
 {const k=EOQ(sg(t,14.6,15.4));PHC.style.clipPath=`inset(${lr(30,0,k)}% 0 0 0 round 18px)`;}
 const scr=EIO(sg(t,22.75,23.85));PG.style.transform=`translateY(${-300*scr}px)`;
 PR.forEach((r,i)=>{const a=21.3+i*.45;const u=Math.sin(Math.PI*sg(t,a,a+.8));r.style.transform+=` translateY(${-5*u}px) scale(${1+.025*u})`;r.style.borderColor=u>.05?`rgba(211,175,55,${(.9*u).toFixed(2)})`:'#333';});
 [SH1,SH2].forEach((s,i)=>{const a=24.1+i*1.0;const u=EIO(sg(t,a,a+.35))*(1-EIO(sg(t,a+1.6-i*.6,a+2.0-i*.6)));s.style.transform+=` translateY(${-7*u}px) scale(${1+.04*u})`;s.style.borderColor=u>.05?`rgba(211,175,55,${u.toFixed(2)})`:'#3A3A3A';s.style.boxShadow=`0 ${16*u}px ${36*u}px rgba(0,0,0,${.45*u})`;s.style.zIndex=u>0?2:1;});
 rTouch(T2,t,[[12.6,300,760],[13.3,206,617],[13.55,206,617]],[13.3]);
 if(t>24.5)rTouch(T2,t,[[24.5,330,620],[25.0,240,477],[26.0,240,477]],[25.05]);
 {const g=Math.max(0,1-Math.abs(t-26.9)/.5);BKB.style.boxShadow=g>0?`0 0 0 ${(3*g).toFixed(1)}px rgba(211,175,55,${g.toFixed(2)})`:'none';}
 // chips
 FCH.forEach((d,i)=>{const k=EB(sg(t,16.55+i*.4,17.1+i*.4)),o=EI(sg(t,19.65,19.95));vis(d,k>0&&o<1);d.style.transform=`translate(${d._x}px,${d._y+Math.sin(t*1.6+i)*6}px) translate(-50%,-50%) scale(${k*(1-o)}) rotate(${(i?3:-3)*(1-k)+(i?2:-2)}deg)`;});
 // --- hook
 const ho=EI(sg(t,3.0,3.5));vis(HK,ho<1);HK.style.transform=`translateY(${-1350*ho}px)`;HK.style.borderRadius=`0 0 ${60*ho}px ${60*ho}px`;
 rKin(HK1,t,.12,1.45,.08);rKin(HK2,t,1.62,9,.09);
 BC.forEach((d,i)=>{const [_,__,bg,r0,x0]=BC_[i];const k=EB(sg(t,.15+i*.12,.75+i*.12));const f=sg(t,1.15+i*.09,2.0+i*.09);const fy=f*f*1100,fr=r0+f*f*(i==1?-70:55)*(i==0?1:1);
  d.style.background=bg;d.style.transform=`translate(${x0-150}px,${lr(1500,880,k)+fy+Math.sin(t*2+i)*6}px) rotate(${lr(r0*3,r0,k)+(fr-r0)}deg)`;vis(d,t<2.4);});
 {const k=EB(sg(t,2.0,2.5));HQR.style.transform=`translateY(${lr(160,0,k)}px) scale(${lr(.6,1,k)})`;HQR.style.opacity=cl(k*1.6);rQR(HQL,sg(t,2.05,2.75));const b=sg(t,2.5,3.1);HBM.style.top=(b*256)+'px';vis(HBM,b>0&&b<1);}
 // --- captions
 CAPS.forEach(c=>{rKin(c.k,t,c.a,c.b,.07);const k=EOQ(sg(t,c.a-.1,c.a+.35)),o=EI(sg(t,c.b,c.b+.3));vis(c.lab,k>0&&o<1);c.lab.style.opacity=k*(1-o);c.lab.style.transform=`translateY(${lr(12,0,k)+lr(0,-20,o)}px)`;});
 TOPF.style.opacity=1;
 // --- end card (wipes up from the bottom)
 const ei=EIO(sg(t,37.85,38.45));vis(END,ei>0);END.style.clipPath=`inset(${lr(100,0,ei)}% 0 0 0 round ${lr(60,0,ei)}px ${lr(60,0,ei)}px 0 0)`;
 {const a=38.4;const mk_=EB(sg(t,a,a+.6));const g=$('eA'),gb=$('eB'),tk=$('eT');
  g.setAttribute('transform',`translate(${lr(-120,0,mk_)} 0)`);g.style.opacity=cl(mk_*2);gb.setAttribute('transform',`translate(${lr(-120,0,EB(sg(t,a+.1,a+.7)))} 0)`);gb.style.opacity=cl(sg(t,a+.1,a+.35));
  const tkk=EB(sg(t,a+.5,a+1.0));tk.setAttribute('transform',`translate(0 ${lr(-500,0,tkk)})`);tk.style.opacity=cl(tkk*3);
  $('ewr').setAttribute('width',EIO(sg(t,a+.8,a+1.5))*1900);}
 rKin(EK,t,39.35,99,.08);EUL.style.width=(EIO(sg(t,40.1,40.7))*(EUL._w||500))+'px';
 {const k=EOQ(sg(t,40.3,40.9));ECT.style.opacity=k;ECT.style.transform=`translateY(${lr(20,0,k)}px)`;const b=EB(sg(t,40.7,41.3));EBT.style.transform=`translateX(-50%) scale(${b*(1+.025*Math.sin(t*3))})`;EBT.style.opacity=cl(b*1.5);}
}
const BC_=[['','','#F5F1E8',-9,330],['','','#EDE6D6',6,560],['','','#FFFFFF',-3,790]];
window.seek=t=>render(t);
window.ready=async()=>{await document.fonts.ready;{const r=EK._w[2].getBoundingClientRect();EUL._l=r.left;EUL._w=r.width;EUL.style.left=r.left+'px';}const imgs=['cath_lg','c4','kd2','rv2','rv3','c12','c10','c2'].map(n=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=AVU(n);}));await Promise.all(imgs);render(0);};
