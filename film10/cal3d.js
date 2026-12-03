// 3D tent desk calendar (illustrated look): pages lift toward camera, curl, and flip over the rings to the back.
import * as THREE from './node_modules/three/build/three.module.js';
const DAYS=[['MONDAY','4'],['TUESDAY','5'],['WEDNESDAY','6'],['THURSDAY','7'],['FRIDAY','8'],['SATURDAY','9'],['SUNDAY','10'],['MONDAY','11'],['TUESDAY','12']];
const W=4.2,H=4.4,SX=20,SY=44,PHI=.3,BETA=.42;
function pageTex(d,i,last){const c=document.createElement('canvas');c.width=840;c.height=880;const g=c.getContext('2d');
 g.fillStyle='#FBF1DE';g.fillRect(0,0,840,880);g.fillStyle='#E9D9B8';g.fillRect(60,80,520,26);g.fillRect(60,130,300,16);
 g.strokeStyle='rgba(180,150,100,.35)';g.lineWidth=4;for(let x=60;x<=780;x+=120){g.beginPath();g.moveTo(x,230);g.lineTo(x,800);g.stroke();}for(let y=230;y<=800;y+=114){g.beginPath();g.moveTo(60,y);g.lineTo(780,y);g.stroke();}
 g.fillStyle='#141414';g.textAlign='center';g.textBaseline='middle';g.font='600 300px Switzer, Inter, sans-serif';g.fillText(d[1],420,470);
 g.font='600 76px Switzer, Inter, sans-serif';g.fillText(d[0],420,690);
 if(last){g.strokeStyle='#D9472B';g.lineWidth=9;g.lineCap='round';for(let k=0;k<4;k++){g.beginPath();g.ellipse(420+k*6,560+k*4,330-k*14,250-k*10,-.08+k*.05,0,Math.PI*2);g.stroke();}
  [[110,240,60,200],[760,250,800,200],[90,700,40,740],[770,700,820,740]].forEach(l=>{g.beginPath();g.moveTo(l[0],l[1]);g.lineTo(l[2],l[3]);g.stroke();});}
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;return tx;}
function curl(geo,base,theta0,bend){const pos=geo.attributes.position,b=base;
 for(let i=0;i<pos.count;i++){const x=b[i*3],s=-b[i*3+1];const c=bend;let y,z;if(Math.abs(c)<1e-4){y=-s*Math.cos(theta0);z=s*Math.sin(theta0);}else{y=-(Math.sin(theta0+c*s)-Math.sin(theta0))/c;z=(Math.cos(theta0)-Math.cos(theta0+c*s))/c;}pos.setXYZ(i,x,y,z);}
 pos.needsUpdate=true;geo.computeVertexNormals();}
function toonGrad(){const d=new Uint8Array([90,170,255]);const t=new THREE.DataTexture(d,3,1,THREE.RedFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t;}
export function makeCal(canvas){const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(canvas.width,canvas.height,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
 const sc=new THREE.Scene();const cam=new THREE.PerspectiveCamera(30,canvas.width/canvas.height,.1,100);const gm=toonGrad();
 sc.add(new THREE.HemisphereLight(0xffffff,0xe8dcc4,1.6));const dl=new THREE.DirectionalLight(0xffffff,1.6);dl.position.set(-5,8,7);dl.castShadow=true;dl.shadow.mapSize.set(2048,2048);dl.shadow.radius=10;dl.shadow.bias=-.0006;Object.assign(dl.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:30});sc.add(dl);
 const grp=new THREE.Group();sc.add(grp);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.13}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;sc.add(ground);
 const standM=new THREE.MeshToonMaterial({color:0x232323,gradientMap:gm}),sideM=new THREE.MeshToonMaterial({color:0x151515,gradientMap:gm}),goldM=new THREE.MeshToonMaterial({color:0xD3AF37,gradientMap:gm});
 const L=H+.25;const hinge=new THREE.Group();hinge.position.y=Math.cos(PHI)*L*.98;grp.add(hinge);
 const mk=(ang,dir)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(W+.3,L,.12),standM);b.geometry.translate(0,-L/2,0);b.rotation.x=dir*ang;b.castShadow=true;b.receiveShadow=true;hinge.add(b);return b;};
 const front=mk(PHI,-1);front.position.z=-.45;const back=mk(BETA,1);back.position.z=-.14;
 // side triangles
 [-1,1].forEach(sx=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(-Math.sin(PHI)*L,-Math.cos(PHI)*L);sh.lineTo(Math.sin(BETA)*L,-Math.cos(BETA)*L);sh.lineTo(0,0);const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),sideM);m.rotation.y=Math.PI/2;m.position.x=sx*(W/2+.15);m.position.z=-.1;hinge.add(m);});
 // remaining page stack (thickness)
 const stackM=new THREE.MeshToonMaterial({color:0xEFE2C6,gradientMap:gm});const stack=new THREE.Mesh(new THREE.BoxGeometry(W,H,1),stackM);stack.geometry.translate(0,-H/2,-.5);stack.position.z=-.02;stack.rotation.x=-PHI;stack.castShadow=true;hinge.add(stack);
 const pages=DAYS.map((d,i)=>{const geo=new THREE.PlaneGeometry(W,H,SX,SY);geo.translate(0,-H/2,0);const base=Float32Array.from(geo.attributes.position.array);
  const fm=new THREE.MeshToonMaterial({map:pageTex(d,i,i==DAYS.length-1),gradientMap:gm,side:THREE.FrontSide});const bm=new THREE.MeshToonMaterial({color:0xF1E4C8,gradientMap:gm,side:THREE.BackSide});
  const g=new THREE.Group();const m1=new THREE.Mesh(geo,fm),m2=new THREE.Mesh(geo,bm);[m1,m2].forEach(m=>{m.castShadow=true;m.receiveShadow=true;});g.add(m1,m2);hinge.add(g);return {g,geo,base,fm};});
 // big rings
 for(let k=0;k<4;k++){const t=new THREE.Mesh(new THREE.TorusGeometry(.28,.07,14,36,Math.PI*1.6),goldM);t.position.set(-W/2+.7+k*(W-1.4)/3,.12,.02);t.rotation.set(0,Math.PI/2,-.6);t.castShadow=true;hinge.add(t);}
 return function render(prog,cold,t){const n=DAYS.length,F=prog*(n-1);
  pages.forEach((p,i)=>{const u=Math.min(1,Math.max(0,F-i));const e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;const th=PHI+e*(2*Math.PI-BETA-PHI);const bend=Math.sin(Math.PI*u)*.5;curl(p.geo,p.base,th,bend);
   p.g.position.z=.004*(n-i)+.02*Math.sin(Math.PI*u);p.g.visible=u<.985;p.fm.color.setRGB(1-.12*cold,1-.05*cold,1);});
  const rem=(n-1-Math.min(n-1,F))/(n-1);stack.scale.z=.05+.3*rem;
  grp.rotation.y=.62-.18*prog+.04*Math.sin(t*.8);
  cam.position.set(0,4.2,15.5);cam.lookAt(0,2.3,0);r.render(sc,cam);};}
