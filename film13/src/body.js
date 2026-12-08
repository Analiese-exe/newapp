'use strict';
// ===== PineLeap D04 · Share resources on the spot (1080x1350, pure function of time via window.seek) =====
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


// ================= SCREENS (exported 1:1 from the Pineleap MVP Figma file) =================
const FIG=n=>`assets/fig/${n}.png`;const KO=402/440;const GS=874/904;
function scr(P,name,iw,ih,sc,ox=0){const w=mk('div','a',P.s,'inset:0;background:#1C1C1C;overflow:hidden');
 const im=mk('div','a',w,`left:${ox}px;top:0;width:${(iw*sc).toFixed(2)}px;height:${(ih*sc).toFixed(2)}px;background:url(${FIG(name)}) 0 0/100% 100%`);Object.assign(w,{im,n:name,iw,ih,sc});return w;}
// crop src rect of the frame, drawn at dst (defaults to the same place)
function piece(w,r,rad=12,cover=true,cc='#1C1C1C',dst){if(typeof cover=='string'){cc=cover;cover=true;}const s=w.sc;const d=dst||r;
 const css=`left:${(d[0]*s).toFixed(2)}px;top:${(d[1]*s).toFixed(2)}px;width:${(r[2]*s).toFixed(2)}px;height:${(r[3]*s).toFixed(2)}px;`;
 if(cover)mk('div','a',w.im,css+'background:'+cc);
 return mk('div','a',w.im,css+`border-radius:${rad*s}px;background:url(${FIG(w.n)}) ${(-r[0]*s).toFixed(2)}px ${(-r[1]*s).toFixed(2)}px/${(w.iw*s).toFixed(2)}px ${(w.ih*s).toFixed(2)}px;transform-origin:50% 50%`);}
// a layer in the frame's own (native px) coordinates
const nat=w=>mk('div','a',w.im,`left:0;top:0;width:${w.iw}px;height:${w.ih}px;transform-origin:0 0;transform:scale(${w.sc})`);
function lift(d,u,amt=.045){d.style.transform=`translateY(${(-6*u).toFixed(2)}px) scale(${1+amt*u})`;d.style.boxShadow=u>.01?`0 ${(18*u).toFixed(1)}px ${(40*u).toFixed(1)}px rgba(0,0,0,${(.55*u).toFixed(2)})`:'none';d.style.zIndex=u>.01?3:1;}
const press=(t,p)=>1-.05*Math.max(0,1-Math.abs(t-p)/.12);
IC.file='<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>';

