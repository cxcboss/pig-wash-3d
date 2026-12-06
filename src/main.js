// 猪猪冲冲澡 · 超级解压 2.0 主控模块
// - 离线量化网格秒开 + 空闲后台预加载其余客人与头像
// - 宽幅花洒 / 高压水柱 (2.2x + 深 Q 弹) / 泡泡浴 (立体珠光泡沫 + 2.15x 融泥联动 + 满屏泡泡爆裂)
// - 5 部位洗净播报 + 五声音阶叮 + 金色闪星；65%+ PowerWash 金光找残泥持续锁定；95.5% 自动收尾冲净至 100%
// - 轻点拍拍、长按或拖动冲水 + 相机空间四元数轨迹球（划空白背景转身 + 底部单拇指滑条 + 倾斜自动回正）+ 零阴影每帧重绘
import * as T from 'three';
import {challengeBook} from './challenge.js';
import { makePig, dirtAt, GUESTS, GUEST_MAP, PART_NAMES } from './pig.js';
import { preloadOtherMeshes, preloadImages } from './mesh-loader.js';
import { victoryTowel } from './garden.js';
import { bath } from './bath.js';
import { SoftwareBath } from './software.js';
import { soundscape } from './effects.js';
import { createSpray } from './spray.js';

const $ = id => document.getElementById(id);
const canvas = $('view');
const stage = $('stage');
const clamp = T.MathUtils.clamp;
const v = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);

const ALL_SPECIES = GUESTS.map(g => g.id);

// 安全读取 URL 参数（兼容沙盒 / 小游戏环境）
let queryParams;
try { queryParams = new URLSearchParams(location.search); }
catch { queryParams = new URLSearchParams(); }

// 优先 WebGL 渲染，失败或 ?compat=1 降级为软件光栅渲染
let renderer;
const maxDpr = Math.min(devicePixelRatio, 1.65);
let slowFrames = 0, fastFrames = 0;
if (queryParams.get('compat') === '1') {
  renderer = new SoftwareBath(canvas);
} else {
  try {
    renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch {
    renderer = new SoftwareBath(canvas);
  }
}
if (renderer.isWebGLRenderer) {
  renderer.setPixelRatio(maxDpr);
  renderer.shadowMap.enabled = true;
  // 关闭每帧阴影图自动更新：静态浴场仅在初始化和 resize 时烘焙 1 次阴影图
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
}

const scene = new T.Scene();
scene.background = new T.Color('#a4d6ce');

const cam = new T.OrthographicCamera(-3, 3, 2, -2, 0.1, 55);
cam.position.set(0, 4.74, 18);
cam.lookAt(0, 1.19, 0);
cam.updateMatrixWorld();

scene.add(new T.HemisphereLight('#fff2d9', '#c7ad9a', 1.78));
const sun = new T.DirectionalLight('#fff1d7', 2.55);
sun.position.set(-3.6, 6.5, 4.5);
sun.target.position.y = 0.65;
sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: 0.1, far: 16 });
sun.shadow.mapSize.set(512, 512);
sun.shadow.bias = -0.00036;
sun.shadow.normalBias = 0.017;
scene.add(sun, sun.target);

const rim = new T.DirectionalLight('#e9faff', 1.28);
rim.position.set(3, 3, -2.2);
scene.add(rim);

const room = renderer.isWebGLRenderer ? bath(scene) : null;
// On software GPUs draw the original baked courtyard once behind the live 3D mesh,
 // wet stone, contact shadow and particles. All scene colliders remain available.
let lightGarden=false, backdropReady=false, plateAspect='', plateTexture=null;
const plateCache=new Map();
function useLightGarden() {
  if(lightGarden || !room)return;
  lightGarden=true;
}
function updateBackdrop(){
  if(!lightGarden)return;
  const aspect=rect.width/rect.height;
  const key=aspect<.8?'near':aspect<1.36?'middle':'wide';
  const [pw,ph]=key==='near'?[5,9]:key==='middle'?[7,7]:[15,6];
  if(plateAspect!==key){
    plateAspect=key;
    if(!plateCache.has(key)){const t=new T.TextureLoader().load('art/courtyard-'+key+'.webp');t.colorSpace=T.SRGBColorSpace;plateCache.set(key,t)}
    plateTexture=plateCache.get(key);
  }
  if(!plateTexture.image?.width)return;
  if(!backdropReady){room.useBackdrop();renderer.shadowMap.enabled=false;backdropReady=true}
  scene.background=plateTexture;
  const w=(cam.right-cam.left)/(pw*zoom),h=(cam.top-cam.bottom)/(ph*zoom);
  plateTexture.repeat.set(w,h);plateTexture.offset.set((1-w)/2,(1-h)/2);
}
const collisionRoom = room || bath(new T.Scene());
const fx = createSpray(scene, collisionRoom, !!room);
const sound = soundscape();

// 立即预加载全部 4 张 3D 动物头像及道具图标，彻底消灭换动物菜单首次闪白块
preloadImages([
  'art/guest-pig.png', 'art/guest-rabbit.png', 'art/guest-bear.png', 'art/guest-capybara.png',
  'art/shower.png', 'art/jet.png', 'art/foam.png', 'art/next.png', 'art/recenter.png',
  'art/lens.png', 'art/replay.png', 'art/bell.png'
]);

const animals = new Map();
let species = ALL_SPECIES.includes(queryParams.get('animal')) ? queryParams.get('animal') : 'pig';
let pig = null, towel = null;
let g = null, p = null, n = null, skin = null, weights = null, dirt = null, wetness = null, lather = null, group = null;
let switching = false;

// 默认正面斜视角四元数（约 yaw=0.58 rad）
const DEFAULT_QUAT = new T.Quaternion().setFromAxisAngle(v(0, 1, 0), 0.58);
const WIN_QUAT = new T.Quaternion().setFromAxisAngle(v(0, 1, 0), 0.42);
const currentQuat = DEFAULT_QUAT.clone();
const targetQuat = DEFAULT_QUAT.clone();
const reactQuat = new T.Quaternion();
const reactEuler = new T.Euler(0, 0, 0, 'XYZ');
const qYawDelta = new T.Quaternion();
const qPitchDelta = new T.Quaternion();
const localUpVec = v();

let zoom = 1, goalZoom = 1, travel = 0;
let activeTool = 'shower'; // 'shower' | 'jet' | 'foam'
let won = false, autoFinishing = false, autoFinishAge = 0;
let total = 1, remaining = 1, progress = -1, seed = 0.72, gameNo = 0;
let partTotal = new Float32Array(5), partRemain = new Float32Array(5), partDone = new Uint8Array(5), cleanedParts = 0;
let hintNumber = 0;
const visits = new Map();

let touchOwner = null, turnOwner = null;
let patAge = 3, reactAge = 3, reactKey = 'pat', reactSide = 1, nextReact = 0, reactPower = 1;
let dirtyUntil = 0, lastRegion = '', reactVariant = 0;
let aiming = false, kind = 'mouse', x = 0, y = 0, prevAimX = 0, prevAimY = 0, aimSpeed = 0;
let hit = null, lastFrame = performance.now(), time = 0, accum = 0, tipUntil = 0, celebration = -10;
let nextHint = null, scanTimer = 0, foamNoticeAt = -10, firstSprayTick = true;

// 新手引导
const lesson = $('lesson');
let lessonTimer, lessonEnd;
function dismissLesson() { clearTimeout(lessonTimer); clearTimeout(lessonEnd); lesson.hidden = true; }
function showLesson() {
  lesson.hidden=true;
}

// 触控与射线复用变量
const touches = new Map();
const HOLD_MS = 160;
let gesture = null, lock = false, quiet = true;
const ray = new T.Raycaster();
ray.firstHitOnly = true;
const ndc = new T.Vector2();
const local = v(), toCam = v(), normal = v(), basisInv = new T.Quaternion();
const pointTemp = v(), testRay = new T.Ray(), patch = v(), vertex = v(), patchNormal = v();
const forward = v(0, 0, -1).applyQuaternion(cam.quaternion).normalize();
const camUp = v(0, 1, 0).applyQuaternion(cam.quaternion).normalize();
const camRight = v(1, 0, 0).applyQuaternion(cam.quaternion).normalize();

