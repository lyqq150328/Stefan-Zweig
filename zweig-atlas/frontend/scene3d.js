import * as THREE from './assets/three.module.min.js';

// A shallow relief, reconstructed in the source camera's perspective.
// Near and far values are editorial judgements, not surveyed elevations.
const scenes = {
  vienna: [
    ['quay', '弗朗茨·约瑟夫码头', '19 世纪末', .42, .55],
    ['vienna-cafe-1900', '施瓦岑贝格咖啡馆', '1900 年以前', .53, .53],
  ],
  salzburg: [
    ['salzwide', '旧城与远山', '当代实景', .43, .52],
    ['villa', '卡普齐纳山故居', '2022', .45, .43],
  ],
  london: [
    ['bridge', '泰晤士河上的塔桥', '约 1900 年', .43, .40],
  ],
  bath: [
    ['bath-royal-crescent', '皇家新月楼', '2014', .52, .43],
  ],
};
const labels = {vienna:'维也纳', salzburg:'萨尔茨堡', london:'伦敦', bath:'巴斯'};
const root = document.querySelector('#city-canvas');
const frame = root.parentElement;
const fallback = document.querySelector('#scene3d-fallback');
const title = document.querySelector('#scene3d-place');
const toggle = document.querySelector('#rotate-toggle');
const choices = [...document.querySelectorAll('.scene-button')];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = THREE.MathUtils.clamp;
const cache = new Map();

const actions = document.createElement('div');
actions.className = 'lens-actions';
actions.style.cssText = 'position:absolute;right:12px;bottom:14px;display:flex;gap:6px;align-items:center;z-index:2';
frame.append(actions);
function button(label, text, fn) {
  const b = document.createElement('button');
  b.type = 'button';
  b.title = label;
  b.setAttribute('aria-label',label);
  b.textContent = text;
  b.style.cssText = 'display:grid;place-items:center;padding:0 8px;min-width:32px;height:34px;background:rgba(14,20,26,.83);color:#f8eacd;border:1px solid #d7bb874d;font:13px/1.2 system-ui;letter-spacing:0;cursor:pointer;white-space:nowrap';
  b.addEventListener('click', fn);
  actions.append(b);
  return b;
}
const alternate = button('切换取景', '切换取景', () => select(city, index ? 0 : 1));
const less = button('缩小视图','−', () => zoomBy(1 / 1.2));
const home = button('恢复镜头','复位', reset);
const more = button('放大视图','＋', () => zoomBy(1.2));
const announce = document.createElement('span');
announce.style.cssText = 'position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden';
announce.setAttribute('role','status');
frame.append(announce);
root.tabIndex = 0;
root.style.touchAction = 'none';
root.style.cursor = 'grab';
root.style.backgroundColor = '#15191b';

let city, index, version = 0, renderer, subject;
let visible = false, frameId, auto = false, direction = 1, lastRender = 0;
let x = 0, y = 0, zoom = 1;
const scene = new THREE.Scene();
const distance = 3.5;
const camera = new THREE.PerspectiveCamera(28, 1, .1, 15);
const baseHeight = 2 * distance * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
const pointers = new Map();