// ---------- FOUNDER PHONE (Catherine) ----------
const P1=phone(WORLD);
// Add a connection (design: 06 · Add a connection)
const ADD=scr(P1,'o_add',440,956,KO);
const ADDB=piece(ADD,[16,819,408,48],8);
const ADN=nat(ADD);
// first action row after choosing "Read our pitch deck" (labels from the sheet's own option)
const NR=mk('div','a',ADN,'left:36px;top:384px;width:308px;height:58px');
mk('div','a',NR,'left:1px;top:2px;width:40px;height:40px;border-radius:8px;background:#292929;display:flex;align-items:center;justify-content:center',SV('file',20,'#C2C2C2',1.6));
mk('div','a',NR,'left:50px;top:9px;width:258px;height:50px;background:#222');
mk('div','a',NR,'left:54px;top:11px;font:400 16px/20px Inter;color:#F4F4F4;white-space:nowrap','Read our pitch deck');
mk('div','a',NR,'left:54px;top:36px;font:400 14px/18px Inter;color:#C2C2C2;white-space:nowrap','Share a file');
// Choose the first action sheet (design frame, blurred backdrop + sheet)
const SEEB=scr(P1,'o_see',440,956,KO);
const SEES=scr(P1,'o_see',440,956,KO);SEES.style.background='none';SEES.style.clipPath=`inset(${540*KO}px 0 0 0)`;
const RAD1=piece(SEES,[22,747,22,22],11,true,'#222',[22,673]),RAD2=piece(SEES,[22,673,22,22],11,true,'#222',[22,747]);
const SDN=piece(SEES,[149,892,270,48],8);
// Show my QR code modal
const DIM=mk('div','a',P1.s,'inset:0;background:#000');
const MOD=mk('div','a',P1.s,'inset:0;box-shadow:0 -12px 40px rgba(0,0,0,.45)');
const QRS=scr(P1,'o_qr',440,956,KO);MOD.appendChild(QRS);
const QRP=piece(QRS,[104,272,232,232],14);
const QSH=mk('div','a',QRP,'inset:0;overflow:hidden;border-radius:inherit');const QSL=mk('div','a',QSH,'top:-40px;width:60px;height:300px;background:linear-gradient(90deg,rgba(211,175,55,0),rgba(246,222,138,.5),rgba(211,175,55,0))');
// Connections, with the follow-up activity panel under Wei Chen's row
const CONN=scr(P1,'conn',440,956,KO);
const CROW=[257,345,433,521].map(y=>piece(CONN,[17,y,406,78],10,false));
mk('div','a',CONN.im,`left:${16*KO}px;top:${250*KO}px;width:${408*KO}px;height:${356*KO}px;background:#1C1C1C`);CROW.forEach(d=>CONN.im.appendChild(d));
const KN=(x,y,w,h,css,html)=>mk('div','a',CROW[0],`left:${(x-17)*KO}px;top:${(y-257)*KO}px;width:${w*KO}px;height:${h*KO}px;background:#222;${css}`,html);
KN(84,300,236,22,`font:400 ${14*KO}px/${22*KO}px Inter;color:#9A9A9A;white-space:nowrap`,'<span style="color:#D9B23F">New</span> · Opened your pitch deck');
KN(340,302,70,20,`font:400 ${13*KO}px/${20*KO}px Inter;color:#818181;text-align:right`,'just now');
const FPH=206;
const FUP=mk('div','a',CONN.im,`left:${17*KO}px;top:${330*KO}px;width:${406*KO}px;height:0;overflow:hidden;background:#222;border-radius:0 0 ${10*KO}px ${10*KO}px;z-index:3`);
const FUI=mk('div','a',FUP,`left:0;top:0;width:406px;height:${FPH}px;transform-origin:0 0;transform:scale(${KO})`);
mk('div','a',FUI,'left:16px;right:16px;top:4px;height:1px;background:#303030');
const FL=[['qr','Scanned your QR code','2m ago'],['mail','Shared their email','2m ago'],['file','Opened Series A Pitch Deck','1m ago'],['bldg','Viewed your company profile','just now']].map((q,i)=>mk('div','a',FUI,`left:16px;right:16px;top:${18+i*30}px;height:22px;display:flex;align-items:center;gap:10px;font:400 14px Inter;color:#D4D4D4;border-radius:6px`,`<span style="width:22px;height:22px;border-radius:6px;background:#2C2C2C;display:flex;align-items:center;justify-content:center">${SV(q[0],13,'#D9B23F',2)}</span>${q[1]}<span style="margin-left:auto;font-size:13px;color:#818181">${q[2]}</span>`));
const FUB=mk('div','a',FUI,'left:16px;right:16px;top:146px;height:44px;border-radius:10px;background:#E2E2E2;color:#222;display:flex;align-items:center;justify-content:center;gap:9px;font:500 16px Inter;transform-origin:50% 50%',SV('send',17,'#222',2)+'Follow up');
const T1=touch(P1);

