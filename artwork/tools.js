// 烘焙与浴场同渲染器、同风格的高质感 3D 雕塑 HUD 道具图标（含新增高压水柱、泡泡浴、下一位、回正）
import * as T from 'three';

const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(340, 340);
renderer.setClearColor(0x000000, 0);
renderer.outputColorSpace = T.SRGBColorSpace;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const scene = new T.Scene();
const camera = new T.OrthographicCamera(-1.38, 1.38, 1.38, -1.38, 0.1, 24);
camera.position.set(2.5, 2.2, 7);
camera.lookAt(0, 0, 0);
scene.add(new T.HemisphereLight('#fff4dd', '#927866', 1.88));
for (const [x, y, z, power, color] of [
  [-4, 5, 6, 3.6, '#fff1c7'],
  [4, 3, -2, 2.1, '#cff9f3'],
  [1, -1, 4, 0.5, '#ffd9c2']
]) {
  const lamp = new T.DirectionalLight(color, power);
  lamp.position.set(x, y, z);
  scene.add(lamp);
}

const mat = (color, metalness = 0, roughness = 0.32) => new T.MeshStandardMaterial({ color, roughness, metalness });
const mint = mat('#21a29f');
const sea = mat('#176469');
const teal = mat('#14535b');
const lite = mat('#97e5ce');
const aqua = mat('#6be6f0', 0.05, 0.18);
const ice = mat('#dffeff', 0, 0.12);
const gold = mat('#e6a94b', 0.32, 0.28);
const brass = mat('#b17436', 0.24, 0.32);
const butter = mat('#ffdc79');
const rose = mat('#ef937e');
const pinkBubble = mat('#ffd9ea', 0.02, 0.14);
const pearlBubble = mat('#f5fcff', 0.04, 0.11);
const mintBubble = mat('#cef7f0', 0.03, 0.14);
const wood = mat('#be7741');
const woodLight = mat('#e3b176');
const dark = mat('#543c32');
const cream = mat('#fff1c6');

const vec = a => new T.Vector3(...a);
function mesh(root, g, m, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(g, m);
  o.position.set(x, y, z);
  root.add(o);
  return o;
}
function egg(root, m, xyz, scale) {
  const o = mesh(root, new T.SphereGeometry(1, 36, 24), m, ...xyz);
  o.scale.set(...scale);
  return o;
}
function lathe(root, m, profile) {
  return mesh(root, new T.LatheGeometry(profile.map(([r, y]) => new T.Vector2(r, y)), 64), m);
}
function rod(root, m, start, end, r1, r2 = r1) {
  const a = vec(start), b = vec(end), axis = b.clone().sub(a), p = a.clone().lerp(b, 0.5);
  const o = mesh(root, new T.CylinderGeometry(r2, r1, axis.length(), 32), m, p.x, p.y, p.z);
  o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), axis.normalize());
  return o;
}
function pipe(root, m, points, r) {
  return mesh(root, new T.TubeGeometry(new T.CatmullRomCurve3(points.map(vec)), 32, r, 12, false), m);
}
function ring(root, m, r, t, x, y, z, flat = false) {
  const o = mesh(root, new T.TorusGeometry(r, t, 12, 72), m, x, y, z);
  if (flat) o.rotation.x = Math.PI / 2;
  return o;
}
function arrow(root, points, width, m) {
  pipe(root, m, points, width);
  const a = vec(points.at(-2)), b = vec(points.at(-1));
  const axis = b.clone().sub(a).normalize();
  const tip = b.clone().addScaledVector(axis, width * 3);
  rod(root, m, b.clone().addScaledVector(axis, -width).toArray(), tip.toArray(), width * 2.5, 0.008);
}

