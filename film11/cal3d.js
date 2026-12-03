// 3D tent desk calendar (illustrated look). The front page stays put; the date rolls to the next number in place.
import * as THREE from './node_modules/three/build/three.module.js';
const DAYS=[['MONDAY','4'],['TUESDAY','5'],['WEDNESDAY','6'],['THURSDAY','7'],['FRIDAY','8'],['SATURDAY','9'],['SUNDAY','10'],['MONDAY','11'],['TUESDAY','12']];
const W=4.2,H=4.4,PHI=.3,BETA=.42;
const cl=(v)=>Math.min(1,Math.max(0,v)),sg=(t,a,b)=>cl((t-a)/(b-a)),EIO=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,EB=x=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2);};
function toonGrad(){const d=new Uint8Array([90,170,255]);const t=new THREE.DataTexture(d,3,1,THREE.RedFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t;}
export function makeCal(canvas){const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(canvas.width,canvas.height,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
 const sc=new THREE.Scene();const cam=new THREE.PerspectiveCamera(30,canvas.width/canvas.height,.1,100);const gm=toonGrad();
 sc.add(new THREE.HemisphereLight(0xffffff,0xe8dcc4,1.6));const dl=new THREE.DirectionalLight(0xffffff,1.6);dl.position.set(-5,8,7);dl.castShadow=true;dl.shadow.mapSize.set(2048,2048);dl.shadow.radius=10;dl.shadow.bias=-.0006;Object.assign(dl.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:30});sc.add(dl);
 const grp=new THREE.Group();sc.add(grp);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.13}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;sc.add(ground);
 const standM=new THREE.MeshToonMaterial({color:0x232323,gradientMap:gm}),sideM=new THREE.MeshToonMaterial({color:0x151515,gradientMap:gm}),goldM=new THREE.MeshToonMaterial({color:0xD3AF37,gradientMap:gm});
 const L=H+.25;const hinge=new THREE.Group();hinge.position.y=Math.cos(PHI)*L*.98;grp.add(hinge);
 const mkB=(ang,dir)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(W+.3,L,.12),standM);b.geometry.translate(0,-L/2,0);b.rotation.x=dir*ang;b.castShadow=true;b.receiveShadow=true;hinge.add(b);return b;};
 const front=mkB(PHI,-1);front.position.z=-.45;const back=mkB(BETA,1);back.position.z=-.14;
 [-1,1].forEach(sx=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(-Math.sin(PHI)*L,-Math.cos(PHI)*L);sh.lineTo(Math.sin(BETA)*L,-Math.cos(BETA)*L);sh.lineTo(0,0);const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),sideM);m.rotation.y=Math.PI/2;m.position.x=sx*(W/2+.15);m.position.z=-.1;hinge.add(m);});
 const stackM=new THREE.MeshToonMaterial({color:0xEFE2C6,gradientMap:gm});const stack=new THREE.Mesh(new THREE.BoxGeometry(W,H,.3),stackM);stack.geometry.translate(0,-H/2,-.15);stack.position.z=-.02;stack.rotation.x=-PHI;stack.castShadow=true;hinge.add(stack);
 // the live front page: a canvas we repaint every frame
 const cv=document.createElement('canvas');cv.width=840;cv.height=880;const g=cv.getContext('2d');const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
 const geo=new THREE.PlaneGeometry(W,H);geo.translate(0,-H/2,0);const fm=new THREE.MeshToonMaterial({map:tx,gradientMap:gm});const page=new THREE.Mesh(geo,fm);page.castShadow=true;page.receiveShadow=true;
 const pg=new THREE.Group();pg.rotation.x=-PHI;pg.position.z=.03;pg.add(page);hinge.add(pg);
 for(let k=0;k<4;k++){const t=new THREE.Mesh(new THREE.TorusGeometry(.28,.07,14,36,Math.PI*1.6),goldM);t.position.set(-W/2+.7+k*(W-1.4)/3,.12,.02);t.rotation.set(0,Math.PI/2,-.6);t.castShadow=true;hinge.add(t);}
 function paint(i,k,mark){g.fillStyle='#FBF1DE';g.fillRect(0,0,840,880);g.fillStyle='#E9D9B8';g.fillRect(60,80,520,26);g.fillRect(60,130,300,16);
  g.save();g.beginPath();g.rect(40,190,760,660);g.clip();
  const roll=(txt,y,font,sz)=>{g.font=font;const d=sz;g.globalAlpha=1-k;g.fillText(txt[0],420,y-k*d);if(txt[1]!=null){g.globalAlpha=k;g.fillText(txt[1],420,y+(1-k)*d);}g.globalAlpha=1;};
  g.fillStyle='#141414';g.textAlign='center';g.textBaseline='middle';const nx=DAYS[i+1];
  roll([DAYS[i][1],nx?nx[1]:null],470,'600 330px Switzer, Inter, sans-serif',520);roll([DAYS[i][0],nx?nx[0]:null],720,'600 80px Switzer, Inter, sans-serif',200);g.restore();
  if(mark>0){g.strokeStyle='#D9472B';g.lineWidth=10;g.lineCap='round';for(let q=0;q<3;q++){const a0=-.6+q*.3;g.beginPath();g.ellipse(420+q*6,520+q*4,340-q*14,300-q*10,-.08+q*.05,a0,a0+Math.PI*2.1*Math.min(1,mark*1.4-q*.15));g.stroke();}}
  tx.needsUpdate=true;}
 return function render(prog,cold,t){const n=DAYS.length,F=prog*(n-1);const i=Math.min(n-2,Math.floor(F));const f=F-i;const k=EIO(sg(f,.35,1));
  paint(i,k,cold);const bump=Math.sin(Math.PI*k);pg.position.z=.03+.18*bump;pg.rotation.x=-PHI-.05*bump;
  grp.rotation.y=.55-.15*prog+.04*Math.sin(t*.8);
  cam.position.set(0,4.2,15.5);cam.lookAt(0,2.3,0);r.render(sc,cam);};}
