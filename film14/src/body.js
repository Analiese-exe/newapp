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
function rHL(d,t,k,end,f){rKin(d,t,VO[k][0]-RSH-.05,end,vst(k,d._w.length,f));}

// ---------- bursts: confetti + ring ----------
function burst(par,x,y,cols,n=18,R=230,seed=1,ring=true){const b=mk('div','a',par,`left:${x}px;top:${y}px;width:0;height:0;z-index:20`);b._p=[];b._R=R;
 for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2+hash(seed*13+i)*.6;const r=R*(.55+.65*hash(seed*7+i));const sh=i%3;const sz=10+hash(i*5+seed)*16;
  const d=mk('div','a',b,`left:${-sz/2}px;top:${-sz/2}px;width:${sz}px;height:${sh==2?sz*.38:sz}px;border-radius:${sh==1?3:sz}px;background:${cols[i%cols.length]}`);b._p.push([d,a,r,hash(i*3+seed)*360]);}
 if(ring){b._r=mk('div','a',b,`left:-60px;top:-60px;width:120px;height:120px;border-radius:50%;border:7px solid ${cols[0]}`);}
 return b;}
function rBurst(b,t,t0,dur=.85){const k=sg(t,t0,t0+dur);const on=k>0&&k<1;vis(b,on);if(!on)return;const e=EO(k);
 b._p.forEach(([d,a,r,rot])=>{d.style.transform=`translate(${(Math.cos(a)*r*e).toFixed(1)}px,${(Math.sin(a)*r*e+60*k*k).toFixed(1)}px) rotate(${(rot+260*k).toFixed(0)}deg) scale(${(1-k*.85).toFixed(3)})`;d.style.opacity=1-k*k;});
 if(b._r){const kr=sg(t,t0,t0+dur*.7);b._r.style.transform=`scale(${(.15+EO(kr)*b._R*1.7/120).toFixed(3)})`;b._r.style.opacity=(1-kr).toFixed(3);b._r.style.borderWidth=(7*(1-kr)+1)+'px';}}
const BURSTS=[];const BU=(par,x,y,cols,t0,o={})=>{const b=burst(par,x,y,cols,o.n??18,o.R||230,o.seed||BURSTS.length+1,o.ring!==false);BURSTS.push([b,t0+CSH,o.dur||.85]);return b;};

// ---------- scenes ----------
const SC=[];let CSH=0,RSH=0;const SH=-.624;
function scene(a,bg,tr){const s=mk('div','a',ST,`inset:0;overflow:hidden;background:${bg}`);const c=mk('div','a',s,'left:0;top:0;width:1080px;height:1350px;transform-origin:540px 700px');Object.assign(s,{c,a:a+CSH,tr});SC.push(s);return s;}
const pop=(t,a,d=.45)=>EB(sg(t,a,a+d));const press=(t,p)=>1-.06*Math.max(0,1-Math.abs(t-p)/.12);
const blob=(par,x,y,r,col,op=.5)=>mk('div','a',par,`left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px;border-radius:50%;background:radial-gradient(circle,${col} 0%,transparent 68%);opacity:${op}`);
const dots=(par,col)=>mk('div','a',par,`inset:-100px;background-image:radial-gradient(${col} 1.6px,transparent 1.9px);background-size:40px 40px`);
function fileIcon(type,col,w=64){const h=w*1.25;return `<div class="fic" style="width:${w}px;height:${h}px;border-radius:${w*.14}px"><div class="a" style="right:0;top:0;width:${w*.32}px;height:${w*.32}px;background:linear-gradient(225deg,transparent 50%,rgba(0,0,0,.12) 50%)"></div><div class="a" style="left:${-w*.12}px;bottom:${h*.16}px;padding:${w*.04}px ${w*.1}px;border-radius:${w*.07}px;background:${col};font:700 ${w*.2}px Inter;color:#fff;letter-spacing:.02em">${type}</div></div>`;}

// ===== S0 · HOOK (dark, a ring of time, then the right file is found in a tidy grid) =====
const S0=scene(0,CH);
blob(S0.c,540,520,620,'rgba(211,175,55,.20)',1);
S0.c.insertAdjacentHTML('beforeend',`<svg class="a" width="1080" height="1350" style="left:0;top:0"><g id="hring" transform="rotate(-90 540 455)"><circle cx="540" cy="455" r="370" fill="none" stroke="#262626" stroke-width="6"/><circle id="hr" cx="540" cy="455" r="370" fill="none" stroke="${G1}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2324.8" stroke-dashoffset="2324.8"/></g><circle id="hdot" cx="540" cy="85" r="15" fill="${G1}"/></svg>`);
const HK1=HL(S0.c,[[['The'],['deal']],[['doesn’t'],['wait.',G1]]],CR,128,322);
const HK2=HL(S0.c,[[['for'],['you'],['to'],['find']],[['the'],['right',G1],['file.',G1]]],CR,104,130);
const TT=[['PDF',C_PDF],['XLSX',C_XLS],['MP4',C_PUR],['DOCX',C_DOC],['PDF',C_PDF],['LINK',C_DOC],['XLSX',C_XLS],['MP4',C_PUR],['PDF',C_PDF]];
const TL=TT.map((f,i)=>{const d=mk('div','a tile',S0.c,'',`<div class="a" style="left:24px;top:24px">${fileIcon(f[0],f[1],54)}</div><div class="a" style="left:24px;top:112px;width:${120+hash(i)*60}px;height:10px;border-radius:5px;background:#353535"></div><div class="a" style="left:24px;top:134px;width:${80+hash(i+5)*50}px;height:10px;border-radius:5px;background:#2C2C2C"></div>`);
 d._x=[260,540,820][i%3];d._y=[640,870,1100][Math.floor(i/3)];return d;});
const SCN=mk('div','a',S0.c,`left:0;top:0;width:262px;height:202px;border-radius:30px;border:5px solid ${G1};z-index:4`);
const HERO=mk('div','a hero',S0.c,'',`<div class="a" style="left:24px;top:24px">${fileIcon('PDF',C_PDF,54)}</div><div class="a" style="right:20px;top:20px;width:44px;height:44px;border-radius:50%;background:${G1};display:flex;align-items:center;justify-content:center">${SV('check',24,CH,3)}</div><div class="a" style="left:24px;top:104px;font:600 28px Switzer;color:${CH};letter-spacing:-.02em;white-space:nowrap">The right file</div><div class="a" style="left:24px;top:142px;font:500 18px Inter;color:#7A7368">Ready to share</div>`);
const HB=BU(S0.c,540,870,[G1],2.78,{R:300,n:0});

