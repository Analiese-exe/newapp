'use strict';
// ===== PineLeap D04 · Share resources (VO cut) (1080x1350, pure function of time via window.seek) =====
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

// ================= D04 · voice-over cut: floating, redesigned UI, bursts of colour =================
const VO=window.CUES.voT; // key -> [start,end]
const ST=$('stage');
const C_PPT='#F26B3A',C_PDF='#E5484D',C_DOC='#3E7BFA',C_XLS='#22A06B',C_PUR='#A68AE0',C_LAV='#C4ABE5',C_PINK='#FF7AA8';
const PAL=[G1,C_PPT,C_DOC,C_XLS,C_PUR,C_PINK];
IC.file='<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>';
IC.up='<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>';IC.plus='<path d="M12 5v14M5 12h14"/>';IC.clip='<path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"/>';
IC.slash='<path d="M4 4l16 16"/>';IC.app='<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M11 18h2"/>';
IC.lockO='<rect x="5" y="11" width="14" height="10" rx="2"/>';IC.shk='<path d="M8 11V7a4 4 0 0 1 8 0v4"/>';
IC.bars='<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>';IC.mail='<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>';

// ---------- kinetic type ----------
function kin(parent,lines,css){const d=mk('div','a kin',parent,css);d.innerHTML=lines.map(l=>'<div>'+l.map(w=>`<span class="m"><span class="w" style="${w[1]?'color:'+w[1]:''}">${w[0]}</span></span>`).join(' ')+'</div>').join('');d._w=[...d.querySelectorAll('.w')];return d;}
function rKin(d,t,a,b,st=.07){const v=t>=a&&t<b+.7;vis(d,v);if(!v)return;d._w.forEach((s,i)=>{const k=EB(sg(t,a+i*st,a+i*st+.5));const o=EI(sg(t,b+i*.03,b+i*.03+.3));
 s.style.transform=`translateY(${lr(115,0,k)+lr(0,-125,o)}%) rotate(${lr(8,0,k)+lr(0,-4,o)}deg)`;});}
// words land in step with the voice: line key k
const vst=(k,n,f=.85)=>(VO[k][1]-VO[k][0])*f/n;
function HL(parent,lines,col,size=92,top=104){return kin(parent,lines,`top:${top}px;font-size:${size}px;color:${col}`);}
function rHL(d,t,k,end,f){rKin(d,t,VO[k][0]-.05,end,vst(k,d._w.length,f));}

// ---------- bursts: confetti + ring ----------
function burst(par,x,y,cols,n=18,R=230,seed=1,ring=true){const b=mk('div','a',par,`left:${x}px;top:${y}px;width:0;height:0;z-index:20`);b._p=[];b._R=R;
 for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2+hash(seed*13+i)*.6;const r=R*(.55+.65*hash(seed*7+i));const sh=i%3;const sz=10+hash(i*5+seed)*16;
  const d=mk('div','a',b,`left:${-sz/2}px;top:${-sz/2}px;width:${sz}px;height:${sh==2?sz*.38:sz}px;border-radius:${sh==1?3:sz}px;background:${cols[i%cols.length]}`);b._p.push([d,a,r,hash(i*3+seed)*360]);}
 if(ring){b._r=mk('div','a',b,`left:-60px;top:-60px;width:120px;height:120px;border-radius:50%;border:7px solid ${cols[0]}`);}
 return b;}
function rBurst(b,t,t0,dur=.85){const k=sg(t,t0,t0+dur);const on=k>0&&k<1;vis(b,on);if(!on)return;const e=EO(k);
 b._p.forEach(([d,a,r,rot])=>{d.style.transform=`translate(${(Math.cos(a)*r*e).toFixed(1)}px,${(Math.sin(a)*r*e+60*k*k).toFixed(1)}px) rotate(${(rot+260*k).toFixed(0)}deg) scale(${(1-k*.85).toFixed(3)})`;d.style.opacity=1-k*k;});
 if(b._r){const kr=sg(t,t0,t0+dur*.7);b._r.style.transform=`scale(${(.15+EO(kr)*b._R*1.7/120).toFixed(3)})`;b._r.style.opacity=(1-kr).toFixed(3);b._r.style.borderWidth=(7*(1-kr)+1)+'px';}}
const BURSTS=[];const BU=(par,x,y,cols,t0,o={})=>{const b=burst(par,x,y,cols,o.n||18,o.R||230,o.seed||BURSTS.length+1,o.ring!==false);BURSTS.push([b,t0,o.dur||.85]);return b;};

// ---------- scenes ----------
const SC=[];
function scene(a,bg,tr){const s=mk('div','a',ST,`inset:0;overflow:hidden;background:${bg}`);const c=mk('div','a',s,'left:0;top:0;width:1080px;height:1350px;transform-origin:540px 700px');Object.assign(s,{c,a,tr});SC.push(s);return s;}
const pop=(t,a,d=.45)=>EB(sg(t,a,a+d));const press=(t,p)=>1-.06*Math.max(0,1-Math.abs(t-p)/.12);
const blob=(par,x,y,r,col,op=.5)=>mk('div','a',par,`left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px;border-radius:50%;background:radial-gradient(circle,${col} 0%,transparent 68%);opacity:${op}`);
const dots=(par,col)=>mk('div','a',par,`inset:-100px;background-image:radial-gradient(${col} 1.6px,transparent 1.9px);background-size:40px 40px`);
function fileIcon(type,col,w=64){const h=w*1.25;return `<div class="fic" style="width:${w}px;height:${h}px;border-radius:${w*.14}px"><div class="a" style="right:0;top:0;width:${w*.32}px;height:${w*.32}px;background:linear-gradient(225deg,transparent 50%,rgba(0,0,0,.12) 50%)"></div><div class="a" style="left:${-w*.12}px;bottom:${h*.16}px;padding:${w*.04}px ${w*.1}px;border-radius:${w*.07}px;background:${col};font:700 ${w*.2}px Inter;color:#fff;letter-spacing:.02em">${type}</div></div>`;}

// ===== S0 · HOOK (dark, files swirl, the right one locks in) =====
const S0=scene(0,CH);
blob(S0.c,540,900,700,'rgba(211,175,55,.22)',1);
const SW=mk('div','a',S0.c,'left:540px;top:900px;width:0;height:0');
const FT=[['PDF',C_PDF],['PPTX',C_PPT],['DOCX',C_DOC],['XLSX',C_XLS]];
const SWC=[...Array(16)].map((_,i)=>{const f=FT[i%4];const d=mk('div','a swc',SW,'',fileIcon(f[0],f[1],58)+`<div class="a" style="left:18px;top:104px;width:${70+hash(i)*50}px;height:9px;border-radius:5px;background:#3A3A3A"></div><div class="a" style="left:18px;top:122px;width:${50+hash(i+9)*40}px;height:9px;border-radius:5px;background:#2E2E2E"></div>`);
 d._a=i/16*Math.PI*2;d._r=250+hash(i*3)*170;d._s=.75+hash(i*7)*.4;d._z=hash(i*11);return d;});
