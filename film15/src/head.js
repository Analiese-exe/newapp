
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