/** 1. 宽幅花洒（原版精致造型） */
function shower(root) {
  const h = new T.Group(); root.add(h);
  h.position.set(-0.32, 0.39, 0); h.rotation.set(0.09, -0.42, -0.23);
  egg(h, mint, [0, 0, -0.16], [0.69, 0.66, 0.41]);
  const face = new T.Group(); h.add(face); face.position.z = 0.10; face.rotation.x = Math.PI / 2;
  lathe(face, gold, [[0, -0.08], [0.62, -0.08], [0.69, -0.025], [0.70, 0.025], [0.66, 0.11], [0.57, 0.13], [0, 0.13]]);
  egg(h, sea, [0, 0, 0.226], [0.59, 0.565, 0.082]);
  for (let k = 0; k < 18; k++) {
    const count = k < 12 ? 12 : 6, i = k < 12 ? k : k - 12, r = k < 12 ? 0.447 : 0.236;
    const a = i * 2 * Math.PI / count + (k < 12 ? 0 : 0.25);
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    egg(h, lite, [x, y, 0.284 + (1 - r) * 0.016], [0.048, 0.052, 0.032]);
    egg(h, teal, [x, y, 0.307 + (1 - r) * 0.016], [0.024, 0.026, 0.012]);
  }
  egg(h, butter, [0, 0, 0.309], [0.077, 0.078, 0.025]);
  pipe(root, brass, [[-0.07, 0.23, -0.27], [0.23, -0.04, -0.23], [0.39, -0.35, -0.13]], 0.16);
  rod(root, mint, [0.29, -0.23, -0.16], [0.71, -0.9, 0.02], 0.20, 0.145);
  rod(root, gold, [0.67, -0.84, 0], [0.74, -0.95, 0.03], 0.168, 0.176);
  for (let j = 0; j < 3; j++) {
    const u = j * 0.151;
    rod(root, sea, [0.37 + u * 0.62, -0.38 - u, -0.11 + u * 0.25], [0.388 + u * 0.62, -0.411 - u, -0.103 + u * 0.25], 0.188 - u * 0.077, 0.189 - u * 0.077);
  }
}

/** 2. 高压水柱（全新 3D 雕塑增压高压水枪 + 冰青高速水束脉冲环） */
function jet(root) {
  const g = new T.Group();
  root.add(g);
  g.rotation.set(0.08, -0.34, 0.18);
  g.position.set(0.08, -0.05, 0);

  // 枪身主筒（深海青+薄荷青双色流线）
  rod(g, sea, [0.52, 0.10, -0.06], [-0.14, 0.24, 0.06], 0.22, 0.24);
  egg(g, mint, [0.54, 0.10, -0.06], [0.23, 0.23, 0.23]);
  // 金色增压气阀环与圆表
  rod(g, gold, [-0.10, 0.23, 0.05], [-0.26, 0.265, 0.08], 0.26, 0.20);
  rod(g, mint, [-0.24, 0.26, 0.08], [-0.60, 0.34, 0.14], 0.155, 0.115);
  // 黄铜高精度收束喷嘴
  rod(g, gold, [-0.58, 0.335, 0.14], [-0.76, 0.375, 0.17], 0.13, 0.085);
  rod(g, brass, [-0.75, 0.372, 0.17], [-0.84, 0.392, 0.19], 0.095, 0.070);

  // 顶部小型压力旋钮
  rod(g, gold, [0.16, 0.34, 0.0], [0.18, 0.49, 0.01], 0.065, 0.065);
  egg(g, butter, [0.18, 0.51, 0.01], [0.13, 0.05, 0.13]);

  // 人体工学手柄 + 暖金扳机护环
  rod(g, mint, [0.28, 0.02, -0.02], [0.54, -0.78, -0.05], 0.175, 0.145);
  rod(g, gold, [0.50, -0.68, -0.05], [0.56, -0.84, -0.05], 0.16, 0.168);
  for (let j = 0; j < 3; j++) {
    const t = 0.22 + j * 0.2;
    rod(g, sea, [0.28 + 0.26 * t, 0.02 - 0.80 * t, -0.02], [0.28 + 0.26 * (t + 0.04), 0.02 - 0.80 * (t + 0.04), -0.02], 0.175 - t * 0.025, 0.175 - t * 0.025);
  }
  // 黄色扳机
  pipe(g, butter, [[0.14, -0.02, 0.02], [0.09, -0.22, 0.02], [0.18, -0.32, 0.02]], 0.052);

  // 喷口高速劲射水柱 + 两个晶莹压力冲击光环，极具“高压水柱”视觉冲击力
  rod(g, ice, [-0.84, 0.392, 0.19], [-1.36, 0.505, 0.28], 0.058, 0.032);
  rod(g, aqua, [-0.86, 0.396, 0.19], [-1.28, 0.488, 0.27], 0.085, 0.048);
  const jetRing1 = ring(g, aqua, 0.16, 0.032, -0.99, 0.425, 0.22);
  jetRing1.rotation.set(0.18, 1.32, 0);
  const jetRing2 = ring(g, ice, 0.22, 0.026, -1.16, 0.462, 0.25);
  jetRing2.rotation.set(0.18, 1.32, 0);
  // 飞溅高光水珠
  egg(g, ice, [-1.06, 0.64, 0.28], [0.065, 0.065, 0.065]);
  egg(g, aqua, [-1.20, 0.26, 0.24], [0.058, 0.058, 0.058]);
}