const HERO=mk('div','a hero',S0.c,'',`<div class="a" style="left:34px;top:34px">${fileIcon('PPTX',C_PPT,92)}</div><div class="a" style="left:34px;top:190px;font:600 40px Switzer;color:${CH};letter-spacing:-.02em">Pitch deck</div><div class="a" style="left:34px;top:242px;font:500 22px Inter;color:#7A7368">Series A · 12 slides</div><div class="a" style="right:30px;top:34px;width:52px;height:52px;border-radius:50%;background:${G1};display:flex;align-items:center;justify-content:center">${SV('check',28,CH,3)}</div>`);
const HK1=HL(S0.c,[[['The'],['deal']],[['doesn’t'],['wait']]],CR,150,150);
const HK2=HL(S0.c,[[['for'],['you'],['to'],['find']],[['the'],['right',G1],['file.',G1]]],CR,104,170);
const HB=BU(S0.c,540,900,[G1,CR,C_PPT,G2],2.62,{R:330,n:24});

// ===== S1 · THE QUESTION (cream, speech bubble burst) =====
const S1=scene(3.35,CR,{k:'iris',x:540,y:900,d:.55});
blob(S1.c,880,260,420,'rgba(211,175,55,.35)',1);blob(S1.c,120,1180,460,'rgba(166,138,224,.30)',1);dots(S1.c,'rgba(14,14,14,.08)');
const Q0=kin(S1.c,[[['So'],['when'],['an'],['investor'],['asks…']]],`top:150px;font-size:56px;color:#6B6455`);
const QPILL=mk('div','a pill',S1.c,'left:540px;top:262px',SV('pin',26,G2,2.2)+'North West Startup Summit');
const QAV=mk('div','a',S1.c,`left:96px;top:392px;width:112px;height:112px;border-radius:50%;background:${CH};color:${G1};display:flex;align-items:center;justify-content:center;font:600 42px Switzer;box-shadow:0 0 0 6px ${CR},0 0 0 9px ${C_PUR}`,'WC');
const QNM=mk('div','a',S1.c,'left:232px;top:406px;font:600 34px Switzer;color:#1C1C1C',`Wei Chen<div style="font:500 24px Inter;color:#7A7368;margin-top:6px">Angel investor</div>`);
const QB=mk('div','a bub',S1.c,'left:96px;top:540px;background:#fff;border-radius:18px 60px 60px 60px;transform-origin:0 0');
const QBK=kin(QB,[[['Can'],['you'],['send'],['me']],[['your'],['deck?',C_PUR]]],'position:relative;left:auto;right:auto;text-align:left;font-size:104px;color:#1C1C1C;line-height:1.05');
const QBU=BU(S1.c,760,760,[C_PUR,G1,C_PPT,C_DOC,C_PINK],6.55,{R:380,n:26});
const QA=HL(S1.c,[[['Answer'],['on']],[['the',G2],['spot.',G2]]],CH,150,930);
const QAU=mk('div','a',S1.c,`left:300px;top:1258px;height:12px;border-radius:6px;background:${G1};width:0`);

// ===== S2 · ADD RESOURCES (charcoal, files fly into a redesigned resources panel) =====
const S2=scene(8.45,'#121212',{k:'up',d:.55});
blob(S2.c,540,760,640,'rgba(211,175,55,.16)',1);dots(S2.c,'rgba(255,255,255,.05)');
const A_H=HL(S2.c,[[['Add'],['your']],[['resources'],['once.',G1]]],CR,96,96);
const RP=mk('div','a panel',S2.c,'left:120px;top:400px;width:840px;height:820px');
mk('div','a',RP,'left:44px;top:40px;font:600 40px Switzer;color:#F4F4F4;letter-spacing:-.02em','Resources');
mk('div','a',RP,'left:44px;top:94px;font:500 22px Inter;color:#8C8C8C','Nova Robotics · shared from your profile');
const RADD=mk('div','a',RP,`right:40px;top:44px;height:60px;padding:0 26px 0 20px;border-radius:30px;background:${G1};color:${CH};display:flex;align-items:center;gap:10px;font:600 23px Inter`,SV('plus',24,CH,2.6)+'Add');
const DZ=mk('div','a',RP,'left:40px;top:160px;width:760px;height:200px;border-radius:26px;background:rgba(255,255,255,.025)');
DZ.innerHTML=`<svg class="a" width="760" height="200" style="left:0;top:0"><rect id="dzr" x="2" y="2" width="756" height="196" rx="25" fill="none" stroke="#4A4A4A" stroke-width="3" stroke-dasharray="14 12"/></svg><div class="a" style="left:0;right:0;top:46px;display:flex;flex-direction:column;align-items:center;gap:14px;font:500 24px Inter;color:#9A9A9A"><span id="dzi" style="width:64px;height:64px;border-radius:50%;background:#262626;display:flex;align-items:center;justify-content:center">${SV('up',30,G1,2.4)}</span>Drop files here</div>`;
const RES=[['PPTX',C_PPT,'Series A Pitch Deck','12 slides · 8.4 MB','a2',-1],['DOCX',C_DOC,'Company profile','4 pages · 1.2 MB','a3',1],['XLSX',C_XLS,'Financials FY24','3 sheets · 640 KB','a4',0]].map((r,i)=>{
 const row=mk('div','a rrow',RP,`left:40px;top:${392+i*128}px`,`<div class="a" style="left:22px;top:16px">${fileIcon(r[0],r[1],60)}</div><div class="a" style="left:110px;top:22px;font:600 28px Inter;color:#F4F4F4">${r[2]}</div><div class="a" style="left:110px;top:62px;font:500 20px Inter;color:#8C8C8C">${r[3]}</div><div class="a bar" style="left:110px;top:96px;width:520px"><div class="a" style="left:0;top:0;bottom:0;width:0;border-radius:3px;background:${r[1]}"></div></div><div class="a rck" style="right:26px;top:30px;background:${r[1]}">${SV('check',26,'#fff',3.2)}</div>`);
 row._bar=row.querySelector('.bar>div');row._ck=row.querySelector('.rck');row._bt=row.querySelector('.bar');
 const fly=mk('div','a flyf',S2.c,'',`<div class="a" style="left:40px;top:40px">${fileIcon(r[0],r[1],120)}</div><div class="a" style="left:40px;top:250px;font:600 38px Switzer;color:${CH};letter-spacing:-.02em;white-space:nowrap">${r[2].replace('Series A ','')}</div>`);
 const L=VO[r[4]][0]+.15;return {row,fly,L,dir:r[5],col:r[1],b:BU(S2.c,540,660,[r[1],G1,CR],L+.38,{R:300,n:20,seed:40+i})};});