// ---------- INVESTOR PHONE (Wei Chen) ----------
const P2=phone(WORLD);
const CAM=mk('div','a',P2.s,'inset:0;background:#000');
const VF=mk('div','a',CAM,'left:0;right:0;top:96px;height:620px;overflow:hidden;background:radial-gradient(160px 120px at 20% 18%,rgba(255,196,120,.55),transparent 70%),radial-gradient(200px 160px at 85% 30%,rgba(255,220,170,.35),transparent 70%),radial-gradient(260px 200px at 60% 95%,rgba(120,90,60,.6),transparent 70%),linear-gradient(180deg,#4A3A2C,#2A221C 60%,#1C1712)');
const BOK=mk('div','a',VF,'inset:-40px');[[60,90,70,'rgba(255,210,150,.35)'],[330,60,50,'rgba(255,240,210,.3)'],[300,520,90,'rgba(255,190,120,.22)'],[40,470,60,'rgba(255,225,180,.2)'],[200,40,40,'rgba(255,255,255,.18)']].forEach(b=>mk('div','a',BOK,`left:${b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[2]}px;border-radius:50%;background:${b[3]};filter:blur(6px)`));
const HELD=mk('div','a',VF,'left:96px;top:70px;width:210px;height:440px;border-radius:34px;background:#0B0B0B;box-shadow:0 20px 40px rgba(0,0,0,.5)');
mk('div','a',HELD,`left:7px;top:7px;right:7px;bottom:7px;border-radius:28px;background:url(${FIG('o_qr')}) 0 0/100% 100%`);
const CORN=mk('div','a',VF,'left:0;top:0;width:130px;height:130px');['l t','r t','l b','r b'].forEach(c=>{const [h,v]=c.split(' ');const H_=h=='l'?'left':'right',V_=v=='t'?'top':'bottom';mk('div','a',CORN,`${H_}:0;${V_}:0;width:26px;height:26px;border-${H_}:4px solid #FFD60A;border-${V_}:4px solid #FFD60A;border-${V_}-${H_}-radius:10px`);});
const QCH=mk('div','a',CAM,'left:121px;top:598px;height:38px;padding:0 15px 0 11px;border-radius:19px;background:#FFD60A;color:#1A1A1A;display:flex;align-items:center;gap:7px;font:600 15px Inter;z-index:3',SV('compass',18,'#1A1A1A',2.2)+'pineleap.co');
mk('div','a',CAM,'left:0;right:0;top:0;height:96px;background:#000',`<div class="ps">${SB()}</div><div class="a" style="left:26px;top:58px">${SV('flash',20,'#fff',2)}</div><div class="a" style="left:50%;top:56px;margin-left:-14px;width:28px;height:28px;border-radius:14px;background:#262626;display:flex;align-items:center;justify-content:center">${SV('chevD',14,'#fff',2.4)}</div>`);
mk('div','a',CAM,'left:0;right:0;top:716px;bottom:0;background:#000',`<div class="a" style="left:0;right:0;top:12px;text-align:center;font:600 12.5px Inter;letter-spacing:.08em;color:#9A9A9A;word-spacing:18px">VIDEO <span style="color:#FFD60A">PHOTO</span> PORTRAIT</div><div class="a" style="left:50%;top:42px;width:72px;height:72px;margin-left:-36px;border-radius:50%;border:4px solid #fff;padding:4px"><div style="width:100%;height:100%;border-radius:50%;background:#fff"></div></div><div class="a" style="left:40px;top:56px;width:44px;height:44px;border-radius:9px;background:#3A3226"></div>`);
// browser: guest pages from "02 · Guest experience"
const BR=mk('div','a',P2.s,'inset:0;background:#1C1C1C');
const GOX=(402-402*GS)/2;
// sign in (email before the document opens)
const SIGN=scr(P2,'g_signin',402,904,GS,GOX);BR.appendChild(SIGN);
const SGN=nat(SIGN);
const EMC=mk('div','a',SGN,'left:26px;top:421px;width:300px;height:26px;background:#252525');
const EMT=mk('div','a',SGN,'left:32px;top:423px;height:20px;font:400 16px/20px Inter;color:#F4F4F4;white-space:nowrap;display:flex;align-items:center');
const EMS=mk('span','',EMT,'');const EMK=mk('span','',EMT,'display:inline-block;width:1.5px;height:19px;margin-left:1px;background:#D9B23F');
const CBX=mk('div','a',SGN,'left:22px;top:487px;width:20px;height:20px;border-radius:5px;background:#E2E2E2;display:flex;align-items:center;justify-content:center',SV('check',14,'#222',3));
const SCB=piece(SIGN,[20,530,362,47],10);
// the pitch deck (design: Guest — NDA deck · deck unlocked)
const DECK=scr(P2,'g_deck',402,960,1);BR.appendChild(DECK);DECK.style.boxShadow='-20px 0 40px rgba(0,0,0,.4)';
const DCV=piece(DECK,[20,156,362,232],10);const DAB=piece(DECK,[20,463,362,117],10);const DDN=piece(DECK,[20,778,362,48],10);
// company profile
const PROF=scr(P2,'g_profile',402,904,GS,GOX);BR.appendChild(PROF);PROF.style.boxShadow='-20px 0 40px rgba(0,0,0,.4)';
const PRW=[536,612,688].map(y=>piece(PROF,[20,y,362,68],12));
const VDB=mk('div','a',PROF.im,`left:${20*GS}px;top:${790*GS}px;width:${362*GS}px;height:${48*GS}px;border-radius:${10*GS}px;background:#E2E2E2;color:#222;display:flex;align-items:center;justify-content:center;gap:9px;font:500 ${(17*GS).toFixed(2)}px Inter;transform-origin:50% 50%`,'View documents'+SV('arr',17,'#222',2));
// documents list
const DOCS=scr(P2,'g_docs',402,851,1);BR.appendChild(DOCS);DOCS.style.boxShadow='-20px 0 40px rgba(0,0,0,.4)';
const DRW=[0,1,2,3].map(i=>piece(DOCS,[20,216+84*i,362,84],0));
const SKL=mk('div','a',BR,'inset:0;background:#1C1C1C');[[20,170,52,52],[20,250,330,70],[20,346,362,30],[20,400,362,52],[20,470,362,30],[20,520,362,50]].forEach(r=>mk('div','a skl',SKL,`left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`));
const URL=mk('div','a',BR,'left:0;right:0;bottom:0;height:96px;background:rgba(28,28,30,.97);border-top:1px solid #2A2A2A;z-index:6');
const UP=mk('div','a',URL,'left:16px;right:16px;top:10px;height:46px;border-radius:14px;background:#2C2C2E;display:flex;align-items:center;justify-content:center;gap:7px;font:500 16px Inter;color:#fff;overflow:hidden',SV('lock',14,'#CFCFCF',2.2)+'pineleap.co');
mk('div','a',UP,'left:12px;top:13px;font:600 15px Inter;color:#fff','<span style="font-size:12px">A</span>A');mk('div','a',UP,'right:12px;top:13px',SV('refresh',18,'#fff',2));
const LBAR=mk('div','a',UP,'left:0;bottom:0;height:3px;background:#2F80ED;width:0');
const T2=touch(P2);

