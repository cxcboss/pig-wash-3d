// 彻底重塑的三道具物理水束/泡泡/闪星特效系统：
// - 解决花洒斜射偏移与自遮挡硬伤，实现“指哪打哪 + 顺滑阻尼握持”顶级 PowerWash 手感
// - 支持宽幅花洒（shower）、高压水柱（jet）、泡泡浴（foam）三种独立 3D 喷头与水流表现
// - 内置 3D 立体虹彩浮空泡泡、搓泡后满屏泡泡爆裂、部位洗净 3D 金色闪星粒子
import * as T from 'three';
import { MeshBVH, acceleratedRaycast } from 'three-mesh-bvh';

const vec = () => new T.Vector3();
const UP = new T.Vector3(0, 1, 0);
const GOLDEN = 2.39996323;
const JETS = 19;
const SEGMENTS = 3;

function poolHeight(p) { return (p.x / 1.64) ** 2 + (p.z / 1.47) ** 2 < 1 ? 0.17 : -0.055; }
function colliderFilter(o) { return o.isMesh && !o.isInstancedMesh && !o.material.transparent && o.geometry.type !== 'PlaneGeometry'; }

/** 构建轻量立体四角星几何体，用于部位洗净与胜利庆祝的金色闪星 */
function createStarGeometry() {
  const g = new T.OctahedronGeometry(1, 0);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    // 拉伸 Y 轴呈璀璨星芒比例
    pos.setXYZ(i, x * 0.42, y * 1.15, z * 0.42);
  }
  g.computeVertexNormals();
  return g;
}

