// 动物实例组装模块：基于离线烘焙网格构建高质感 3D 动物、五官、专属泥渍/泡沫/扫描着色器与 5 部位分区
import * as T from 'three';
import { MeshBVH, acceleratedRaycast } from 'three-mesh-bvh';
import { loadAnimalMesh } from './mesh-loader.js';

const clamp = T.MathUtils.clamp;
const smooth = T.MathUtils.smoothstep;

/** 4 位客人的元数据、专属泥渍配置与语音音域 */
export const GUESTS = [
  {
    id: 'pig',
    name: '小猪',
    mudName: '温泉红泥',
    mudLight: '#915030',
    mudDark: '#472213',
    mudSplash: '#a6754f',
    mudPuddle: 'rgba(154,100,60,.57)',
    mudRough: 0.56
  },
  {
    id: 'rabbit',
    name: '垂露兔',
    mudName: '草木深泥',
    mudLight: '#7b4528',
    mudDark: '#361b0e',
    mudSplash: '#8f603e',
    mudPuddle: 'rgba(130,82,48,.58)',
    mudRough: 0.55
  },
  {
    id: 'bear',
    name: '栗子熊',
    mudName: '奶白火山泥',
    // 高对比度奶油象牙白火山泥，在深棕栗子熊毛色上异常清晰
    mudLight: '#f7f1e3',
    mudDark: '#c9c1b0',
    mudSplash: '#ece5d5',
    mudPuddle: 'rgba(232,224,206,.62)',
    mudRough: 0.68
  },
  {
    id: 'capybara',
    name: '水豚君',
    mudName: '荷塘淤泥',
    // 高级深青灰墨绿荷塘淤泥，质感自然厚实且与暖焦糖毛色反差强烈
    mudLight: '#495b4c',
    mudDark: '#202c24',
    mudSplash: '#455949',
    mudPuddle: 'rgba(56,74,60,.62)',
    mudRough: 0.46
  }
];

GUESTS.push(
 {id:'dumpling',name:'芝麻团',mudName:'黑糖泥',mudLight:'#a58876',mudDark:'#4d393a',mudSplash:'#8e7567',mudPuddle:'rgba(126,90,77,.52)',mudRough:.66},
 {id:'ginger',name:'姜糖仔',mudName:'黄姜泥',mudLight:'#c99a5b',mudDark:'#865b37',mudSplash:'#bf935f',mudPuddle:'rgba(166,121,67,.55)',mudRough:.62},
 {id:'panda',name:'环尾小熊猫',mudName:'林间松泥',mudLight:'#ad9572',mudDark:'#5e6048',mudSplash:'#8f8767',mudPuddle:'rgba(115,111,76,.54)',mudRough:.63},
 {id:'lamb',name:'奶泡羊',mudName:'草甸湿泥',mudLight:'#b6a079',mudDark:'#726844',mudSplash:'#998c65',mudPuddle:'rgba(128,119,80,.55)',mudRough:.64}
);
export const GUEST_MAP = Object.fromEntries(GUESTS.map(g => [g.id, g]));
export const PART_NAMES = ['脸蛋', '耳朵', '肚肚', '背背', '屁屁'];

function stripe(x) { return 0.5 + 0.5 * Math.sin(x); }