// floating chips
const FCH=[['Optional email step',540,1215,18.75,21.0],['No app to download',790,1150,24.05,25.9]].map(c=>{const d=mk('div','a fchip',CAPL,'',`<span class="ck">${SV('check',20,'#141414',3)}</span>${c[0]}`);Object.assign(d,{_x:c[1],_y:c[2],_a:c[3],_b:c[4]});return d;});

// ================= THE MOMENT (expo stand) =================
const EV=mk('div','a',WORLD,'left:0;top:0;width:1080px;height:1350px');
const EVP=mk('div','a evpill',EV,'',SV('pin',26,G2,2.2)+'North West Startup Summit · Manchester');
const IAV=mk('div','a',EV,`left:90px;top:520px;width:96px;height:96px;border-radius:50%;background:${CH};color:${G1};display:flex;align-items:center;justify-content:center;font:600 36px Switzer;letter-spacing:-.02em`,'WC');
const INM=mk('div','a',EV,'left:208px;top:530px;font:600 32px Switzer;color:#1C1C1C;letter-spacing:-.01em',`Wei Chen<div style="font:500 23px Inter;color:#7A7368;margin-top:6px;letter-spacing:0">Angel investor</div>`);
const IBU=mk('div','a bub',EV,'left:90px;top:648px;background:#fff;border-radius:16px 48px 48px 48px');
const IBK=kin(IBU,[[['Can'],['you'],['send'],['me']],[['your'],['deck?',G2]]],'position:relative;left:auto;right:auto;text-align:left;font-size:68px;color:#1C1C1C;line-height:1.08');
const FAV=mk('div','a',EV,`right:90px;top:930px;width:96px;height:96px;border-radius:50%;background:url(assets/av/cath_lg.jpg) center 22%/cover;box-shadow:0 0 0 4px ${CR},0 0 0 6px ${G1}`);
const FNM=mk('div','a',EV,'right:208px;top:940px;text-align:right;font:600 32px Switzer;color:#1C1C1C;letter-spacing:-.01em',`Catherine Johnson<div style="font:500 23px Inter;color:#7A7368;margin-top:6px;letter-spacing:0">Founder · Nova Robotics</div>`);
const FBU=mk('div','a bub',EV,`right:90px;top:1058px;background:${CH};border-radius:48px 16px 48px 48px`);
const FBK=kin(FBU,[[['Of'],['course.'],['One'],['scan.',G1]]],`position:relative;left:auto;right:auto;text-align:left;font-size:60px;color:${CR};line-height:1.08`);

// ================= HOOK =================
const HK=mk('div','a',ST,`inset:0;background:radial-gradient(900px 700px at 50% 105%,rgba(211,175,55,.16),transparent 70%),${CH};overflow:hidden`);
function kin(parent,lines,css){const d=mk('div','a kin',parent,css);d.innerHTML=lines.map(l=>'<div>'+l.map(w=>`<span class="m"><span class="w" style="${w[1]?'color:'+w[1]:''}">${w[0]}</span></span>`).join(' ')+'</div>').join('');d._w=[...d.querySelectorAll('.w')];return d;}
function rKin(d,t,a,b,st=.07){const v=t>=a&&t<b+.7;vis(d,v);if(!v)return;d._w.forEach((s,i)=>{const k=EB(sg(t,a+i*st,a+i*st+.6));const o=EI(sg(t,b+i*.04,b+i*.04+.34));
 s.style.transform=`translateY(${lr(115,0,k)+lr(0,-125,o)}%) rotate(${lr(8,0,k)+lr(0,-4,o)}deg)`;});}
const HK1=kin(HK,[[['The'],['deal']],[['doesn’t'],['wait.']]],`top:360px;font-size:150px;color:${CR}`);
const HK2=kin(HK,[[['for'],['you'],['to'],['find']],[['the'],['right'],['file.',G1]]],`top:300px;font-size:104px;color:${CR}`);
const HF=[['PDF','#E5484D','Annual report','28 pages'],['PPTX','#F0A020','Pitch deck','12 slides'],['DOCX','#2F6FDB','Company profile','4 pages']].map((f,i)=>{
 const d=mk('div','a hfile',HK,'',`<div class="a" style="left:24px;top:24px;width:58px;height:70px;border-radius:8px;background:#F4F4F4"><div class="a" style="left:-6px;bottom:10px;padding:2px 6px;border-radius:4px;background:${f[1]};font:700 13px Inter;color:#fff;letter-spacing:.02em">${f[0]}</div></div><div class="a" style="left:24px;top:118px;font:600 25px Switzer;color:${CR};letter-spacing:-.01em;white-space:nowrap">${f[2]}</div><div class="a" style="left:24px;top:154px;font:500 17px Inter;color:#8E877A">${f[3]}</div>`);d._i=i;return d;});