// ===== S1 · THE QUESTION (cream, a real-looking chat) =====
const S1=scene(3.35,CR,{k:'iris',x:540,y:870,d:.55});
blob(S1.c,900,300,420,'rgba(211,175,55,.35)',1);blob(S1.c,120,1180,460,'rgba(166,138,224,.28)',1);dots(S1.c,'rgba(14,14,14,.08)');
const Q0=kin(S1.c,[[['So'],['when'],['an'],['investor'],['asks…']]],`top:150px;font-size:60px;color:#6B6455`);
const QA=HL(S1.c,[[['Answer'],['on']],[['the',G2],['spot.',G2]]],CH,120,70);
const CHAT=mk('div','a chat',S1.c,'left:70px;top:360px;width:940px;height:930px');
mk('div','a',CHAT,`left:36px;top:30px;width:96px;height:96px;border-radius:50%;background:url(assets/av/wei.jpg) 58% 18%/auto 210%;box-shadow:0 0 0 4px #fff,0 0 0 7px ${C_PUR}`);
mk('div','a',CHAT,'left:156px;top:38px;font:600 38px Switzer;color:#1C1C1C;letter-spacing:-.02em',`Wei Chen<div style="display:flex;align-items:center;gap:10px;font:500 24px Inter;color:#7A7368;margin-top:6px;letter-spacing:0"><span style="width:13px;height:13px;border-radius:50%;background:${C_XLS}"></span>Angel investor · online</div>`);
mk('div','a',CHAT,'right:40px;top:56px;display:flex;gap:26px',SV('phone',36,'#B1A995',2)+SV('cam',38,'#B1A995',2));
mk('div','a',CHAT,'left:0;right:0;top:154px;height:2px;background:#F0EBE0');
mk('div','a',CHAT,'left:0;right:0;top:184px;text-align:center;font:600 19px Inter;letter-spacing:.1em;color:#B1A995','TODAY · NORTH WEST STARTUP SUMMIT');
const MSG=[['l','Great meeting you at the summit!',4.05],['l','Can you send me your documents?',4.85],['l','Financial reports too?',5.65],['r','On it. Sending everything now.',6.55]].map((m,i)=>{
 const r=m[0]=='r';const d=mk('div','a cb'+(r?' cbr':''),CHAT,`${r?'right':'left'}:${r?40:132}px;top:${232+i*136}px`,m[1]);d._t=m[2];d._r=r;if(r)d._sh=mk('i','a',d,'top:-30px;bottom:-30px;left:0;width:160px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.85),transparent)');
 const typ=mk('div','a cb typ'+(r?' cbr':''),CHAT,`${r?'right':'left'}:${r?40:132}px;top:${232+i*136}px`,'<span></span><span></span><span></span>');d._typ=typ;
 if(!r)d._av=mk('div','a',CHAT,`left:40px;top:${232+i*136+22}px;width:66px;height:66px;border-radius:50%;background:url(assets/av/wei.jpg) 58% 18%/auto 210%`);
 else d._av=null;return d;});
const SEEN=mk('div','a',CHAT,`right:44px;top:${232+3*136+112}px;display:flex;align-items:center;gap:8px;font:500 20px Inter;color:#9C9586`,SV('check',22,G2,2.6)+'Seen just now');
const QRB=BU(S1.c,640,850,[G1],6.6,{R:280,n:0});

// ===== S2 · ADD EVERYTHING ONCE (charcoal, files fly into a redesigned resources panel) =====
const S2=scene(7.95,'#121212',{k:'up',d:.55});
blob(S2.c,540,760,640,'rgba(211,175,55,.16)',1);dots(S2.c,'rgba(255,255,255,.05)');
const A_H=HL(S2.c,[[['Add'],['everything']],[['once.',G1]]],CR,96,96);
const RP=mk('div','a panel',S2.c,'left:120px;top:400px;width:840px;height:820px');
mk('div','a',RP,'left:44px;top:40px;font:600 40px Switzer;color:#F4F4F4;letter-spacing:-.02em','Resources');
mk('div','a',RP,'left:44px;top:94px;font:500 22px Inter;color:#8C8C8C','Nova Robotics · shared from your profile');
const RADD=mk('div','a',RP,`right:40px;top:44px;height:60px;padding:0 26px 0 20px;border-radius:30px;background:${G1};color:${CH};display:flex;align-items:center;gap:10px;font:600 23px Inter`,SV('plus',24,CH,2.6)+'Add');
const DZ=mk('div','a',RP,'left:40px;top:160px;width:760px;height:170px;border-radius:26px;background:rgba(255,255,255,.025)');
DZ.innerHTML=`<svg class="a" width="760" height="170" style="left:0;top:0"><rect id="dzr" x="2" y="2" width="756" height="166" rx="25" fill="none" stroke="#4A4A4A" stroke-width="3" stroke-dasharray="14 12"/></svg><div class="a" style="left:0;right:0;top:34px;display:flex;flex-direction:column;align-items:center;gap:12px;font:500 24px Inter;color:#9A9A9A"><span id="dzi" style="width:60px;height:60px;border-radius:50%;background:#262626;display:flex;align-items:center;justify-content:center">${SV('up',28,G1,2.4)}</span>Drop anything here</div>`;
const RES=[['PDF',C_PDF,'Company overview','PDF · 8 pages','Files',10.42,[-260,760],-28],['XLSX',C_XLS,'Financial report','Spreadsheet · 3 sheets','Spreadsheets',11.3,[1340,700],26],['MP4',C_PUR,'Product demo','Video · 1:24','Videos',12.18,[540,1600],8],['LINK',C_DOC,'Website','Link · novarobotics.com','Links',12.6,[1340,1150],-20]].map((r,i)=>{
 const row=mk('div','a rrow',RP,`left:40px;top:${352+i*110}px;height:98px`,`<div class="a" style="left:22px;top:13px">${fileIcon(r[0],r[1],56)}</div><div class="a" style="left:104px;top:16px;font:600 27px Inter;color:#F4F4F4">${r[2]}</div><div class="a" style="left:104px;top:54px;font:500 19px Inter;color:#8C8C8C">${r[3]}</div><div class="a bar" style="left:104px;top:84px;width:520px"><div class="a" style="left:0;top:0;bottom:0;width:0;border-radius:3px;background:${r[1]}"></div></div><div class="a rck" style="right:24px;top:23px;background:${r[1]}">${SV('check',26,'#fff',3.2)}</div>`);
 row._bar=row.querySelector('.bar>div');row._ck=row.querySelector('.rck');row._bt=row.querySelector('.bar');
 const fly=mk('div','a flyf',S2.c,'',`<div class="a" style="left:40px;top:40px">${fileIcon(r[0],r[1],120)}</div><div class="a" style="left:40px;top:250px;font:600 40px Switzer;color:${CH};letter-spacing:-.02em;white-space:nowrap">${r[4]}</div>`);
 const L=r[5];return {row,fly,L,s0:r[6],rot:r[7],col:r[1],b:BU(S2.c,540,645,[r[1]],L+.38,{R:300,n:0,seed:40+i})};});
const RCH=mk('div','a',S2.c,`left:540px;top:1262px;height:64px;padding:0 30px;border-radius:32px;background:${CR};color:${CH};display:flex;align-items:center;gap:12px;font:600 26px Inter;white-space:nowrap`,`<span style="width:36px;height:36px;border-radius:50%;background:${C_XLS};display:flex;align-items:center;justify-content:center">${SV('check',20,'#fff',3.2)}</span>4 resources ready to share`);
const RSHB=mk('div','a',RP,`right:40px;top:44px;height:60px;padding:0 26px 0 20px;border-radius:30px;background:${CR};color:${CH};display:flex;align-items:center;gap:10px;font:600 23px Inter`,SV('qr',24,CH,2.4)+'Share');

CSH=SH;
// ===== S3 · SHARE (gold, files fold into one QR, viewfinder locks on) =====
const S3=scene(14.35,G1,{k:'iris',x:820,y:474,d:.6});
blob(S3.c,540,820,620,'rgba(255,248,225,.55)',1);dots(S3.c,'rgba(14,14,14,.07)');
const S_H=HL(S3.c,[[['Share'],['them'],['all']],[['with'],['one'],['scan.','#FFF8E6']]],CH,96,96);
const QC=mk('div','a',S3.c,`left:260px;top:450px;width:560px;height:560px;border-radius:56px;background:${CH};box-shadow:0 50px 100px rgba(80,55,0,.35)`);
const QM=[];{const m=400/21;QRG.forEach((row,y)=>[...row].forEach((v,x)=>{if(v!='1')return;const fin=(x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13);
 const d=mk('div','a',QC,`left:${80+x*m}px;top:${80+y*m}px;width:${m+.5}px;height:${m+.5}px;border-radius:${fin?2:m*.3}px`);const ds=Math.hypot(x-10,y-10)/14;QM.push({d,x,y,o:fin?hash(x*31+y)*.1:.12+ds*.4+hash(x*7+y*13)*.15,c:PAL[Math.floor(hash(x*17+y*29)*PAL.length)]});}));}