let rect, frameHeight = 4;
function size() {
  rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const aspect = rect.width / rect.height;
  collisionRoom.layout(aspect);
  collisionRoom.contact.parent.updateMatrixWorld(true);
  fx.prepare(aspect);
  frameHeight = Math.max(3.66, 3.22 / aspect);
  cam.left = -frameHeight * aspect / 2;
  cam.right = -cam.left;
  cam.top = frameHeight / 2;
  cam.bottom = -cam.top;
  cam.zoom = zoom;
  cam.updateProjectionMatrix();
  renderer.setSize(rect.width, rect.height, false);
  // 仅在布局改变时补刷一次静态阴影图
  if (renderer.isWebGLRenderer) renderer.shadowMap.needsUpdate = true;
}
new ResizeObserver(size).observe(stage);
window.addEventListener('resize', size);
size();

// 空间表面索引（用于冲刷邻域与细缝渗流）
const challenge=challengeBook({
  async start(l){abandon();if(pig&&species===l.guest)reset();else await activateAnimal(l.guest);$('guests').disabled=true;},
  free(){abandon();$('guests').disabled=false;reset()},
  onFail(){abandon();$('dock').hidden=true;$('target-ring').hidden=true;$('seek').hidden=true;nextHint=null},
  onMenu(){dismissLesson();abandon();$('choices').hidden=true;$('guests').setAttribute('aria-expanded','false')}
});
const supports = [];
const candidateIndices = [], seepSeeds = [], seepQueue = [], seepTouched = [];
const washRadius = 0.50, surfaceCells = new Map();
const cellKey = (cx, cy, cz) => cx + cy * 64 + cz * 4096;
let visibility = new Int8Array(0), washStrength = new Float32Array(0);
let testedRotation = new T.Quaternion(0, 0, 0, 0);
let neighbors, edgeOffsets, edgeLengths, flowRange;

function indexSurface() {
  const triangle = g.index.array;
  edgeOffsets = new Uint32Array(p.count + 1);
  for (let t = 0; t < triangle.length; t++) edgeOffsets[triangle[t] + 1]++;
  for (let i = 1; i <= p.count; i++) edgeOffsets[i] += edgeOffsets[i - 1];
  const write = edgeOffsets.slice();
  neighbors = new Uint32Array(triangle.length);
  edgeLengths = new Float32Array(triangle.length);
  flowRange = new Float32Array(p.count);
  for (let t = 0; t < triangle.length; t += 3) {
    for (let j = 0; j < 3; j++) {
      const a = triangle[t + j], b = triangle[t + (j + 1) % 3], slot = write[a]++;
      neighbors[slot] = b;
      edgeLengths[slot] = Math.hypot(p.getX(a) - p.getX(b), p.getY(a) - p.getY(b), p.getZ(a) - p.getZ(b));
    }
  }
  surfaceCells.clear();
  supports.length = 0;
  visibility = new Int8Array(p.count);
  washStrength = new Float32Array(p.count);
  testedRotation.set(0, 0, 0, 0);
  const stride = Math.max(12, Math.floor(p.count / 360));
  for (let i = 0; i < p.count; i++) {
    if (i % stride === 0) supports.push(v().fromBufferAttribute(p, i));
    const cell = cellKey(Math.floor(p.getX(i) / washRadius), Math.floor(p.getY(i) / washRadius), Math.floor(p.getZ(i) / washRadius));
    let bucket = surfaceCells.get(cell);
    if (!bucket) { bucket = []; surfaceCells.set(cell, bucket); }
    bucket.push(i);
  }
}

function nearbyVertices(point, radius, visit) {
  const span = Math.ceil(radius / washRadius);
  const bx = Math.floor(point.x / washRadius), by = Math.floor(point.y / washRadius), bz = Math.floor(point.z / washRadius);
  for (let cz = bz - span; cz <= bz + span; cz++) {
    for (let cy = by - span; cy <= by + span; cy++) {
      for (let cx = bx - span; cx <= bx + span; cx++) {
        const indices = surfaceCells.get(cellKey(cx, cy, cz));
        if (indices) for (let m = 0; m < indices.length; m++) visit(indices[m]);
      }
    }
  }
}

/** 相机空间四元数轨迹球旋转（任意翻转无死锁，划屏方向永远符合直觉） */
function rotateTrackball(dx, dy, scale = 1.0) {
  if (!dx && !dy) return;
  const sens = (4.6 * scale) / Math.max(240, Math.min(rect.width, rect.height));
  qYawDelta.setFromAxisAngle(camUp, dx * sens);
  qPitchDelta.setFromAxisAngle(camRight, dy * sens);
  // 左乘实现相机视角空间旋转，绝无欧拉角万向节死锁
  targetQuat.premultiply(qYawDelta).premultiply(qPitchDelta).normalize();
  travel += Math.abs(dx) + Math.abs(dy);
}

/** 回正到舒服的直立斜正面视角 */
function recenterPose() {
  targetQuat.copy(DEFAULT_QUAT);
  goalZoom = 1;
  sound.haptic(8, 30);
}

/** 顶部多巴胺通知横幅 */
function notice(text, celebrate = false, duration = 2.4) {
  const el = $('notice');
  el.textContent = text;
  el.classList.toggle('celebrate', celebrate);
  if (celebrate) {
    // 重触发 Q 弹弹出关键帧
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
  }
  tipUntil = time + duration;
}

/** 更新底部结算区“下一位客人”文案 */
function syncGuestUI() {
  const cfg = GUEST_MAP[species];
  $('guest-label').textContent = challenge.level ? cfg.name : '换动物';
  for (const b of $('choices').querySelectorAll('button')) {
    b.setAttribute('aria-pressed', String(b.dataset.animal === species));
  }
  const nextId = ALL_SPECIES[(ALL_SPECIES.indexOf(species) + 1) % ALL_SPECIES.length];
  $('next-label').textContent = '洗' + GUEST_MAP[nextId].name;
  $('next-guest').setAttribute('aria-label', '下一位客人：' + GUEST_MAP[nextId].name);
}