function loadImage(path) {
  return new Promise((resolve,reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Image unavailable: ' + path));
    image.src = new URL(path, import.meta.url).href;
  });
}
function photograph(key) {
  if (cache.has(key)) return cache.get(key);
  const name = key === 'bridge' ? 'london-tower-bridge-1900' : key;
  const promise = Promise.all([
    loadImage('assets/images/' + name + '.webp'),
    loadImage('assets/cities/' + key + '-depth.png')
  ]).then(([photo, depth]) => {
    // The London plate contains two stereo views. Project only its left print.
    const crop = key === 'bridge' ? [76/780,40/384,296/780,294/384] : [0,0,1,1];
    const aspect = photo.naturalWidth * crop[2] / (photo.naturalHeight * crop[3]);
    const width = 256, height = Math.round(width / aspect);
    const bitmap = document.createElement('canvas');
    bitmap.width = width + 1;
    bitmap.height = height + 1;
    const ctx = bitmap.getContext('2d');
    ctx.drawImage(depth,0,0,bitmap.width,bitmap.height);
    const map = ctx.getImageData(0,0,bitmap.width,bitmap.height).data;
    const geometry = new THREE.PlaneGeometry(aspect * baseHeight,baseHeight,width,height);
    const pos = geometry.attributes.position, uv = geometry.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const z = (map[i*4]/255 - .45) * .94;
      // Keep every source pixel registered at the default camera angle.
      const perspective = 1-z/distance;
      pos.setXYZ(i,pos.getX(i)*perspective,pos.getY(i)*perspective,z);
      uv.setXY(i,crop[0]+uv.getX(i)*crop[2],1-crop[1]-(1-uv.getY(i))*crop[3]);
    }
    const plate = new THREE.Texture(photo);
    plate.colorSpace = THREE.SRGBColorSpace;
    plate.needsUpdate = true;
    // Photograph already contains directional light; avoid specular CGI highlights.
    const material = new THREE.MeshBasicMaterial({map:plate,side:THREE.DoubleSide});
    material.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace('#include <colorspace_fragment>', `
        #include <colorspace_fragment>
        vec3 c=gl_FragColor.rgb;
        float l=dot(c,vec3(.2126,.7152,.0722));
        c=mix(vec3(l),c,.72);
        c=(c-.48)*1.055+.48;
        c+=vec3(.025,.018,.005)*smoothstep(.35,.98,l);
        c+=vec3(.012,.042,.064)*(1.-smoothstep(.06,.52,l));
        gl_FragColor.rgb=clamp(c,0.,1.);
      `);
    };
    const mesh = new THREE.Mesh(geometry, material);
    mesh.userData.aspect = aspect;
    return mesh;
  });
  cache.set(key, promise);
  promise.catch(() => cache.delete(key));
  return promise;
}

