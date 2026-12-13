'use strict';
// ===== PineLeap D10 · Your invitation (recap) (1080x1350, pure function of time via window.seek) =====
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