/** 安全更新浏览器地址栏参数（彻底修复微信/抖音/iframe 下 history.replaceState 抛异常） */
function safeUpdateUrl(type) {
  try {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    const url = new URL(location.href);
    url.searchParams.set('animal', type);
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch {
    // 受限 WebView / 沙盒环境静默忽略
  }
}

/** 异步加载并切换当前浴场客人（首次秒开，其余客人已后台预加载） */
async function activateAnimal(type, showToast = false) {
  if (!ALL_SPECIES.includes(type) || switching) return;
  $('choices').hidden = true;
  $('guests').setAttribute('aria-expanded', 'false');
  if (pig && type === species) return;

  switching = true;
  $('order-badge').disabled=true;
  try {
    abandon();
    let entry = animals.get(type);
    if (!entry) {
      const next = await makePig(type);
      entry = { pig: next, towel: victoryTowel(next) };
      animals.set(type, entry);
    }
    if (group) scene.remove(group);
    species = type;
    ({ pig, towel } = entry);
    ({ g, p, n, skin, weights, dirt, wetness, lather, group } = pig);
    animals.delete(type);animals.set(type,entry);
    if(animals.size>3){
      const oldest=animals.keys().next().value,old=animals.get(oldest);animals.delete(oldest);
      const kept=new Set();for(const a of animals.values())a.pig.group.traverse(o=>{kept.add(o.geometry);for(const mat of [].concat(o.material||[]))kept.add(mat)});
      old.pig.group.traverse(o=>{for(const item of [o.geometry].concat(o.material||[]))if(item&&!kept.has(item)){item.dispose();kept.add(item)}});
    }
    scene.add(group);
    if (!room) renderer.pig = pig;
    fx.setGuestColors(pig.config.mudSplash, pig.config.mudPuddle);

    syncGuestUI();
    safeUpdateUrl(type);
    indexSurface();
    reset();
    if (showToast) notice(`${pig.config.name}来泡澡啦 · ${pig.config.mudName}`);

    // 启动后台空闲预加载其余 3 位客人
    if(animals.size===1)preloadOtherMeshes(ALL_SPECIES.slice(0,2), species);
  } finally {
    switching = false;$('order-badge').disabled=false;
  }
}

/** 重置当前客人的污渍、泡沫、5 部位计数与操控状态 */
function reset() {
  if (!pig) return;
  syncGuestUI();
  fx.clearFoam();stage.classList.remove("clean");
  reactAge = patAge = 3;
  dirtyUntil = 0;
  nextReact = 0;
  scanTimer = 0;
  pig.scanPulse.value = 0;
  pig.cleanFlash.value = 0;
  gameNo++;
  if (gameNo > 1) seed = (seed + 1.94) % 6.28;
  won = false;
  autoFinishing = false;
  autoFinishAge = 0;
  nextHint = null;
  hintNumber = 0;
  visits.clear();
  remaining = total = 0;
  progress = -1;
  travel = 0;

  currentQuat.copy(DEFAULT_QUAT);
  targetQuat.copy(DEFAULT_QUAT);
  goalZoom = zoom = 1;

  wetness.fill(0);
  lather.fill(0);
  partTotal.fill(0);
  partRemain.fill(0);
  partDone.fill(0);
  cleanedParts = 0;

  for (let i = 0; i < p.count; i++) {
    const l=challenge.level;
    const base=dirtAt(p.getX(i),p.getY(i),p.getZ(i),l?l.id*.71:seed,species);
    const d=l?(!l.parts || l.parts.includes(pig.partIds[i]) ? Math.max(0,base-(1-l.density)*.42)*l.density : 0):base;
    dirt[i] = d;
    const mass = weights[i] * d;
    total += mass;
    const pid = pig.partIds[i];
    partTotal[pid] += mass;
    partRemain[pid] += mass;
  }
  // 若某部位天生泥量极微，预先标记免误播报
  for (let k = 0; k < 5; k++) {
    if (partTotal[k] < total * 0.015) partDone[k] = 1;
  }
  remaining = total;

  g.attributes.wetness.needsUpdate = true;
  g.attributes.lather.needsUpdate = true;
  g.attributes.grime.needsUpdate = true;

  $('win').hidden = true;
  $('dock').hidden = false;
  $('seek').hidden = true;
  $('recenter').hidden = true;
  $('target-ring').hidden = true;
  $('notice').textContent = '';
  setTool('shower', true);
  paintScore();
  pose(0.05);
  stop();
}

function paintScore(overridePct = null) {
  const rawPct = total > 0 ? 100 * (1 - remaining / total) : 100;
  const pct = won ? 100 : overridePct !== null ? overridePct : Math.min(99, Math.floor(rawPct + 1e-7));
  if (pct === progress) return;
  progress = pct;
  $('percent').innerHTML = pct + '<small>%</small>';
  $('fill').style.setProperty('--amount', pct);
  document.querySelector('.track').setAttribute('aria-valuenow', pct);
  // 65%+ 即开启 PowerWash 式“找残泥”按钮
  $('seek').hidden = won || autoFinishing || pct < 65;
}

/** 触发 95.5% 自动收尾演出：0.48s 丝滑扫净剩余零星残泥并升满 100% */
function startAutoFinish() {
  if (won || autoFinishing) return;
  challenge.freeze();
  autoFinishing = true;
  autoFinishAge = 0;
  nextHint = null;
  $('target-ring').hidden = true;
  $('seek').hidden = true;
  $('recenter').hidden = true;
  stop();
  targetQuat.copy(WIN_QUAT);
  goalZoom = 1;
  notice('✨ 闪亮收尾冲净中…', true, 1.5);
  sound.chime(4);
}

function finish() {
  won = true;
  autoFinishing = false;
  remaining = 0;
  dirt.fill(0);
  lather.fill(0);
  g.attributes.grime.needsUpdate = true;
  g.attributes.lather.needsUpdate = true;
  pig.scanPulse.value = 0;
  pig.cleanFlash.value = 0.7;
  stop();
  nextHint = null;
  $('target-ring').hidden = true;
  targetQuat.copy(WIN_QUAT);
  goalZoom = 1;
  celebration = time;
  fx.celebrate(group.position.clone().add(v(0, 0.56, 0)));
  sound.win();
  notice(`🎉 ${pig.config.name}香喷喷出浴啦！`, true, 3.2);
  $('win').hidden = false;
  stage.classList.add('clean');$('dock').hidden=false;
  const replay=challenge.level?'重玩本关':'再洗一次';
  $('again').querySelector('span').textContent=replay;$('again').setAttribute('aria-label',replay);
  $('win-title').textContent=challenge.level?'第 '+challenge.level.id+' 关通过！':'洗干净啦！';
  if(challenge.level){
    notice(challenge.award(),true,4);
    const next=challenge.level.id===20?'查看全部关卡':'进入第 '+(challenge.level.id+1)+' 关';
    $('next-label').textContent=next;$('next-guest').setAttribute('aria-label',next);
  }
  $('seek').hidden = true;
  $('recenter').hidden = true;
  dismissLesson();
  paintScore(100);
}

function setTool(tool, silent = false) {
  if (tool!==null && !['shower', 'jet', 'foam'].includes(tool)) return;
  if(tool!==activeTool)abandon();
  if(!quiet)challenge.step(performance.now(),tool);
  activeTool = tool;
  for (const btn of document.querySelectorAll('.tools .tool')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.tool === tool));
  }
  $('put-down').hidden=tool===null;
  $('hand-text').textContent=({shower:'花洒在手 · 按住冲水，松手停',jet:'高压水柱 · 按住冲顽泥，松手停',foam:'泡泡浴 · 按住打泡，再换花洒'})[tool]||'空手 · 点动物拍拍，点下方工具拿起';
  $('cursor').dataset.tool = tool||'hand';
  if (!quiet) sound.water(true, tool);
  if (!silent) sound.haptic(7, 30);
}

function stop() {
  challenge.step(performance.now(),null);
  aiming = false;
  hit = null;
  quiet = true;
  firstSprayTick = true;
  sound.water(false);
  $('cursor').hidden = true;
  accum = 0;
}

function setAim(e) {
  kind = e.pointerType;
  rect = canvas.getBoundingClientRect();
  prevAimX = x;
  prevAimY = y;
  x = e.clientX - rect.left;
  // 手机触控稍微上移落点避免手指遮挡视野，鼠标精准落点
  y = e.clientY - rect.top - (kind === 'touch' ? Math.min(34, rect.height * 0.056) : 0);
}

function pickAt(px, py) {
  if (!skin || !rect.width) return null;
  ndc.set((px / rect.width) * 2 - 1, 1 - (py / rect.height) * 2);
  ray.setFromCamera(ndc, cam);
  return ray.intersectObject(skin, false)[0] || null;
}

/** 宽容检测手指是否点在动物身上（防止边缘微偏误判成空白背景） */
function hitAnimalNear(px, py) {
  const direct = pickAt(px, py);
  if (direct) return direct;
  const pad = kind === 'touch' ? 14 : 6;
  for (const [ox, oy] of [[pad, 0], [-pad, 0], [0, pad], [0, -pad]]) {
    const h = pickAt(px + ox, py + oy);
    if (h) return h;
  }
  return null;
}

function region(pt) {
  if (pt.y > 0.62 && Math.abs(pt.x) > 0.20) return 'ear';
  if (pt.z > 0.72) return 'face';
  if (pt.z < -0.68) return 'tail';
  return 'flank';
}