const QSW=mk('div','a',QC,'inset:0;border-radius:56px;overflow:hidden');const QSL=mk('div','a',QSW,'top:-60px;width:90px;height:700px;background:linear-gradient(90deg,rgba(255,248,225,0),rgba(255,248,225,.45),rgba(255,248,225,0))');
const SFI=[C_PPT,C_DOC,C_XLS].map((c,i)=>mk('div','a',S3.c,'',fileIcon(['PPTX','DOCX','XLSX'][i],c,90)));
const VFD=mk('div','a',S3.c,'left:540px;top:730px;width:0;height:0');['l t','r t','l b','r b'].forEach(c=>{const [h,v]=c.split(' ');const d=mk('div','a',VFD,`width:90px;height:90px;border-${h=='l'?'left':'right'}:12px solid ${CH};border-${v=='t'?'top':'bottom'}:12px solid ${CH};border-${v=='t'?'top':'bottom'}-${h=='l'?'left':'right'}-radius:34px`);d._h=h;d._v=v;});
const VCH=mk('div','a',S3.c,`left:540px;top:1048px;height:62px;padding:0 28px 0 18px;border-radius:31px;background:${CH};color:${CR};display:flex;align-items:center;gap:10px;font:600 25px Inter;white-space:nowrap`,SV('link',24,G1,2.4)+'pineleap.co/r/x8j9q2');
const NOS=[['app','No app',16.42,330],['clip','No attachments',16.95,700]].map(n=>{const d=mk('div','a nochip',S3.c,`left:${n[3]}px;top:1196px`,`<span class="a" style="position:relative;width:46px;height:46px">${SV(n[0],40,CH,2.2)}<span class="a" style="left:0;top:0">${SV('slash',46,C_PDF,3.4)}</span></span>${n[1]}`);d._t=n[2];d._b=BU(S3.c,n[3],1196,[CH,CR,C_PDF,'#fff'],n[2]+.05,{R:200,n:16,seed:70+n[3]});return d;});
const SCB=BU(S3.c,540,730,[CH,'#FFF8E6',C_PUR,C_PPT],15.95,{R:420,n:26});

// ===== S4 · EMAIL FIRST (cream, redesigned unlock card) =====
const S4=scene(18.45,'#F7F3EA',{k:'up',d:.55});
blob(S4.c,920,1150,520,'rgba(62,123,250,.20)',1);blob(S4.c,140,420,460,'rgba(211,175,55,.30)',1);dots(S4.c,'rgba(14,14,14,.07)');
const E_H1=HL(S4.c,[[['Want'],['to'],['know']],[['who’s',C_DOC],['looking?',C_DOC]]],CH,96,96);
const E_H2=HL(S4.c,[[['Ask'],['for'],['an']],[['email',G2],['first.',G2]]],CH,96,96);
const EPEEK=[['PDF',C_PDF,-14,-120],['XLSX',C_XLS,0,0],['MP4',C_PUR,14,120]].map(p=>mk('div','a peek',S4.c,'',`<div class="a" style="left:26px;top:26px">${fileIcon(p[0],p[1],70)}</div><div class="a" style="left:26px;top:132px;width:150px;height:12px;border-radius:6px;background:#E6E0D2"></div><div class="a" style="left:26px;top:156px;width:110px;height:12px;border-radius:6px;background:#EEE9DE"></div>`));
EPEEK.forEach((d,i)=>{d._r=[-14,0,14][i];d._x=[-170,0,170][i];});
const EC=mk('div','a ecard',S4.c,'left:150px;top:520px;width:780px;height:700px');
const ELK=mk('div','a',S4.c,`left:490px;top:470px;width:100px;height:100px;border-radius:50%;background:${CH};box-shadow:0 14px 30px rgba(0,0,0,.25);z-index:4`,`<svg class="a" style="left:22px;top:22px" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="${G1}" stroke-width="2.2" stroke-linecap="round"><g id="shk">${IC.shk}</g>${IC.lockO}</svg>`);
mk('div','a',EC,`left:50px;top:84px;width:96px;height:96px;border-radius:50%;background:url(assets/av/cath_lg.jpg) center 22%/cover;box-shadow:0 0 0 4px #fff,0 0 0 7px ${G1}`);
mk('div','a',EC,'left:170px;top:94px;font:600 36px Switzer;color:#1C1C1C;letter-spacing:-.02em',`Catherine shared<div style="font:500 24px Inter;color:#7A7368;margin-top:8px;letter-spacing:0">4 files with you · Nova Robotics</div>`);
const EOPT=mk('div','a',EC,`right:40px;top:30px;height:44px;padding:0 18px;border-radius:22px;background:#FFF4D6;color:${G2};display:flex;align-items:center;font:600 20px Inter;letter-spacing:.04em`,'OPTIONAL STEP');
mk('div','a',EC,'left:50px;top:238px;font:600 22px Inter;color:#6B6455;letter-spacing:.06em','YOUR EMAIL');
const EF=mk('div','a',EC,'left:50px;top:278px;width:680px;height:96px;border-radius:22px;background:#FBF9F4;border:3px solid #E5DFD1');
mk('div','a',EF,'left:26px;top:26px',SV('mail',36,'#A39C8D',2));
const ETX=mk('div','a',EF,'left:84px;top:22px;height:48px;font:500 34px/48px Inter;color:#1C1C1C;white-space:nowrap;display:flex;align-items:center');const ETS=mk('span','',ETX,'');const ETK=mk('span','',ETX,`display:inline-block;width:3px;height:40px;margin-left:2px;background:${G1}`);
const EPH=mk('div','a',EF,'left:84px;top:22px;font:500 34px/48px Inter;color:#B5AE9F','you@company.com');
const EBN=mk('div','a',EC,`left:50px;top:420px;width:680px;height:100px;border-radius:24px;background:${CH};color:${CR};display:flex;align-items:center;justify-content:center;gap:14px;font:600 32px Inter;overflow:hidden`);
const EBL=mk('div','a',EBN,'inset:0;display:flex;align-items:center;justify-content:center;gap:14px','Unlock files'+SV('arr',30,CR,2.6));
const EBK=mk('div','a',EBN,`inset:0;background:${C_XLS};display:flex;align-items:center;justify-content:center;gap:14px;color:#fff`,SV('check',34,'#fff',3.2)+'Unlocked');
mk('div','a',EC,'left:50px;right:50px;top:560px;text-align:center;font:500 21px Inter;color:#9C9586;line-height:1.5','Catherine will see who opened her files.');
const EBU=BU(S4.c,540,990,[C_XLS],21.02,{R:420,n:0});

// ===== S5 · THE RIGHT FILES (dark, three files fan out and come alive) =====
const S5=scene(21.95,'#141217',{k:'zoom',d:.5});
blob(S5.c,540,820,640,'rgba(166,138,224,.30)',1);blob(S5.c,900,1250,380,'rgba(211,175,55,.22)',1);dots(S5.c,'rgba(255,255,255,.05)');
const R_H=HL(S5.c,[[['The'],['right'],['files,']],[['right',G1],['away.',G1]]],CR,96,96);
const DP=mk('div','a dcard',S5.c,'width:330px;height:470px',`<div class="a" style="left:0;top:0;right:0;height:230px;background:url(assets/av/cath_lg.jpg) center 22%/cover"></div><div class="a" style="left:0;top:150px;right:0;height:80px;background:linear-gradient(transparent,rgba(0,0,0,.55))"></div><div class="a" style="left:24px;top:186px;font:600 26px Switzer;color:#fff">Catherine Johnson</div>
 <div class="a" style="left:24px;top:252px;font:600 15px Inter;letter-spacing:.12em;color:${C_PDF}">COMPANY OVERVIEW · PDF</div><div class="a" style="left:24px;top:282px;font:600 30px Switzer;color:#1C1C1C;letter-spacing:-.02em">Nova Robotics</div>
 ${[['bldg','Enterprise software'],['users','12 people'],['pin','San Francisco, CA']].map((r,i)=>`<div class="a dpr" style="left:24px;top:${334+i*40}px">${SV(r[0],20,C_PDF,2)}${r[1]}</div>`).join('')}`);