const RCH=mk('div','a',S2.c,`left:540px;top:1262px;height:64px;padding:0 30px;border-radius:32px;background:${CR};color:${CH};display:flex;align-items:center;gap:12px;font:600 26px Inter;white-space:nowrap`,`<span style="width:36px;height:36px;border-radius:50%;background:${C_XLS};display:flex;align-items:center;justify-content:center">${SV('check',20,'#fff',3.2)}</span>3 resources ready to share`);
const RSHB=mk('div','a',RP,`right:40px;top:44px;height:60px;padding:0 26px 0 20px;border-radius:30px;background:${CR};color:${CH};display:flex;align-items:center;gap:10px;font:600 23px Inter`,SV('qr',24,CH,2.4)+'Share');

// ===== S3 · SHARE (gold, files fold into one QR, viewfinder locks on) =====
const S3=scene(14.35,G1,{k:'iris',x:820,y:474,d:.6});
blob(S3.c,540,820,620,'rgba(255,248,225,.55)',1);dots(S3.c,'rgba(14,14,14,.07)');
const S_H=HL(S3.c,[[['Share'],['them'],['all']],[['with'],['one'],['scan.','#FFF8E6']]],CH,96,96);
const QC=mk('div','a',S3.c,`left:260px;top:450px;width:560px;height:560px;border-radius:56px;background:${CH};box-shadow:0 50px 100px rgba(80,55,0,.35)`);
const QM=[];{const m=400/21;QRG.forEach((row,y)=>[...row].forEach((v,x)=>{if(v!='1')return;const fin=(x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13);
 const d=mk('div','a',QC,`left:${80+x*m}px;top:${80+y*m}px;width:${m+.5}px;height:${m+.5}px;border-radius:${fin?2:m*.3}px`);const ds=Math.hypot(x-10,y-10)/14;QM.push({d,x,y,o:fin?hash(x*31+y)*.1:.12+ds*.4+hash(x*7+y*13)*.15,c:PAL[Math.floor(hash(x*17+y*29)*PAL.length)]});}));}
const QSW=mk('div','a',QC,'inset:0;border-radius:56px;overflow:hidden');const QSL=mk('div','a',QSW,'top:-60px;width:90px;height:700px;background:linear-gradient(90deg,rgba(255,248,225,0),rgba(255,248,225,.45),rgba(255,248,225,0))');
const SFI=RES.map((r,i)=>mk('div','a',S3.c,'',fileIcon(['PPTX','DOCX','XLSX'][i],r.col,90)));
const VFD=mk('div','a',S3.c,'left:540px;top:730px;width:0;height:0');['l t','r t','l b','r b'].forEach(c=>{const [h,v]=c.split(' ');const d=mk('div','a',VFD,`width:90px;height:90px;border-${h=='l'?'left':'right'}:12px solid ${CH};border-${v=='t'?'top':'bottom'}:12px solid ${CH};border-${v=='t'?'top':'bottom'}-${h=='l'?'left':'right'}-radius:34px`);d._h=h;d._v=v;});
const VCH=mk('div','a',S3.c,`left:540px;top:1048px;height:62px;padding:0 28px 0 18px;border-radius:31px;background:${CH};color:${CR};display:flex;align-items:center;gap:10px;font:600 25px Inter;white-space:nowrap`,SV('link',24,G1,2.4)+'pineleap.co/r/x8j9q2');
const NOS=[['app','No app',16.42,330],['clip','No attachments',16.95,700]].map(n=>{const d=mk('div','a nochip',S3.c,`left:${n[3]}px;top:1196px`,`<span class="a" style="position:relative;width:46px;height:46px">${SV(n[0],40,CH,2.2)}<span class="a" style="left:0;top:0">${SV('slash',46,C_PDF,3.4)}</span></span>${n[1]}`);d._t=n[2];d._b=BU(S3.c,n[3],1196,[CH,CR,C_PDF,'#fff'],n[2]+.05,{R:200,n:16,seed:70+n[3]});return d;});
const SCB=BU(S3.c,540,730,[CH,'#FFF8E6',C_PUR,C_PPT],15.95,{R:420,n:26});