function react(part, tap) {
  if (!pig) return;
  reactVariant = Math.floor(Math.random() * 3);
  lastRegion = part;
  reactKey = part;
  reactSide = Math.random() < 0.5 ? -1 : 1;
  reactPower = (tap ? 1.35 : 1.0) * (0.84 + Math.random() * 0.34);
  reactAge = 0.018;
  if (tap) {
    patAge = 0;
    sound.haptic(14, 40);
  }
  nextReact = time + 1.45 + Math.random() * 1.3;
  sound.voice(species, part, tap);
  const name = pig.config.name;
  const words = part === 'face'
    ? (species === 'capybara' ? '淡定地眯了眯眼' : species === 'bear' ? '眯眼扭了扭头' : species === 'rabbit' ? '轻轻抖了抖鼻尖' : '哼哼地晃了晃鼻子')
    : part === 'ear' ? '抖了抖小耳朵'
      : part === 'tail' ? '开心地扭了扭屁股'
        : species === 'rabbit' ? '软糯地弹跳了一下'
          : species === 'capybara' ? '佛系地稳稳晃了晃'
            : species === 'bear' ? '慢悠悠地摇了摇' : '开心地晃了晃';
  $('mood').textContent = name + (tap&&species==='lamb'?'踮起小蹄，弹了两下':tap&&species==='panda'?'晃着环尾歪过头':tap&&species==='ginger'?'蹦起来嗅了嗅':tap&&species==='dumpling'?'鼓起脸颊晃了晃':words);
}

/** 姿态更新：四元数轨迹球插值 + 自适应地面高度 + 自适应接触软阴影 + 倾斜自动弹出回正按钮 */
function pose(dt) {
  if (!pig) return;
  const k = 1 - Math.exp(-dt * 14);
  currentQuat.slerp(targetQuat, k);
  if (currentQuat.angleTo(targetQuat) < 0.0002) currentQuat.copy(targetQuat);
  zoom += (goalZoom - zoom) * k;
  cam.zoom = zoom;
  cam.updateProjectionMatrix();
  const zoomText=Math.round(zoom*100)+'%';
  if(canvas.getAttribute('aria-description')!==zoomText)canvas.setAttribute('aria-description',zoomText);

  reactAge += dt;
  patAge += dt;
  const freq = species === 'rabbit' ? 24 : species === 'bear' ? 13 : species === 'capybara' ? 11 : 19;
  const decay = species === 'bear' || species === 'capybara' ? 4.8 : 5.8;
  const wave = reactPower * Math.exp(-reactAge * decay) * Math.sin(reactAge * (freq + reactVariant * 3));
  const face = reactKey === 'face', ear = reactKey === 'ear', sway = wave * reactSide;

  // 将反应抖动以局部四元数右乘到轨迹球姿态上，无论动物怎么翻转反应都自然贴身
  reactEuler.set(
    wave * (face ? 0.19 : 0.065),
    sway * (face ? 0.12 : reactKey === 'tail' ? 0.18 : 0.032),
    sway * (ear ? 0.17 : species==='panda'?.13:.075),
    'XYZ'
  );
  reactQuat.setFromEuler(reactEuler);
  group.quaternion.copy(currentQuat).multiply(reactQuat);

  pig.earFlex.value = sway * (species === 'rabbit' ? 0.20 : species === 'bear' ? 0.065 : species === 'capybara' ? 0.045 : 0.10);

  const bounceScale=patAge<.85?clamp(wave*.11,-.13,.13):0;
  group.scale.set(1-bounceScale*.43,1+bounceScale,1-bounceScale*.43);
  // 计算旋转后的最低脚底高度与实时 XZ 投影包围盒（用于完美贴地与自适应接触软阴影）
  let floor = 1, minX = 1, maxX = -1, minZ = 1, maxZ = -1;
  const qFinal = group.quaternion;
  for (let i = 0; i < supports.length; i++) {
    pointTemp.copy(supports[i]).multiply(group.scale).applyQuaternion(qFinal);
    if (pointTemp.y < floor) floor = pointTemp.y;
    if (pointTemp.x < minX) minX = pointTemp.x;
    if (pointTemp.x > maxX) maxX = pointTemp.x;
    if (pointTemp.z < minZ) minZ = pointTemp.z;
    if (pointTemp.z > maxZ) maxZ = pointTemp.z;
  }

  // 胜利头饰精准落位动画（读取 calibrated restY，彻底告别埋脑门与穿模）
  towel.visible = won;
  if (won) {
    const settle = clamp((time - celebration - 0.18) * 3.8, 0, 1);
    const ease = 1 - Math.pow(1 - settle, 3);
    const restY = towel.userData.restY ?? 0.78;
    const restRotZ = towel.userData.restRotZ ?? -0.04;
    towel.scale.setScalar(Math.max(0.001, ease));
    towel.position.y = restY + (1 - ease) * 0.25;
    towel.rotation.z = restRotZ + 0.16 * (1 - ease);
  }

  const bounce = won ? Math.max(0, Math.sin((time - celebration) * 10)) * Math.max(0, 1 - (time - celebration) * 0.65) * 0.22 : 0;
  const oldHop = species === 'rabbit' ? Math.max(0, wave) * 0.16 : species === 'pig' && reactKey === 'flank' ? Math.max(0, wave) * 0.04 : 0;
  const spring=({rabbit:.26,ginger:.24,lamb:.23,panda:.13,dumpling:.09,bear:.07,capybara:.035,pig:.14})[species];
  const hop=oldHop+Math.max(0,wave)*spring*(patAge<.8?1:.27);
  pig.sniff.value = wave * (face ? (species === 'rabbit' ? 0.032 : 0.048) : 0.009);

  group.position.set(0, 0.17 - floor + bounce + hop, 0);
  group.updateMatrixWorld(true);
  basisInv.copy(qFinal).invert();

  // 眨眼与满足眯眼（水豚君本身半眯，眯眼更治愈）
  const blink = Math.pow(Math.max(0, Math.cos(time * 1.35 + 1.7)), 110);
  const squint = Math.min(0.90, (hit && aiming ? 0.28 : 0) + (won ? 0.25 : 0) + (reactAge < 0.34 ? (face ? 0.65 : 0.36) : 0));
  for (const e of pig.eyes) e.scale.y = Math.max(.13,1 - 0.86 * blink - squint * (1 - blink) + (patAge<.18&&reactVariant===1?.48:0));

  // 更新自适应柔软接触阴影（无需每帧重绘昂贵 ShadowMap）
  collisionRoom.tick(time);
  collisionRoom.contact.parent.updateMatrixWorld(true);
  if (room) {
    const cx = (minX + maxX) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    const sx = clamp((maxX - minX) * 0.58, 0.72, 1.35);
    const sz = clamp((maxZ - minZ) * 0.58, 0.72, 1.35);
    room.updateContact(cx, cz, sx, sz, bounce + hop);
  }

  // 检测动物倾斜度或缩放偏离：倾斜超过约 28° 自动弹出“回正”按钮
  localUpVec.set(0, 0, 1).applyQuaternion(targetQuat);
  const heading = Math.round(T.MathUtils.radToDeg(T.MathUtils.euclideanModulo(Math.atan2(localUpVec.x, localUpVec.z) - 0.58 + Math.PI, 2 * Math.PI) - Math.PI));
  if (String(heading) !== turnBar.getAttribute('aria-valuenow')) turnBar.setAttribute('aria-valuenow', heading);
  localUpVec.set(0, 1, 0).applyQuaternion(targetQuat);
  const tilted = localUpVec.y < 0.88 || Math.abs(goalZoom - 1) > 0.14;
  $('recenter').hidden = won || autoFinishing || !tilted;
}

/** 瞄准输入解析（主落点直锁屏幕射线，指哪打哪） */
function inputTarget(dt) {
  ndc.set((x / rect.width) * 2 - 1, 1 - (y / rect.height) * 2);
  ray.setFromCamera(ndc, cam);
  const res = fx.aimAt(ray.ray, skin, camRight, camUp, forward, time, activeTool, dt);
  hit = res.primary.kind === 'body' ? res.primary : (res.shots.find(s => s.kind === 'body') || null);
  if (hit) {
    local.copy(hit.point || hit.end);
    skin.worldToLocal(local);
    pig.hit.value.copy(local);
    const part = region(local);
    if (time > nextReact || (part !== lastRegion && (part === 'face' || part === 'ear') && reactAge > 0.55)) {
      react(part, false);
    }
  }
}