/** 生成自然富有层次的初始泥斑分布（避开眼睛、高光鼻尖与头顶正中少量留白） */
export function dirtAt(x, y, z, seed, species = 'pig') {
  const ax = Math.abs(x), t = seed + ({dumpling:1.9,ginger:3.3,panda:4.1,lamb:5.2}[species] || 0);
  const wave =
    0.40 * Math.sin(x * 5.6 + z * 4.2 + t + 1.6 * Math.sin(y * 4)) +
    0.32 * Math.sin(y * 8.8 - z * 3.5 + x * 1.9 + t * 0.4) +
    0.22 * Math.cos(x * 10.4 - z * 4.8 + y * 2.2) +
    0.12 * Math.sin(z * 16 + y * 9 - x * 4.7);
  let d = 0.52 + wave + 0.11 * stripe(z * 3 + x * 6);

  // 眼睛与鼻口处适度减泥，让可爱的眼神在开局就能露出来
  const eyeX = species === 'rabbit' ? 0.30 : species === 'capybara' ? 0.41 : 0.365;
  const eyeY = species === 'capybara' ? 0.43 : species === 'rabbit' ? 0.33 : 0.29;
  const eyeZStart = species === 'capybara' ? 0.72 : 0.80;
  if (z > eyeZStart) {
    const eyes = Math.exp(-((ax - eyeX) ** 2 / 0.032 + (y - eyeY) ** 2 / 0.026));
    const muzzle = 1 - smooth(Math.hypot(x / 0.44, (y - (species === 'capybara' ? 0.18 : 0.02)) / 0.32), 0.65, 1.55);
    d -= (eyes * 1.18 + muzzle * 1.25) * smooth(z, eyeZStart, eyeZStart + 0.42);
  }
  // 高耳尖轻微减少杂斑，保证美观且容易洗净
  if (y > 0.72 && z > 0.42) d -= 0.24;
  d += 0.075 * Math.sin(x * 23 + 2.2 * Math.sin(y * 13 + z * 9)) + 0.053 * Math.cos(y * 21 - z * 12 + x * 5);
  return clamp((d - 0.12) * 1.48, 0, 1);
}

/** 将网格顶点划分至 5 个语义化部位：0 脸蛋 / 1 耳朵 / 2 肚肚 / 3 背背 / 4 屁屁 */
export function classifyPart(species, x, y, z) {
  // 1. 耳朵（优先判定，各动物耳位精准划分）
  if (species === 'rabbit' && y > 0.76 && Math.abs(x) > 0.12) return 1;
  if (species === 'bear' && y > 0.66 && Math.abs(x) > 0.30 && z > 0.25) return 1;
  if (species === 'capybara' && y > 0.54 && Math.abs(x) > 0.28 && z > 0.05 && z < 0.48) return 1;
  if (['pig','dumpling','ginger','panda'].includes(species) && y > 0.60 && Math.abs(x) > 0.28 && z > 0.16) return 1;

  // 2. 脸蛋（头部前方与吻部）
  if(species==='lamb' && Math.abs(x)>.47 && y>.27 && z>.27)return 1;
  const faceZCut = species === 'capybara' ? 0.56 : species === 'rabbit' ? 0.54 : 0.66;
  if (z > faceZCut && y > -0.26) return 0;

  // 3. 屁屁（后臀与尾巴）
  const rumpZCut = species === 'capybara' ? -0.58 : -0.52;
  if (z < rumpZCut) return 4;

  // 4. 肚肚（下半身、腹部与四肢）
  if (y < -0.24) return 2;

  // 5. 背背（肩背、脑后与身体两侧上方）
  return 3;
}

/** 使用 BVH 射线精确探测光滑网格表面坐标，保证五官与头饰严丝合缝零穿模 */
function probeSurface(bvh, origin, direction) {
  const ray = new T.Ray(origin, direction);
  const hit = bvh.raycastFirst(ray, T.FrontSide, 0, 6);
  return hit ? hit.point : null;
}