function draw(time) {
  frameId = undefined;
  if (!visible || !renderer || !subject || document.hidden) return;
  if (auto) {
    const dt = Math.min(.1, (time-lastRender)/1000);
    x += direction * dt * .095;
    if (Math.abs(x) >= .98) direction = -Math.sign(x);
    x = clamp(x,-.98,.98);
  }
  lastRender = time;
  const aspect = subject.userData.aspect;
  // The larger outer margin keeps the mesh edge beyond the viewing cone.
  const cover = Math.max(1,camera.aspect/aspect);
  subject.scale.set(cover,cover,1);
  const view = scenes[city][index];
  camera.zoom = 1.15*zoom;
  const panX = clamp((view[3]-.5)*1.4 - x*.40,-.44,.44) * (cover*aspect - camera.aspect/zoom);
  const panY = clamp((.5-view[4])*1.4 + y*.39,-.44,.44) * (cover - 1/zoom);
  const tx = panX*baseHeight, ty = panY*baseHeight;
  camera.position.set(tx+x*.48,ty-y*.30,distance);
  camera.lookAt(tx,ty,0);
  camera.updateProjectionMatrix();
  renderer.render(scene,camera);
  if (subject.userData.key === view[0]) {
    root.setAttribute('aria-busy','false');
    fallback.hidden = true;
  }
  if (auto) invalidate();
}
function invalidate() {
  if (frameId === undefined && visible && !document.hidden) frameId = requestAnimationFrame(draw);
}
function setAuto(value) {
  auto = value && !motion.matches && !!renderer;
  toggle.setAttribute('aria-pressed',String(auto));
  toggle.textContent = auto ? '暂停环视' : '缓慢环视';
  invalidate();
}
function zoomBy(factor) {
  zoom = clamp(zoom*factor,1,2.2);
  less.disabled = zoom <= 1;
  more.disabled = zoom >= 2.2;
  invalidate();
}
function reset() {
  setAuto(false);
  x = y = 0;
  zoom = 1;
  zoomBy(1);
}
function select(key, n = 0) {
  if (!scenes[key]) return;
  const revision = ++version;
  city = key;
  index = n;
  reset();
  const [file, place, date] = scenes[key][n];
  choices.forEach(b => {
    b.classList.toggle('active',b.dataset.scene === key);
    b.setAttribute('aria-pressed',String(b.dataset.scene === key));
  });
  window.dispatchEvent(new CustomEvent('city-3d-selected',{detail:key}));
  title.textContent = labels[key] + ' · ' + place;
  announce.textContent = labels[key] + '，' + place + '，' + date;
  root.setAttribute('aria-label', announce.textContent+'。方向键移动视角，加减键缩放，Home 键复位。');
  alternate.style.display = scenes[key].length > 1 ? 'grid' : 'none';
  if (scenes[key].length > 1) {
    const target = scenes[key][1-n][1];
    alternate.title = '切换至' + target;
    alternate.setAttribute('aria-label',alternate.title);
    alternate.textContent = key === 'vienna' ? (n ? '至码头' : '至咖啡馆') : (n ? '望旧城' : '看故居');
  }
  if (!renderer) return;
  root.setAttribute('aria-busy','true');
  fallback.hidden = false;
  fallback.querySelector('p').textContent = '正在载入' + place + '…';
  photograph(file).then(mesh => {
    if (revision !== version) return;
    if (subject) scene.remove(subject);
    subject = mesh;
    subject.userData.key = file;
    scene.add(subject);
    invalidate();
  }).catch(() => {
    if (revision !== version) return;
    fallback.hidden = false;
    fallback.querySelector('p').textContent = '影像未载入，请重新选择城市。';
    root.setAttribute('aria-busy','false');
  });
}
function resize() {
  const w = frame.clientWidth, h = frame.clientHeight;
  if (!w || !h) return;
  actions.style.bottom = w < 390 ? '64px' : '14px';
  renderer.setSize(w,h,false);
  camera.aspect = w/h;
  invalidate();
}
function motionPolicy() {
  if (motion.matches) setAuto(false);
  toggle.disabled = motion.matches || !renderer;
  toggle.title = motion.matches ? '系统已设置减少动态效果' : '';
}
function slide(dx,dy) {
  x = clamp(x + dx,-1,1);
  y = clamp(y + dy,-1,1);
  invalidate();
}
function separation() {
  const [a,b] = pointers.values();
  return Math.max(1, Math.hypot(a.x-b.x,a.y-b.y));
}
root.addEventListener('pointerdown', e => {
  if (e.button !== 0 || pointers.size > 1) return;
  setAuto(false);
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  root.setPointerCapture(e.pointerId);
  root.style.cursor = 'grabbing';
});
root.addEventListener('pointermove', e => {
  if (!pointers.has(e.pointerId)) return;
  const old = pointers.get(e.pointerId);
  const span = pointers.size === 2 && separation();
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if (span) zoomBy(separation()/span);
  else slide((e.clientX-old.x)*2/root.clientWidth,(e.clientY-old.y)*2/root.clientHeight);
});
function release(e) {
  pointers.delete(e.pointerId);
  if (!pointers.size) root.style.cursor = 'grab';
}
for (const name of ['pointerup','pointercancel','lostpointercapture']) root.addEventListener(name,release);
root.addEventListener('wheel', e => {
  if (e.ctrlKey || e.metaKey) return;
  const old = zoom;
  zoomBy(Math.exp(clamp(-e.deltaY*.0018,-.28,.28)));
  if (old !== zoom) e.preventDefault();
},{passive:false});
root.addEventListener('dblclick',reset);
root.addEventListener('keydown', e => {
  const key = {
    ArrowLeft:()=>slide(-.18,0),ArrowRight:()=>slide(.18,0),
    ArrowDown:()=>slide(0,.18),ArrowUp:()=>slide(0,-.18),
    '+':()=>zoomBy(1.2),'=':()=>zoomBy(1.2),'-':()=>zoomBy(1/1.2),Home:reset
  }[e.key];
  if (typeof key !== 'function' || e.ctrlKey || e.altKey || e.metaKey) return;
  e.preventDefault();
  setAuto(false);
  key();
});

try {
  renderer = new THREE.WebGLRenderer({canvas:root,antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x13191f);
  new ResizeObserver(resize).observe(frame);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {resize();invalidate()}
  }).observe(frame);
  document.addEventListener('visibilitychange',invalidate);
  root.addEventListener('webglcontextrestored',invalidate);
  motion.addEventListener('change',motionPolicy);
  toggle.addEventListener('click',()=>setAuto(!auto));
  motionPolicy();
  choices.forEach(b=>b.addEventListener('click',()=>select(b.dataset.scene)));
  select(document.querySelector('.city-tab.active')?.dataset.city || 'salzburg');
} catch {
  fallback.hidden = false;
  fallback.querySelector('p').textContent = '当前设备无法显示三维场景，请切换到城市实景。';
  actions.style.display = 'none';
  toggle.disabled = true;
  choices.forEach(b=>b.disabled=true);
}
