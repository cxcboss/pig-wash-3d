// 温泉浴场场景：按材质合批静态部件大幅降低 Draw Call，支持自适应柔软接触阴影与客人定制泥渍水洼
import * as T from 'three';
import { landscape, spring, batchProp } from './garden.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const V = (x, y, z) => new T.Vector3(x, y, z);
const material = (color, roughness = 0.55, metalness = 0) => new T.MeshStandardMaterial({ color, roughness, metalness });

function paint(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function tiles(bg, grout, grid = 4) {
  return paint(512, 512, (c, w, h) => {
    c.fillStyle = grout;
    c.fillRect(0, 0, w, h);
    const s = w / grid;
    for (let j = 0; j < grid; j++) {
      for (let i = 0; i < grid; i++) {
        c.fillStyle = bg;
        c.fillRect(i * s + 2, j * s + 2, s - 4, s - 4);
        c.fillStyle = 'rgba(255,255,245,.27)';
        c.fillRect(i * s + 3, j * s + 3, s - 6, 2);
        c.fillStyle = 'rgba(54,82,68,.11)';
        c.fillRect(i * s + 3, (j + 1) * s - 5, s - 6, 2);
      }
    }
  });
}

export function bath(scene) {
  const world = new T.Group();
  scene.add(world);

  function add(g, m, x, y, z, parent = world, shadow = true) {
    const o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    o.castShadow = shadow;
    o.receiveShadow = shadow;
    parent.add(o);
    return o;
  }
  function box(x, y, z, w, h, d, m, r = 0.06, parent = world) {
    return add(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2)), m, x, y, z, parent);
  }
  function cyl(x, y, z, r1, r2, h, m, parent = world) {
    return add(new T.CylinderGeometry(r1, r2, h, 48), m, x, y, z, parent);
  }
  function ell(x, y, z, a, b, c, m, parent = world) {
    const o = add(new T.SphereGeometry(1, 20, 14), m, x, y, z, parent);
    o.scale.set(a, b, c);
    return o;
  }
  function tube(points, r, m, parent = world) {
    return add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p => V(...p))), 24, r, 10, false), m, 0, 0, 0, parent);
  }

  // 共享复用调色板材质（杜绝循环中重复实例化材质，便于统一合批）
  const sage = material('#79a99a');
  const rim = material('#aed6c2', 0.35);
  const brass = material('#c19050', 0.29, 0.35);
  const wood = material('#bc8655');
  const staveWood = material('#996a49');
  const pailInner = material('#8b6146');
  const ledgeWood = material('#e4bd86');
  const amber = material('#ab703e', 0.35);
  const cream = material('#f7e6c8');
  const indigo = material('#375f68');
  const moss = material('#5a8e76');
  const salmon = material('#e7a185');
  const goldTrim = material('#d2ad7f');

  const garden = spring(world);

  // 远山天空背景平面
  const sky = add(new T.PlaneGeometry(15.6, 5.85), new T.MeshBasicMaterial({ map: landscape(), toneMapped: false }), 0, 2.22, -3.48, world, false);
  sky.castShadow = sky.receiveShadow = false;

  // 静态墙体与石台底座分组（便于合批）
  const staticBase = new T.Group();
  world.add(staticBase);
  const wallTex = tiles('#89bcab', '#b9d1b6', 4);
  wallTex.wrapS = wallTex.wrapT = T.RepeatWrapping;
  wallTex.repeat.set(12, 1);
  add(new T.BoxGeometry(25, 1, 0.20), new T.MeshStandardMaterial({ map: wallTex, roughness: 0.45 }), 0, 0.28, -2.73, staticBase);
  box(0, 0.82, -2.71, 25, 0.12, 0.34, ledgeWood, 0.052, staticBase);
  box(2.37, 0.46, -2.62, 0.10, 1.3, 0.11, wood, 0.025, staticBase);
  box(2.70, 0.46, -2.62, 0.10, 1.3, 0.11, wood, 0.025, staticBase);

  const plinth = cyl(0, 0.003, 0, 1.64, 1.58, 0.18, sage, staticBase); plinth.scale.z = 0.90;
  const lip = cyl(0, 0.104, 0, 1.655, 1.64, 0.065, rim, staticBase); lip.scale.z = 0.90;
  const torus = add(new T.TorusGeometry(1.35, 0.007, 6, 96), goldTrim, 0, 0.162, 0, staticBase);
  torus.rotation.x = Math.PI / 2;
  torus.scale.y = 0.90;
  batchProp(staticBase, { castShadow: true, receiveShadow: true });

  // 独立保留动态湿水石台台面（带 CanvasTexture 水渍着色器）
  const inset = cyl(0, 0.145, 0, 1.52, 1.52, 0.027, material('#eed2a7'), world);
  inset.scale.z = 0.90;
  const wetCanvas = document.createElement('canvas');
  wetCanvas.width = wetCanvas.height = 192;
  const wetContext = wetCanvas.getContext('2d');
  const wetMap = new T.CanvasTexture(wetCanvas);
  wetMap.generateMipmaps = false;
  wetMap.minFilter = T.LinearFilter;
  let wetChanged = false, evaporateAt = 0;

  inset.material.onBeforeCompile = shader => {
    shader.uniforms.bathWet = { value: wetMap };
    shader.vertexShader = 'varying vec2 stoneUV;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nstoneUV=vec2(.5)+vec2(position.x/3.04,position.z/3.04);');
    shader.fragmentShader = 'varying vec2 stoneUV; uniform sampler2D bathWet;\n' + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nvec4 puddle=texture2D(bathWet,stoneUV); float film=puddle.a; diffuseColor.rgb*=1.-film*.25; diffuseColor.rgb+=vec3(.016,.027,.028)*film; diffuseColor.rgb=mix(diffuseColor.rgb,puddle.rgb*.62,film*.34);');
    shader.fragmentShader = shader.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.13,film);');
  };

  function wetAt(p, dirty, puddleColor = 'rgba(154,100,60,.57)') {
    const x = (0.5 + p.x / 3.04) * 192;
    const y = (0.5 - p.z / (3.04 * 0.90)) * 192;
    const r = 9 + Math.random() * 5;
    const stain = wetContext.createRadialGradient(x, y, 0, x, y, r);
    stain.addColorStop(0, dirty ? puddleColor : 'rgba(180,218,208,.47)');
    stain.addColorStop(0.64, 'rgba(176,199,176,.30)');
    stain.addColorStop(1, 'rgba(160,197,188,0)');
    wetContext.fillStyle = stain;
    wetContext.fillRect(x - r, y - r, r * 2, r * 2);
    wetChanged = true;
  }

  function updateWet(t) {
    if (t - evaporateAt > 0.42) {
      wetContext.globalCompositeOperation = 'destination-out';
      wetContext.fillStyle = 'rgba(0,0,0,.038)';
      wetContext.fillRect(0, 0, 192, 192);
      wetContext.globalCompositeOperation = 'source-over';
      evaporateAt = t;
      wetChanged = true;
    }
    if (wetChanged) {
      wetMap.needsUpdate = true;
      wetChanged = false;
    }
  }

  // 双层柔软自适应接触阴影（替代每帧昂贵重绘阴影图，动物任意旋转都能自然贴合投影）
  const shadowTex = paint(128, 128, c => {
    const grad = c.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, 'rgba(66,52,36,.44)');
    grad.addColorStop(0.45, 'rgba(72,56,39,.28)');
    grad.addColorStop(0.76, 'rgba(77,62,44,.11)');
    grad.addColorStop(1, 'rgba(77,62,44,0)');
    c.fillStyle = grad;
    c.fillRect(0, 0, 128, 128);
  });
  const contact = add(
    new T.PlaneGeometry(2.15, 2.15),
    new T.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.96 }),
    0, 0.168, 0, world, false
  );
  contact.rotation.x = -Math.PI / 2;

  // 1. 左侧黄铜水龙头（合批）
  const tap = new T.Group();
  world.add(tap);
  tube([[-2.25, -0.08, -0.9], [-2.25, 0.85, -0.9], [-2.25, 1.18, -0.90], [-2.14, 1.31, -0.87], [-1.91, 1.32, -0.79], [-1.80, 1.26, -0.67], [-1.80, 1.14, -0.62]], 0.055, brass, tap);
  cyl(-1.8, 1.14, -0.62, 0.069, 0.084, 0.095, brass, tap);
  cyl(-2.25, 0.67, -0.90, 0.085, 0.085, 0.13, brass, tap);
  tube([[-2.25, 0.76, -0.90], [-2.25, 0.76, -0.67]], 0.046, brass, tap);
  add(new T.TorusGeometry(0.127, 0.031, 8, 28), indigo, -2.25, 0.76, -0.64, tap);
  for (let a = 0; a < 3; a++) {
    const b = a * Math.PI * 2 / 3;
    tube([[-2.25, 0.76, -0.64], [-2.25 + 0.112 * Math.cos(b), 0.76 + 0.112 * Math.sin(b), -0.64]], 0.021, indigo, tap);
  }
  ell(-2.25, 0.76, -0.607, 0.04, 0.04, 0.018, cream, tap);
  batchProp(tap, { castShadow: true, receiveShadow: true });

  // 2. 右侧雪松木桶与毛巾（14 条木纹复用同一材质并整体合批，Draw Call 骤降！）
  const pail = new T.Group();
  world.add(pail);
  const bx = 2.04, bz = -0.70;
  box(bx, -0.02, bz, 0.90, 0.13, 0.76, wood, 0.08, pail);
  cyl(bx, 0.22, bz, 0.37, 0.314, 0.58, wood, pail);
  for (let j = 0; j < 14; j++) {
    const a = j * Math.PI / 7;
    tube([[bx + 0.316 * Math.cos(a), -0.022, bz + 0.316 * Math.sin(a)], [bx + 0.364 * Math.cos(a), 0.50, bz + 0.364 * Math.sin(a)]], 0.006, staveWood, pail);
  }
  for (const h of [0.06, 0.394]) {
    const tor = add(new T.TorusGeometry(h > 0.3 ? 0.357 : 0.326, 0.019, 8, 44), brass, bx, h, bz, pail);
    tor.rotation.x = Math.PI / 2;
  }
  cyl(bx, 0.516, bz, 0.354, 0.354, 0.018, pailInner, pail);
  for (let j = 0; j < 2; j++) {
    const ob = box(bx + 0.03, 0.562 + j * 0.107, bz, 0.63, 0.125, 0.45, j ? cream : salmon, 0.057, pail);
    ob.rotation.y = -0.13 + j * 0.23;
  }
  for (const dx of [-0.19, -0.145]) {
    box(bx + dx, 0.681, bz + 0.013, 0.021, 0.124, 0.458, sage, 0.008, pail).rotation.y = 0.10;
  }
  batchProp(pail, { castShadow: true, receiveShadow: true });

  // 3. 后墙木架、沐浴露瓶与花瓶绿植（整体合批）
  const shelf = new T.Group();
  world.add(shelf);
  box(2.43, 1.06, -2.46, 1.45, 0.09, 0.50, wood, 0.025, shelf);
  box(2.03, 1.34, -2.42, 0.255, 0.46, 0.22, amber, 0.062, shelf);
  box(2.03, 1.34, -2.30, 0.185, 0.20, 0.018, cream, 0.012, shelf);
  const seal = paint(128, 144, c => {
    c.fillStyle = '#f9e3bb'; c.fillRect(0, 0, 128, 144);
    c.strokeStyle = '#688e81'; c.lineWidth = 4; c.strokeRect(8, 8, 112, 128);
    c.fillStyle = '#d48c71';
    for (let j = 0; j < 5; j++) {
      const a = j * Math.PI * 2 / 5;
      c.beginPath(); c.ellipse(64 + 18 * Math.sin(a), 60 + 18 * Math.cos(a), 11, 16, -a, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#e8be70'; c.beginPath(); c.arc(64, 60, 9, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#769b87'; c.fillRect(36, 101, 56, 4); c.fillRect(46, 113, 36, 3);
  });
  const label = add(new T.PlaneGeometry(0.174, 0.19), new T.MeshStandardMaterial({ map: seal }), 2.03, 1.34, -2.289, shelf, false);
  label.receiveShadow = true;
  cyl(2.03, 1.6, -2.42, 0.052, 0.056, 0.082, indigo, shelf);
  box(2.07, 1.66, -2.42, 0.18, 0.053, 0.073, indigo, 0.022, shelf);
  cyl(2.75, 1.26, -2.43, 0.134, 0.105, 0.33, rim, shelf);
  for (let j = 0; j < 6; j++) {
    const dx = (j - 2.5) * 0.096, hi = 1.72 + (j % 3) * 0.093;
    tube([[2.75, 1.4, -2.43], [2.75 + dx * 0.55, 1.61, -2.43], [2.75 + dx, hi, -2.43 + 0.05 * Math.sin(j)]], 0.014, moss, shelf);
    const leaf = ell(2.75 + dx, hi, -2.43, 0.073, 0.153, 0.038, j % 2 ? moss : sage, shelf);
    leaf.rotation.z = -dx * 2.6;
  }
  batchProp(shelf, { castShadow: true, receiveShadow: true });

  // 4. 靛蓝温泉入口暖帘（共享同一张贴图 + 独立 UV 裁剪后合批为单个 Draw Call！）
  const cloth = paint(384, 200, (c, w, h) => {
    c.fillStyle = '#537882'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#dedcc1'; c.lineWidth = 2; c.strokeRect(7, 6, w - 14, h - 13);
    c.lineWidth = 5; c.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      c.beginPath(); c.moveTo(170 + i * 19, 90);
      c.bezierCurveTo(153 + i * 19, 70, 183 + i * 19, 65, 168 + i * 19, 45); c.stroke();
    }
    c.beginPath(); c.ellipse(190, 106, 42, 12, 0, 0, Math.PI); c.stroke();
    c.beginPath(); c.moveTo(155, 125); c.quadraticCurveTo(190, 137, 225, 125); c.stroke();
    for (let i = 0; i < 120; i++) {
      c.fillStyle = i % 2 ? '#ffffff08' : '#16251b08';
      c.fillRect(i * 3.2, 0, 1, h);
    }
  });
  const curtainMat = new T.MeshStandardMaterial({ map: cloth, color: 0xffffff, roughness: 0.94 });
  const curtain = new T.Group();
  world.add(curtain);
  for (let i = 0; i < 3; i++) {
    const geo = new T.BoxGeometry(0.445, 0.68, 0.035);
    const uv = geo.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setX(k, uv.getX(k) * 0.325 + i / 3);
    const flap = add(geo, curtainMat, i * 0.465, 0, 0, curtain);
    flap.rotation.z = (i - 1) * 0.010;
  }
  batchProp(curtain, { castShadow: true, receiveShadow: true });

  const rail = box(-2.31, 2.995, -2.48, 1.69, 0.08, 0.10, wood, 0.04, world);
  const post = box(-2.96, 1.75, -2.53, 0.095, 2.52, 0.11, wood, 0.04, world);
  curtain.position.set(-2.78, 2.64, -2.44);

  return {
    contact,
    useBackdrop() { for(const child of world.children) if(child!==contact && child!==inset) child.visible=false; },
    wetAt,
    /** 根据动物实时四元数旋转后的 XZ 投影包围盒更新柔软接触阴影 */
    updateContact(cx, cz, sx, sz, lift = 0) {
      contact.position.set(cx, 0.168, cz);
      const spread = 1 + lift * 0.45;
      contact.scale.set(sx * spread, sz * spread, 1);
      contact.material.opacity = Math.max(0.22, 0.96 - lift * 0.85);
    },
    tick(t) {
      garden.tick(t);
      updateWet(t);
    },
    layout(aspect) {
      garden.layout(aspect);
      const tight = T.MathUtils.smoothstep(1.4 - aspect, 0, 0.78);
      tap.position.x = tight * 0.68;
      pail.position.x = -tight * 0.62;
      shelf.position.x = -tight * 0.9;
      curtain.position.x = -2.78 + tight * 0.85;
      rail.position.x = curtain.position.x + 0.465;
      post.position.x = rail.position.x - 0.68;
      curtain.position.y = 2.64 + tight * 0.10;
      rail.position.y = curtain.position.y + 0.355;
    }
  };
}