// ===== S4 · EMAIL FIRST (cream, redesigned unlock card) =====
const S4=scene(18.45,'#F7F3EA',{k:'up',d:.55});
blob(S4.c,920,1150,520,'rgba(62,123,250,.20)',1);blob(S4.c,140,420,460,'rgba(211,175,55,.30)',1);dots(S4.c,'rgba(14,14,14,.07)');
const E_H1=HL(S4.c,[[['Want'],['to'],['know']],[['who’s',C_DOC],['looking?',C_DOC]]],CH,96,96);
const E_H2=HL(S4.c,[[['Ask'],['for'],['an']],[['email',G2],['first.',G2]]],CH,96,96);
const EPEEK=[['PPTX',C_PPT,-14,-120],['DOCX',C_DOC,0,0],['XLSX',C_XLS,14,120]].map(p=>mk('div','a peek',S4.c,'',`<div class="a" style="left:26px;top:26px">${fileIcon(p[0],p[1],70)}</div><div class="a" style="left:26px;top:132px;width:150px;height:12px;border-radius:6px;background:#E6E0D2"></div><div class="a" style="left:26px;top:156px;width:110px;height:12px;border-radius:6px;background:#EEE9DE"></div>`));
EPEEK.forEach((d,i)=>{d._r=[-14,0,14][i];d._x=[-170,0,170][i];});
const EC=mk('div','a ecard',S4.c,'left:150px;top:520px;width:780px;height:700px');
const ELK=mk('div','a',S4.c,`left:490px;top:470px;width:100px;height:100px;border-radius:50%;background:${CH};box-shadow:0 14px 30px rgba(0,0,0,.25);z-index:4`,`<svg class="a" style="left:22px;top:22px" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="${G1}" stroke-width="2.2" stroke-linecap="round"><g id="shk">${IC.shk}</g>${IC.lockO}</svg>`);
mk('div','a',EC,`left:50px;top:84px;width:96px;height:96px;border-radius:50%;background:url(assets/av/cath_lg.jpg) center 22%/cover;box-shadow:0 0 0 4px #fff,0 0 0 7px ${G1}`);
mk('div','a',EC,'left:170px;top:94px;font:600 36px Switzer;color:#1C1C1C;letter-spacing:-.02em',`Catherine shared<div style="font:500 24px Inter;color:#7A7368;margin-top:8px;letter-spacing:0">3 documents with you · Nova Robotics</div>`);
const EOPT=mk('div','a',EC,`right:40px;top:30px;height:44px;padding:0 18px;border-radius:22px;background:#FFF4D6;color:${G2};display:flex;align-items:center;font:600 20px Inter;letter-spacing:.04em`,'OPTIONAL STEP');
mk('div','a',EC,'left:50px;top:238px;font:600 22px Inter;color:#6B6455;letter-spacing:.06em','YOUR EMAIL');
const EF=mk('div','a',EC,'left:50px;top:278px;width:680px;height:96px;border-radius:22px;background:#FBF9F4;border:3px solid #E5DFD1');
mk('div','a',EF,'left:26px;top:26px',SV('mail',36,'#A39C8D',2));
const ETX=mk('div','a',EF,'left:84px;top:22px;height:48px;font:500 34px/48px Inter;color:#1C1C1C;white-space:nowrap;display:flex;align-items:center');const ETS=mk('span','',ETX,'');const ETK=mk('span','',ETX,`display:inline-block;width:3px;height:40px;margin-left:2px;background:${G1}`);
const EPH=mk('div','a',EF,'left:84px;top:22px;font:500 34px/48px Inter;color:#B5AE9F','you@company.com');
const EBN=mk('div','a',EC,`left:50px;top:420px;width:680px;height:100px;border-radius:24px;background:${CH};color:${CR};display:flex;align-items:center;justify-content:center;gap:14px;font:600 32px Inter;overflow:hidden`);
const EBL=mk('div','a',EBN,'inset:0;display:flex;align-items:center;justify-content:center;gap:14px','Unlock documents'+SV('arr',30,CR,2.6));
const EBK=mk('div','a',EBN,`inset:0;background:${C_XLS};display:flex;align-items:center;justify-content:center;gap:14px;color:#fff`,SV('check',34,'#fff',3.2)+'Unlocked');
mk('div','a',EC,'left:50px;right:50px;top:560px;text-align:center;font:500 21px Inter;color:#9C9586;line-height:1.5','Catherine will see who opened her documents.');
const EBU=BU(S4.c,540,990,[C_XLS,G1,C_DOC,C_PINK,C_PPT],21.02,{R:420,n:28});

// ===== S5 · THE RIGHT DOCUMENTS (dark, three documents fan out and come alive) =====
const S5=scene(21.95,'#141217',{k:'zoom',d:.5});
blob(S5.c,540,820,640,'rgba(166,138,224,.30)',1);blob(S5.c,900,1250,380,'rgba(211,175,55,.22)',1);dots(S5.c,'rgba(255,255,255,.05)');
const R_H=HL(S5.c,[[['The'],['right'],['documents,']],[['right',G1],['away.',G1]]],CR,86,96);
// company profile
const DP=mk('div','a dcard',S5.c,'width:330px;height:470px',`<div class="a" style="left:0;top:0;right:0;height:230px;background:url(assets/av/cath_lg.jpg) center 22%/cover"></div><div class="a" style="left:0;top:150px;right:0;height:80px;background:linear-gradient(transparent,rgba(0,0,0,.55))"></div><div class="a" style="left:24px;top:186px;font:600 26px Switzer;color:#fff">Catherine Johnson</div>
 <div class="a" style="left:24px;top:252px;font:600 15px Inter;letter-spacing:.12em;color:${C_DOC}">COMPANY PROFILE</div><div class="a" style="left:24px;top:282px;font:600 30px Switzer;color:#1C1C1C;letter-spacing:-.02em">Nova Robotics</div>
 ${[['bldg','Enterprise software'],['users','12 people'],['pin','San Francisco, CA']].map((r,i)=>`<div class="a dpr" style="left:24px;top:${334+i*40}px">${SV(r[0],20,C_DOC,2)}${r[1]}</div>`).join('')}`);
// pitch deck (front)
const DD=mk('div','a dcard',S5.c,'width:440px;height:560px;background:#1C1C1C',`<div class="a" style="left:24px;top:22px;font:600 15px Inter;letter-spacing:.12em;color:#9A9A9A">NOVA ROBOTICS</div><div class="a" style="left:24px;top:46px;font:600 25px Switzer;color:#fff">Series A Pitch Deck</div>
 <div class="a" style="left:24px;top:98px;width:392px;height:250px;border-radius:16px;overflow:hidden;background:${C_LAV}"><div class="a" id="sl1" style="inset:0"><div class="a" style="left:0;right:0;top:56px;text-align:center;font:600 46px Switzer;color:#fff;letter-spacing:-.02em">Nova Robotics</div><div class="a" style="left:32px;top:132px;font:500 19px Inter;color:#fff;letter-spacing:.04em;line-height:1.35">INTELLIGENT INDUSTRIAL<br>AUTOMATION</div><div class="a" style="left:0;right:0;top:206px;text-align:center;font:500 15px Inter;color:#fff;letter-spacing:.08em">SERIES A · CONFIDENTIAL</div></div>
  <div class="a" id="sl2" style="inset:0;background:#2A2140"><div class="a" style="left:28px;top:24px;font:600 15px Inter;letter-spacing:.12em;color:${C_LAV}">TRACTION</div><div class="a" style="left:28px;top:48px;font:600 44px Switzer;color:#fff;letter-spacing:-.02em"><span id="arr">$0.0M</span> <span style="font-size:22px;color:${C_LAV}">ARR</span></div>${[...Array(7)].map((_,i)=>`<div class="a dbar" style="left:${30+i*50}px;bottom:24px;width:34px;height:${30+i*i*2.6}px;background:${i==6?G1:C_LAV}"></div>`).join('')}</div></div>
 <div class="a" style="left:24px;top:368px;display:flex;gap:6px">${[...Array(6)].map((_,i)=>`<span class="ddot" style="width:${i?10:34}px;background:${i?'#3A3A3A':G1}"></span>`).join('')}</div><div class="a" style="right:24px;top:360px;font:600 18px Inter;color:#9A9A9A"><span id="sln">1</span> / 12</div>
 <div class="a" style="left:24px;right:24px;top:410px;height:122px;border-radius:14px;border:1.5px solid #333;padding:18px 20px;font:500 17px/1.45 Inter;color:#BDBDBD"><div style="font:600 13px Inter;letter-spacing:.1em;color:#8A8A8A;margin-bottom:8px">ABOUT THIS DOCUMENT</div>How we automate industrial work with intelligent robotics, and where the Series A takes us.</div>`);