/** 细缝水流渗透（帮助残余微泥顺着皮肤褶皱自然洗净，绝不卡死缝隙） */
function runoff(dt, speedMul) {
  let removed = 0;
  seepQueue.length = seepTouched.length = 0;
  const reach = activeTool === 'jet' ? 0.30 : 0.24;
  for (let m = 0; m < seepSeeds.length; m++) {
    const i = seepSeeds[m];
    if (flowRange[i] === 0) seepTouched.push(i);
    flowRange[i] = reach;
    seepQueue.push(i);
  }
  for (let cursor = 0; cursor < seepQueue.length; cursor++) {
    const a = seepQueue[cursor], distance = flowRange[a];
    for (let j = edgeOffsets[a]; j < edgeOffsets[a + 1]; j++) {
      const b = neighbors[j], left = distance - edgeLengths[j];
      if (left <= flowRange[b] + 0.014) continue;
      if (flowRange[b] === 0) seepTouched.push(b);
      flowRange[b] = left;
      seepQueue.push(b);
    }
  }
  for (let m = 0; m < seepTouched.length; m++) {
    const i = seepTouched[m];
    const amount = Math.min(dirt[i], dt * 8.5 * speedMul * flowRange[i] / reach);
    flowRange[i] = 0;
    if (amount > 0) {
      dirt[i] -= amount;
      const mass = weights[i] * amount;
      removed += mass;
      partRemain[pig.partIds[i]] = Math.max(0, partRemain[pig.partIds[i]] - mass);
      wetness[i] = Math.min(1, wetness[i] + dt * 4);
    }
  }
  return removed;
}

/** 检测 5 部位洗净播报 + 五声音阶“叮” + 3D 金色闪星 */
function checkPartCompletions() {
  for (let pid = 0; pid < 5; pid++) {
    if (partDone[pid] || partTotal[pid] <= 0) continue;
    if (partRemain[pid] / partTotal[pid] <= 0.07) {
      partDone[pid] = 1;
      // 顺带把该部位最后极细微残迹柔顺清零，体验丝滑
      let swept = 0;
      for (let i = 0; i < p.count; i++) {
        if (pig.partIds[i] === pid && dirt[i] > 0) {
          swept += weights[i] * dirt[i];
          dirt[i] = 0;
        }
      }
      if (swept > 0) {
        remaining = Math.max(0, remaining - swept);
        partRemain[pid] = 0;
        g.attributes.grime.needsUpdate = true;
      }
      // 五声音阶递进“叮”提示
      sound.chime(cleanedParts);
      cleanedParts++;
      // 在洗净部位的 3D 世界坐标处爆发璀璨金色闪星
      const worldCenter = pig.partCenters[pid].clone().applyMatrix4(group.matrixWorld);
      fx.sparkle(worldCenter, 18, 1.08);
      pig.cleanFlash.value = 0.65;
      react(pid === 0 ? 'face' : pid === 1 ? 'ear' : pid === 4 ? 'tail' : 'flank', false);
      notice(`✨ ${PART_NAMES[pid]}洗干净啦！(${cleanedParts}/5)`, true, 2.2);
    }
  }
}

/** 核心清洗 / 搓泡 / 高压冲泥 / 泡泡联动物理步进 */
function scrub(dt) {
  const primary = fx.primaryHit;
  const hitKind = primary.kind !== 'air' ? primary.kind : fx.shots[0].kind;
  if (!hit) {
    sound.modulate(hitKind, aimSpeed, activeTool, false);
    return;
  }

  toCam.copy(forward).negate().applyQuaternion(basisInv).normalize();
  if (testedRotation.angleTo(group.quaternion) > 0.0002) {
    visibility.fill(0);
    testedRotation.copy(group.quaternion);
  }

  const tree = g.boundsTree;
  const isJet = activeTool === 'jet';
  const isFoam = activeTool === 'foam';
  const mainRadius = isJet ? 0.31 : isFoam ? 0.49 : 0.46;

  let loss = 0;
  let poppedFoam = 0;
  let addedFoam = false;
  let touchedWet = false;
  candidateIndices.length = 0;
  seepSeeds.length = 0;

  // 收集主落点（100% 指哪打哪）+ 周边有效水束点，覆盖精准连贯
  const patchList = [];
  if (primary.kind === 'body') {
    patchList.push({ pos: primary.point, norm: primary.normal, r: mainRadius });
  }
  const extraCount = isJet ? 3 : isFoam ? 3 : 6;
  for (let j = 1; j < fx.shots.length && patchList.length <= extraCount; j++) {
    const s = fx.shots[j];
    if (s.kind === 'body') patchList.push({ pos: s.end, norm: s.n, r: mainRadius * 0.58 });
  }

  for (let m = 0; m < patchList.length; m++) {
    const item = patchList[m];
    patch.copy(item.pos);
    skin.worldToLocal(patch);
    patchNormal.copy(item.norm).applyQuaternion(basisInv).normalize();
    const rs = item.r * item.r;

    nearbyVertices(patch, item.r, i => {
      if (!isFoam && dirt[i] <= 0 && lather[i] <= 0 && wetness[i] >= 0.98 && (remaining / total > 0.30 || i % 29 !== 0)) return;
      vertex.fromBufferAttribute(p, i);
      const dd = vertex.distanceToSquared(patch);
      if (dd >= rs) return;
      normal.fromBufferAttribute(n, i);
      // 放宽曲面夹角容差，解决耳缘/弧面冲不到的问题
      if (normal.dot(patchNormal) < -0.05) return;
      const k = 1 - dd / rs;
      if (k <= washStrength[i]) return;
      if (washStrength[i] === 0) candidateIndices.push(i);
      washStrength[i] = k;
    });
  }

  for (let m = 0; m < candidateIndices.length; m++) {
    const i = candidateIndices[m];
    const k = washStrength[i];
    washStrength[i] = 0;
    normal.fromBufferAttribute(n, i);
    vertex.fromBufferAttribute(p, i);

    // 仅校验相机视角可见性（防背面穿透），彻底消除侧向喷头自遮挡导致的“眼前泥冲不掉”硬伤
    if (!visibility[i]) {
      let visible = normal.dot(toCam) > -0.04;
      if (visible) {
        testRay.origin.copy(vertex).addScaledVector(normal, 0.005);
        testRay.direction.copy(toCam);
        visible = !tree.raycastFirst(testRay, T.DoubleSide, 0.002, 4.2);
      }
      visibility[i] = visible ? 1 : -1;
    }
    if (visibility[i] < 0) continue;

    if (isFoam) {
      // 泡泡浴：迅速敷上绵密厚实的立体珠光泡沫层，同时轻柔浸润并微弱松动浮泥
      const nextLather = Math.min(1, lather[i] + dt * 5.2 * (0.35 + 0.65 * k));
      if (nextLather !== lather[i]) { lather[i] = nextLather; addedFoam = true; }
      wetness[i] = Math.min(1, wetness[i] + dt * 2.5);
      touchedWet = true;
      // 极轻柔地擦掉少量表层浮灰（~0.28x），主要爽感留给随后冲水 2.15x 满屏爆泡！
      if (dirt[i] > 0) {
        const soften = challenge.level?0:Math.min(dirt[i], dt * 1.4 * k);
        dirt[i] -= soften;
        const mass = soften * weights[i];
        loss += mass;
        partRemain[pig.partIds[i]] = Math.max(0, partRemain[pig.partIds[i]] - mass);
      }
    } else {
      // 宽幅花洒 (1.0x) 与 高压水柱 (2.2x 强力冲泥)
      const toolMul = isJet ? 2.2 : 1.0;
      const hasFoam = lather[i] > 0.04;
      // 搓泡后再冲触发 2.15 倍超级解压加成！
      const foamMul = hasFoam ? 2.15 : 1.0;

      if (hasFoam) {
        const cleared = Math.min(lather[i], dt * (isJet ? 9.5 : 6.4) * (0.35 + 0.65 * k));
        lather[i] -= cleared;
        poppedFoam += cleared * weights[i];
      }

      if ((remaining / total < 0.32 || isJet) && k > 0.25 && i % 23 === 0) seepSeeds.push(i);
      wetness[i] = Math.min(1, wetness[i] + dt * (2.5 + 4.5 * k));
      touchedWet = true;

      if (dirt[i] > 0) {
        const amount = Math.min(dirt[i], dt * 8.4 * toolMul * foamMul * (0.24 + 0.76 * k));
        dirt[i] -= amount;
        const mass = amount * weights[i];
        loss += mass;
        partRemain[pig.partIds[i]] = Math.max(0, partRemain[pig.partIds[i]] - mass);
      }
    }
  }

  if (seepSeeds.length) loss += runoff(dt, isJet ? 2.2 : 1.0);
  if (touchedWet) g.attributes.wetness.needsUpdate = true;
  if (addedFoam || poppedFoam > 0) g.attributes.lather.needsUpdate = true;

  // 搓泡后再冲：满屏泡泡爆裂 + 清脆爆泡音 + 微震动 + 爽感提示！
  if(poppedFoam>.0001)challenge.mark('foam');
  if(isJet && (loss>.0001 || (touchedWet && remaining/total<=.045)))challenge.mark('jet');
  if (poppedFoam > 0.015) {
    const burstCount = Math.min(26, Math.max(8, Math.round(poppedFoam * 95)));
    fx.burstBubbles(hit.point || hit.end, burstCount, isJet ? 1.35 : 1.05);
    sound.pop(poppedFoam > 0.08);
    if (time - foamNoticeAt > 2.8 && loss > 0.01) {
      foamNoticeAt = time;
      notice(isJet ? '💥 高压冲泡 · 强力融泥！' : '🫧 泡泡融泥 ×2.15 爆裂！', true, 1.8);
    }
  }

  // 动态 ASMR 拟音实时调制 & 高压水柱脉冲微震动
  sound.modulate('body', aimSpeed, activeTool, poppedFoam > 0.006);
  if (isJet) sound.haptic(9, 85);

  if (loss <= 0) {if(challenge.level&&challenge.ready&&remaining/total<=.045)startAutoFinish();return;}

  dirtyUntil = time + 0.18;
  remaining = Math.max(0, remaining - loss);
  g.attributes.grime.needsUpdate = true;

  // 检查持续锁定的“找残泥”目标是否已被冲净
  if (nextHint !== null && dirt[nextHint] < 0.06) {
    const clearedWorld = v().fromBufferAttribute(p, nextHint).applyMatrix4(group.matrixWorld);
    fx.sparkle(clearedWorld, 14, 0.85);
    sound.pop(true);
    nextHint = null;
    $('target-ring').hidden = true;
  }

  checkPartCompletions();
  paintScore();

  // 95.5% 自动收尾冲净至 100%，彻底消灭 99% 卡关！
  if (remaining / total <= 0.045 && (!challenge.level || challenge.ready)) startAutoFinish();
}