// ================= CAPTIONS =================
const CAPS=[['pin','AT THE EVENT',[[['The'],['best'],['question']],[['at',G2],['any',G2],['event',G2]]],3.3,7.55,96],
 ['user','FOUNDER',[[['Choose'],['what']],[['they',G2],['see',G2],['first',G2]]],8.6,14.35,100],
 ['qr','INVESTOR',[[['One'],['scan.',G2]]],14.65,18.35,150],
 ['file','INVESTOR',[[['The'],['right'],['documents,']],[['right',G2],['away',G2]]],18.65,27.1,86],
 ['eye','FOUNDER',[[['Know'],['what']],[['was',G2],['opened',G2]]],27.55,33.35,100]].map(c=>{
 const lab=mk('div','a stp',CAPL,'',`<span>${SV(c[0],19,G1,2.2)}</span>${c[1]}`);const k=kin(CAPL,c[2],`top:${c[5]>120?122:112}px;font-size:${c[5]}px;color:${CH}`);return {lab,k,a:c[3],b:c[4]};});

// ================= END CARD =================
const END=mk('div','a',ST,`inset:0;background:radial-gradient(1000px 800px at 50% 110%,rgba(211,175,55,.18),transparent 70%),${CH};overflow:hidden`);
const LS=.3,LX=540-LOCK_W*LS/2,LY=455;
END.insertAdjacentHTML('beforeend',`<svg class="a" width="1080" height="1350" style="left:0;top:0;overflow:visible"><defs><clipPath id="ewc"><rect id="ewr" x="0" y="-60" width="0" height="440"/></clipPath></defs><g transform="translate(${LX},${LY}) scale(${LS})"><g id="eA"><path d="${A_TOP} L ${A_BOT.slice(2)} L ${A_END.slice(2)}Z" fill="${CR}"/></g><g id="eB"><path d="${B_TOP} L ${B_BOT.slice(2)} L ${B_END.slice(2)}Z" fill="${CR}"/></g><g id="eT"><path d="${TICK}" transform="translate(116.3 0.06)" fill="${G1}"/></g><g clip-path="url(#ewc)"><path d="${WORD}" fill="${CR}" transform="translate(${WOX},${WOY}) scale(${WS})"/></g></g></svg>`);
const EK=kin(END,[[['Share'],['your'],['first'],['resource']],[['pineleap.com',G1]]],`top:640px;font-size:60px;color:${CR};line-height:1.25`);
const EUL=mk('div','a',END,`left:290px;top:802px;height:4px;border-radius:2px;background:${G1};width:0`);

// ================= RENDER =================
const C0={x:540,y:675,s:1};
const CAMK=[[0,C0],[9.6,C0],[10.3,{x:540,y:1031,s:1.3}],[11.85,{x:540,y:1034,s:1.3}],[12.5,C0],[13.45,C0],[14.1,{x:540,y:647,s:1.42}],[14.5,{x:540,y:649,s:1.43}],[15.1,C0],
 [18.65,C0],[19.25,{x:540,y:804,s:1.3}],[21.0,{x:540,y:807,s:1.3}],[21.55,C0],[21.75,C0],[22.35,{x:540,y:631,s:1.32}],[23.15,{x:540,y:634,s:1.32}],[23.65,C0],
 [26.05,C0],[26.55,{x:540,y:715,s:1.25}],[27.15,{x:540,y:717,s:1.25}],[27.75,C0],[28.75,C0],[29.45,{x:540,y:699,s:1.4}],[31.2,{x:540,y:703,s:1.4}],[31.8,{x:540,y:760,s:1.15}],[34,{x:540,y:764,s:1.15}]];