/** 3. 泡泡浴（全新 3D 雕塑蓬松珠光泡泡云 + 萌系沐浴起泡瓶） */
function foam(root) {
  // 温润奶油/浅青沐浴泡泡小圆瓶底座
  const bottle = new T.Group();
  bottle.position.set(0.14, -0.24, -0.06);
  bottle.rotation.z = -0.14;
  root.add(bottle);
  lathe(bottle, mint, [
    [0, -0.62], [0.40, -0.62], [0.51, -0.55], [0.57, -0.40], [0.58, -0.18],
    [0.55, 0.04], [0.46, 0.20], [0.33, 0.30], [0.22, 0.36], [0, 0.36]
  ]);
  ring(bottle, gold, 0.24, 0.055, 0, 0.38, 0, true);
  rod(bottle, cream, [0, 0.38, 0], [0, 0.58, 0], 0.11, 0.11);
  // 可爱弯弯鸭嘴泵头
  pipe(bottle, gold, [[0, 0.58, 0], [-0.14, 0.61, 0.04], [-0.34, 0.52, 0.10]], 0.072);
  // 瓶身暖奶油小圆贴标
  egg(bottle, cream, [-0.18, -0.22, 0.46], [0.26, 0.26, 0.14]);
  egg(bottle, rose, [-0.18, -0.22, 0.56], [0.11, 0.11, 0.06]);

  // 蓬松绵密的立体珠光大泡泡云（粉彩/薄荷/珍珠白层次交错 + 晶莹高光小点）
  const bubbles = [
    [-0.42, 0.22, 0.26, 0.36, pearlBubble],
    [-0.12, 0.56, 0.22, 0.32, pinkBubble],
    [-0.64, -0.16, 0.20, 0.28, mintBubble],
    [-0.22, -0.06, 0.42, 0.30, pearlBubble],
    [-0.62, 0.58, 0.12, 0.22, mintBubble],
    [0.34, 0.62, 0.14, 0.24, pearlBubble],
    [-0.86, 0.26, 0.14, 0.16, pinkBubble],
    [0.56, 0.28, 0.22, 0.19, pinkBubble],
    [-0.36, -0.46, 0.34, 0.22, pearlBubble],
    [0.02, 0.84, 0.18, 0.16, mintBubble]
  ];
  for (const [x, y, z, r, m] of bubbles) {
    egg(root, m, [x, y, z], [r, r * 0.96, r]);
    // 晶莹珍珠小高光点
    egg(root, ice, [x - r * 0.28, y + r * 0.34, z + r * 0.72], [r * 0.22, r * 0.18, r * 0.12]);
  }
}