// product demo video (front)
const DV=mk('div','a dcard',S5.c,'width:440px;height:560px;background:#1C1C1C',`<div class="a" style="left:24px;top:22px;font:600 15px Inter;letter-spacing:.12em;color:${C_PUR}">VIDEO · NOVA ROBOTICS</div><div class="a" style="left:24px;top:46px;font:600 25px Switzer;color:#fff">Product demo</div>
 <div class="a" style="left:24px;top:98px;width:392px;height:250px;border-radius:16px;overflow:hidden;background:#000"><div class="a" id="vimg" style="inset:0;background:url(assets/av/demo.jpg) center/cover;transform-origin:60% 40%"></div><div class="a" style="inset:0;background:linear-gradient(transparent 55%,rgba(0,0,0,.6))"></div>
  <div class="a" id="vplay" style="left:156px;top:85px;width:80px;height:80px;border-radius:50%;background:rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center">${SV('play',34,CH,2)}</div>
  <div class="a" style="left:16px;right:16px;bottom:16px;height:6px;border-radius:3px;background:rgba(255,255,255,.3)"><div class="a" id="vbar" style="left:0;top:0;bottom:0;width:0;border-radius:3px;background:${C_PUR}"></div></div></div>
 <div class="a" style="left:24px;top:364px;font:600 18px Inter;color:#9A9A9A"><span id="vt">0:00</span> / 1:24</div><div class="a" style="right:24px;top:360px;display:flex;gap:6px;align-items:center">${[...Array(5)].map((_,i)=>`<span class="vw" style="width:6px;height:${12+((i*7)%5)*5}px;border-radius:3px;background:${C_PUR};display:inline-block;transform-origin:50% 50%"></span>`).join('')}</div>
 <div class="a" style="left:24px;right:24px;top:410px;height:122px;border-radius:14px;border:1.5px solid #333;padding:18px 20px;font:500 17px/1.45 Inter;color:#BDBDBD"><div style="font:600 13px Inter;letter-spacing:.1em;color:#8A8A8A;margin-bottom:8px">ABOUT THIS VIDEO</div>A 90-second look at our robots on a live factory floor.</div>`);
const DF=mk('div','a dcard',S5.c,'width:330px;height:470px',`<div class="a" style="left:24px;top:26px;font:600 15px Inter;letter-spacing:.12em;color:${C_XLS}">SPREADSHEET</div><div class="a" style="left:24px;top:52px;font:600 30px Switzer;color:#1C1C1C;letter-spacing:-.02em">Financial report</div>
 <div class="a" style="left:24px;top:110px;font:600 54px Switzer;color:#1C1C1C;letter-spacing:-.03em"><span id="rev">+0%</span></div><div class="a" style="left:24px;top:176px;font:500 18px Inter;color:#7A7368">revenue, year on year</div>
 ${[...Array(6)].map((_,i)=>`<div class="a fbar" style="left:${24+i*48}px;bottom:34px;width:34px;height:${40+i*36}px;background:${i==5?C_XLS:'#CDEBDD'}"></div>`).join('')}`);
const DCS=[[DP,250,850,-9],[DF,830,850,9],[DV,540,820,0]];
const DBU=[BU(S5.c,250,850,[C_PDF],22.45,{R:260,n:0,seed:91}),BU(S5.c,540,820,[C_PUR],22.3,{R:380,n:0,seed:92}),BU(S5.c,830,850,[C_XLS],22.6,{R:260,n:0,seed:93})];
CSH=0;

// ===== S6 · KNOW WHAT WAS OPENED (cream; the Connection detail page on a desktop) =====
const S6=scene(24.2,CR,{k:'iris',x:540,y:820,d:.55});
blob(S6.c,180,1150,500,'rgba(34,160,107,.20)',1);blob(S6.c,940,420,460,'rgba(211,175,55,.30)',1);dots(S6.c,'rgba(14,14,14,.07)');
IC.grid='<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>';
IC.folder='<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>';
IC.clock='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';IC.act='<path d="M3 12h4l3-8 4 16 3-8h4"/>';
// the laptop rig: app is 1600x1000 logical px, the lid and base are drawn around it; the camera moves the whole rig
const RIG=mk('div','a',S6.c,'left:0;top:0;width:1600px;height:1000px;transform-origin:0 0;z-index:3');
RIG.innerHTML=`<div class="a" style="left:-190px;top:1036px;width:1980px;height:52px;border-radius:0 0 44px 44px;background:linear-gradient(180deg,#E4E4E7,#A9A9AF);box-shadow:0 60px 120px rgba(60,45,10,.28)"><i class="a" style="left:870px;top:0;width:240px;height:16px;border-radius:0 0 14px 14px;background:#9E9EA4"></i></div>
 <div class="a" style="left:-36px;top:-36px;width:1672px;height:1076px;border-radius:46px 46px 10px 10px;background:#0B0B0B;box-shadow:inset 0 0 0 3px #2E2E2E,0 40px 100px rgba(60,45,10,.25)"><i class="a" style="left:826px;top:12px;width:14px;height:14px;border-radius:50%;background:#1E1E22"></i></div>`;