/** 65%+ PowerWash 式“找残泥”：全模型金光脉冲高亮 + 四元数平滑转向残泥 + 目标圈持续锁定 */
function hint() {
  if (won || autoFinishing || !pig) return;
  if(challenge.level && !challenge.ready && remaining/total<=.045){
    const foamTask=challenge.level.task==='foam';
    notice(foamTask?'搓一团泡，再用水冲开':'用高压在身上冲一下',true,3);
    return;
  }
  sound.init();
  sound.scan();
  // 全模型金光脉冲扫描高亮持续 2.8 秒
  scanTimer = 2.8;

  // 聚合所有未净残泥区域，优先挑选尚未访问过的最大残泥块
  const bins = new Map();
  for (let i = 0; i < p.count; i++) {
    if (dirt[i] < 0.03) continue;
    const key = `${Math.floor(p.getX(i) * 3)}/${Math.floor(p.getY(i) * 3)}/${Math.floor(p.getZ(i) * 3)}`;
    let bin = bins.get(key);
    if (!bin) { bin = { key, mass: 0, ids: [] }; bins.set(key, bin); }
    bin.mass += weights[i] * dirt[i];
    bin.ids.push(i);
  }
  const ranked = [...bins.values()].sort((a, b) => b.mass / (1 + (visits.get(b.key) || 0)) - a.mass / (1 + (visits.get(a.key) || 0)));
  const viewDir = forward.clone().negate().normalize(); // 物体朝向相机的目标方向
  const outward = v(), targetPos = v(), candidateDir = v();
  hintNumber++;

  for (const bin of ranked) {
    const ids = bin.ids.sort((a, b) => dirt[b] * weights[b] - dirt[a] * weights[a]);
    for (let s = 0; s < Math.min(8, ids.length); s++) {
      const idx = ids[(s * Math.max(1, Math.floor(ids.length / 8)) + (visits.get(bin.key) || 0)) % ids.length];
      outward.fromBufferAttribute(n, idx).normalize();
      targetPos.fromBufferAttribute(p, idx);

      // 优先沿法线方向直接检验是否无遮挡直视相机
      for (let a = 0; a <= 24; a++) {
        if (!a) {
          candidateDir.copy(outward);
        } else {
          const yy = 1 - (a - 0.5) / 12, rad = Math.sqrt(Math.max(0, 1 - yy * yy)), phi = a * 2.39996 + hintNumber * 0.51;
          candidateDir.set(rad * Math.cos(phi), yy, rad * Math.sin(phi)).normalize();
        }
        if (candidateDir.dot(outward) < 0.25) continue;
        testRay.origin.copy(targetPos).addScaledVector(candidateDir, 4.0);
        testRay.direction.copy(candidateDir).negate();
        const first = g.boundsTree.raycastFirst(testRay, T.FrontSide, 0, 5.2);
        if (!first || first.point.distanceToSquared(targetPos) > 0.0006) continue;

        // 用四元数直接把 candidateDir 平滑对准相机视线方向 viewDir（同时尽量保持动物自然直立不倒悬）
        const rot = new T.Quaternion().setFromUnitVectors(candidateDir, viewDir);
        // 尽量消除多余翻滚：计算旋转后的局部上轴，做轻微对齐修正
        const upAfter = v(0, 1, 0).applyQuaternion(rot);
        const projUp = upAfter.clone().addScaledVector(viewDir, -upAfter.dot(viewDir));
        if (projUp.lengthSq() > 0.04) {
          projUp.normalize();
          const rollFix = new T.Quaternion().setFromUnitVectors(projUp, camUp);
          const testAxis = v().crossVectors(projUp, camUp);
          if (Math.abs(testAxis.dot(viewDir)) > 0.001 || projUp.dot(camUp) > 0) {
            rot.premultiply(rollFix).normalize();
          }
        }
        visits.set(bin.key, 1 + (visits.get(bin.key) || 0));
        nextHint = idx;
        targetQuat.copy(rot);
        goalZoom = 1.02;
        notice('✨ 已高亮锁定残泥位置！', true, 2.4);
        return;
      }
    }
  }
  notice('✨ 金光高亮开启！翻一翻就能看到残泥', true, 2.4);
}

function markCursor(px, py) {
  const cursor = $('cursor');
  cursor.hidden = false;
  cursor.dataset.tool = activeTool;
  cursor.style.left = px + 'px';
  cursor.style.top = py + 'px';
}

function pair() {
  const a = [...touches.values()];
  return { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2, d: Math.hypot(a[1].x - a[0].x, a[1].y - a[0].y) };
}

function toolReady(finger) {
  return finger && (finger.moved || finger.held);
}

// Let queued pointerup/cancel events run before committing a stationary press on a slow frame.
function armHold(id, finger) {
  finger.timer = setTimeout(() => {
    requestAnimationFrame(() => {
      setTimeout(() => { if (touches.get(id) === finger) finger.held = true; }, 0);
    });
  }, HOLD_MS);
}