/** 4. 旋转木桶图标 */
function carousel(root) {
  lathe(root, wood, [[0, -0.82], [0.66, -0.82], [0.81, -0.72], [0.86, -0.58], [0.85, -0.39], [0.79, -0.33], [0, -0.33]]);
  ring(root, gold, 0.82, 0.04, 0, -0.60, 0, true);
  ring(root, butter, 0.8, 0.035, 0, -0.38, 0, true);
  const toy = new T.Group(); toy.position.set(-0.035, 0.08, 0); toy.rotation.y = -0.30; root.add(toy);
  egg(toy, rose, [0, 0.01, -0.05], [0.51, 0.45, 0.56]);
  egg(toy, rose, [0, 0.03, 0.25], [0.47, 0.39, 0.37]);
  for (const s of [-1, 1]) {
    const ear = egg(toy, rose, [s * 0.33, 0.37, 0.18], [0.115, 0.213, 0.085]); ear.rotation.z = -s * 0.46;
    egg(toy, dark, [s * 0.22, 0.12, 0.55], [0.042, 0.055, 0.035]);
    egg(toy, cream, [s * 0.22 - 0.008, 0.14, 0.578], [0.013, 0.013, 0.009]);
  }
  egg(toy, mat('#eb806f'), [0, -0.015, 0.602], [0.211, 0.13, 0.095]);
  for (const s of [-1, 1]) egg(toy, dark, [s * 0.07, -0.005, 0.686], [0.021, 0.036, 0.012]);
  const arc = [];
  for (let i = 0; i < 24; i++) {
    const a = 3.68 - i * 3.40 / 23;
    arc.push([0.94 * Math.cos(a), -0.28 + 0.06 * Math.cos(a), 0.83 * Math.sin(a)]);
  }
  arrow(root, arc, 0.098, sea);
}

/** 5. 铃铛（声音开关） */
function bell(root) {
  const ob = new T.Group(); root.add(ob); ob.rotation.z = -0.21;
  lathe(ob, gold, [[0, -0.53], [0.68, -0.53], [0.71, -0.46], [0.63, -0.33], [0.52, -0.15], [0.45, 0.16], [0.38, 0.36], [0.24, 0.49], [0.09, 0.54], [0, 0.54]]);
  egg(ob, brass, [0, -0.52, 0], [0.64, 0.088, 0.64]);
  ring(ob, butter, 0.65, 0.056, 0, -0.48, 0, true);
  egg(ob, wood, [0, -0.61, 0], [0.14, 0.14, 0.14]);
  ring(ob, brass, 0.135, 0.064, 0, 0.64, 0);
  pipe(ob, mint, [[0, 0.67, 0], [0.18, 0.83, -0.02], [0.11, 1.04, -0.05], [-0.1, 0.94, 0.01], [-0.02, 0.72, 0.03]], 0.057);
  ring(ob, mint, 0.46, 0.036, 0, 0.01, 0, true);
}

/** 6. 放大镜（找残泥） */
function lens(root) {
  const h = new T.Group(); root.add(h); h.position.set(-0.2, 0.24, 0); h.rotation.y = -0.28;
  ring(h, gold, 0.58, 0.112, 0, 0, 0);
  egg(h, lite, [0, 0, 0], [0.50, 0.50, 0.09]);
  pipe(h, cream, [[-0.36, 0.09, 0.09], [-0.26, 0.27, 0.11], [-0.08, 0.37, 0.10]], 0.033);
  rod(root, wood, [0.08, -0.11, 0], [0.62, -0.83, 0], 0.16, 0.14);
  rod(root, gold, [0.53, -0.71, 0], [0.66, -0.88, 0], 0.16, 0.15);
}