export function createSpray(scene, bath, webgl) {
  const room = bath.contact.parent;
  const rig = new T.Group();
  scene.add(rig);
  rig.visible = false;

  // 共享喷头雕塑材质
  const enamel = new T.MeshStandardMaterial({ color: '#398c86', roughness: 0.24, metalness: 0.14 });
  const deepTeal = new T.MeshStandardMaterial({ color: '#1b5f66', roughness: 0.28, metalness: 0.18 });
  const brass = new T.MeshStandardMaterial({ color: '#dfa959', roughness: 0.22, metalness: 0.56 });
  const holesMat = new T.MeshStandardMaterial({ color: '#204c52', roughness: 0.34 });
  const creamMat = new T.MeshStandardMaterial({ color: '#fff3d6', roughness: 0.32 });
  const foamRingMat = new T.MeshStandardMaterial({ color: '#ffbdd4', roughness: 0.26 });

  const addCyl = (parent, top, bot, h, y, mat) => {
    const o = new T.Mesh(new T.CylinderGeometry(top, bot, h, 20), mat);
    o.position.y = y;
    parent.add(o);
    return o;
  };

  // --- 喷头 1：宽幅花洒 ---
  const showerHead = new T.Group();
  rig.add(showerHead);
  addCyl(showerHead, 0.148, 0.080, 0.15, -0.08, enamel);
  addCyl(showerHead, 0.152, 0.146, 0.04, -0.01, brass);
  addCyl(showerHead, 0.138, 0.138, 0.012, 0.012, holesMat);
  addCyl(showerHead, 0.064, 0.058, 0.34, -0.27, enamel);
  addCyl(showerHead, 0.072, 0.068, 0.042, -0.44, brass);

  const dots = [];
  for (let i = 0; i < JETS; i++) {
    const r = i === 0 ? 0 : Math.sqrt(i / (JETS - 1));
    const a = i * GOLDEN;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    dots.push([x, y]);
    const o = new T.Mesh(new T.SphereGeometry(0.009, 6, 5), brass);
    o.position.set(x * 0.112, 0.018, y * 0.112);
    o.scale.y = 0.38;
    showerHead.add(o);
  }

  // --- 喷头 2：高压增压水柱枪 ---
  const jetHead = new T.Group();
  jetHead.visible = false;
  rig.add(jetHead);
  addCyl(jetHead, 0.044, 0.068, 0.14, 0.06, brass);
  addCyl(jetHead, 0.074, 0.098, 0.18, -0.08, enamel);
  addCyl(jetHead, 0.108, 0.105, 0.048, -0.17, brass);
  addCyl(jetHead, 0.098, 0.084, 0.24, -0.31, deepTeal);
  addCyl(jetHead, 0.074, 0.068, 0.045, -0.44, brass);

  // --- 喷头 3：泡泡浴起泡器 ---
  const foamHead = new T.Group();
  foamHead.visible = false;
  rig.add(foamHead);
  addCyl(foamHead, 0.115, 0.078, 0.14, -0.06, creamMat);
  addCyl(foamHead, 0.122, 0.118, 0.036, 0.01, foamRingMat);
  addCyl(foamHead, 0.062, 0.058, 0.34, -0.26, enamel);
  addCyl(foamHead, 0.070, 0.066, 0.042, -0.44, brass);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    const b = new T.Mesh(new T.SphereGeometry(0.032, 10, 8), creamMat);
    b.position.set(Math.cos(a) * 0.076, 0.034, Math.sin(a) * 0.076);
    foamHead.add(b);
  }

  // 柔性连接软管（优雅向画面右下方弯出，绝不横穿遮挡动物）
  const hose = new T.Mesh(
    new T.TubeGeometry(
      new T.CatmullRomCurve3([vec(), new T.Vector3(0.18, -0.22, 0.14), new T.Vector3(0.68, -0.52, 0.42), new T.Vector3(2.8, -1.35, 1.2)]),
      18, 0.030, 8, false
    ),
    enamel
  );
  scene.add(hose);
  hose.visible = false;

  // 落点水花/泡沫轻柔水波光环（细环轻透，提供精准落点反馈而不抢镜）
  const impactRingGeo = new T.RingGeometry(0.86, 1.0, 32);
  impactRingGeo.rotateX(-Math.PI / 2);
  const impactRingMat = new T.MeshBasicMaterial({
    color: '#d8ffff',
    transparent: true,
    opacity: 0.30,
    side: T.DoubleSide,
    depthWrite: false
  });
  const impactRing = new T.Mesh(impactRingGeo, impactRingMat);
  impactRing.visible = false;
  if (webgl) scene.add(impactRing);

  // 水雾/泡沫柔雾精灵池
  const mistCanvas = document.createElement('canvas');
  mistCanvas.width = mistCanvas.height = 64;
  const mc = mistCanvas.getContext('2d');
  const gradient = mc.createRadialGradient(32, 32, 0, 32, 32, 31);
  gradient.addColorStop(0, 'rgba(244,255,255,.76)');
  gradient.addColorStop(0.38, 'rgba(220,248,250,.36)');
  gradient.addColorStop(1, 'rgba(205,245,248,0)');
  mc.fillStyle = gradient;
  mc.fillRect(0, 0, 64, 64);
  const mistMap = new T.CanvasTexture(mistCanvas);
  const mist = [];
  if (webgl) {
    for (let i = 0; i < 24; i++) {
      const o = new T.Sprite(new T.SpriteMaterial({ map: mistMap, transparent: true, depthWrite: false, opacity: 0.18 }));
      o.visible = false;
      scene.add(o);
      mist.push({ o, life: 0, origin: vec(), drift: vec(), span: 0.3, scale: 0.1 });
    }
  }
  let mistIndex = 0;

  function instances(geometry, mat, count) {
    const mesh = new T.InstancedMesh(geometry, mat, count);
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.count = 0;
    scene.add(mesh);
    return mesh;
  }

  // 水流丝线与高光脉冲束
  const filamentsMat = new T.MeshBasicMaterial({ color: '#b4e8f2', transparent: true, opacity: 0.52, depthWrite: false });
  const glintsMat = new T.MeshBasicMaterial({ color: '#ebfeff', transparent: true, opacity: 0.86, depthWrite: false });
  const filaments = instances(new T.CylinderGeometry(0.84, 1, 1, 6, 1), filamentsMat, JETS * SEGMENTS + 4);
  const glints = instances(new T.CylinderGeometry(0.38, 1, 1, 5, 1), glintsMat, JETS * 3 + 6);
  // 飞溅水珠
  const beads = instances(
    new T.SphereGeometry(1, 7, 6),
    new T.MeshStandardMaterial({ roughness: 0.16, metalness: 0.12, transparent: true, opacity: 0.84 }),
    200
  );
  // 3D 浮空珠光彩色泡泡（泡泡浴 + 搓泡后冲水满屏爆裂！）
  const film=document.createElement('canvas');film.width=film.height=96;
  const brush=film.getContext('2d'), glow=brush.createRadialGradient(47,45,3,48,48,46);
  for(const [at,color] of [[0,'rgba(245,255,255,.05)'],[.60,'rgba(196,235,244,.09)'],[.84,'rgba(147,239,237,.30)'],[.95,'rgba(236,194,252,.75)'],[1,'rgba(236,250,255,.1)']])glow.addColorStop(at,color);
  brush.fillStyle=glow;brush.beginPath();brush.arc(48,48,46,0,Math.PI*2);brush.fill();
  for(const [radius,from,to,color,width] of [[41,3.4,4.5,'#fff8ef',3.8],[42,.45,1.4,'#ffd7be',2.8],[39,1.32,2.4,'#9ef7ff',2.8],[41,4.7,5.5,'#fbd4ff',1.8]]){
    brush.strokeStyle=color;brush.lineWidth=width;brush.lineCap='round';brush.beginPath();brush.arc(48,48,radius,from,to);brush.stroke()
  }
  brush.fillStyle='white';brush.beginPath();brush.ellipse(30,25,7,3.6,-.65,0,Math.PI*2);brush.fill();
  const bubbleTexture=new T.CanvasTexture(film);bubbleTexture.colorSpace=T.SRGBColorSpace;
  const bubbleLimit=64,bubbleFacing=new T.Quaternion(),downLocal=vec(),nearest={point:vec()},nextAnchor=vec();
  const bubblesMesh=instances(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:bubbleTexture,transparent:true,depthWrite:false,toneMapped:false}),bubbleLimit);
  bubblesMesh.userData.film=film;
  let bubbleSkin=null,lastCling=-1;
  // 部位洗净与胜利的 3D 金色闪星
  const starsMesh = instances(
    createStarGeometry(),
    new T.MeshBasicMaterial({ color: '#ffe475', transparent: true, opacity: 0.96, depthWrite: false }),
    72
  );
  // 水面涟漪
  const circle = new T.RingGeometry(0.90, 1, 36);
  circle.rotateX(-Math.PI / 2);
  const waves = instances(circle, new T.MeshBasicMaterial({ color: '#c6f6df', side: T.DoubleSide, transparent: true, opacity: 0.50, depthWrite: false }), 40);
  // 场景湿渍
  const markGeo = new T.CircleGeometry(1, 24);
  markGeo.rotateX(-Math.PI / 2);
  const wet = instances(markGeo, new T.MeshStandardMaterial({ color: '#80978a', side: T.DoubleSide, roughness: 0.14, metalness: 0.16, transparent: true, opacity: 0.24, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 56);

  // 水幕薄纱纹理
  const gauze = document.createElement('canvas');
  gauze.width = 128; gauze.height = 192;
  const gc = gauze.getContext('2d');
  let seed = 7841;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 280; i++) {
    const gx = rand() * 128, gy = rand() * 192;
    gc.strokeStyle = 'rgba(218,250,255,' + (0.10 + rand() * 0.25) + ')';
    gc.lineWidth = 0.5 + rand() * 1.1;
    gc.beginPath();
    gc.moveTo(gx, gy);
    gc.quadraticCurveTo(gx + 0.5, gy + 5, gx + 0.7, gy + 8 + rand() * 24);
    gc.stroke();
  }
  const flowMap = new T.CanvasTexture(gauze);
  flowMap.wrapT = T.RepeatWrapping;
  const veilMat = new T.MeshBasicMaterial({ map: flowMap, transparent: true, opacity: 0.52, depthWrite: false, side: T.DoubleSide });
  const veil = new T.Mesh(new T.CylinderGeometry(1, 0.34, 1, 22, 3, true), veilMat);
  veil.visible = false;
  if (webgl) scene.add(veil);

  // 场景静态碰撞体 BVH
  const solids = [], moving = [];
  let shell = null, previousAspect = -1;
  function prepare(aspect) {
    if (Math.abs(aspect - previousAspect) < 0.001) return;
    previousAspect = aspect;
    if (shell) { shell.geometry.dispose(); shell.material.dispose(); }
    solids.length = moving.length = 0;
    const coordinates = [], indices = [];
    room.traverse(o => {
      if (!colliderFilter(o)) return;
      let parent = o;
      while (parent && parent !== room && !parent.userData.sprayMover) parent = parent.parent;
      if (parent?.userData.sprayMover) { moving.push(o); return; }
      const g = o.geometry, p = g.attributes.position, start = coordinates.length / 3, tmp = vec();
      for (let i = 0; i < p.count; i++) {
        tmp.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
        coordinates.push(tmp.x, tmp.y, tmp.z);
      }
      if (g.index) { for (const i of g.index.array) indices.push(start + i); }
      else { for (let i = 0; i < p.count; i++) indices.push(start + i); }
    });
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(coordinates, 3));
    geometry.setIndex(indices);
    geometry.boundsTree = new MeshBVH(geometry);
    shell = new T.Mesh(geometry, new T.MeshBasicMaterial({ side: T.DoubleSide }));
    shell.raycast = acceleratedRaycast;
    solids.push(shell, ...moving);
  }

  const ray = new T.Raycaster();
  ray.firstHitOnly = true;
  const unit = vec(), aPos = vec(), bPos = vec(), right = vec(), up = vec(), dir = vec(), aim = vec();
  const normal = vec(), temp = vec(), source = vec(), goalSource = vec(), smoothDir = vec(0, 0, -1);
  const matrix = new T.Object3D(), col = new T.Color(), normalMatrix = new T.Matrix3();
  const shots = Array.from({ length: JETS }, () => ({
    start: vec(), end: vec(), n: vec(), kind: 'air',
    path: Array.from({ length: SEGMENTS + 1 }, vec), pieces: 0
  }));
  const flight = vec(), nextPoint = vec(), castHits = [], planeNormal = new T.Vector3(0, 1, 0);

  const marks = [], rings = [], drops = [], bubbles = [], stars = [];
  let nextDrop = 0, nextRing = 0, nextMark = 0, nextBubble = 0, nextStar = 0;
  let emit = 0, lastMark = -1, rigWarm = false, rigScale = 0;
  let primaryHit = { kind: 'air', point: vec(), normal: vec(0, 1, 0) };
  let activeTool = 'shower';
  let mudSplashColor = '#a67b52';
  let mudPuddleColor = 'rgba(154,100,60,.57)';

  function stamp(list, index, limit, value) { list[index % limit] = value; }

  function surfacePoint(origin, direction, max, skin, all) {
    ray.set(origin, direction);
    ray.near = 0.00002;
    ray.far = max;
    castHits.length = 0;
    ray.intersectObject(skin, false, castHits);
    if (all && solids.length) ray.intersectObjects(solids, false, castHits);
    const h = castHits[0];
    let distance = h ? h.distance : max;
    let kind = h ? (h.object === skin ? 'body' : 'solid') : 'air';
    if (h) {
      normalMatrix.getNormalMatrix(h.object.matrixWorld);
      normal.copy(h.face.normal).applyNormalMatrix(normalMatrix).normalize();
      if (normal.dot(direction) > 0) normal.negate();
    } else {
      normal.copy(planeNormal);
    }
    if (direction.y < -0.001) {
      for (const level of [0.171, -0.055]) {
        const t = (level - origin.y) / direction.y;
        if (t <= 0.006 || t >= distance) continue;
        temp.copy(origin).addScaledVector(direction, t);
        const onDais = (temp.x / 1.64) ** 2 + (temp.z / 1.47) ** 2 <= 1;
        if ((level > 0 && !onDais) || (level < 0 && onDais)) continue;
        distance = t;
        kind = level > 0 ? 'stone' : 'pool';
        normal.copy(planeNormal);
      }
    }
    temp.copy(origin).addScaledVector(direction, distance);
    return kind;
  }

  /**
   * 精准瞄准计算（核心手感修复）：
   * 1) 主目标点 aim 直接沿玩家屏幕射线精确求交，指哪打哪零视差；
   * 2) 喷头位置 goalSource 贴近相机视线右前微下方（右偏 0.36、下偏 0.22、前探 1.65），避免大斜角自遮挡；
   * 3) 根据工具类型自动切换水束散度、重力下坠与高压核心射流形态。
   */
  function aimAt(viewRay, skin, cameraRight, cameraUp, cameraForward, t, tool = 'shower', dt = 0.016) {
    activeTool = tool;
    bubbleSkin=skin;bubbleFacing.setFromUnitVectors(new T.Vector3(0,0,1),temp.copy(cameraForward).negate());
    aPos.copy(viewRay.origin).addScaledVector(viewRay.direction, 12.5);
    const hitKind = surfacePoint(aPos, viewRay.direction, 10.5, skin, true);
    aim.copy(temp);
    if (hitKind === 'air') {
      // 未直接打中物体时落在原点垂直平面附近，水流自然洒向空中/池面
      const tPlane = (0 - aPos.z) / (viewRay.direction.z || -1);
      aim.copy(aPos).addScaledVector(viewRay.direction, Math.max(2.2, Math.min(6.2, tPlane)));
    }


    // 优雅不遮挡视线的右手握持位置（右偏 0.90、下偏 0.50、前探 2.05）：
    // 既让玩家清清楚楚欣赏完整水柱/高压射流/泡泡束与落点 Q 弹凹陷，又保持指哪打哪零视差！
    goalSource.copy(aim)
      .addScaledVector(cameraRight, tool === 'jet' ? 0.86 : 0.92)
      .addScaledVector(cameraUp, tool === 'jet' ? -0.46 : -0.52)
      .addScaledVector(cameraForward, -2.05);
    goalSource.y = Math.max(0.32, goalSource.y);

    if (!rigWarm) {
      source.copy(goalSource);
      smoothDir.copy(aim).sub(source).normalize();
      rigWarm = true;
    } else {
      const follow = 1 - Math.exp(-dt * 26);
      source.lerp(goalSource, follow);
    }

    dir.copy(aim).sub(source).normalize();
    smoothDir.lerp(dir, 1 - Math.exp(-dt * 26)).normalize();
    right.crossVectors(UP, dir).normalize();
    up.crossVectors(dir, right).normalize();

    const isJet = tool === 'jet';
    const isFoam = tool === 'foam';
    const spread = isJet ? 0.042 : isFoam ? 0.24 : 0.38;
    const nozzleSpread = isJet ? 0.018 : isFoam ? 0.072 : 0.105;
    const drop = isJet ? 0.002 : isFoam ? 0.015 : 0.012;
    const activeJets = isJet ? 7 : isFoam ? 9 : JETS;

    for (let i = 0; i < JETS; i++) {
      const s = shots[i];
      if (i >= activeJets) {
        s.pieces = 0;
        s.kind = 'air';
        continue;
      }
      const [dx, dy] = dots[i];
      s.start.copy(source).addScaledVector(right, dx * nozzleSpread).addScaledVector(up, dy * nozzleSpread);

      const flutter = (isJet ? 0.004 : 0.011) * Math.sin(t * 22 + i * 7.3);
      bPos.copy(aim)
        .addScaledVector(right, dx * (spread + flutter))
        .addScaledVector(up, dy * (spread * 0.88 + flutter));
      flight.copy(bPos).sub(s.start);
      const length = Math.max(0.25, flight.length());
      const range = Math.min(6.4, length + (isJet ? 0.08 : 0.38));
      flight.divideScalar(length);
      flight.y += drop * length;
      s.path[0].copy(s.start);
      s.pieces = 0;
      s.kind = 'air';
      for (let k = 1; k <= SEGMENTS; k++) {
        const travel = range * k / SEGMENTS;
        nextPoint.copy(s.start).addScaledVector(flight, travel);
        nextPoint.y -= drop * travel * travel;
        const previous = s.path[k - 1];
        unit.copy(nextPoint).sub(previous);
        const interval = Math.max(0.001, unit.length());
        unit.divideScalar(interval);
        s.kind = surfacePoint(previous, unit, interval, skin, true);
        s.path[k].copy(temp);
        s.pieces = k;
        if (s.kind !== 'air') {
          s.n.copy(normal);
          s.path[k].addScaledVector(unit, -Math.min(previous.distanceTo(s.path[k]) * 0.42, s.kind === 'body' ? 0.018 : 0.004));
          break;
        }
      }
      s.end.copy(s.path[s.pieces]);
    }
    const center = shots[0];
    primaryHit.kind = center.kind;
    primaryHit.point.copy(center.end);
    primaryHit.normal.copy(center.n);
    return { primary: primaryHit, shots };
  }

  function ripple(p) {
    if (Math.abs(p.x) > 8 || Math.abs(p.z) > 8) return;
    stamp(rings, nextRing++, 40, { p: p.clone(), life: 0, span: 0.56 + Math.random() * 0.26 });
  }

  function dampMark(p, n, dirty) {
    if (webgl && n.y > 0.95 && Math.abs(p.y - 0.17) < 0.045 && (p.x / 1.53) ** 2 + (p.z / 1.38) ** 2 < 1) {
      bath.wetAt(p, dirty, mudPuddleColor);
      return;
    }
    if (n.y < -0.25) return;
    const last = marks.find(m => m.p.distanceToSquared(p) < 0.022 && m.n.dot(n) > 0.85);
    if (last) { last.age = 0; last.size = Math.min(0.26, last.size + 0.008); return; }
    stamp(marks, nextMark++, 56, { p: p.clone(), n: n.clone(), size: 0.10 + 0.06 * Math.random(), age: 0, dirty });
  }

  function drop(p, v, color, size, life) {
    stamp(drops, nextDrop++, 200, { p: p.clone(), v: v.clone(), color, size, life });
  }

  /** 生成 3D 立体虹彩浮空泡泡 */
  const BUBBLE_PALETTE = ['#fff7ff', '#d8fbff', '#ffe2f1', '#dcfef3', '#fff7dc'];
  function spawnBubble(origin, velocity, radius = 0.055, life = 1.65) {
    const b={
      p: origin.clone(),
      v: velocity.clone(),
      r: radius,
      life,
      span: life,
      phase: Math.random() * Math.PI * 2,
      color: BUBBLE_PALETTE[Math.floor(Math.random() * BUBBLE_PALETTE.length)]
    };
    stamp(bubbles,nextBubble++,bubbleLimit,b);return b;
  }

  /** 搓泡后再冲触发的“满屏泡泡爆裂”效果 */
  function burstBubbles(worldPos, count = 18, energy = 1.0) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const elev = 0.25 + Math.random() * 0.95;
      const spd = (0.75 + Math.random() * 1.55) * energy;
      const v = new T.Vector3(Math.cos(a) * spd, Math.abs(Math.sin(elev)) * spd + 0.65, Math.sin(a) * spd);
      const offset = new T.Vector3((Math.random() - 0.5) * 0.22, (Math.random() - 0.5) * 0.18, (Math.random() - 0.5) * 0.22);
      spawnBubble(worldPos.clone().add(offset), v, 0.038 + Math.random() * 0.068, 1.0 + Math.random() * 1.15);
    }
  }

  /** 部位洗净播报 / 残泥清除 / 胜利庆祝的璀璨 3D 金色闪星 */
  function sparkle(worldPos, count = 16, spread = 1.0) {
    const STAR_COLORS = ['#ffe46b', '#fff5b8', '#ffcf54', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const a = i * GOLDEN + Math.random() * 0.4;
      const r = (0.65 + Math.random() * 1.15) * spread;
      const v = new T.Vector3(Math.cos(a) * r, 0.9 + Math.random() * 1.35 * spread, Math.sin(a) * r);
      stamp(stars, nextStar++, 72, {
        p: worldPos.clone().add(new T.Vector3((Math.random() - 0.5) * 0.16, (Math.random() - 0.5) * 0.14, (Math.random() - 0.5) * 0.16)),
        v,
        size: 0.055 + Math.random() * 0.055,
        life: 0.72 + Math.random() * 0.48,
        span: 1.1,
        spin: (Math.random() - 0.5) * 10,
        rot: Math.random() * Math.PI,
        color: STAR_COLORS[i % STAR_COLORS.length]
      });
    }
  }

  function sprayDrop(s, dirty, tool) {
    if (tool === 'foam') {
      // 泡泡浴：产生轻盈漂浮的 3D 彩虹泡泡 + 奶油柔雾
      const v = s.n.clone().multiplyScalar(0.35 + Math.random() * 0.45);
      v.x += (Math.random() - 0.5) * 0.75;
      v.z += (Math.random() - 0.5) * 0.75;
      v.y += 0.42 + Math.random() * 0.52;
      spawnBubble(s.end, v, 0.032 + Math.random() * 0.052, 1.2 + Math.random() * 1.1);
      if (mist.length && Math.random() < 0.55) {
        const m = mist[mistIndex++ % mist.length];
        m.life = m.span = 0.30 + Math.random() * 0.22;
        m.origin.copy(s.end);
        m.drift.copy(s.n).multiplyScalar(0.18);
        m.drift.y += 0.38;
        m.scale = 0.12 + Math.random() * 0.12;
        m.o.visible = true;
      }
      return;
    }

    const isJet = tool === 'jet';
    if (mist.length && Math.random() < (isJet ? 0.65 : 0.42)) {
      const m = mist[mistIndex++ % mist.length];
      m.life = m.span = (isJet ? 0.18 : 0.24) + Math.random() * 0.18;
      m.origin.copy(s.end);
      m.drift.copy(s.n).multiplyScalar((isJet ? 0.48 : 0.26) + Math.random() * 0.30);
      m.drift.x += (Math.random() - 0.5) * (isJet ? 0.78 : 0.52);
      m.drift.y += isJet ? 0.45 : 0.32;
      m.scale = (isJet ? 0.10 : 0.075) + Math.random() * 0.09;
      m.o.visible = true;
    }

    const prev = s.path[Math.max(0, s.pieces - 1)];
    const incoming = vec().subVectors(s.end, prev).normalize();
    const boost = isJet ? 1.55 : 1.0;
    const v = incoming.addScaledVector(s.n, -incoming.dot(s.n)).multiplyScalar((1.05 + Math.random() * 0.85) * boost);
    v.x += (Math.random() - 0.5) * 1.45 * boost;
    v.z += (Math.random() - 0.5) * 1.45 * boost;
    v.y += (0.28 + Math.random() * 0.92) * boost;
    v.addScaledVector(s.n, (0.72 + Math.random() * 0.95) * boost);
    if (v.dot(s.n) < 0) v.reflect(s.n);
    const colHex = dirty && Math.random() < 0.38 ? mudSplashColor : Math.random() > 0.45 ? '#e2faf6' : '#85d4df';
    drop(s.end, v, colHex, (isJet ? 0.014 : 0.011) + Math.random() * 0.020, 0.34 + Math.random() * 0.40);
  }

  function segment(mesh, i, a, b, r) {
    unit.copy(b).sub(a);
    const length = unit.length();
    matrix.position.copy(a).lerp(b, 0.5);
    matrix.quaternion.setFromUnitVectors(UP, unit.multiplyScalar(1 / Math.max(0.0001, length)));
    matrix.scale.set(r, length, r);
    matrix.updateMatrix();
    mesh.setMatrixAt(i, matrix.matrix);
  }

  function setGuestColors(splashHex, puddleCss) {
    mudSplashColor = splashHex || '#a67b52';
    mudPuddleColor = puddleCss || 'rgba(154,100,60,.57)';
  }

  function frame(dt, t, on, dirty, tool = activeTool) {
    activeTool = tool;
    const isJet = tool === 'jet';
    const isFoam = tool === 'foam';

    // 丝滑缩放收放喷头（告别生硬闪现）
    rigScale = T.MathUtils.damp(rigScale, on ? 1 : 0, on ? 26 : 18, dt);
    if (!on && rigScale < 0.03) rigWarm = false;
    const showRig = rigScale > 0.03;
    rig.visible = hose.visible = showRig;
    if (showRig) {
      showerHead.visible = tool === 'shower';
      jetHead.visible = isJet;
      foamHead.visible = isFoam;
      rig.position.copy(source);
      rig.quaternion.setFromUnitVectors(UP, smoothDir);
      rig.scale.setScalar(rigScale);
      hose.position.copy(source).addScaledVector(smoothDir, -0.45 * rigScale);
      hose.scale.setScalar(rigScale);
    }

    // 落点水花/泡沫冲击环
    if (webgl) {
      impactRing.visible = on && primaryHit.kind === 'body';
      if (impactRing.visible) {
        impactRing.position.copy(primaryHit.point).addScaledVector(primaryHit.normal, 0.016);
        impactRing.quaternion.setFromUnitVectors(UP, primaryHit.normal);
        const pulse = 1 + 0.14 * Math.sin(t * (isJet ? 36 : 22));
        const baseR = isJet ? 0.17 : isFoam ? 0.25 : 0.28;
        impactRing.scale.setScalar(baseR * pulse);
        impactRingMat.color.set(isJet ? '#b8f7ff' : isFoam ? '#ffe8f5' : '#d6fff5');
        impactRingMat.opacity = isJet ? 0.44 : 0.28;
      }
    }

    // 柔雾更新
    for (const m of mist) {
      m.life -= dt;
      if (m.life <= 0) { m.o.visible = false; continue; }
      const age = m.span - m.life, u = age / m.span;
      m.o.position.copy(m.origin).addScaledVector(m.drift, age);
      m.o.scale.setScalar(m.scale * (0.85 + 1.55 * u));
      m.o.material.opacity = 0.34 * Math.sin(Math.PI * u);
    }

    // 水柱/花洒丝线/水幕薄纱
    filaments.count = 0;
    glints.count = 0;
    veil.visible = on && !isFoam && webgl;

    if (on) {
      filamentsMat.color.set(isJet ? '#9ef1ff' : isFoam ? '#ffffff' : '#aadce5');
      filamentsMat.opacity = isJet ? 0.74 : isFoam ? 0.34 : 0.48;
      glintsMat.color.set(isJet ? '#ffffff' : isFoam ? '#fff0fa' : '#e0fbff');

      if (veil.visible) {
        let core = 1.05;
        for (const shot of shots) if (shot.pieces) core = Math.min(core, shot.start.distanceTo(shot.end) * 0.65);
        const width = isJet ? 0.055 + core * 0.045 : 0.11 + core * 0.11;
        veil.position.copy(source).addScaledVector(smoothDir, core * 0.5);
        veil.quaternion.copy(rig.quaternion);
        veil.scale.set(width, core, width);
        veilMat.opacity = isJet ? 0.68 : 0.48;
        flowMap.offset.y = -t * (isJet ? 6.8 : 4.0);
      }

      const activeJets = isJet ? 7 : isFoam ? 9 : JETS;
      emit += dt * (isJet ? 140 : isFoam ? 44 : 108);
      const spawn = Math.min(14, Math.floor(emit));
      emit -= Math.floor(emit);

      for (let i = 0; i < activeJets; i++) {
        const s = shots[i];
        if (!s.pieces) continue;
        const baseW = isJet
          ? (i === 0 ? 0.032 : 0.011)
          : isFoam
            ? (i === 0 ? 0.014 : 0.008)
            : (i === 0 ? 0.013 : 0.0072);
        const width = baseW * (1 + 0.16 * Math.sin(i + t * 28));
        for (let j = 0; j < s.pieces; j++) {
          segment(filaments, filaments.count++, s.path[j], s.path[j + 1], width * (1 - j * 0.12));
        }
        const glintRepeats = isJet ? 4 : isFoam ? 2 : 3;
        for (let k = 0; k < glintRepeats; k++) {
          const speedMul = isJet ? 4.8 : 2.9;
          const phase = (t * (speedMul + (i % 4) * 0.18) + i * 0.618 + k / glintRepeats) % 1;
          const u = phase * s.pieces;
          const j = Math.min(s.pieces - 1, Math.floor(u));
          const along = u - j;
          aPos.copy(s.path[j]).lerp(s.path[j + 1], along);
          bPos.copy(s.path[j]).lerp(s.path[j + 1], Math.min(1, along + (isJet ? 0.30 : 0.20)));
          if (glints.count < JETS * 3 + 6) {
            segment(glints, glints.count++, aPos, bPos, width * (isJet ? 1.55 : 1.38));
          }
        }
      }

      for (let j = 0; j < spawn; j++) {
        const s = shots[Math.floor(Math.random() * activeJets)];
        if (s && s.kind !== 'air') {
          sprayDrop(s, dirty && s.kind === 'body', tool);
          if (!isFoam && t - lastMark > 0.068) {
            if (s.kind === 'pool') ripple(s.end);
            else if (s.kind !== 'body') dampMark(s.end, s.n, false);
            lastMark = t;
          }
        }
      }
      filaments.instanceMatrix.needsUpdate = glints.instanceMatrix.needsUpdate = true;
    }

    // 飞溅水珠物理更新
    let count = 0;
    for (const d of drops) {
      if (d.life <= 0) continue;
      d.life -= dt;
      d.v.y -= dt * 5.8;
      d.p.addScaledVector(d.v, dt);
      const floor = poolHeight(d.p);
      if (d.p.y <= floor && d.v.y < 0) {
        d.life = 0;
        d.p.y = floor + 0.004;
        if (floor < 0) { if (Math.random() < 0.22) ripple(d.p); }
        else if (Math.random() < 0.16) dampMark(d.p, UP, d.color === mudSplashColor);
        continue;
      }
      matrix.position.copy(d.p);
      matrix.quaternion.setFromUnitVectors(UP, unit.copy(d.v).normalize());
      const f = d.size * Math.min(1, Math.max(0, d.life) * 9);
      matrix.scale.set(f, f * (1.3 + Math.min(1, d.v.length() * 0.26)), f);
      matrix.updateMatrix();
      beads.setMatrixAt(count, matrix.matrix);
      beads.setColorAt(count++, col.set(d.color));
    }
    beads.count = count;
    if (count) { beads.instanceMatrix.needsUpdate = true; beads.instanceColor.needsUpdate = true; }

    // 3D 立体虹彩浮空泡泡物理更新（轻盈浮力 + 左右摇曳 + 尾段微弹后破灭）
    count = 0;
    if(on && tool==='foam' && bubbleSkin && primaryHit.kind==='body' && t-lastCling>.12){
      lastCling=t;const shot=shots[Math.floor(Math.random()*9)];
      if(shot.kind==='body'){const b=spawnBubble(shot.end,vec(),.045+Math.random()**2*.095,2.8+Math.random()*1.8);
        b.anchor=bubbleSkin.worldToLocal(shot.end.clone().addScaledVector(shot.n,.015));b.slide=.2;}
    }
    for (const b of bubbles) {
      if (b.life <= 0) continue;
      b.life -= dt;
      if(b.anchor && bubbleSkin){
        if(on && tool!=='foam' && primaryHit.kind==='body' && primaryHit.point.distanceToSquared(b.p)<.15){b.life=0;continue}
        b.slide-=dt;
        if(b.slide<=0){b.slide=.16;downLocal.set(0,-1,0).applyQuaternion(bubbleSkin.getWorldQuaternion(matrix.quaternion).invert());
          nextAnchor.copy(b.anchor).addScaledVector(downLocal,.018);bubbleSkin.geometry.boundsTree.closestPointToPoint(nextAnchor,nearest);
          b.anchor.copy(nearest.point)}
        b.p.copy(b.anchor);bubbleSkin.localToWorld(b.p);
      }else{
      b.v.multiplyScalar(Math.exp(-dt * 2.2));
      b.v.y += dt * 0.85;
      b.p.addScaledVector(b.v, dt);
      b.p.x += Math.sin(t * 4.2 + b.phase) * dt * 0.26;
      b.p.z += Math.cos(t * 3.6 + b.phase) * dt * 0.20;
      }
      const u = 1 - Math.max(0, b.life) / b.span;
      const grow = Math.min(1, u * 6);
      const popScale = u > 0.88 ? 1 + (u - 0.88) * 2.6 : 1;
      const wobble = 1 + 0.09 * Math.sin(t * 8.5 + b.phase);
      const r = b.r * grow * popScale;
      matrix.position.copy(b.p);
      matrix.quaternion.copy(bubbleFacing);
      matrix.scale.set(r * wobble, r / wobble, r * wobble);
      matrix.updateMatrix();
      bubblesMesh.setMatrixAt(count, matrix.matrix);
      bubblesMesh.setColorAt(count++, col.set(b.color));
    }
    bubblesMesh.count = count;
    if (count) { bubblesMesh.instanceMatrix.needsUpdate = true; bubblesMesh.instanceColor.needsUpdate = true; }

    // 3D 金色闪星粒子更新
    count = 0;
    for (const st of stars) {
      if (st.life <= 0) continue;
      st.life -= dt;
      st.v.multiplyScalar(Math.exp(-dt * 1.9));
      st.v.y -= dt * 0.95;
      st.p.addScaledVector(st.v, dt);
      st.rot += st.spin * dt;
      const u = Math.max(0, st.life) / st.span;
      const twinkle = 0.55 + 0.45 * Math.sin(t * 24 + st.rot);
      const s = st.size * Math.min(1, u * 3.2) * twinkle;
      matrix.position.copy(st.p);
      matrix.rotation.set(st.rot * 0.5, st.rot, st.rot * 0.3);
      matrix.scale.setScalar(s);
      matrix.updateMatrix();
      starsMesh.setMatrixAt(count, matrix.matrix);
      starsMesh.setColorAt(count++, col.set(st.color));
    }
    starsMesh.count = count;
    if (count) { starsMesh.instanceMatrix.needsUpdate = true; starsMesh.instanceColor.needsUpdate = true; }

    // 水面涟漪更新
    count = 0;
    for (const r of rings) {
      r.life += dt;
      if (r.life >= r.span) continue;
      matrix.position.copy(r.p);
      matrix.position.y = -0.049;
      matrix.quaternion.identity();
      const u = r.life / r.span, k = 0.055 + u * 0.42;
      matrix.scale.set(k, 1, k * 0.88);
      matrix.updateMatrix();
      waves.setMatrixAt(count, matrix.matrix);
      waves.setColorAt(count++, col.set('#defff1').multiplyScalar(1 - u * 0.67));
    }
    waves.count = count;
    if (count) { waves.instanceColor.needsUpdate = waves.instanceMatrix.needsUpdate = true; }

    // 场景湿渍更新
    count = 0;
    for (const m of marks) {
      m.age += dt;
      if (m.age > 7) continue;
      matrix.position.copy(m.p).addScaledVector(m.n, 0.005);
      matrix.quaternion.setFromUnitVectors(UP, m.n);
      const k = m.size * Math.min(1, 7 - m.age);
      matrix.scale.set(k, 1, k * 0.79);
      matrix.updateMatrix();
      wet.setMatrixAt(count, matrix.matrix);
      wet.setColorAt(count++, col.set(m.dirty ? mudSplashColor : '#b4c4bc'));
    }
    wet.count = count;
    if (count) { wet.instanceColor.needsUpdate = wet.instanceMatrix.needsUpdate = true; }
  }

  /** 胜利出浴大礼花：满屏彩珠 + 璀璨金星 + 彩虹浮空泡泡 */
  function celebrate(p) {
    sparkle(p, 28, 1.35);
    burstBubbles(p, 26, 1.25);
    for (let i = 0; i < 36; i++) {
      const a = i * GOLDEN;
      drop(
        p,
        new T.Vector3(Math.cos(a) * 1.5, 1.45 + Math.random() * 1.55, Math.sin(a) * 1.5),
        ['#fad487', '#f0aa9a', '#c3ebe0'][i % 3],
        0.022 + Math.random() * 0.024,
        1.1
      );
    }
  }

  return {
    clearFoam(){nextBubble=0;bubbles.length=0;bubblesMesh.count=0;bubbleSkin=null;},
    aimAt,
    frame,
    celebrate,
    sparkle,
    burstBubbles,
    setGuestColors,
    shots,
    primaryHit,
    prepare
  };
}