const APP=mk('div','a',RIG,'left:0;top:0;width:1600px;height:1000px;overflow:hidden;border-radius:8px;background:#1C1C1C;font-family:Inter;color:#F4F4F4');
const NAV6=[['grid','Dashboard'],['target','Goals'],['users','Connections'],['clock','Meetings'],['folder','Resources'],['cal','Events'],['act','Activity']];
APP.innerHTML=`<div class="a en6" data-d="0" style="left:0;top:0;width:270px;height:1000px;background:#171717;border-right:1px solid #2A2A2A">
  <div class="a" style="left:32px;top:28px;display:flex;align-items:center;gap:12px;font:600 30px Switzer;letter-spacing:-.02em;color:#fff"><span style="position:relative;width:28px;height:32px"><i style="position:absolute;left:3px;top:1px;width:9px;height:29px;border-radius:5px;background:#fff;transform:skewX(-24deg)"></i><i style="position:absolute;left:14px;top:1px;width:9px;height:21px;border-radius:5px;background:${G1};transform:skewX(-24deg)"></i></span>PineLeap</div>
  ${NAV6.map((n,i)=>`<div class="a" style="left:16px;right:16px;top:${106+i*60}px;height:50px;border-radius:12px;display:flex;align-items:center;gap:14px;padding:0 16px;font:500 21px Inter;color:${i==2?'#fff':'#BDBDBD'};${i==2?'background:#262626;box-shadow:inset 3px 0 0 '+G1:''}">${SV(n[0],22,i==2?G1:'#9A9A9A',1.8)}${n[1]}</div>`).join('')}
  <div class="a" style="left:18px;right:18px;bottom:22px;height:76px;border-top:1px solid #2A2A2A;display:flex;align-items:center;gap:12px;padding-top:14px"><span style="width:48px;height:48px;border-radius:50%;background:url(assets/av/cath_lg.jpg) center 22%/cover;flex:none"></span><span><b style="display:block;font:600 18px Inter">Catherine Johnson</b><span style="font:500 15px Inter;color:#8E8E8E">Founder • Nova Robotics</span></span></div></div>
 <div class="a en6" data-d="1" style="left:270px;right:0;top:0;height:76px;border-bottom:1px solid #2A2A2A;display:flex;align-items:center;gap:14px;padding:0 40px;font:500 20px Inter;color:#9A9A9A">Connections ${SV('chevR',18,'#6B6B6B')}<b style="color:#fff;font-weight:500">Wei Chen</b><span style="margin-left:auto;width:420px;height:46px;border-radius:23px;border:1px solid #333;display:flex;align-items:center;gap:10px;padding:0 18px;font-size:17px">${SV('search',18,'#8E8E8E')}Search goals, connections, events…</span></div>
 <div class="a en6" data-d="2" style="left:310px;top:104px;display:flex;align-items:center;gap:18px"><span style="position:relative;width:84px;height:84px;border-radius:50%;background:url(assets/av/wei.jpg) 58% 18%/auto 210%"><i style="position:absolute;right:0;bottom:2px;width:18px;height:18px;border-radius:50%;background:#22C55E;box-shadow:0 0 0 3px #1C1C1C"></i></span><span><b style="display:block;font:600 34px Inter;letter-spacing:-.01em">Wei Chen</b><span style="font:500 21px Inter;color:#A3A3A3">Angel investor • Sequoia Capital</span></span><span class="st6" style="margin-left:14px;height:38px;padding:0 16px;border-radius:19px;display:flex;align-items:center;gap:8px;font:600 18px Inter;white-space:nowrap"></span></div>
 <div class="a en6" data-d="2.5" style="right:40px;top:120px;display:flex;gap:14px"><span style="height:52px;padding:0 24px;border-radius:26px;box-shadow:inset 0 0 0 1px #3A3A3A;display:flex;align-items:center;gap:10px;font:600 19px Inter">${SV('cal',20,'#BDBDBD',1.8)}Book meeting</span><span style="height:52px;padding:0 24px;border-radius:26px;background:${G1};color:#141414;display:flex;align-items:center;gap:10px;font:600 19px Inter">${SV('send',20,'#141414',2)}Message</span></div>
 <div class="ac6 a en6" data-d="3" style="left:310px;top:224px;width:600px;height:740px;border-radius:20px;background:#222;box-shadow:inset 0 0 0 1px #303030">
  <div class="a" style="left:28px;top:24px;font:600 27px Inter">Resource activity</div><div class="a" style="left:28px;top:64px;font:500 18px Inter;color:#8E8E8E">Shared by QR · today</div>
  <div class="a" style="right:26px;top:30px;height:34px;padding:0 14px;border-radius:17px;background:rgba(34,197,94,.14);color:#4ADE80;display:flex;align-items:center;gap:8px;font:600 16px Inter"><i class="lv6" style="width:9px;height:9px;border-radius:50%;background:#4ADE80"></i>Live</div>
  <div class="cn6 a" style="left:28px;right:28px;top:686px;font:500 18px Inter;color:#8E8E8E"></div></div>
 <div class="a en6" data-d="3.5" style="left:950px;top:224px;width:610px;height:52px;border-bottom:1px solid #2E2E2E;display:flex;gap:40px;font:500 22px Inter;color:#8A8A8A"><span>Goals (1)</span><span style="color:#fff">Messages (3)</span><span>About</span><i class="a" style="left:128px;bottom:-1px;height:3px;width:150px;background:${G1}"></i></div>
 <div class="mp6 a en6" data-d="4" style="left:950px;top:296px;width:610px;height:668px;border-radius:20px;background:#222;box-shadow:inset 0 0 0 1px #303030;overflow:hidden"></div>`;
const EN6=[...APP.querySelectorAll('.en6')];const AC6=APP.querySelector('.ac6'),MP6=APP.querySelector('.mp6'),CN6=APP.querySelector('.cn6'),ST6=APP.querySelector('.st6'),LV6=APP.querySelector('.lv6');
// what they opened: activity rows
const NT=[['file',C_PDF,'Opened','Company overview','PDF · read 8 of 8 pages',24.95],['bars',C_XLS,'Viewed','Financial report','Spreadsheet · 3 sheets',25.25],['play',C_PUR,'Watched','Product demo','Video · 1:24 of 1:24',25.55],['link',C_DOC,'Clicked','Website','novarobotics.com',25.85]].map((n,i)=>{
 const d=mk('div','a',AC6,`left:20px;right:20px;top:${112+i*142}px;height:126px;border-radius:16px;background:#282828`,`<div class="a" style="left:20px;top:31px;width:64px;height:64px;border-radius:18px;background:${n[1]};display:flex;align-items:center;justify-content:center">${SV(n[0],30,'#fff',2.4)}</div><div class="a" style="left:104px;top:30px;font:500 23px Inter;color:#A3A3A3;white-space:nowrap">${n[2]} <b style="color:#fff;font-weight:600">${n[3]}</b></div><div class="a" style="left:104px;top:68px;font:500 18px Inter;color:#8A8A8A;white-space:nowrap">${n[4]} · just now</div>
  ${i==2?`<svg class="a" style="right:22px;top:37px" width="52" height="52" viewBox="0 0 56 56"><circle cx="28" cy="28" r="23" fill="none" stroke="#3A3A3A" stroke-width="6"/><circle class="rg6" cx="28" cy="28" r="23" fill="none" stroke="${C_PUR}" stroke-width="6" stroke-linecap="round" stroke-dasharray="144.5" stroke-dashoffset="144.5" transform="rotate(-90 28 28)"/></svg>`:`<div class="ck6 a" style="right:28px;top:45px;width:38px;height:38px;border-radius:50%;background:${n[1]};display:flex;align-items:center;justify-content:center">${SV('check',22,'#fff',3.2)}</div>`}`);
 d._t=n[5];d._c=n[1];d._ck=d.querySelector('.ck6');return d;});
const RG6=AC6.querySelector('.rg6');
// messages: received stays muted grey; everything Catherine sends is bright gold
const RB='background:#2F2F2F;color:#E6E6E6;border-radius:8px 24px 24px 24px';
const SB='background:linear-gradient(135deg,#F7DE7E 0%,#E6C24C 48%,#D3AF37 100%);color:#141414;border-radius:24px 8px 24px 24px;box-shadow:0 10px 26px rgba(211,175,55,.25)';
MP6.innerHTML=`<div class="a" style="left:0;right:0;top:22px;text-align:center;font:600 15px Inter;letter-spacing:.14em;color:#6E6E6E">TODAY</div>
 <div class="a" style="left:22px;top:62px;display:flex;align-items:flex-start;gap:12px"><span style="width:42px;height:42px;border-radius:50%;background:url(assets/av/wei.jpg) 58% 18%/auto 210%;flex:none"></span><span style="padding:16px 22px;font:500 21px/1.35 Inter;${RB}">Can you send me your documents?</span></div>
 <div class="a" style="right:22px;top:144px;padding:16px 22px;font:500 21px/1.35 Inter;${SB}">On it. Sending everything now.</div>
 <div class="a" style="right:26px;top:212px;font:500 15px Inter;color:#7A7A7A">Seen</div>
 <div class="a" style="left:0;right:0;top:262px;text-align:center;font:600 15px Inter;letter-spacing:.14em;color:#6E6E6E">JUST NOW</div>
 <div class="nb6 a" style="right:22px;top:300px;width:430px;padding:18px 24px;font:600 22px/1.38 Inter;${SB};overflow:hidden;transform-origin:100% 100%">Saw you watched the demo. Free for a call on Thursday?<i class="sh6 a" style="top:-20px;bottom:-20px;left:0;width:110px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.85),transparent)"></i></div>
 <div class="ds6 a" style="right:26px;top:410px;display:flex;align-items:center;gap:6px;font:500 16px Inter;color:#9A9A9A"><span class="dk6"></span><span class="dt6"></span></div>
 <div class="wt6 a" style="left:22px;top:448px;display:flex;align-items:center;gap:12px"><span style="width:42px;height:42px;border-radius:50%;background:url(assets/av/wei.jpg) 58% 18%/auto 210%;flex:none"></span><span style="height:54px;padding:0 20px;display:flex;align-items:center;gap:8px;${RB}">${[0,1,2].map(()=>'<i style="width:11px;height:11px;border-radius:50%;background:#9A9A9A"></i>').join('')}</span><span style="font:500 16px Inter;color:#8A8A8A">Wei is typing…</span></div>
 <div class="a" style="left:18px;right:18px;bottom:18px;height:74px;border-radius:37px;box-shadow:inset 0 0 0 1px #3A3A3A;background:#262626"><div class="cp6 a" style="left:28px;right:100px;top:0;height:74px;display:flex;align-items:center;font:500 21px Inter;color:#F4F4F4;white-space:nowrap;overflow:hidden"></div><div class="snd6 a" style="right:8px;top:8px;width:58px;height:58px;border-radius:50%;background:${G1};display:flex;align-items:center;justify-content:center">${SV('send',26,'#141414',2.2)}</div></div>`;