const PR={x:540,y:860,s:1,ry:0,rz:0,b:0},PL={x:318,y:880,s:.8,ry:16,rz:-3,b:0},PLX={x:-330,y:900,s:.74,ry:24,rz:-8,b:6};
const P1K=[[7.75,{x:540,y:1820,s:.98,ry:0,rz:9,b:0}],[8.55,PR,EOQ],[14.55,PR],[15.3,PL],[17.95,{...PL,x:326,y:884}],[18.65,PLX,EI],[27.2,PLX],[27.85,PR,EOQ],[40,PR]];
const P2K=[[14.5,{x:1480,y:900,s:.9,ry:-24,rz:9,b:6}],[15.25,{x:770,y:872,s:.9,ry:-12,rz:3,b:0},EOQ],[17.95,{x:762,y:868,s:.9,ry:-12,rz:3,b:0}],[18.65,PR],[27.1,PR],[27.7,{x:1500,y:880,s:.9,ry:-20,rz:10,b:7},EI],[40,{x:1500,y:880,s:.9,ry:-20,rz:10,b:7}]];
const slideUp=(el,t,a,b)=>{const k=EOQ(sg(t,a,a+.5)),o=EIO(sg(t,b,b+.45));const v=k*(1-o);vis(el,v>0);el.style.transform=`translateY(${(874*(1-v)).toFixed(1)}px)`;return v;};
const pushIn=(el,under,t,a)=>{const k=EOQ(sg(t,a,a+.5));vis(el,k>0);el.style.transform=`translateX(${(402*(1-k)).toFixed(1)}px)`;if(under&&k>0){under.style.transform=`translateX(${(-110*k).toFixed(1)}px)`;under.style.filter=`brightness(${(1-.4*k).toFixed(3)})`;}return k;};
function touches(d,t,segs){const s=segs.find(q=>t>=q[0][0]-.01&&t<q[0][q[0].length-1][0]);if(!s){vis(d,false);return;}rTouch(d,t,s[0],s[1]);}
const EMAIL='wei@chencapital.co';
function render(t){
 const c=kf(t,CAMK,ECAM);const fl=Math.sin(t*1.3)*5;
 WORLD.style.transform=`translate(${540-c.x*c.s}px,${675-c.y*c.s+fl}px) scale(${c.s})`;GRID.style.transform=`translate(${-t*6%36}px,${-t*4%36}px)`;
 const p1=kf(t,P1K),p2=kf(t,P2K);p1.rz+=Math.sin(t*.9)*.5;p2.rz+=Math.sin(t*.8+1)*.5;placeP(P1,p1);placeP(P2,p2);vis(P1.p,t>7.7&&p1.x>-400);vis(P2.p,t>14.45&&p2.x<1500);
 {const k=EOQ(sg(t,7.55,8.0));TOPF.style.opacity=k;vis(TOPF,k>0);}
 // ---- the moment at the stand
 {const o=EI(sg(t,7.6,8.15));vis(EV,t>2.6&&o<1);EV.style.transform=`translateY(${-260*o}px)`;EV.style.opacity=1-o;
  const p=EB(sg(t,3.35,3.85));EVP.style.transform=`translate(-50%,${lr(-30,0,p)}px) scale(${lr(.7,1,p)})`;EVP.style.opacity=cl(p*2);
  const a=EB(sg(t,3.6,4.1));IAV.style.transform=`scale(${a})`;INM.style.opacity=cl(sg(t,3.75,4.1));INM.style.transform=`translateX(${lr(-20,0,EOQ(sg(t,3.75,4.25)))}px)`;
  const b=EB(sg(t,3.85,4.35));IBU.style.transform=`scale(${lr(.6,1,b)})`;IBU.style.opacity=cl(b*2);rKin(IBK,t,4.0,99,.08);
  const f=EB(sg(t,5.6,6.1));FAV.style.transform=`scale(${f})`;FNM.style.opacity=cl(sg(t,5.75,6.1));FNM.style.transform=`translateX(${lr(20,0,EOQ(sg(t,5.75,6.25)))}px)`;
  const g=EB(sg(t,5.85,6.35));FBU.style.transform=`scale(${lr(.6,1,g)})`;FBU.style.opacity=cl(g*2);rKin(FBK,t,6.0,99,.09);}
 // ---- founder: Add a connection → choose first action → Show my QR code
 vis(ADD,t<18.7);vis(CONN,t>=18.7);
 {const k=EB(sg(t,12.25,12.7));vis(NR,k>0);NR.style.opacity=cl(k*1.5);NR.style.transform=`translateY(${lr(10,0,k)}px)`;}
 ADDB.style.transform=`scale(${press(t,12.9)})`;
 {const u=EOQ(sg(t,9.65,10.15)),d=EIO(sg(t,11.85,12.3));const v=u*(1-d);vis(SEEB,v>0);vis(SEES,v>0);SEEB.style.opacity=v;SEES.im.style.transform=`translateY(${(480*KO*(1-v)).toFixed(1)}px)`;}
 {const k=sg(t,10.95,11.1);RAD1.style.opacity=k;RAD2.style.opacity=k;RAD2.style.transform=`scale(${1+.25*Math.sin(Math.PI*sg(t,10.95,11.3))})`;SDN.style.transform=`scale(${press(t,11.7)})`;}
 const mv=slideUp(MOD,t,13.05,99);vis(DIM,mv>0);DIM.style.opacity=.5*mv;
 {const k=EB(sg(t,13.35,13.9));QRP.style.transform=`scale(${lr(.78,1,k)})`;QRP.style.opacity=cl(k*1.6);}
 QSL.style.transform=`translateX(${lr(-90,240,EIO(sg(t,14.0,14.7)))}px) rotate(18deg)`;vis(QSL,t>13.95&&t<14.75);
 touches(T1,t,[[[[9.0,300,560],[9.5,344,371],[9.75,344,371],[10.4,200,640],[10.9,119,693],[11.2,160,760],[11.7,259,837],[11.95,259,837],[12.45,240,820],[12.9,201,770],[13.15,201,770]],[9.5,10.9,11.7,12.9]]]);
 // Connections: rows arrive, Wei Chen's activity panel opens
 {const fo=EIO(sg(t,28.85,29.4));FUP.style.height=(FPH*KO*fo).toFixed(2)+'px';
  CROW.forEach((d,i)=>{const k=EOQ(sg(t,27.95+i*.07,28.45+i*.07));d.style.opacity=k;const sh=i?FPH*KO*fo:0;d.style.transform=`translateY(${(lr(30,0,k)+sh).toFixed(2)}px)`;d.style.zIndex=i==0?4:2;
   d.style.borderRadius=i==0?`${10*KO}px ${10*KO}px ${(10*KO*(1-fo)).toFixed(2)}px ${(10*KO*(1-fo)).toFixed(2)}px`:'';});
  FUP.style.boxShadow=`0 ${16*fo}px ${36*fo}px rgba(0,0,0,${.45*fo})`;
  FL.forEach((d,i)=>{const k=EOQ(sg(t,29.1+i*.14,29.55+i*.14));d.style.opacity=k;d.style.transform=`translateX(${lr(14,0,k)}px)`;
   const h=i==2?Math.sin(Math.PI*sg(t,30.1,31.4)):0;d.style.background=h>.01?`rgba(217,178,63,${(.16*h).toFixed(3)})`:'';d.style.boxShadow=h>.01?`0 0 0 4px rgba(217,178,63,${(.16*h).toFixed(3)})`:'';});
  const k=EB(sg(t,29.7,30.15));FUB.style.transform=`scale(${lr(.85,1,k)*(1+.035*Math.sin(Math.PI*sg(t,31.6,31.95)))})`;FUB.style.opacity=cl(k*1.5);}
 // ---- investor: camera → sign in → pitch deck → company profile → documents
 const bx=EOQ(sg(t,16.75,17.25));vis(CAM,t<17.25);vis(BR,t>=16.75);
 const hj=Math.sin(t*2.1)*4,hj2=Math.cos(t*1.7)*3;HELD.style.transform=`translate(${hj}px,${hj2}px) rotate(${-5+Math.sin(t*1.3)*1.2}deg) perspective(900px) rotateX(${8+Math.sin(t)*2}deg)`;
 BOK.style.transform=`translate(${hj*1.6}px,${hj2*1.6}px)`;
 const cc=EB(sg(t,15.6,16.0));vis(CORN,t>15.55&&t<17.0);CORN.style.left=(136+hj)+'px';CORN.style.top=(185+hj2)+'px';CORN.style.transform=`scale(${lr(1.6,1,cc)})`;CORN.style.opacity=cl(cc*2);
 const qc=EB(sg(t,16.0,16.4));QCH.style.transform=`scale(${qc*press(t,16.6)})`;QCH.style.opacity=cl(qc*2);
 if(t>=16.75){BR.style.clipPath=`inset(${lr(598,0,bx)}px ${lr(402-121-170,0,bx)}px ${lr(874-636,0,bx)}px ${lr(121,0,bx)}px round ${lr(19,52,bx)}px)`;}
 LBAR.style.width=(EIO(sg(t,17.25,17.85))*100)+'%';LBAR.style.opacity=1-sg(t,17.85,18.0);
 URL.style.transform=`translateY(${(100*EIO(sg(t,18.4,18.8))).toFixed(1)}px)`;vis(URL,t<18.8);
 {const k=EOQ(sg(t,17.75,18.3));vis(SKL,k<1);SKL.style.opacity=1-k;SIGN.im.style.transform=`translateY(${lr(18,0,k)}px)`;}
 {const n=Math.round(EMAIL.length*sg(t,19.35,20.15));EMS.textContent=EMAIL.slice(0,n);vis(EMC,t>19.15);vis(EMT,t>19.15);EMK.style.opacity=(t<20.3&&(t<20.15||Math.floor(t*3)%2==0))?1:0;
  const k=EB(sg(t,20.45,20.8));vis(CBX,k>0);CBX.style.transform=`scale(${k})`;SCB.style.transform=`scale(${press(t,20.95)})`;}
 pushIn(DECK,SIGN,t,21.1);
 {const u=Math.sin(Math.PI*sg(t,22.2,23.2));lift(DCV,u,.04);const v=Math.sin(Math.PI*sg(t,22.75,23.45));lift(DAB,v,.03);DDN.style.transform=`scale(${press(t,23.55)})`;}
 pushIn(PROF,DECK,t,23.7);
 PRW.forEach((r,i)=>{const a=24.25+i*.3;const u=Math.sin(Math.PI*sg(t,a,a+.65));lift(r,u,.035);});
 {const g=Math.sin(Math.PI*sg(t,25.1,25.5));VDB.style.transform=`scale(${(1+.04*g)*press(t,25.6)})`;}
 pushIn(DOCS,PROF,t,25.75);
 DRW.forEach((r,i)=>{const a=26.3+i*.2;const u=Math.sin(Math.PI*sg(t,a,a+.6));lift(r,u,.035);});
 touches(T2,t,[[[[16.05,300,760],[16.6,206,617],[16.85,206,617]],[16.6]],
  [[[18.8,300,620],[19.1,201,419],[19.4,201,419],[20.2,110,470],[20.45,38,481],[20.65,38,481],[20.95,201,541],[21.15,201,541]],[19.1,20.45,20.95]],
  [[[23.1,300,660],[23.55,201,801],[23.75,201,801]],[23.55]],
  [[[25.15,300,620],[25.6,201,787],[25.8,201,787]],[25.6]]]);
 // chips
 FCH.forEach((d,i)=>{const k=EB(sg(t,d._a,d._a+.55)),o=EI(sg(t,d._b,d._b+.25));vis(d,k>0&&o<1);d.style.transform=`translate(${d._x}px,${d._y+Math.sin(t*1.6+i)*6}px) translate(-50%,-50%) scale(${k*(1-o)}) rotate(${(i?3:-3)*(1-k)+(i?2:-2)}deg)`;});
 // ---- hook
 const ho=EI(sg(t,2.75,3.2));vis(HK,ho<1);HK.style.transform=`translateY(${-1350*ho}px)`;HK.style.borderRadius=`0 0 ${60*ho}px ${60*ho}px`;
 rKin(HK1,t,.1,1.35,.08);rKin(HK2,t,1.5,9,.07);
 HF.forEach((d,i)=>{const k=EB(sg(t,1.75+i*.09,2.25+i*.09));const hl=i==1?EOQ(sg(t,2.3,2.6)):0;
  d.style.transform=`translate(${[110,400,690][i]}px,${lr(1000,800,k)-26*hl}px) rotate(${lr([-10,4,10][i],[-3,0,3][i],k)}deg) scale(${1+.08*hl})`;d.style.opacity=cl(k*1.5)*(i==1?1:1-.45*EOQ(sg(t,2.3,2.6)));
  if(i==1){d.style.borderColor=`rgba(211,175,55,${hl})`;}});
 // ---- captions
 CAPS.forEach(c=>{rKin(c.k,t,c.a,c.b,.06);const k=EOQ(sg(t,c.a-.1,c.a+.35)),o=EI(sg(t,c.b,c.b+.3));vis(c.lab,k>0&&o<1);c.lab.style.opacity=k*(1-o);c.lab.style.transform=`translateY(${lr(12,0,k)+lr(0,-20,o)}px)`;});
 // ---- end card
 const E0=33.45;const ei=EIO(sg(t,E0,E0+.55));vis(END,ei>0);END.style.clipPath=`inset(${lr(100,0,ei)}% 0 0 0 round ${lr(60,0,ei)}px ${lr(60,0,ei)}px 0 0)`;
 {const a=E0+.5;const m_=EB(sg(t,a,a+.6));const g=$('eA'),gb=$('eB'),tk=$('eT');
  g.setAttribute('transform',`translate(${lr(-120,0,m_)} 0)`);g.style.opacity=cl(m_*2);gb.setAttribute('transform',`translate(${lr(-120,0,EB(sg(t,a+.1,a+.7)))} 0)`);gb.style.opacity=cl(sg(t,a+.1,a+.35));
  const tkk=EB(sg(t,a+.5,a+1.0));tk.setAttribute('transform',`translate(0 ${lr(-500,0,tkk)})`);tk.style.opacity=cl(tkk*3);
  $('ewr').setAttribute('width',EIO(sg(t,a+.8,a+1.5))*1900);}
 rKin(EK,t,E0+1.35,99,.07);EUL.style.width=(EIO(sg(t,E0+2.1,E0+2.7))*(EUL._w||400))+'px';
}
window.seek=t=>render(t);
window.ready=async()=>{await document.fonts.ready;{const r=EK._w[4].getBoundingClientRect();EUL._w=r.width;EUL.style.left=r.left+'px';}
 await Promise.all(['o_add','o_see','o_qr','conn','g_signin','g_deck','g_profile','g_docs'].map(n=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=FIG(n);})));render(0);};