/** 根据已解码的网格数据组装完整 3D 动物 */
export function buildAnimal(species, meshData) {
  const cfg = GUEST_MAP[species] || GUEST_MAP.pig;
  const group = new T.Group();
  const g = new T.BufferGeometry();
  const count = meshData.vertexCount;

  g.setAttribute('position', new T.Float32BufferAttribute(meshData.positions.slice(), 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(meshData.normals.slice(), 3));
  g.setAttribute('color', new T.Float32BufferAttribute(meshData.colors.slice(), 3));
  g.setIndex(new T.BufferAttribute(meshData.indices.slice(), 1));
  g.boundsTree = new MeshBVH(g);

  const p = g.attributes.position;
  const n = g.attributes.normal;
  const dirt = new Float32Array(count);
  const wetness = new Float32Array(count);
  const lather = new Float32Array(count);
  const weights = new Float32Array(count);
  const partIds = new Uint8Array(count);

  // 计算每顶点面积权重用于精确计算洁净度百分比与部位进度
  const va = new T.Vector3(), vb = new T.Vector3(), vc = new T.Vector3();
  const ii = g.index.array;
  for (let j = 0; j < ii.length; j += 3) {
    const a = ii[j], b = ii[j + 1], d = ii[j + 2];
    va.fromBufferAttribute(p, a);
    vb.fromBufferAttribute(p, b).sub(va);
    vc.fromBufferAttribute(p, d).sub(va);
    const area = vb.cross(vc).length() / 6;
    weights[a] += area; weights[b] += area; weights[d] += area;
  }

  // 计算 5 部位归属与每个部位的 3D 几何重心（用于部位洗净时爆出金色闪星）
  const partCenters = Array.from({ length: 5 }, () => new T.Vector3());
  const partAreaSum = new Float32Array(5);
  for (let i = 0; i < count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const pid = classifyPart(species, x, y, z);
    partIds[i] = pid;
    const w = weights[i];
    partAreaSum[pid] += w;
    partCenters[pid].x += x * w;
    partCenters[pid].y += y * w;
    partCenters[pid].z += z * w;
  }
  for (let k = 0; k < 5; k++) {
    if (partAreaSum[k] > 0) partCenters[k].divideScalar(partAreaSum[k]);
  }

  g.setAttribute('wetness', new T.BufferAttribute(wetness, 1).setUsage(T.DynamicDrawUsage));
  g.setAttribute('grime', new T.BufferAttribute(dirt, 1).setUsage(T.DynamicDrawUsage));
  g.setAttribute('lather', new T.BufferAttribute(lather, 1).setUsage(T.DynamicDrawUsage));

  // 着色器动态 Uniforms：冲击 Q 弹凹陷、高压深度、摆耳、抖鼻、定制泥色、残泥金光脉冲、洗净微光
  const uniforms = {
    impact: { value: new T.Vector3(9, 9, 9) },
    press: { value: 0 },
    pressDepth: { value: 0.068 },
    pressFalloff: { value: 15.0 },
    earFlex: { value: 0 },
    sniff: { value: 0 },
    mudLight: { value: new T.Color(cfg.mudLight) },
    mudDark: { value: new T.Color(cfg.mudDark) },
    mudRough: { value: cfg.mudRough },
    scanPulse: { value: 0 },
    scanTime: { value: 0 },
    cleanFlash: { value: 0 }
  };

  const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.0 });
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = `
      attribute float wetness;
      attribute float grime;
      attribute float lather;
      varying float damp;
      varying float mud;
      varying float foam;
      varying vec3 basePos;
      varying vec3 localNorm;
      uniform vec3 impact;
      uniform float press;
      uniform float pressDepth;
      uniform float pressFalloff;
      uniform float earFlex;
      uniform float sniff;
    \n` + s.vertexShader;

    s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      mud = grime;
      damp = wetness;
      foam = lather;
      basePos = position;
      localNorm = normal;
      transformed.x += earFlex * smoothstep(.61, 1.55, position.y) * (.7 + .3 * sign(position.x));
      transformed.y += sniff * smoothstep(.96, 1.44, position.z);
      float dist2 = dot(position - impact, position - impact);
      // 立体珠光泡沫层轻微鼓起 + 多频气泡立体凹凸
      float foamBump = (.5 + .5 * sin(position.x * 34. + position.y * 29.) * cos(position.z * 32. - position.x * 24.));
      float foamLift = lather * (.038 + .018 * foamBump);
      // 冲击凹陷 + 外圈 Q 弹波浪隆起（高压水柱下压更深、回弹更弹）
      float dent = -press * pressDepth * exp(-dist2 * pressFalloff);
      float ring = press * (pressDepth * .24) * exp(-pow(sqrt(dist2) - .30, 2.) * 88.);
      transformed += normal * (.025 * grime + foamLift + dent + ring);
    `);

    s.fragmentShader = `
      varying float damp;
      varying float mud;
      varying float foam;
      varying vec3 basePos;
      varying vec3 localNorm;
      uniform vec3 mudLight;
      uniform vec3 mudDark;
      uniform float mudRough;
      uniform float scanPulse;
      uniform float scanTime;
      uniform float cleanFlash;
    \n` + s.fragmentShader;

    s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      // 1. 专属高对比度泥渍渲染（温泉红泥 / 奶白火山泥 / 荷塘淤泥）
      float swirl = sin(basePos.x * 18. + 3. * sin(basePos.z * 8.5) + basePos.y * 9.) * .5 + .5;
      float grain = sin(basePos.x * 116. + basePos.z * 61.) * sin(basePos.y * 93. - basePos.z * 53.);
      float mudEdge = smoothstep(.032, .20, mud + .024 * grain);
      vec3 clay = mix(mudLight, mudDark, clamp(mud * .80 + .20 * swirl, 0., 1.)) * (1. + .035 * grain);
      vec3 wetSkin = diffuseColor.rgb * (1. - .055 * damp);
      diffuseColor.rgb = mix(wetSkin, clay, mudEdge);

      // 2. 立体珠光泡沫层（清晰圆泡细胞明暗纹理 + 粉青金珍珠虹彩光泽）
      if (foam > .01) {
        float cellA = sin(basePos.x * 36. + sin(basePos.y * 30.)) * cos(basePos.z * 34. + basePos.y * 26.);
        float cellB = cos(basePos.x * 74. - basePos.z * 68.) * sin(basePos.y * 66. + basePos.x * 48.);
        float bubbles = smoothstep(-.55, .70, cellA * .62 + cellB * .38);
        float pearlPhase = basePos.x * 6.5 + basePos.y * 7.8 + basePos.z * 5.8;
        vec3 pearlTint = vec3(.98, .98, 1.0) + .12 * vec3(
          sin(pearlPhase),
          sin(pearlPhase + 2.094),
          sin(pearlPhase + 4.188)
        );
        // 泡缝间淡青灰柔和暗影，让每颗小气泡立体鼓感立现
        vec3 foamShadow = vec3(.72, .86, .91);
        vec3 foamColor = mix(foamShadow, pearlTint, .38 + .62 * bubbles);
        float foamMask = smoothstep(.04, .32, foam + .07 * cellA);
        diffuseColor.rgb = mix(diffuseColor.rgb, foamColor, foamMask * .93);
      }

      // 3. 部位洗净/收尾温润闪光
      diffuseColor.rgb += vec3(.22, .18, .08) * cleanFlash;
    `);

    s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      // PowerWash 风格“找残泥”全模型金光脉冲高亮：所有残泥瞬间金光闪烁无所遁形
      if (scanPulse > .005) {
        float sweep = exp(-pow((basePos.y - (-1.05 + fract(scanTime * .95) * 2.85)) * 4.2, 2.));
        float dirtMask = smoothstep(.025, .14, mud);
        float blink = .62 + .38 * sin(scanTime * 13.5);
        vec3 goldGlow = vec3(1.18, .78, .12) * dirtMask * scanPulse * (.85 + .65 * blink);
        vec3 scanBand = vec3(.95, .86, .42) * sweep * scanPulse * (.22 + .55 * dirtMask);
        totalEmissiveRadiance += goldGlow + scanBand;
      }
      // 泡沫珠光微弱自发光提亮，确保在暗面也奶白蓬松
      if (foam > .05) {
        totalEmissiveRadiance += vec3(.07, .09, .10) * smoothstep(.05, .6, foam);
      }
    `);

    s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      float baseRough = mix(mix(.47, .22, damp), mudRough, smoothstep(.05, .58, mud));
      roughnessFactor = mix(baseRough, .16, smoothstep(.08, .5, foam));
    `);
  };

  const skin = new T.Mesh(g, mat);
  skin.raycast = acceleratedRaycast;
  // 静态浴场只烘焙一次阴影图，动物使用实时形变接触软阴影，关闭每帧昂贵阴影图重绘
  skin.castShadow = false;
  skin.receiveShadow = true;
  group.add(skin);

  // 辅助探测函数：从前方/上方往网格打射线获取精准贴合坐标
  const faceZ = (x, y) => {
    const pt = probeSurface(g.boundsTree, new T.Vector3(x, y, 2.2), new T.Vector3(0, 0, -1));
    return pt ? pt.z : 1.0;
  };
  const crownY = (x, z) => {
    const pt = probeSurface(g.boundsTree, new T.Vector3(x, 2.6, z), new T.Vector3(0, -1, 0));
    return pt ? pt.y : 0.78;
  };

  // 雕塑精致五官（严格贴合 Taubin 光滑后的真实表面）
  const dark = new T.MeshStandardMaterial({ color: 0x35211e, roughness: 0.20 });
  const milk = new T.MeshBasicMaterial({ color: 0xfffaf0 });
  const rose = new T.MeshStandardMaterial({ color: 0xc27674, roughness: 0.58 });
  const softBrown = new T.MeshStandardMaterial({ color: 0x5c3e32, roughness: 0.45 });
  const sphere = new T.SphereGeometry(1, 20, 16);
  const eyes = [];

  function bead(parent, m, x, y, z, a, b, c) {
    const ob = new T.Mesh(sphere, m);
    ob.position.set(x, y, z);
    ob.scale.set(a, b, c);
    parent.add(ob);
    return ob;
  }
  function line(points, w, material, zBias = 0.011) {
    const path = new T.CatmullRomCurve3(points.map(([x, y]) => new T.Vector3(x, y, faceZ(x, y) + zBias)));
    const mesh = new T.Mesh(new T.TubeGeometry(path, 14, w, 7, false), material);
    group.add(mesh);
    return mesh;
  }

  if (species === 'rabbit') {
    // 垂露兔全新甜美盲盒五官：大圆亮眼双高光 + 温柔上挑软萌眉 + 小巧粉鼻 + 精致 ω 甜笑唇
    const noseMat = new T.MeshStandardMaterial({ color: '#e2888d', roughness: 0.34 });
    const mouthMat = new T.MeshStandardMaterial({ color: '#a86a6c', roughness: 0.42 });
    for (const side of [-1, 1]) {
      const ex = side * 0.295, ey = 0.315, ez = faceZ(ex, ey);
      const eye = new T.Group();
      eye.position.set(ex, ey, ez + 0.012);
      eye.rotation.y = side * 0.44;
      group.add(eye);
      eyes.push(eye);
      bead(eye, dark, 0, 0, 0, 0.079, 0.096, 0.045);
      // 灵动大小双高光星星眼
      bead(eye, milk, -0.020, 0.032, 0.039, 0.022, 0.023, 0.010);
      bead(eye, milk, 0.021, -0.024, 0.038, 0.011, 0.011, 0.008);
      // 柔和温顺的小月牙眉（高一点、圆润上拱，彻底告别凶眉）
      line([[side * 0.24, 0.455], [side * 0.295, 0.482], [side * 0.345, 0.468]], 0.011, mouthMat, 0.010);
      // 甜美小雀点
      for (const [dx, dy] of [[0.43, 0.14], [0.475, 0.155], [0.455, 0.11]]) {
        bead(group, rose, side * dx, dy, faceZ(side * dx, dy) + 0.006, 0.010, 0.009, 0.008);
      }
    }
    // 小巧娇嫩粉圆三角鼻
    const nz = faceZ(0, 0.175);
    const nose = bead(group, noseMat, 0, 0.175, nz + 0.014, 0.068, 0.048, 0.038);
    nose.rotation.x = 0.18;
    // 精致 ω 兔唇微笑
    line([[0, 0.145], [0, 0.095], [0, 0.062]], 0.010, mouthMat, 0.011);
    for (const side of [-1, 1]) {
      line([[0, 0.062], [side * 0.056, 0.040], [side * 0.118, 0.068]], 0.010, mouthMat, 0.011);
    }
  } else if (species === 'capybara') {
    // 水豚君标志性“情绪稳定”淡定半眯眼 + 经典方吻浅 Y 微笑
    const lidMat = new T.MeshStandardMaterial({ color: '#61412d', roughness: 0.46 });
    const mouthMat = new T.MeshStandardMaterial({ color: '#4c3021', roughness: 0.42 });
    for (const side of [-1, 1]) {
      const ex = side * 0.392, ey = 0.422, ez = faceZ(ex, ey);
      const eye = new T.Group();
      eye.position.set(ex, ey, ez + 0.004);
      eye.rotation.y = side * 0.56;
      group.add(eye);
      eyes.push(eye);
      // 经典扁圆半眯黑豆眼 + 微垂淡定上眼皮
      bead(eye, dark, 0, -0.006, 0, 0.070, 0.048, 0.036);
      bead(eye, milk, -0.015, 0.010, 0.032, 0.015, 0.013, 0.008);
      const lid = bead(eye, lidMat, 0, 0.032, 0.008, 0.078, 0.021, 0.034);
      lid.rotation.z = -side * 0.08;
    }
    // 水豚长方吻经典人中竖线 + 温柔微笑唇
    line([[0, 0.20], [0, 0.11], [0, 0.03]], 0.011, mouthMat, 0.011);
    for (const side of [-1, 1]) {
      line([[0, 0.03], [side * 0.078, 0.006], [side * 0.155, 0.042]], 0.011, mouthMat, 0.011);
    }
  } else {
    // 小猪与栗子熊：保留经典可爱五官并微调贴合光滑曲面
    const bear = ['bear','panda','lamb'].includes(species);
    for (const side of [-1, 1]) {
      const ex = side * (species==='lamb'?.275:species==='ginger'?.30:.365), ey = bear ? 0.349 : 0.287, ez = faceZ(ex, ey);
      const eye = new T.Group();
      eye.position.set(ex, ey, ez + 0.012);
      eye.rotation.y = side * 0.49;
      group.add(eye);
      eyes.push(eye);
      bead(eye, dark, 0, 0, 0, 0.074, 0.094, 0.043);
      bead(eye, milk, -0.017, 0.032, 0.037, 0.019, 0.021, 0.009);
      line([[side * 0.32, bear ? 0.475 : 0.45], [side * 0.37, bear ? 0.494 : 0.468], [side * 0.414, bear ? 0.478 : 0.452]], 0.015, bear ? softBrown : rose);
      for (const [dx, dy] of [[0.46, 0.079], [0.517, 0.088], [0.49, 0.045]]) {
        bead(group, rose, side * dx, dy, faceZ(side * dx, dy) + 0.006, 0.012, 0.01, 0.01);
      }
    }
    if (bear) {
      const noseMat = new T.MeshStandardMaterial({ color: '#49312a', roughness: 0.34 });
      const nz = faceZ(0, 0.175);
      bead(group, noseMat, 0, 0.17, nz + 0.014, 0.149, 0.096, 0.067);
      line([[0, 0.128], [0, 0.069], [0, 0.012]], 0.012, noseMat);
      for (const side of [-1, 1]) line([[0, 0.012], [side * 0.072, -0.012], [side * 0.138, 0.013]], 0.012, noseMat);
    } else {
      line([[-0.138, -0.179], [-0.069, -0.209], [0.01, -0.219], [0.083, -0.204], [0.142, -0.174]], 0.017, rose);
    }
  }

  // 测量精确头顶表面高度，供胜利头饰零穿模精准贴合
  const crownZ = species === 'pig' ? 0.62 : species === 'rabbit' ? 0.50 : species === 'bear' ? 0.58 : 0.52;
  const topSurfaceY = crownY(0, crownZ);

  return {
    group,
    g,
    p,
    n,
    skin,
    dirt,
    wetness,
    lather,
    weights,
    partIds,
    partCenters,
    hit: uniforms.impact,
    force: uniforms.press,
    pressDepth: uniforms.pressDepth,
    pressFalloff: uniforms.pressFalloff,
    earFlex: uniforms.earFlex,
    sniff: uniforms.sniff,
    scanPulse: uniforms.scanPulse,
    scanTime: uniforms.scanTime,
    cleanFlash: uniforms.cleanFlash,
    eyes,
    species,
    config: cfg,
    crownZ,
    topSurfaceY
  };
}

/** 异步加载离线烘焙网格并组装动物实例 */
export async function makePig(species = 'pig', basePath = 'meshes') {
  const data = await loadAnimalMesh(species, basePath);
  return buildAnimal(species, data);
}