const NB6=MP6.querySelector('.nb6'),SH6=MP6.querySelector('.sh6'),DS6=MP6.querySelector('.ds6'),DK6=MP6.querySelector('.dk6'),DT6=MP6.querySelector('.dt6'),WT6=MP6.querySelector('.wt6'),CP6=MP6.querySelector('.cp6'),SND6=MP6.querySelector('.snd6');
const FUP='Saw you watched the demo. Free for a call on Thursday?';
const T_H1=HL(S6.c,[[['See'],['exactly']],[['what',G2],['they',G2],['opened.',G2]]],CH,96,96);
const T_H2=HL(S6.c,[[['So'],['your']],[['follow-up',G2],['lands.',G2]]],CH,96,96);
T_H1.style.zIndex=T_H2.style.zIndex=6;
const TF6=mk('div','a',S6.c,`left:0;top:0;width:1080px;height:420px;z-index:5;background:linear-gradient(180deg,${CR} 0,${CR} 300px,rgba(245,241,232,0) 420px)`);
const SNB=BU(S6.c,600,900,[G1],27.5,{R:300,n:0,seed:131});

// ===== S7 · END CARD =====
CSH=-.755;
const END=scene(29.05,CH,{k:'up',d:.55});
blob(END.c,540,1350,800,'rgba(211,175,55,.2)',1);
const LS=.3,LX=540-LOCK_W*LS/2,LY=455;
END.c.insertAdjacentHTML('beforeend',`<svg class="a" width="1080" height="1350" style="left:0;top:0;overflow:visible"><defs><clipPath id="ewc"><rect id="ewr" x="0" y="-60" width="0" height="440"/></clipPath></defs><g transform="translate(${LX},${LY}) scale(${LS})"><g id="eA"><path d="${A_TOP} L ${A_BOT.slice(2)} L ${A_END.slice(2)}Z" fill="${CR}"/></g><g id="eB"><path d="${B_TOP} L ${B_BOT.slice(2)} L ${B_END.slice(2)}Z" fill="${CR}"/></g><g id="eT"><path d="${TICK}" transform="translate(116.3 0.06)" fill="${G1}"/></g><g clip-path="url(#ewc)"><path d="${WORD}" fill="${CR}" transform="translate(${WOX},${WOY}) scale(${WS})"/></g></g></svg>`);
const EK=kin(END.c,[[['Share'],['your'],['first'],['resource']],[['pineleap.com',G1]]],`top:640px;font-size:64px;color:${CR};line-height:1.25`);
const EUL=mk('div','a',END.c,`left:290px;top:812px;height:5px;border-radius:3px;background:${G1};width:0`);
const ENB=BU(END.c,540,530,[G1],29.9,{R:420,n:0,seed:160});
CSH=0;

// ================= RENDER =================
function trIn(s,t){const tr=s.tr;if(!tr){s.style.clipPath='';s.style.transform='';return;}const k=sg(t,s.a,s.a+tr.d);
 if(tr.k=='iris'){s.style.clipPath=k<1?`circle(${(EIO(k)*1700).toFixed(1)}px at ${tr.x}px ${tr.y}px)`:'';}
 else if(tr.k=='up'){const e=EOQ(k);s.style.transform=k<1?`translateY(${(1350*(1-e)).toFixed(1)}px)`:'';s.style.clipPath=k<1?`inset(0 round ${(60*(1-e)).toFixed(1)}px ${(60*(1-e)).toFixed(1)}px 0 0)`:'';}
 else if(tr.k=='zoom'){const e=EOQ(k);s.style.transform=k<1?`scale(${lr(.55,1,e)}) rotate(${lr(-6,0,e)}deg)`:'';s.style.opacity=cl(k*2.5);s.style.clipPath=k<1?`inset(0 round ${(80*(1-e)).toFixed(0)}px)`:'';}}
