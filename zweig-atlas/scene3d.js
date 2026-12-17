import * as THREE from './assets/three.module.min.js';
import { OrbitControls } from './assets/OrbitControls.js';

const canvas=document.querySelector('#city-canvas');
const frame=canvas?.parentElement;
if(!canvas||!frame)throw new Error('3D canvas not found');

try{
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});
  document.querySelector('#scene3d-fallback').hidden=true;
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(36,1,.1,120);
  const controls=new OrbitControls(camera,canvas);
  controls.enableDamping=true;controls.dampingFactor=.055;controls.minDistance=8;controls.maxDistance=29;
  controls.maxPolarAngle=Math.PI*.48;controls.target.set(0,1.3,0);controls.autoRotate=false;controls.autoRotateSpeed=.28;
  scene.add(new THREE.HemisphereLight(0xe9eee2,0x75695b,2.05));
  const sun=new THREE.DirectionalLight(0xffe3bd,3.1);sun.position.set(-8,13,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
  let cityRoot=new THREE.Group();scene.add(cityRoot);let current='vienna';
  const palettes={
    vienna:{sky:0xc4d1cb,ground:0xafa999,stone:0xd9cbb3,trim:0x8e7964,roof:0x675a50,glass:0x627c7b},
    salzburg:{sky:0xb8cbc6,ground:0x8b9382,stone:0xe2d5bc,trim:0x9c6d56,roof:0x7a594d,glass:0x66817d},
    london:{sky:0xb9c9c8,ground:0x85887c,stone:0xcab49c,trim:0x92634f,roof:0x594c48,glass:0x5d7775},
    bath:{sky:0xc9d4cc,ground:0xb4a78f,stone:0xe4d7bc,trim:0x9b8267,roof:0x776557,glass:0x6f8480}
  };
  const mat=(color,roughness=.86)=>new THREE.MeshStandardMaterial({color,roughness});
  function box(parent,w,h,d,material,x,y,z){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh}
  function cylinder(parent,r1,r2,h,material,x,y,z,segments=8){const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),material);mesh.position.set(x,y,z);mesh.castShadow=true;parent.add(mesh);return mesh}
  // Draw window reveals, masonry joints and sash bars at façade scale.
  function facade(w,h,cols,floors,p,side=false){
    const tile=document.createElement('canvas');tile.width=cols*160;tile.height=floors*180;
    const c=tile.getContext('2d'),W=tile.width,H=tile.height;
    const fill=(color,x,y,width,height)=>{c.fillStyle=color;c.fillRect(x,y,width,height)};
    fill('#'+p.stone.toString(16),0,0,W,H);
    for(let y=0;y<H;y+=16){
      fill('#00000025',0,y,W,1);
      for(let x=y%32?0:36;x<W;x+=72)fill('#00000018',x,y,1,16);
    }
    for(let i=0;i<floors;i++){
      const y=i*180;
      fill('#635849',0,y+2,W,5);fill('#e9e3d6',0,y+7,W,6);
      for(let j=0;j<cols;j++){
        const x=160*j;
        for(const dx of [0,145]){
          fill('#e4d7bd',x+dx,y+13,14,167);fill('#736852',x+dx+12,y+13,2,167);
          fill('#f1e9dd',x+dx,y+16,16,8);
        }
        const door=!side&&j===Math.floor(cols/2)&&i===floors-1;
        fill('#766a5e',x+37,y+37,87,126);fill('#ede5d5',x+40,y+39,80,121);
        fill('#403e38',x+46,y+46,68,door?134:104);
        for(let u=0;u<2;u++)for(let v=0;v<3;v++){
          fill(door?'#5a4737':['#747973','#555c59','#686c66'][(i+j+v)%3],x+50+u*31,y+50+v*33,28,30);
          fill('#ffffff39',x+50+u*31,y+50+v*33,3,30);
        }
        if(!door){fill('#faf0da',x+30,y+151,100,7);fill('#786854',x+30,y+158,100,5)}
        else fill('#c6ad77',x+85,y+119,4,4);
        fill('#786854',x+28,y+30,104,7);fill('#fff9ea',x+28,y+28,104,3);
        if(i===1&&floors>2){
          fill('#463c37',x+28,y+121,104,4);
          for(let k=0;k<14;k++)fill('#463c37',x+29+7.7*k,y+122,2,28);
        }
      }
    }
    const tex=new THREE.CanvasTexture(tile);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
    return new THREE.MeshStandardMaterial({map:tex,roughness:1});
  }
  function house(parent,x,z,w,h,d,p,opts={}){
    const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);
    const stone=mat(opts.stone||p.stone),trim=mat(opts.trim||p.trim),roof=mat(opts.roof||p.roof),glass=mat(p.glass,.28),dark=mat(0x453f39);
    const cols=opts.cols||3,floors=opts.floors||Math.max(2,Math.round(h/1.25));
    const palette={...p,stone:opts.stone||p.stone};
    const front=facade(w,h,cols,floors,palette),side=facade(d,h,2,floors,palette,true);
    box(g,w,h,d,[side,side,stone,stone,front,side],0,h/2,0);
    for(let i=1;i<floors;i++)box(g,w+.07,.05,d+.07,stone,0,h*i/floors,0);
    box(g,w+.2,.08,d+.2,trim,0,h-.11,0);
    box(g,w+.26,.1,d+.26,stone,0,h-.025,0);
    const rise=opts.roof==='flat'?.13:opts.roof==='mansard'?.87:.63;
    const top=new THREE.Mesh(new THREE.CylinderGeometry(.38,.74,rise,4),roof);
    top.scale.set(w,1,d);top.rotation.y=Math.PI/4;top.position.y=h+rise/2;top.castShadow=true;g.add(top);
    if(opts.roof!=='flat')for(let i=0;i<cols;i++){
      const x=(i+.5-cols/2)*w/cols;
      box(g,.32,.39,.42,trim,x,h+.21,d*.39);
      box(g,.21,.29,.03,dark,x,h+.22,d*.39+.22);
      box(g,.4,.06,.47,roof,x,h+.43,d*.39);
    }
    if(opts.chimney){for(const cx of [-w*.28,w*.28])box(g,.18,.7,.18,roof,cx,h+.66,-.12)}
    return g;
  }
  function tree(parent,x,z,scale=1,p){
    cylinder(parent,.12*scale,.18*scale,1.1*scale,mat(0x746752),x,.55*scale,z,6);
    const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(.72*scale,1),mat(p||0x7d8e79));crown.position.set(x,1.5*scale,z);crown.castShadow=true;parent.add(crown);
  }
  function base(p){
    const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),mat(p.ground));ground.rotation.x=-Math.PI/2;ground.position.y=-.08;ground.receiveShadow=true;cityRoot.add(ground);
    const road=mat(0x736e63);box(cityRoot,36,.07,3,road,0,.02,5.4);
    const curb=mat(0xd2c6af);box(cityRoot,36,.1,.22,curb,0,.05,3.7);box(cityRoot,36,.1,.22,curb,0,.05,7.1);
    for(const z of [4.9,5.9])box(cityRoot,36,.015,.055,mat(0x433c39),0,.068,z);
    for(let i=-15;i<=15;i+=5){
      const iron=mat(0x3d3934);
      cylinder(cityRoot,.025,.043,2.05,iron,i,1,3.35);
      cylinder(cityRoot,.06,.12,.4,iron,i,.2,3.35);
      cylinder(cityRoot,.14,.09,.31,mat(0xe5d5b6),i,2.1,3.35,4);
      cylinder(cityRoot,.015,.22,.16,iron,i,2.33,3.35,4);
    }
  }
  function createCity(key){
    const p=palettes[key]||palettes.vienna;scene.background=new THREE.Color(p.sky);scene.fog=new THREE.Fog(p.sky,28,75);
    const old=cityRoot;scene.remove(old);old.traverse(o=>{o.geometry?.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>{m.map?.dispose();m.dispose()});else o.material.dispose()}});
    cityRoot=new THREE.Group();scene.add(cityRoot);base(p);
    if(key==='vienna'){
      house(cityRoot,0,-5.3,5.4,4.4,2.5,p,{floors:4,cols:5});house(cityRoot,-10,-2,5.1,5.4,2.8,p,{floors:4,cols:4,roof:'mansard'});house(cityRoot,-4,-3,4.2,4.2,2.7,p,{floors:3,cols:3});
      house(cityRoot,5,-3,4.4,4.7,2.7,p,{floors:4,cols:3,roof:'mansard'});house(cityRoot,11,-2,5,5.5,3,p,{floors:4,cols:4});
      cylinder(cityRoot,1.15,1.55,4.7,mat(0xb5a58d),0,2.35,-7,12);const dome=new THREE.Mesh(new THREE.SphereGeometry(1.35,14,8,0,Math.PI*2,0,Math.PI/2),mat(0x7c6b59));dome.position.set(0,4.7,-7);cityRoot.add(dome);cylinder(cityRoot,.12,.12,2.3,mat(0x756a5e),0,6,-7,8);
      for(const x of [-14,14])tree(cityRoot,x,-.5,.95,0x758877);
    }else if(key==='salzburg'){
      const hill=new THREE.Mesh(new THREE.ConeGeometry(9,5,9),mat(0x7f8d7b));hill.scale.z=.52;hill.position.set(2,2,-8);hill.rotation.y=.2;hill.receiveShadow=true;cityRoot.add(hill);
      house(cityRoot,-9,-2,4.6,3.5,2.6,p,{floors:3,cols:3});house(cityRoot,-4,-2,4.7,4.5,2.7,p,{floors:3,cols:4});
      house(cityRoot,2,-2,4.4,3.7,2.6,p,{floors:3,cols:3});house(cityRoot,8,-2,4.8,4.6,2.6,p,{floors:4,cols:3});
      for(let i=0;i<4;i++){box(cityRoot,1.3,.4,1.3,mat(0xd4c5aa),i*.5,4.7,-8);box(cityRoot,.34,1.5,.34,mat(0xe1d0b4),-1+i*1.1,5.5,-8.2)}
      for(const x of [-15,14])tree(cityRoot,x,-.2,1,0x748772);
    }else if(key==='london'){
      for(let i=0;i<7;i++){const x=-15+i*5;house(cityRoot,x,-2.6,4.4,3.5+(i%3)*.45,2.9,p,{floors:3,cols:3,chimney:true,stone:i%2?0xd2bd9f:0xc5aa91})}
      const river=mat(0x7a9690,.36);box(cityRoot,35,.025,2.2,river,0,.09,9.2);
      for(const x of [-13,12])tree(cityRoot,x,0,.9,0x6c8172);
    }else{
      const curve=9.8;
      for(let i=0;i<9;i++){
        const x=-10+i*2.5,z=-Math.sqrt(Math.max(0,curve*curve-x*x))-1.4;
        const h=4.5+Math.max(0,1.1-Math.abs(x)/10);
        house(cityRoot,x,z,2.55,h,2.5,p,{floors:4,cols:2,stone:i%2?0xe7dbbf:0xdccbad,roof:'flat'});
      }
      for(const x of [-14,14])tree(cityRoot,x,-.4,.95,0x788875);
    }
    camera.position.set(key==="bath"?1:5.4,3.2,key==="bath"?9:12);controls.target.set(0,2.45,-2.7);controls.update();
    document.querySelector('#scene3d-place').textContent=({vienna:'WIEN / 维也纳',salzburg:'SALZBURG / 萨尔茨堡',london:'LONDON / 伦敦',bath:'BATH / 巴斯'})[key];
    document.querySelectorAll('.scene-button').forEach(b=>{b.classList.toggle('active',b.dataset.scene===key);b.setAttribute('aria-pressed',String(b.dataset.scene===key))});current=key;
    window.dispatchEvent(new CustomEvent('city-3d-selected',{detail:key}));
  }
  const resize=()=>{const r=frame.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix()};
  new ResizeObserver(resize).observe(frame);resize();createCity(document.querySelector('.city-tab.active').dataset.city);
  document.querySelectorAll('.scene-button').forEach(b=>b.addEventListener('click',()=>createCity(b.dataset.scene)));
  const toggle=document.querySelector('#rotate-toggle');toggle.addEventListener('click',()=>{controls.autoRotate=!controls.autoRotate;toggle.setAttribute('aria-pressed',String(controls.autoRotate));toggle.textContent=controls.autoRotate?'暂停环视':'开启缓慢环视'});
  const motion=matchMedia('(prefers-reduced-motion: reduce)').matches;toggle.disabled=motion;if(motion)toggle.title='系统已设置减少动态效果';
  let visible=false;
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting}).observe(canvas);
  const animate=()=>{requestAnimationFrame(animate);if(visible){controls.update();renderer.render(scene,camera)}};animate();
}catch(error){
  console.warn('3D city scene unavailable:',error);
  document.querySelector('#scene3d-fallback').hidden=false;document.querySelector('#scene3d-fallback p').textContent='当前设备无法显示三维场景';document.querySelectorAll('.scene-button,#rotate-toggle').forEach(b=>b.disabled=true);
}