// financials
const DF=mk('div','a dcard',S5.c,'width:330px;height:470px',`<div class="a" style="left:24px;top:26px;font:600 15px Inter;letter-spacing:.12em;color:${C_XLS}">FINANCIALS</div><div class="a" style="left:24px;top:52px;font:600 30px Switzer;color:#1C1C1C;letter-spacing:-.02em">FY24 summary</div>
 <div class="a" style="left:24px;top:110px;font:600 54px Switzer;color:#1C1C1C;letter-spacing:-.03em"><span id="rev">+0%</span></div><div class="a" style="left:24px;top:176px;font:500 18px Inter;color:#7A7368">revenue, year on year</div>
 ${[...Array(6)].map((_,i)=>`<div class="a fbar" style="left:${24+i*48}px;bottom:34px;width:34px;height:${40+i*36}px;background:${i==5?C_XLS:'#CDEBDD'}"></div>`).join('')}`);
const DCS=[[DP,250,850,-9],[DF,830,850,9],[DD,540,820,0]];
const DBU=[BU(S5.c,250,850,[C_DOC,CR,G1],22.45,{R:260,n:16,seed:91}),BU(S5.c,540,820,[C_PUR,G1,C_LAV,C_PINK],22.3,{R:380,n:24,seed:92}),BU(S5.c,830,850,[C_XLS,CR,G1],22.6,{R:260,n:16,seed:93})];

// ===== S6 · KNOW WHAT WAS OPENED (cream, live activity bursts in) =====
const S6=scene(24.95,CR,{k:'iris',x:540,y:820,d:.55});
blob(S6.c,180,1150,500,'rgba(34,160,107,.20)',1);blob(S6.c,940,420,460,'rgba(211,175,55,.30)',1);dots(S6.c,'rgba(14,14,14,.07)');
const T_H1=HL(S6.c,[[['See'],['exactly']],[['what',G2],['they',G2],['opened.',G2]]],CH,96,96);
const T_H2=HL(S6.c,[[['So'],['your']],[['follow-up',G2],['lands.',G2]]],CH,96,96);
const NT=[['eye',C_PPT,'Wei Chen opened your <b>Pitch Deck</b>','just now',25.55],['clock',C_PUR,'Read all 12 slides','4 min',26.05],['bldg',C_DOC,'Viewed your <b>Company profile</b>','just now',26.5],['dl',C_XLS,'Downloaded <b>Financials FY24</b>','just now',26.9]].map((n,i)=>{
 const d=mk('div','a ntf',S6.c,'',`<div class="a" style="left:22px;top:22px;width:64px;height:64px;border-radius:18px;background:${n[1]};display:flex;align-items:center;justify-content:center">${SV(n[0],32,'#fff',2.4)}</div><div class="a" style="left:108px;top:22px;font:500 27px Inter;color:#F4F4F4;white-space:nowrap">${n[2]}</div><div class="a" style="left:108px;top:62px;font:500 20px Inter;color:#8C8C8C">PineLeap · ${n[3]}</div>${i==1?`<svg class="a" style="right:26px;top:26px" width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="23" fill="none" stroke="#333" stroke-width="6"/><circle id="ring" cx="28" cy="28" r="23" fill="none" stroke="${G1}" stroke-width="6" stroke-linecap="round" stroke-dasharray="144.5" stroke-dashoffset="144.5" transform="rotate(-90 28 28)"/></svg>`:''}`);
 d._t=n[4];d._b=BU(S6.c,140,0,[n[1],G1,CH],n[4]+.18,{R:160,n:12,seed:120+i,ring:false});return d;});
const FUB=mk('div','a',S6.c,`left:540px;top:1060px;height:110px;padding:0 50px 0 40px;border-radius:55px;background:${CH};color:${CR};display:flex;align-items:center;gap:18px;font:600 36px Inter;white-space:nowrap;box-shadow:0 24px 50px rgba(0,0,0,.25)`,`<span style="width:62px;height:62px;border-radius:50%;background:${G1};display:flex;align-items:center;justify-content:center">${SV('send',30,CH,2.6)}</span>Follow up with Wei`);
const PLN=mk('div','a',S6.c,'left:0;top:0;width:70px;height:70px;z-index:8',SV('send',70,G1,2.4));
S6.c.insertAdjacentHTML('beforeend',`<svg class="a" width="1080" height="1350" style="left:0;top:0;overflow:visible;z-index:7"><path id="trl" d="" fill="none" stroke="${G2}" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/></svg>`);
const SENT=mk('div','a',S6.c,`left:0;top:0;height:64px;padding:0 26px 0 14px;border-radius:32px;background:${C_XLS};color:#fff;display:flex;align-items:center;gap:10px;font:600 26px Inter;white-space:nowrap`,SV('check',30,'#fff',3.2)+'Sent');
const FTB=BU(S6.c,820,960,[G1,C_XLS,C_PINK,C_DOC],28.25,{R:240,n:20,seed:140});
const TAP=mk('div','a',S6.c,'left:0;top:0;width:90px;height:90px;border-radius:50%;background:rgba(255,255,255,.35);border:3px solid rgba(255,255,255,.9);z-index:9');

// ===== S7 · END CARD =====
const END=scene(29.05,CH,{k:'up',d:.55});
blob(END.c,540,1350,800,'rgba(211,175,55,.2)',1);
const LS=.3,LX=540-LOCK_W*LS/2,LY=455;
END.c.insertAdjacentHTML('beforeend',`<svg class="a" width="1080" height="1350" style="left:0;top:0;overflow:visible"><defs><clipPath id="ewc"><rect id="ewr" x="0" y="-60" width="0" height="440"/></clipPath></defs><g transform="translate(${LX},${LY}) scale(${LS})"><g id="eA"><path d="${A_TOP} L ${A_BOT.slice(2)} L ${A_END.slice(2)}Z" fill="${CR}"/></g><g id="eB"><path d="${B_TOP} L ${B_BOT.slice(2)} L ${B_END.slice(2)}Z" fill="${CR}"/></g><g id="eT"><path d="${TICK}" transform="translate(116.3 0.06)" fill="${G1}"/></g><g clip-path="url(#ewc)"><path d="${WORD}" fill="${CR}" transform="translate(${WOX},${WOY}) scale(${WS})"/></g></g></svg>`);
const EK=kin(END.c,[[['Share'],['your'],['first'],['resource']],[['pineleap.com',G1]]],`top:640px;font-size:64px;color:${CR};line-height:1.25`);
const EUL=mk('div','a',END.c,`left:290px;top:812px;height:5px;border-radius:3px;background:${G1};width:0`);
const ENB=BU(END.c,540,530,[G1,CR,C_PUR,C_PPT,C_DOC,C_XLS],29.9,{R:420,n:30,seed:160});