function render(T){let t=T;
 SC.forEach((s,i)=>{const nx=SC[i+1];const end=nx?nx.a+nx.tr.d:99;const on=t>=s.a&&t<end;vis(s,on);if(on)trIn(s,t);});
 BURSTS.forEach(([b,t0,d])=>rBurst(b,t,t0,d));
 // ---- S0 hook: a ring of time, then the right file is found
 if(t<4){S0.c.style.transform=`scale(${1+.04*sg(t,0,3.4)})`;
  const pr=EIO(sg(t,.3,1.5)),ro=EI(sg(t,1.4,1.75));$('hr').setAttribute('stroke-dashoffset',(2324.8*(1-pr)).toFixed(1));
  const ang=-Math.PI/2+pr*Math.PI*2;$('hdot').setAttribute('cx',(540+370*Math.cos(ang)).toFixed(1));$('hdot').setAttribute('cy',(455+370*Math.sin(ang)).toFixed(1));
  const ri=EOQ(sg(t,.05,.5));$('hring').parentNode.style.opacity=(ri*(1-ro)).toFixed(3);$('hring').parentNode.style.transform=`scale(${lr(.9,1,ri)*lr(1,1.15,ro)})`;$('hring').parentNode.style.transformOrigin='540px 455px';
  rKin(HK1,t,.4,1.3,.11);rKin(HK2,t,1.66,3.05,.15);
  const lock=EB(sg(t,2.75,3.1));
  TL.forEach((d,i)=>{const p=EB(sg(t,1.72+i*.045,2.15+i*.045));const dim=i==4?0:EIO(sg(t,2.75,3.0));
   d.style.transform=`translate(${d._x}px,${d._y}px) translate(-50%,-50%) scale(${(lr(.6,1,p)*(1-.08*dim)).toFixed(3)})`;d.style.opacity=(cl(p*2)*(1-.65*dim)).toFixed(3);vis(d,!(i==4&&lock>.5));});
  {const P=[[1.98,260,640],[2.18,540,640],[2.36,820,640],[2.54,820,870],[2.74,540,870]];let x=P[0][1],y=P[0][2];
   for(let j=0;j<P.length-1;j++){if(t>=P[j][0]){const k=EIO(sg(t,P[j][0],P[j+1][0]));x=lr(P[j][1],P[j+1][1],k);y=lr(P[j][2],P[j+1][2],k);}}
   const a=EOQ(sg(t,1.9,2.05)),o=sg(t,2.8,3.0);vis(SCN,a>0&&o<1);SCN.style.opacity=a*(1-o);SCN.style.transform=`translate(${x-131}px,${y-101}px) scale(${1+.12*Math.sin(Math.PI*sg(t,2.74,2.95))})`;}
  const z=EI(sg(t,3.05,3.55));HERO.style.transform=`translate(-50%,-50%) scale(${(lr(.9,1.12,lock)*(1+z*6)).toFixed(3)})`;HERO.style.opacity=cl(lock*3);vis(HERO,lock>0);}
 // ---- S1 the question, as a chat
 if(t>3.3&&t<8.7){S1.c.style.transform=`scale(${1+.03*sg(t,3.4,8.2)})`;
  rKin(Q0,t,VO.q1[0]-.05,6.05,.13);rKin(QA,t,VO.q2[0]-.05,7.75,.2);
  {const p=EOQ(sg(t,3.45,4.0));CHAT.style.transform=`translateY(${lr(160,0,p)}px) scale(${lr(.92,1,p)})`;CHAT.style.opacity=cl(p*2);}
  MSG.forEach((d,i)=>{const ty=d._typ;const ti=EB(sg(t,d._t-.42,d._t-.25));const on=t>=d._t-.42&&t<d._t;vis(ty,on);ty.style.transform=`scale(${ti})`;
   if(on)[...ty.children].forEach((s,j)=>{s.style.transform=`translateY(${(-8*Math.max(0,Math.sin((t*9)-j*.9))).toFixed(1)}px)`;});
   const p=EB(sg(t,d._t,d._t+.42));vis(d,p>0);d.style.transform=`translateY(${lr(24,0,p)}px) scale(${lr(.55,1,p)})`;d.style.opacity=cl(p*2);
   if(d._r){const k=sg(t,d._t,d._t+.5);d.style.transform=`translateY(${lr(150,0,EOQ(k)).toFixed(1)}px) rotate(${lr(-6,0,EB(k)).toFixed(2)}deg) scale(${lr(.4,1,EB(k)).toFixed(3)})`;d.style.opacity=cl(k*4);const g=sg(t,d._t+.25,d._t+1.2);d.style.boxShadow=`0 0 ${lr(90,34,g).toFixed(0)}px ${lr(12,0,g).toFixed(0)}px rgba(211,175,55,${lr(.85,.35,g).toFixed(2)})`;d._sh.style.transform=`translateX(${lr(-220,820,EIO(sg(t,d._t+.3,d._t+.85))).toFixed(0)}px) skewX(-12deg)`;}
   if(d._av){const a=EB(sg(t,d._t-.42,d._t-.15));d._av.style.transform=`scale(${a})`;}});
  {const p=EOQ(sg(t,7.05,7.35));SEEN.style.opacity=p;SEEN.style.transform=`translateY(${lr(10,0,p)}px)`;}}
 // ---- S2 add everything once
 if(t>7.9&&t<14.4){S2.c.style.transform=`scale(${kf(t,[[7.95,{s:1.08}],[8.9,{s:1}],[13.4,{s:1.02}]]).s})`;
  rHL(A_H,t,'a1',13.6,.8);
  {const p=EB(sg(t,8.4,8.9));RP.style.transform=`translateY(${lr(120,0,EOQ(sg(t,8.0,8.6)))}px) scale(${lr(.9,1,p)})`;RP.style.opacity=cl(sg(t,8.0,8.35));}
  RADD.style.transform=`scale(${press(t,9.85)})`;vis(RADD,t<13.3);
  $('dzr').setAttribute('stroke-dashoffset',(-t*40).toFixed(1));{const g=Math.max(...RES.map(r=>Math.sin(Math.PI*sg(t,r.L-.1,r.L+.55))));$('dzr').setAttribute('stroke',g>.02?`rgba(211,175,55,${(.35+.65*g).toFixed(2)})`:'#4A4A4A');$('dzi').style.transform=`translateY(${(-10*g).toFixed(1)}px) scale(${1+.15*g})`;}
  RES.forEach((r,i)=>{const L=r.L;const f=sg(t,L-.25,L+.38),s=sg(t,L+.42,L+.75);
   const ex=540,ey=645,tx=210,ty=800+i*110;const e1=EOQ(f),e2=EIO(s);const x=lr(lr(r.s0[0],ex,e1),tx,e2),y=lr(lr(r.s0[1],ey,e1),ty,e2)-Math.sin(Math.PI*f)*120;
   const sc=lr(1,.4,e2)*(1+.12*Math.sin(Math.PI*sg(t,L+.3,L+.5)));vis(r.fly,f>0&&s<1);r.fly.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) rotate(${(r.rot*(1-e1)).toFixed(1)}deg) scale(${sc.toFixed(3)})`;r.fly.style.opacity=1-sg(t,L+.62,L+.75);
   const k=EB(sg(t,L+.6,L+.95));r.row.style.opacity=cl(k*2);r.row.style.transform=`translateX(${lr(40,0,k)}px)`;
   r.row._bar.style.width=(EIO(sg(t,L+.65,L+1.05))*100)+'%';r.row._bt.style.opacity=1-sg(t,L+1.05,L+1.2);const ck=EB(sg(t,L+1.0,L+1.3));r.row._ck.style.transform=`scale(${ck})`;});
  {const p=pop(t,13.15,.5);RCH.style.transform=`translate(-50%,-50%) translateY(${lr(40,0,p)}px) scale(${lr(.6,1,p)})`;RCH.style.opacity=cl(p*2);}
  {const p=pop(t,13.25,.35);vis(RSHB,p>0);RSHB.style.transform=`scale(${p*press(t,13.62)})`;}}
 // ---- S3 share (unchanged from v2; runs on its own clock, shifted to the new voice timing)
 RSH=SH;t=T-SH;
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
 // ---- S5 the right files
 if(t>21.9&&t<25.6){S5.c.style.transform=`scale(${kf(t,[[21.95,{s:1}],[22.9,{s:1}],[23.5,{s:1.07}],[24.3,{s:1.09}],[24.9,{s:1.04}]]).s}) translateY(${kf(t,[[22.9,{y:0}],[23.5,{y:40}],[24.9,{y:20}]]).y}px)`;
  rHL(R_H,t,'r1',25.0,.75);
  DCS.forEach(([d,x,y,r],i)=>{const a=22.15+[1,2,0][i]*.15;const p=EB(sg(t,a,a+.55));const fl=Math.sin(t*1.6+i)*8;
   d.style.transform=`translate(${x}px,${lr(1500,y,EOQ(sg(t,a,a+.5)))+fl}px) translate(-50%,-50%) rotate(${lr(r*3,r,p)}deg) scale(${lr(.7,1,p)})`;d.style.opacity=cl(sg(t,a,a+.2));});
  {const k=EIO(sg(t,23.15,23.4));$('vplay').style.transform=`scale(${(press(t,23.1)*(1-k)).toFixed(3)})`;$('vplay').style.opacity=1-k;
   const pl=sg(t,23.2,25.3);$('vimg').style.transform=`scale(${1+.14*pl})`;$('vbar').style.width=(pl*62)+'%';const sec=Math.round(52*pl);$('vt').textContent=`0:${String(sec).padStart(2,'0')}`;
   DV.querySelectorAll('.vw').forEach((w,i)=>{w.style.transform=`scaleY(${(t>23.2?.4+.6*Math.abs(Math.sin(t*7+i*1.3)):.4).toFixed(3)})`;});}
  DF.querySelectorAll('.fbar').forEach((b,i)=>{b.style.transform=`scaleY(${EB(sg(t,22.9+i*.07,23.3+i*.07)).toFixed(3)})`;});$('rev').textContent='+'+Math.round(182*EO(sg(t,22.9,23.9)))+'%';
  DP.querySelectorAll('.dpr').forEach((r,i)=>{const k=EOQ(sg(t,22.9+i*.1,23.3+i*.1));r.style.opacity=k;r.style.transform=`translateX(${lr(20,0,k)}px)`;});}
 RSH=0;t=T;
 // ---- S6 know what was opened: the Connection detail page on a desktop
 if(t>24.15&&t<29.0){S6.c.style.transform=`scale(${kf(t,[[24.2,{s:1.05}],[24.8,{s:1}],[28.3,{s:1.02}]]).s})`;
  rHL(T_H1,t,'t1',26.05,.75);rHL(T_H2,t,'t2',28.2,.8);
  const cm=kf(t,[[24.2,{fx:800,fy:560,z:.53,cy:1800}],[24.7,{fx:800,fy:560,z:.53,cy:880},EOQ],[24.8,{fx:800,fy:560,z:.53,cy:880}],[25.35,{fx:610,fy:594,z:1.3,cy:860}],[26.2,{fx:610,fy:594,z:1.3,cy:860}],[26.75,{fx:1255,fy:630,z:1.3,cy:880}],[28.4,{fx:1255,fy:630,z:1.36,cy:880}]]);
  const fl=Math.sin(t*1.1)*4;RIG.style.transform=`translate(${(540-cm.fx*cm.z).toFixed(1)}px,${(cm.cy-cm.fy*cm.z+fl).toFixed(1)}px) scale(${cm.z.toFixed(4)})`;
  TF6.style.opacity=cl((cm.z-.53)/.5).toFixed(3);
  EN6.forEach(x=>{const q=EOQ(sg(t,24.3+x.dataset.d*.07,24.7+x.dataset.d*.07));x.style.opacity=cl(q*1.4).toFixed(3);x.style.transform=`translateY(${lr(26,0,q)}px)`;});
  let n=0;NT.forEach((d,i)=>{const p=EB(sg(t,d._t,d._t+.45));d.style.opacity=cl(p*2).toFixed(3);d.style.transform=`translateX(${lr(160,0,p).toFixed(1)}px) scale(${lr(.8,1,p).toFixed(3)})`;
   const g=1-sg(t,d._t+.2,d._t+1.1);d.style.boxShadow=t>d._t?`inset 0 0 0 2px ${d._c}${Math.round(g*255).toString(16).padStart(2,'0')},0 0 ${(40*g).toFixed(0)}px ${d._c}${Math.round(g*110).toString(16).padStart(2,'0')}`:'none';
   if(d._ck)d._ck.style.transform=`scale(${EB(sg(t,d._t+.25,d._t+.6)).toFixed(3)})`;if(t>=d._t+.2)n++;});
  RG6.setAttribute('stroke-dashoffset',(144.5*(1-EIO(sg(t,25.7,26.15)))).toFixed(1));
  CN6.textContent=`${n} of 4 opened · last activity just now`;LV6.style.opacity=(.35+.65*Math.abs(Math.sin(t*4))).toFixed(2);
  {const e=t>=25.2;ST6.innerHTML=`<i style="width:9px;height:9px;border-radius:50%;background:${e?'#4ADE80':'#E9C95E'}"></i>${e?'Engaged':'Pending'}`;ST6.style.background=e?'rgba(34,197,94,.16)':'rgba(211,175,55,.16)';ST6.style.color=e?'#4ADE80':'#E9C95E';}
  // follow-up: typed, sent, lands
  {const ty=sg(t,26.75,27.3),sent=t>=27.45;
   if(t<26.75||sent){CP6.style.justifyContent='flex-start';CP6.innerHTML='<span style="color:#7A7A7A">Write a message…</span>';}
   else{CP6.style.justifyContent=ty>.55?'flex-end':'flex-start';CP6.innerHTML=FUP.slice(0,Math.round(FUP.length*ty))+`<i style="display:inline-block;width:3px;height:28px;margin-left:3px;background:${G1};opacity:${Math.sin(t*16)>-.3?1:0}"></i>`;}
   const pr=Math.max(0,1-Math.abs(t-27.42)/.15);SND6.style.transform=`scale(${(1-.14*pr+.08*EB(sg(t,27.3,27.42))*(t<27.42?1:0)).toFixed(3)})`;SND6.style.boxShadow=`0 0 0 ${(14*sg(t,27.42,27.8)).toFixed(1)}px rgba(211,175,55,${(.6*(1-sg(t,27.42,27.8))).toFixed(2)})`;
   const k=sg(t,27.45,27.92);vis(NB6,k>0);
   NB6.style.transform=`translateY(${lr(264,0,EOQ(k)).toFixed(1)}px) rotate(${lr(-7,0,EB(k)).toFixed(2)}deg) scale(${lr(.3,1,EB(k)).toFixed(3)})`;NB6.style.opacity=cl(k*4).toFixed(3);
   const g=sg(t,27.7,28.5);NB6.style.boxShadow=`0 0 ${lr(80,26,g).toFixed(0)}px ${lr(10,0,g).toFixed(0)}px rgba(211,175,55,${lr(.8,.25,g).toFixed(2)})`;
   SH6.style.transform=`translateX(${lr(-150,560,EIO(sg(t,27.8,28.25))).toFixed(0)}px) skewX(-12deg)`;
   const dl=t>=27.85,sn=t>=28.0;vis(DS6,dl);DK6.innerHTML=sn?`<span style="display:flex">${SV('check',18,G1,3)}<span style="margin-left:-10px">${SV('check',18,G1,3)}</span></span>`:SV('check',18,'#9A9A9A',3);DT6.textContent=sn?'Seen just now':'Delivered';DT6.style.color=sn?G1:'#9A9A9A';
   DS6.style.transform=`scale(${sn?lr(1.25,1,EOQ(sg(t,28.0,28.25))):1})`;DS6.style.transformOrigin='100% 50%';
   const w=EB(sg(t,28.1,28.45));vis(WT6,t>=28.1);WT6.style.transform=`translateY(${lr(20,0,w)}px) scale(${lr(.7,1,w)})`;WT6.style.opacity=cl(w*2);WT6.style.transformOrigin='0 100%';
   [...WT6.children[1].children].forEach((x,i)=>x.style.transform=`translateY(${(-6*Math.max(0,Math.sin(t*11-i*.9))).toFixed(1)}px)`);}}
 // ---- END
 if(t>28.2){const a=28.745;const m_=EB(sg(t,a,a+.6));const g=$('eA'),gb=$('eB'),tk=$('eT');
  g.setAttribute('transform',`translate(${lr(-120,0,m_)} 0)`);g.style.opacity=cl(m_*2);gb.setAttribute('transform',`translate(${lr(-120,0,EB(sg(t,a+.1,a+.7)))} 0)`);gb.style.opacity=cl(sg(t,a+.1,a+.35));
  const tkk=EB(sg(t,a+.5,a+1.0));tk.setAttribute('transform',`translate(0 ${lr(-500,0,tkk)})`);tk.style.opacity=cl(tkk*3);
  $('ewr').setAttribute('width',EIO(sg(t,a+.8,a+1.5))*1900);
  rKin(EK,t,VO.c1[0]+.1,99,.16);EUL.style.width=(EIO(sg(t,30.25,30.85))*(EUL._w||400))+'px';}
}
window.seek=t=>render(t);
window.ready=async()=>{await document.fonts.ready;{const r=EK._w[4].getBoundingClientRect();EUL._w=r.width;EUL.style.left=r.left+'px';}
 await Promise.all(['assets/av/cath_lg.jpg','assets/av/wei.jpg','assets/av/demo.jpg'].map(u=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=u;})));render(0);};