/** 7. 再洗一次（温泉小木桶） */
function replay(root) {
  lathe(root, mint, [[0, -0.74], [0.53, -0.74], [0.67, -0.60], [0.74, 0.23], [0.72, 0.37], [0.64, 0.39], [0.59, 0.27], [0.54, -0.48], [0, -0.48]]);
  ring(root, gold, 0.72, 0.047, 0, 0.32, 0, true);
  ring(root, sea, 0.62, 0.036, 0, -0.48, 0, true);
  pipe(root, brass, [[-0.69, 0.23, 0], [-0.68, 0.66, -0.03], [-0.44, 0.92, -0.06], [0, 1.0, -0.07], [0.51, 0.81, -0.03], [0.69, 0.23, 0]], 0.047);
  for (const [x, y, z, s] of [[-0.33, 0.34, 0.03, 0.32], [0.04, 0.37, 0.11, 0.35], [0.32, 0.33, -0.09, 0.26], [0.12, 0.57, -0.03, 0.23]]) {
    egg(root, cream, [x, y, z], [s, s * 0.85, s]);
  }
  const arc = [];
  for (let i = 0; i <= 24; i++) {
    const a = 0.7 + i * 1.52 * Math.PI / 24;
    arc.push([0.28 * Math.cos(a), -0.12 + 0.28 * Math.sin(a), 0.68]);
  }
  arrow(root, arc, 0.044, butter);
}

/** 8. 下一位客人（温泉木牌 + 萌爪 + 暖金前进箭头） */
function nextGuest(root) {
  const g = new T.Group();
  root.add(g);
  g.rotation.set(0.06, -0.22, -0.05);
  // 温暖圆角木盘底托
  egg(g, wood, [-0.14, 0, -0.06], [0.76, 0.72, 0.20]);
  egg(g, woodLight, [-0.14, 0.02, 0.06], [0.64, 0.60, 0.13]);
  ring(g, gold, 0.72, 0.055, -0.14, 0, 0.02);
  // 中心可爱立雕肉垫爪印
  egg(g, cream, [-0.16, -0.10, 0.22], [0.22, 0.17, 0.08]);
  for (const [tx, ty] of [[-0.36, 0.14], [-0.16, 0.24], [0.04, 0.14]]) {
    egg(g, cream, [tx, ty, 0.22], [0.095, 0.115, 0.07]);
  }
  // 右侧跃动薄荷青 + 暖金前进箭头
  arrow(g, [[0.22, -0.12, 0.34], [0.58, -0.10, 0.34], [0.76, -0.08, 0.34]], 0.115, mint);
  egg(g, butter, [0.46, 0.48, 0.28], [0.14, 0.14, 0.10]);
}

/** 9. 回正按钮图标（圆润暖金回正双弧箭头 + 薄荷中点） */
function recenter(root) {
  const g = new T.Group();
  root.add(g);
  g.rotation.set(0.05, -0.18, 0);
  egg(g, mint, [0, 0, 0], [0.24, 0.24, 0.24]);
  egg(g, ice, [-0.06, 0.08, 0.20], [0.08, 0.07, 0.04]);
  const arc1 = [], arc2 = [];
  for (let i = 0; i <= 18; i++) {
    const a1 = 0.35 + i * 2.35 / 18;
    arc1.push([0.66 * Math.cos(a1), 0.66 * Math.sin(a1), 0]);
    const a2 = Math.PI + 0.35 + i * 2.35 / 18;
    arc2.push([0.66 * Math.cos(a2), 0.66 * Math.sin(a2), 0]);
  }
  arrow(g, arc1, 0.088, gold);
  arrow(g, arc2, 0.088, butter);
}

window.bakeTool = name => {
  const prop = new T.Group();
  ({ shower, jet, foam, turn: carousel, bell, lens, replay, next: nextGuest, recenter }[name])(prop);
  scene.add(prop);
  renderer.render(scene, camera);
  const url = renderer.domElement.toDataURL();
  scene.remove(prop);
  return url;
};