// A touch belongs to its original control until the browser releases or cancels it.
function startTool(e) {
  touchOwner = e.pointerId;
  aiming = quiet = firstSprayTick = true;
  sound.haptic(6, 35);
}

function aimOnBody(e) {
  setAim(e);
  const target = pickAt(x, y);
  if (target) return true;
  const directY = e.clientY - rect.top;
  const near = hitAnimalNear(x, directY) || hitAnimalNear(x, y);
  if (!near) return false;
  const pixel = pointTemp.copy(near.point).project(cam);
  x = (pixel.x + 1) * rect.width / 2;
  y = (1 - pixel.y) * rect.height / 2;
  return true;
}

canvas.addEventListener('contextmenu', e => e.preventDefault());

function press(e) {
  if (challenge.failed || autoFinishing || !pig || touches.has(e.pointerId) || touches.size + Number(!!turnBarDrag) >= 2) return;
  dismissLesson();
  $('choices').hidden = true;
  $('guests').setAttribute('aria-expanded', 'false');
  e.preventDefault();
  sound.init();
  try { canvas.setPointerCapture(e.pointerId); } catch {}
  const first = touches.values().next().value;
  const wantsTurn = e.button === 2 || e.button === 1;
  const finger = {x:e.clientX, y:e.clientY, startX:e.clientX, startY:e.clientY, captured:canvas.hasPointerCapture?.(e.pointerId) === true, eventAt:e.timeStamp, held:false, moved:false, multi:!!first || !!turnBarDrag};
  touches.set(e.pointerId, finger);
  armHold(e.pointerId, finger);
  if(won||activeTool===null){if(first){first.multi=true;lock=true;turnOwner=null;gesture=pair()}else{turnOwner=e.pointerId;finger.pet=!wantsTurn}return}
  if (first) {
    first.multi = true;
    if (touchOwner !== null && (!quiet || toolReady(first))) {
      turnOwner = e.pointerId;
      return;
    }
    if (turnOwner !== null && toolReady(first) && !wantsTurn && aimOnBody(e)) {
      startTool(e);
      return;
    }
    lock = true;
    touchOwner = turnOwner = null;
    stop();
    gesture = pair();
    return;
  }
  if (wantsTurn || !aimOnBody(e)) {
    turnOwner = e.pointerId;
    canvas.style.cursor = 'grabbing';
    return;
  }
  startTool(e);
}

canvas.addEventListener('pointerdown', press);

canvas.addEventListener('pointermove', e => {
  const f = touches.get(e.pointerId);
  if (!f || challenge.failed || autoFinishing) return;
  e.preventDefault();
  const dx = e.clientX - f.x, dy = e.clientY - f.y;
  f.x = e.clientX;
  f.y = e.clientY;
  if (Math.hypot(f.x - f.startX, f.y - f.startY) > 6) f.moved = true;

  if (lock) {
    if (touches.size !== 2) {
      // 自愈兜底：触点数不为 2 时立即解除双指锁，防止锁死
      lock = false;
      gesture = null;
      return;
    }
    const nowPair = pair();
    if (gesture) {
      rotateTrackball(nowPair.x - gesture.x, nowPair.y - gesture.y, 1.0);
      if (gesture.d > 10) goalZoom = clamp(goalZoom * nowPair.d / gesture.d, 0.80, 1.38);
    }
    gesture = nowPair;
    return;
  }

  if (turnOwner === e.pointerId) {
    rotateTrackball(dx, dy, 1.0);
  } else if (touchOwner === e.pointerId) {
    aimOnBody(e);
  }
});

function release(e) {
  const f = touches.get(e.pointerId);
  if (!f) return;
  const wasTouchOwner = touchOwner === e.pointerId;
  const wasTurnOwner = turnOwner === e.pointerId;

  // Only a tap that never started the tool can pat the animal.
  if ((wasTouchOwner || f.pet) && e.type === 'pointerup' && !f.multi && !f.moved && quiet && e.timeStamp - f.eventAt < HOLD_MS && !autoFinishing) {
    const r = canvas.getBoundingClientRect();
    const h = pickAt(e.clientX - r.left,e.clientY-r.top) || (wasTouchOwner&&!won&&pickAt(x,y));
    if (h) {
      local.copy(h.point);
      skin.worldToLocal(local);
      pig.hit.value.copy(local);
      react(region(local), true);
    }
  }

  clearTimeout(f.timer);
  touches.delete(e.pointerId);
  if (wasTouchOwner) { touchOwner = null; stop(); }
  if (wasTurnOwner) { turnOwner = null; canvas.style.cursor = 'crosshair'; }

  // 关键防锁死修复：双指变单指时立刻解除 lock，并把剩余存活手指无缝交接为轨迹球转身
  if (touches.size < 2) {
    gesture = null;
    if (lock) {
      lock = false;
      if (touches.size === 1) {
        const [remainId] = touches.keys();
        turnOwner = remainId;
      }
    }
  }
  if (!touches.size) {
    lock = false;
    touchOwner = turnOwner = null;
    canvas.style.cursor = 'crosshair';
  }
}
for (const evt of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  canvas.addEventListener(evt, release);
}

function abandon() {
  for (const finger of touches.values()) clearTimeout(finger.timer);
  touches.clear();
  gesture = null;
  lock = false;
  touchOwner = turnOwner = null;
  turnBarDrag = null;
  $('turn-bar').classList.remove('active');
  $('turn-knob').style.setProperty('--dx', '0px');
  $('turn-knob').style.setProperty('--dy', '0px');
  canvas.style.cursor = 'crosshair';
  stop();
}
window.addEventListener('blur', abandon);
window.addEventListener('pagehide', abandon);
document.addEventListener('freeze',abandon);
for (const name of ['pointerup', 'pointercancel']) window.addEventListener(name, release);
document.addEventListener('visibilitychange', () => { if (document.hidden) abandon(); });

canvas.addEventListener('wheel', e => {
  e.preventDefault();
  goalZoom = clamp(goalZoom * Math.exp(-e.deltaY * 0.0011), 0.80, 1.38);
}, { passive: false });

// === 底部单拇指滑动转身条交互 ===
const turnBar = $('turn-bar');
const turnKnob = $('turn-knob');
let turnBarDrag = null;

turnBar.addEventListener('keydown', e => {
  if (challenge.failed || autoFinishing || !['ArrowRight', 'ArrowLeft', 'Home'].includes(e.key)) return;
  e.preventDefault();
  if (e.key === 'Home') recenterPose();
  else rotateTrackball((e.key === 'ArrowRight' ? 1 : -1) * Math.min(rect.width, rect.height) * 0.06, 0);
});
turnBar.addEventListener('pointerdown', e => {
  if (challenge.failed || autoFinishing || turnBarDrag || touches.size >= 2 || turnOwner !== null) return;
  if (touchOwner !== null) touches.get(touchOwner).multi = true;
  e.preventDefault();
  dismissLesson();
  sound.init();
  try { turnBar.setPointerCapture(e.pointerId); } catch {}
  turnBarDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY };
  turnBar.classList.add('active');
  sound.haptic(6, 40);
});

turnBar.addEventListener('pointermove', e => {
  if (!turnBarDrag || turnBarDrag.id !== e.pointerId) return;
  e.preventDefault();
  const dx = e.clientX - turnBarDrag.x;
  const dy = e.clientY - turnBarDrag.y;
  turnBarDrag.x = e.clientX;
  turnBarDrag.y = e.clientY;
  // 横向主打丝滑 360° 转身，轻微纵向辅助上下翻看肚皮
  rotateTrackball(dx * 1.45, dy * 0.72, 1.0);
  const offX = clamp((e.clientX - turnBarDrag.startX) * 0.45, -56, 56);
  const offY = clamp((e.clientY - turnBarDrag.startY) * 0.25, -5, 5);
  turnKnob.style.setProperty('--dx', offX.toFixed(1) + 'px');
  turnKnob.style.setProperty('--dy', offY.toFixed(1) + 'px');
});