// ================= RENDER =================
function trIn(s,t){const tr=s.tr;if(!tr){s.style.clipPath='';s.style.transform='';return;}const k=sg(t,s.a,s.a+tr.d);
 if(tr.k=='iris'){s.style.clipPath=k<1?`circle(${(EIO(k)*1700).toFixed(1)}px at ${tr.x}px ${tr.y}px)`:'';}
 else if(tr.k=='up'){const e=EOQ(k);s.style.transform=k<1?`translateY(${(1350*(1-e)).toFixed(1)}px)`:'';s.style.clipPath=k<1?`inset(0 round ${(60*(1-e)).toFixed(1)}px ${(60*(1-e)).toFixed(1)}px 0 0)`:'';}
 else if(tr.k=='zoom'){const e=EOQ(k);s.style.transform=k<1?`scale(${lr(.55,1,e)}) rotate(${lr(-6,0,e)}deg)`:'';s.style.opacity=cl(k*2.5);s.style.clipPath=k<1?`inset(0 round ${(80*(1-e)).toFixed(0)}px)`:'';}}
function render(t){
 SC.forEach((s,i)=>{const nx=SC[i+1];const end=nx?nx.a+nx.tr.d:99;const on=t>=s.a&&t<end;vis(s,on);if(on)trIn(s,t);});
 BURSTS.forEach(([b,t0,d])=>rBurst(b,t,t0,d));
 // ---- S0 hook
 if(t<4){S0.c.style.transform=`scale(${1+.05*sg(t,0,3.4)})`;
  rKin(HK1,t,VO.h1[0]-.05,1.25,.11);rKin(HK2,t,1.66,3.05,.15);
  const lock=sg(t,2.5,3.0),out=EI(sg(t,2.55,3.1));
  SWC.forEach((d,i)=>{const inn=EOQ(sg(t,.05+i*.04,.75+i*.04));const a=d._a+t*(.55+d._z*.5);const r=d._r*lr(1.8,1,inn)*(1+out*1.6);
   d.style.transform=`translate(${(Math.cos(a)*r-90).toFixed(1)}px,${(Math.sin(a)*r*.55-110+Math.sin(t*2+i)*14).toFixed(1)}px) rotate(${((a*57)%360*.15+(i%2?12:-12)).toFixed(1)}deg) scale(${(d._s*lr(.9,1,d._z)).toFixed(3)})`;
   d.style.opacity=(cl(inn*1.5)*(1-out)*(0.55+.45*d._z)).toFixed(3);d.style.filter=d._z<.35?'blur(3px)':'';});
  const h=EB(sg(t,2.55,3.0));const z=EI(sg(t,3.05,3.55));HERO.style.transform=`translate(-50%,-50%) scale(${(h*(1+z*5)).toFixed(3)}) rotate(${lr(-12,0,h)}deg)`;HERO.style.opacity=cl(h*2);vis(HERO,h>0);}
 // ---- S1 the question
 if(t>3.3&&t<9.2){S1.c.style.transform=`scale(${1+.04*sg(t,3.4,8.5)})`;
  rKin(Q0,t,VO.q1[0]-.05,6.85,.13);{const p=pop(t,4.15);QPILL.style.transform=`translate(-50%,0) scale(${p})`;QPILL.style.opacity=cl(p*2);}
  {const a=pop(t,4.6);QAV.style.transform=`scale(${a})`;QNM.style.opacity=cl(sg(t,4.75,5.1));QNM.style.transform=`translateX(${lr(-30,0,EOQ(sg(t,4.75,5.25)))}px)`;}
  {const b=pop(t,5.0,.5);const sh=EIO(sg(t,6.85,7.35));QB.style.transform=`scale(${(lr(.5,1,b)*lr(1,.62,sh)).toFixed(3)}) rotate(${lr(-4,0,b)}deg)`;QB.style.opacity=cl(b*2);
   rKin(QBK,t,5.2,99,.2);
   const w=Math.sin(Math.PI*sg(t,6.4,6.9));QB.style.boxShadow=`0 30px 70px rgba(60,45,10,.18),0 0 0 ${(w*14).toFixed(1)}px rgba(166,138,224,${(.35*w).toFixed(2)})`;}
  rKin(QA,t,VO.q2[0]-.05,8.3,.2);QAU.style.width=(EIO(sg(t,7.55,7.95))*480)+'px';}
 // ---- S2 add resources
 if(t>8.4&&t<15.2){const c=t<14.0?kf(t,[[8.45,{s:1.08,y:0}],[9.4,{s:1,y:0}],[13.9,{s:1.02,y:0}]]):{s:1.02,y:0};S2.c.style.transform=`scale(${c.s})`;
  rHL(A_H,t,'a1',14.25,.8);
  {const p=pop(t,8.9,.5);RP.style.transform=`translateY(${lr(120,0,EOQ(sg(t,8.5,9.1)))}px) scale(${lr(.9,1,p)})`;RP.style.opacity=cl(sg(t,8.5,8.85));}
  RADD.style.transform=`scale(${press(t,10.35)})`;vis(RADD,t<14.05);
  $('dzr').setAttribute('stroke-dashoffset',(-t*40).toFixed(1));{const g=Math.max(...RES.map(r=>Math.sin(Math.PI*sg(t,r.L-.1,r.L+.55))));$('dzr').setAttribute('stroke',g>.02?`rgba(211,175,55,${(.35+.65*g).toFixed(2)})`:'#4A4A4A');$('dzi').style.transform=`translateY(${(-10*g).toFixed(1)}px) scale(${1+.15*g})`;}
  RES.forEach((r,i)=>{const L=r.L;const f=sg(t,L-.25,L+.38),s=sg(t,L+.45,L+.85);
   const sx=[ -260,1340,540][i],sy=[ 760,700,1600][i];const ex=540,ey=660;const tx=40+120+22+30,ty=400+392+i*128+16+38;
   const e1=EOQ(f),e2=EIO(s);const x=lr(lr(sx,ex,e1),tx,e2),y=lr(lr(sy,ey,e1),ty,e2)-Math.sin(Math.PI*f)*120;
   const sc=lr(1,.42,e2)*(1+.12*Math.sin(Math.PI*sg(t,L+.3,L+.5)));vis(r.fly,f>0&&s<1);r.fly.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) rotate(${lr([-28,26,8][i],0,e1)*(1-e2)}deg) scale(${sc.toFixed(3)})`;
   const k=EB(sg(t,L+.72,L+1.1));r.row.style.opacity=cl(k*2);r.row.style.transform=`translateX(${lr(40,0,k)}px)`;
   r.row._bar.style.width=(EIO(sg(t,L+.8,L+1.35))*100)+'%';r.row._bt.style.opacity=1-sg(t,L+1.4,L+1.6);const ck=EB(sg(t,L+1.35,L+1.7));r.row._ck.style.transform=`scale(${ck})`;});
  {const p=pop(t,13.95,.5);RCH.style.transform=`translate(-50%,-50%) translateY(${lr(40,0,p)}px) scale(${lr(.6,1,p)})`;RCH.style.opacity=cl(p*2);}
  {const p=pop(t,13.9,.4);vis(RSHB,p>0);RSHB.style.transform=`scale(${p*press(t,14.3)})`;}}
 // ---- S3 share
 if(t>14.3&&t<19.2){S3.c.style.transform=`scale(${kf(t,[[14.35,{s:1.06}],[15.2,{s:1}],[15.85,{s:1}],[16.15,{s:1.05}],[18.4,{s:1.08}]]).s})`;
  rHL(S_H,t,'s1',18.3,.8);
  {const p=pop(t,14.55,.55);QC.style.transform=`scale(${lr(.4,1,p)}) rotate(${lr(-14,0,p)}deg)`;QC.style.opacity=cl(p*2);}
  QM.forEach(q=>{const k=EB(cl((sg(t,14.75,15.55)-q.o)/.3));q.d.style.transform=`scale(${k.toFixed(3)})`;const sw=t>15.5+q.x*.022;q.d.style.background=sw?CR:q.c;});
  QSL.style.transform=`translateX(${lr(-120,680,EIO(sg(t,15.5,16.1)))}px) rotate(18deg)`;vis(QSL,t>15.45&&t<16.15);
  SFI.forEach((d,i)=>{const k=EI(sg(t,14.45+i*.08,14.95+i*.08));const a=[-2.4,-.6,1.4][i];const r=lr(520,40,k);d.style.transform=`translate(${(540+Math.cos(a+t*.8)*r-45).toFixed(1)}px,${(730+Math.sin(a+t*.8)*r*.8-56).toFixed(1)}px) rotate(${(1-k)*30}deg) scale(${lr(1,.2,k)})`;d.style.opacity=k<1?1:0;vis(d,t<15.05);});
  {const k=EB(sg(t,15.85,16.25));vis(VFD,k>0);const R=lr(560,330,k);[...VFD.children].forEach(d=>{d.style.left=(d._h=='l'?-R:R-90)+'px';d.style.top=(d._v=='t'?-R:R-90)+'px';});VFD.style.opacity=cl(k*2);}
  {const p=pop(t,16.1);VCH.style.transform=`translate(-50%,0) scale(${p})`;VCH.style.opacity=cl(p*2);}
  NOS.forEach(d=>{const p=pop(t,d._t,.45);d.style.transform=`translate(-50%,-50%) scale(${p}) rotate(${lr(-10,0,p)}deg)`;d.style.opacity=cl(p*2);});}
 // ---- S4 email first
 if(t>18.4&&t<22.6){S4.c.style.transform=`scale(${kf(t,[[18.45,{s:1.05}],[19.2,{s:1}],[19.6,{s:1}],[20.2,{s:1.05}],[22.5,{s:1.08}]]).s})`;S4.c.style.transformOrigin='540px 900px';
  rHL(E_H1,t,'e1',19.72,.75);rHL(E_H2,t,'e2',22.0,.8);
  {const p=pop(t,18.75,.55);EC.style.transform=`translateY(${lr(140,0,EOQ(sg(t,18.5,19.1)))}px) scale(${lr(.85,1,p)})`;EC.style.opacity=cl(sg(t,18.55,18.9));const l=pop(t,19.05);ELK.style.transform=`scale(${l}) rotate(${lr(-30,0,l)}deg)`;}
  const un=EB(sg(t,20.95,21.35));
  EPEEK.forEach((d,i)=>{const p=EOQ(sg(t,18.85+i*.08,19.35+i*.08));const fly=EIO(sg(t,21.2+i*.05,21.85+i*.05));d.style.transform=`translate(${540-110+d._x*lr(.4,1,p)+d._x*fly*1.4}px,${lr(560,430,p)-fly*520}px) rotate(${d._r*lr(.2,1,p)*(1+fly)}deg)`;d.style.filter=`blur(${(6*(1-un)).toFixed(1)}px)`;d.style.opacity=cl(p*2)*(1-sg(t,21.6,21.9));});
  {const f=sg(t,19.25,19.4);EF.style.borderColor=f>0?G1:'#E5DFD1';EF.style.boxShadow=f>0?`0 0 0 ${(8*EO(f)).toFixed(1)}px rgba(211,175,55,.22)`:'none';
   const em='wei@chencapital.co';const n=Math.round(em.length*sg(t,19.45,20.45));ETS.textContent=em.slice(0,n);vis(EPH,n==0);vis(ETX,n>0||f>0);ETK.style.opacity=(t<20.5||Math.floor(t*3)%2==0)&&t<20.9?1:0;}
  {const p=pop(t,20.1);EOPT.style.transform=`scale(${p})`;EOPT.style.opacity=cl(p*2);}
  EBN.style.transform=`scale(${press(t,20.9)*(1+.04*Math.sin(Math.PI*sg(t,20.55,20.85)))})`;EBK.style.clipPath=`circle(${(un*800).toFixed(0)}px at 50% 50%)`;
  $('shk').setAttribute('transform',`translate(0 ${(-4.5*un).toFixed(2)}) rotate(${(-28*un).toFixed(1)} 16 11)`);ELK.style.background=un>.5?C_XLS:CH;}
 // ---- S5 the right documents
 if(t>21.9&&t<25.6){S5.c.style.transform=kf(t,[[21.95,{s:1}],[22.9,{s:1}],[23.5,{s:1.07}],[24.3,{s:1.09}],[24.9,{s:1.04}]]).s.toFixed(4)?`scale(${kf(t,[[21.95,{s:1}],[22.9,{s:1}],[23.5,{s:1.07}],[24.3,{s:1.09}],[24.9,{s:1.04}]]).s}) translateY(${kf(t,[[22.9,{y:0}],[23.5,{y:40}],[24.9,{y:20}]]).y}px)`:'';
  rHL(R_H,t,'r1',25.0,.75);
  DCS.forEach(([d,x,y,r],i)=>{const a=22.15+[1,2,0][i]*.15;const p=EB(sg(t,a,a+.55));const fl=Math.sin(t*1.6+i)*8;
   d.style.transform=`translate(${x}px,${lr(1500,y,EOQ(sg(t,a,a+.5)))+fl}px) translate(-50%,-50%) rotate(${lr(r*3,r,p)}deg) scale(${lr(.7,1,p)})`;d.style.opacity=cl(sg(t,a,a+.2));});
  {const k=EIO(sg(t,23.15,23.45));$('sl2').style.clipPath=`inset(0 0 0 ${((1-k)*100).toFixed(1)}%)`;$('sln').textContent=k>.5?'4':'1';
   DD.querySelectorAll('.dbar').forEach((b,i)=>{b.style.transform=`scaleY(${EB(sg(t,23.35+i*.06,23.75+i*.06)).toFixed(3)})`;});
   $('arr').textContent='$'+(2.4*EO(sg(t,23.35,24.2))).toFixed(1)+'M';DD.querySelectorAll('.ddot').forEach((d,i)=>{const on=i==(k>.5?3:0);d.style.width=on?'34px':'10px';d.style.background=on?G1:'#3A3A3A';});}
  DF.querySelectorAll('.fbar').forEach((b,i)=>{b.style.transform=`scaleY(${EB(sg(t,22.9+i*.07,23.3+i*.07)).toFixed(3)})`;});$('rev').textContent='+'+Math.round(182*EO(sg(t,22.9,23.9)))+'%';
  DP.querySelectorAll('.dpr').forEach((r,i)=>{const k=EOQ(sg(t,22.9+i*.1,23.3+i*.1));r.style.opacity=k;r.style.transform=`translateX(${lr(20,0,k)}px)`;});}
 // ---- S6 know what was opened
 if(t>24.9&&t<29.7){S6.c.style.transform=`scale(${kf(t,[[24.95,{s:1.06}],[25.6,{s:1}],[27.2,{s:1}],[28.0,{s:1.04}]]).s})`;
  rHL(T_H1,t,'t1',26.75,.75);rHL(T_H2,t,'t2',29.0,.8);
  const up=EIO(sg(t,27.15,27.6));
  NT.forEach((d,i)=>{const p=EB(sg(t,d._t,d._t+.45));const later=NT.filter((q,j)=>j>i).reduce((s,q)=>s+EOQ(sg(t,q._t,q._t+.4)),0);
   const y=lr(330,400,p)+(3-i)*0+later*0;const slot=430+i*130;const yy=lr(slot-120,slot,EOQ(sg(t,d._t,d._t+.4)))-up*90;
   d.style.transform=`translate(540px,${yy.toFixed(1)}px) translate(-50%,0) scale(${lr(.7,1,p)*(1-.05*up)})`;d.style.opacity=cl(p*2);d._b.style.top=(yy+54)+'px';});
  $('ring').setAttribute('stroke-dashoffset',(144.5*(1-EIO(sg(t,26.2,26.9)))).toFixed(1));
  {const p=pop(t,27.25,.5);const go=sg(t,27.95,28.25);FUB.style.transform=`translate(-50%,0) translateY(${lr(60,0,p)}px) scale(${lr(.6,1,p)*press(t,27.95)})`;FUB.style.opacity=cl(p*2);}
  {const k=EIO(sg(t,28.0,28.3));const P0=[410,1115],P1=[560,880],P2=[820,960];const bx=(u)=>[(1-u)*(1-u)*P0[0]+2*u*(1-u)*P1[0]+u*u*P2[0],(1-u)*(1-u)*P0[1]+2*u*(1-u)*P1[1]+u*u*P2[1]];
   const [x,y]=bx(k);vis(PLN,k>0&&t<28.35);PLN.style.transform=`translate(${x-35}px,${y-35}px) rotate(${lr(0,-15,k)}deg) scale(${lr(.6,1.1,k)})`;
   let d='';if(k>0){for(let u=0;u<=k;u+=.04){const [a,b]=bx(u);d+=(d?'L':'M')+a.toFixed(1)+' '+b.toFixed(1);}}$('trl').setAttribute('d',d);$('trl').style.opacity=1-sg(t,28.6,29.0);
   const s=EB(sg(t,28.25,28.65));vis(SENT,s>0);SENT.style.transform=`translate(820px,960px) translate(-50%,-50%) scale(${s})`;}
  {const tp=t>=27.55&&t<28.2;vis(TAP,tp);if(tp){const k=EIO(sg(t,27.55,27.9));const pr=Math.max(0,1-Math.abs(t-27.95)/.12);TAP.style.transform=`translate(${lr(760,520,k)-45}px,${lr(1300,1115,k)-45}px) scale(${1-.25*pr})`;TAP.style.opacity=cl(sg(t,27.55,27.7))*(1-sg(t,28.05,28.2));}}}
 // ---- END
 if(t>29){const a=29.5;const m_=EB(sg(t,a,a+.6));const g=$('eA'),gb=$('eB'),tk=$('eT');
  g.setAttribute('transform',`translate(${lr(-120,0,m_)} 0)`);g.style.opacity=cl(m_*2);gb.setAttribute('transform',`translate(${lr(-120,0,EB(sg(t,a+.1,a+.7)))} 0)`);gb.style.opacity=cl(sg(t,a+.1,a+.35));
  const tkk=EB(sg(t,a+.5,a+1.0));tk.setAttribute('transform',`translate(0 ${lr(-500,0,tkk)})`);tk.style.opacity=cl(tkk*3);
  $('ewr').setAttribute('width',EIO(sg(t,a+.8,a+1.5))*1900);
  rKin(EK,t,VO.c1[0]+.1,99,.16);EUL.style.width=(EIO(sg(t,31.0,31.6))*(EUL._w||400))+'px';}
}
window.seek=t=>render(t);
window.ready=async()=>{await document.fonts.ready;{const r=EK._w[4].getBoundingClientRect();EUL._w=r.width;EUL.style.left=r.left+'px';}
 await new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src='assets/av/cath_lg.jpg';});render(0);};