function releaseTurnBar(e) {
  if (!turnBarDrag || turnBarDrag.id !== e.pointerId) return;
  turnBarDrag = null;
  turnBar.classList.remove('active');
  turnKnob.style.setProperty('--dx', '0px');
  turnKnob.style.setProperty('--dy', '0px');
}
for (const evt of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  turnBar.addEventListener(evt, releaseTurnBar);
}

// === HUD 按钮绑定 ===
for (const btn of document.querySelectorAll('.tools .tool')) {
  btn.onclick = () => {
    if (won || autoFinishing) return;
    dismissLesson();
    sound.init();
    setTool(activeTool===btn.dataset.tool?null:btn.dataset.tool);
  };
}
$('put-down').onpointerdown=e=>{
  if(touches.size){e.preventDefault();setTool(null)}
};
$('put-down').onclick=()=>setTool(null);
$('seek').onclick = hint;
$('recenter').onclick = recenterPose;
$('again').onclick = () => { sound.init(); if(challenge.level)challenge.retry();else reset(); };
$('next-guest').onclick = () => {
  sound.init();if(challenge.level){challenge.next();return}
  const nextId = ALL_SPECIES[(ALL_SPECIES.indexOf(species) + 1) % ALL_SPECIES.length];
  activateAnimal(nextId, true);
};
$('audio').onclick = () => {
  const on = sound.toggle();
  $('audio').setAttribute('aria-pressed', String(on));
  $('audio').setAttribute('aria-label', on ? '关闭声音' : '开启声音');
};
$('guests').onclick = () => {
  challenge.menu(false);abandon();
  dismissLesson();
  sound.init();
  const open = $('choices').hidden;
  $('choices').hidden = !open;
  $('guests').setAttribute('aria-expanded', String(open));
};
for (const b of $('choices').querySelectorAll('button')) {
  b.onclick = () => {
    sound.init();
    activateAnimal(b.dataset.animal, true);
  };
}

// === 主渲染循环 ===
function tick(now) {
  requestAnimationFrame(tick);
  if (rect.width !== canvas.clientWidth || rect.height !== canvas.clientHeight) size();
  const frameMs = now - lastFrame;
  if (renderer.isWebGLRenderer && !document.hidden) {
    slowFrames = frameMs > 65 ? slowFrames + 1 : 0;
    fastFrames = frameMs < 24 ? fastFrames + 1 : 0;
    const ratio = renderer.getPixelRatio();
    if(slowFrames>=6)useLightGarden();
    const floorRatio=backdropReady && frameMs>100 ? .8 : Math.min(1,maxDpr);
    if (slowFrames >= 6 && ratio > floorRatio) {
      renderer.setPixelRatio(Math.max(floorRatio, ratio - 0.35));
      slowFrames = 0;
    } else if (fastFrames >= 180 && ratio < maxDpr) {
      renderer.setPixelRatio(Math.min(maxDpr, ratio + 0.20));
      fastFrames = 0;
    }
  }
  const dt = Math.min(0.10, Math.max(0.001, frameMs / 1000));
  lastFrame = now;
  time += dt;

  if (!pig) {
    collisionRoom.tick(time);
    renderer.render(scene, cam);
    return;
  }

  pose(dt);

  // 95.5% 自动收尾冲净平滑演出（0.48s 丝滑扫净至 100%）
  if (autoFinishing) {
    autoFinishAge += dt;
    const u = clamp(autoFinishAge / 0.48, 0, 1);
    const keep = 1 - u * u;
    let changed = false;
    for (let i = 0; i < p.count; i++) {
      if (dirt[i] > 0) { dirt[i] *= keep; changed = true; }
      if (lather[i] > 0) { lather[i] *= keep; changed = true; }
    }
    if (changed) {
      g.attributes.grime.needsUpdate = true;
      g.attributes.lather.needsUpdate = true;
    }
    pig.cleanFlash.value = 0.55 * Math.sin(u * Math.PI);
    paintScore(Math.min(99, Math.max(progress, Math.round(96 + u * 4))));
    if (u >= 1) finish();
  }

  // Stationary taps and held tools have disjoint timing. Deliberate drags start immediately.
  // Some embedded browsers defer lostpointercapture until the next dispatched pointer event.
  for (const [pointerId, finger] of touches) {
    if (finger.captured && !canvas.hasPointerCapture(pointerId)) release({pointerId, type:'lostpointercapture'});
  }
  const ownerFinger = touchOwner !== null ? touches.get(touchOwner) : null;
  const wantsSpray=activeTool!==null && aiming && !lock && !won && !autoFinishing && !challenge.failed && toolReady(ownerFinger);
  challenge.step(performance.now(),wantsSpray?activeTool:null);
  const spraying=wantsSpray&&!challenge.failed;
  if (spraying) {
    if (quiet) {
      sound.water(true, activeTool);
      quiet = false;
    }
    aimSpeed = T.MathUtils.damp(aimSpeed, Math.hypot(x - prevAimX, y - prevAimY) / Math.max(8, dt * 1000), 12, dt);
    prevAimX = x;
    prevAimY = y;
    inputTarget(dt);
    if (kind === 'touch') markCursor(x, y);

    accum += dt;
    if (firstSprayTick || accum >= 0.032) {
      const step = firstSprayTick ? Math.max(dt, 0.032) : accum;
      accum = 0;
      firstSprayTick = false;
      scrub(step);
    }
  } else {
    aimSpeed = 0;
  }

  // PowerWash 找残泥：全模型金光脉冲动画 + 目标圈持续锁定跟踪（不再因旋转或冲水消失）
  if (scanTimer > 0) {
    scanTimer = Math.max(0, scanTimer - dt);
    pig.scanTime.value = time;
    pig.scanPulse.value = Math.min(1, scanTimer * 1.4);
  } else {
    pig.scanPulse.value = 0;
  }

  const targetRing = $('target-ring');
  if (nextHint !== null && !won && !autoFinishing) {
    pointTemp.fromBufferAttribute(p, nextHint);
    group.localToWorld(pointTemp);
    pointTemp.project(cam);
    targetRing.hidden = false;
    targetRing.style.left = ((pointTemp.x + 1) * rect.width * 0.5) + 'px';
    targetRing.style.top = ((1 - pointTemp.y) * rect.height * 0.5) + 'px';
  } else {
    targetRing.hidden = true;
  }

  // 皮肤受力 Q 弹凹陷（高压水柱更深、更劲弹；泡泡浴轻柔抚摸）
  const targetDepth = activeTool === 'jet' ? 0.114 : activeTool === 'foam' ? 0.034 : 0.068;
  const targetFalloff = activeTool === 'jet' ? 22.0 : activeTool === 'foam' ? 11.0 : 15.0;
  pig.pressDepth.value = T.MathUtils.damp(pig.pressDepth.value, targetDepth, 16, dt);
  pig.pressFalloff.value = T.MathUtils.damp(pig.pressFalloff.value, targetFalloff, 16, dt);
  const targetForce = patAge < 0.13 ? 1.22 : (spraying && hit ? (activeTool === 'jet' ? 1.18 : activeTool === 'foam' ? 0.55 : 0.92) : 0);
  pig.force.value = T.MathUtils.damp(pig.force.value, targetForce, spraying ? 18 : 10, dt);

  // 部位洗净焕亮微光自然衰减
  if (pig.cleanFlash.value > 0.002) {
    pig.cleanFlash.value = T.MathUtils.damp(pig.cleanFlash.value, 0, 5.5, dt);
  } else {
    pig.cleanFlash.value = 0;
  }

  if (time > tipUntil && $('notice').textContent) $('notice').textContent = '';

  fx.frame(dt, time, spraying, time < dirtyUntil, activeTool);
  updateBackdrop();
  renderer.render(scene, cam);
}

// 启动秒开：先渲染浴场，再异步加载首位客人
requestAnimationFrame(tick);
activateAnimal(species, false).then(() => showLesson()).catch(err => {
  console.error('Failed to load initial animal:', err);
  notice('资源加载失败，请刷新重试', false, 6);
});
