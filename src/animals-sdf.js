// 离线构建期专用：四位浴场客人的 SDF 几何定义、配色着色、Marching Tetrahedra 提取与 Taubin 光滑
// 注意：本模块仅供 scripts/bake-meshes.mjs 使用，不会打包进运行时 game.js
import * as T from 'three';

const clamp = T.MathUtils.clamp;
const smooth = T.MathUtils.smoothstep;

/** 椭球近似距离场 */
const oval = (x, y, z, a, b, c) => (Math.hypot(x / a, y / b, z / c) - 1) * Math.min(a, b, c);

/** 超椭球近似距离场，用于雕塑圆润方正的鼻吻与水豚头部 */
const superOval = (x, y, z, a, b, c, p = 2.6) =>
  (Math.pow(
    Math.pow(Math.abs(x / a), p) +
    Math.pow(Math.abs(y / b), p) +
    Math.pow(Math.abs(z / c), p),
    1 / p
  ) - 1) * Math.min(a, b, c);

/** 平滑并集（Polynomial Smooth Min） */
function join(a, b, k) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

/** 小猪耳朵局部 SDF */
function pigEar(x, y, z) {
  const h = y - 0.76;
  const u = x - 0.50 - h * 0.55;
  const v = z - 0.60 + h * 0.24 + Math.max(0, h) * 0.38;
  const taper = clamp(1 - h * 1.65, 0.43, 1.25);
  return oval(u, h, v, 0.231 * taper, 0.346, 0.133 * taper);
}

// 预计算小猪卷尾控制点
const pigCurls = [];
for (let i = 0; i <= 28; i++) {
  const t = i / 28;
  const a = t * Math.PI * 2.25;
  const r = 0.165 * (1 - 0.48 * t);
  pigCurls.push(new T.Vector3(
    0.16 + r * Math.sin(a),
    0.035 + 0.29 * t + r * (1 - Math.cos(a)),
    -1.12 - 0.35 * Math.sin(t * Math.PI * 0.58)
  ));
}

/** 小猪 SDF（全空间连续，无硬截断断层） */
export function pigField(x, y, z) {
  const ax = Math.abs(x);
  let d = join(
    oval(x, y + 0.005, z + 0.17, 0.84, 0.765, 1.025),
    oval(x, y - 0.105, z - 0.655, 0.747, 0.66, 0.672),
    0.25
  );
  // 四条小短腿（全空间评估，消除接缝）
  for (const zz of [-0.66, 0.56]) {
    const h = clamp((-y - 0.39) / 0.54, 0, 1);
    let foot = oval(ax - (0.454 + 0.025 * h), y + 0.61, z - zz, 0.223 - 0.010 * h, 0.35, 0.236);
    foot = Math.max(foot, -0.922 - y);
    d = join(d, foot, 0.16);
  }
  // 招风猪耳
  d = join(d, pigEar(ax, y, z), 0.105);
  // 标志性圆猪鼻与双鼻孔
  const muzzle = (Math.pow(
    Math.pow(Math.hypot(x / 0.359, (y - 0.007) / 0.225), 2.65) +
    Math.pow(Math.abs((z - 1.323) / 0.215), 2.65),
    1 / 2.65
  ) - 1) * 0.213;
  d = join(d, muzzle, 0.048);
  d = -join(-d, oval(ax - 0.135, y - 0.048, z - 1.537, 0.071, 0.085, 0.098), 0.029);
  // 卷卷小猪尾（仅在极宽松包围盒内遍历胶囊链以提速）
  if (z < -0.70 && x > -0.35 && x < 0.75 && y > -0.45 && y < 0.85) {
    for (let i = 1; i < pigCurls.length; i++) {
      const a = pigCurls[i - 1], b = pigCurls[i];
      const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
      const t = clamp(((x - a.x) * dx + (y - a.y) * dy + (z - a.z) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1);
      const r = 0.074 - 0.041 * (i - 1 + t) / 28;
      d = join(d, Math.hypot(x - a.x - t * dx, y - a.y - t * dy, z - a.z - t * dz) - r, 0.014);
    }
  }
  return d;
}

/** 垂露兔 SDF（盲盒手办级彻底重做：软糯梨形团子体态 + 嘟嘟圆脸颊 + 乖巧小短爪 + 丰盈微弯长耳与耳窝，彻底消除断层并留出两耳正中柚子樱花位） */
export function rabbitField(x, y, z) {
  const ax = Math.abs(x);
  // 1. 软糯梨形大身躯（圆滚低重心糯米团子感）
  let d = oval(x, y + 0.16, z + 0.22, 0.72, 0.61, 0.85);
  // 2. 丰满圆屁股与顺滑后股曲线（全空间融合，绝无水平断层）
  const rear = oval(ax - 0.36, y + 0.34, z + 0.43, 0.36, 0.39, 0.44);
  d = join(d, Math.max(rear, -0.82 - y), 0.18);
  // 3. 萌萌探出的圆润后脚掌
  const hindFoot = oval(ax - 0.37, y + 0.68, z + 0.13, 0.175, 0.125, 0.28);
  d = join(d, Math.max(hindFoot, -0.82 - y), 0.10);
  // 4. 毛茸茸圆胸口与乖巧内收的软萌短前爪（告别生硬长柱子前腿）
  const chest = oval(x, y + 0.16, z - 0.45, 0.49, 0.42, 0.44);
  d = join(d, chest, 0.17);
  const forePaw = oval(ax - 0.235, y + 0.57, z - 0.52, 0.155, 0.23, 0.195);
  d = join(d, Math.max(forePaw, -0.82 - y), 0.11);
  // 5. 幼态圆润大脑袋 + 软嘟嘟双脸颊 + 精致小嘴团
  const head = oval(x, y - 0.25, z - 0.49, 0.63, 0.56, 0.57);
  d = join(d, head, 0.19);
  const cheek = oval(ax - 0.33, y - 0.09, z - 0.73, 0.30, 0.245, 0.27);
  d = join(d, cheek, 0.16);
  const muzzle = oval(ax - 0.095, y - 0.095, z - 1.00, 0.145, 0.112, 0.122);
  d = join(d, muzzle, 0.06);
  // 6. 丰盈微弯丝滑长兔耳（圆润饱满立体耳瓣，厚度充裕彻底零波浪锯齿，两耳正中留出充裕小柚子+樱花空间）
  const isRight = x >= 0;
  const h = y - 0.72;
  const s = clamp(h / 0.88, 0, 1);
  const outX = 0.28 + (isRight ? 0.19 : 0.27) * s + (isRight ? 0.04 : 0.08) * s * s;
  const backZ = 0.44 - 0.12 * s - 0.11 * s * s;
  const widthR = 0.128 + 0.048 * Math.sin(s * Math.PI) * (1 - 0.10 * s);
  const thickR = 0.114 + 0.022 * Math.sin(s * Math.PI);
  const ear = oval(ax - outX, h - 0.44, z - backZ, widthR, 0.48, thickR);
  d = join(d, ear, 0.105);
  // 7. 蓬松大圆球棉花兔尾
  const tail = oval(x, y + 0.02, z + 1.06, 0.255, 0.255, 0.235);
  d = join(d, tail, 0.075);
  return d;
}

/** 栗子熊 SDF（移除所有硬截断边界，消除耳根裂口与接缝） */
export function bearField(x, y, z) {
  const ax = Math.abs(x);
  let d = join(
    oval(x, y + 0.09, z + 0.20, 0.82, 0.74, 0.94),
    oval(x, y - 0.215, z - 0.59, 0.69, 0.66, 0.63),
    0.19
  );
  // 憨厚熊掌四肢
  const rear = oval(ax - 0.43, y + 0.53, z + 0.49, 0.25, 0.40, 0.28);
  const fore = oval(ax - 0.42, y + 0.55, z - 0.49, 0.245, 0.36, 0.29);
  d = join(join(d, Math.max(rear, -0.90 - y), 0.13), Math.max(fore, -0.90 - y), 0.12);
  // 圆滚滚小熊耳
  d = join(d, oval(ax - 0.53, y - 0.76, z - 0.52, 0.235, 0.245, 0.15), 0.09);
  // 饱满熊吻
  d = join(d, oval(x, y - 0.069, z - 1.115, 0.348, 0.21, 0.235), 0.085);
  // 小圆尾
  d = join(d, oval(x, y - 0.06, z + 1.105, 0.135, 0.14, 0.13), 0.065);
  return d;
}

/** 水豚君（卡皮巴拉）SDF：圆筒厚实身材 + 平顶方圆大脑袋 + 厚重长吻 + 靠后小圆耳 + 无尾圆臀 */
export function capybaraField(x, y, z) {
  const ax = Math.abs(x);
  // 圆厚梨形敦实躯干（后臀饱满圆润，整体稳重松弛）
  let d = oval(x, y + 0.11, z + 0.27, 0.81, 0.69, 0.98);
  // 平顶方圆大脑袋（超椭球塑造水豚标志性平头顶，天然适合顶双层叠叠小橘子）
  const head = superOval(x, y - 0.26, z - 0.50, 0.58, 0.47, 0.59, 2.45);
  d = join(d, head, 0.23);
  // 经典呆萌大厚方吻（向前微斜平伸）
  const snout = superOval(x, y - 0.175 + (z - 1.0) * 0.08, z - 1.02, 0.40, 0.315, 0.44, 2.75);
  d = join(d, snout, 0.16);
  // 微微鼓起的上唇颊囊，增添佛系治愈微笑感
  const cheeks = oval(ax - 0.20, y - 0.05, z - 1.24, 0.20, 0.15, 0.18);
  d = join(d, cheeks, 0.08);
  // 精致柔和的小鼻孔微凹
  d = -join(-d, oval(ax - 0.135, y - 0.30, z - 1.445, 0.052, 0.036, 0.055), 0.022);
  // 靠后上方贴生的小圆耳（比熊耳更小更靠后，绝不干扰头顶双层橘子）
  const ear = oval(ax - 0.44, y - 0.64, z - 0.24, 0.14, 0.165, 0.105);
  d = join(d, ear, 0.075);
  // 短粗敦实的四肢（平底稳立温泉石台）
  const rear = oval(ax - 0.46, y + 0.55, z + 0.58, 0.27, 0.36, 0.31);
  const fore = oval(ax - 0.42, y + 0.56, z - 0.45, 0.23, 0.35, 0.26);
  d = join(join(d, Math.max(rear, -0.89 - y), 0.13), Math.max(fore, -0.89 - y), 0.12);
  return d;
}

// Each piglet has its own baked head, snout proportions, ears and silhouette.
function dumplingField(x,y,z) {
  const ear=smooth(y,.49,.86)*smooth(z,.15,.55);
  return pigField(x/(1.09+.12*ear),(y+.03)/(.87-.22*ear),z/(z>0?.94:.91));
}
function gingerField(x,y,z) {
  const crown=smooth(y,.47,.88);
  return pigField(x/(.85-.09*crown),y/(.92+.15*crown),z/.86);
}
function pandaField(x,y,z) {
  const a=Math.abs(x);
  let d=join(oval(x,y+.07,z+.23,.68,.62,.83),oval(x,y-.24,z-.49,.66,.54,.56),.18);
  d=join(d,oval(x,y-.10,z-.96,.32,.20,.25),.11);
  const h=y-.73,taper=clamp(1-h*1.6,.55,1.24);
  d=join(d,oval(a-.45-.27*h,h,z-.46,.206*taper,.274,.13*taper),.1);
  for(const zz of [-.54,.45])d=join(d,oval(a-.39,y+.55,z-zz,.205,.285,.222),.11);
  for(let i=0;i<9;i++){const t=i/8;d=join(d,oval(x-.58*t,y-.02-.34*t*t,z+.84+.52*t,.23-.09*t,.23-.08*t,.25-.12*t),.08)}
  return d;
}
function lambField(x,y,z) {
  const a=Math.abs(x);
  let d=join(oval(x,y+.02,z+.24,.72,.68,.89),oval(x,y-.18,z-.56,.50,.48,.55),.16);
  d=join(d,oval(x,y-.03,z-1.02,.32,.23,.25),.11);
  d=join(d,oval(a-.60,y-.49+(a-.46)*.56,z-.55,.34,.139,.153),.09);
  for(const zz of [-.53,.42])d=join(d,oval(a-.39,y+.57,z-zz,.155,.33,.17),.10);
  d=join(d,oval(x,y+.01,z+1.14,.20,.21,.22),.08);
  for(const [cx,cy,cz,sz] of [[0,.64,.48,.255],[.22,.60,.42,.215],[.25,.61,.13,.22],[.40,.44,-.28,.28],[.23,.52,-.63,.24]])d=join(d,oval(a-cx,y-cy,z-cz,sz,sz*.82,sz),.07);
  return d;
}
export const SPECIES_FIELDS = {
  dumpling:dumplingField, ginger:gingerField, panda:pandaField, lamb:lambField,
  pig: pigField,
  rabbit: rabbitField,
  bear: bearField,
  capybara: capybaraField
};

/** 离线计算每位动物的线性空间顶点色彩（RGB 0..1） */
export function shadeVertex(species, x, y, z, outColor) {
  const ax = Math.abs(x);
  if (['dumpling','ginger','panda','lamb'].includes(species)) {
    const mix=(hex,weight)=>outColor.lerp(new T.Color(hex),clamp(weight,0,1));
    if(species==='dumpling'||species==='ginger'){
      const black=species==='dumpling';outColor.set(black?'#fff0d7':'#eab17f');
      const spots=black?Math.sin(z*4+x*3+y*1.4)+.33*Math.cos(y*5-x*3):Math.sin((x+.18*Math.sin(z*3))*15);
      mix(black?'#55434c':'#8d5f43',black?smooth(spots,.34,.49):smooth(spots,.16,.74)*smooth(y,.12,.56)*(1-smooth(z,.08,.74)));
      mix('#ee9c9c',smooth(z,black?1.17:1.08,black?1.28:1.17));mix('#ad7264',1-smooth(y,-.82,-.66));
    }else if(species==='panda'){
      outColor.set('#c46a39');mix('#523d3e',1-smooth(y,-.48,-.05));
      mix('#f8e2c4',smooth(z,.62,.93)*(1-smooth(Math.abs(y-.12),.17,.30)));
      mix('#ffead3',Math.exp(-((ax-.34)**2/.017+(y-.46)**2/.012))*smooth(z,.58,.86));
      mix('#613c38',smooth(-z,.90,1.08)*smooth(Math.cos((z+.2*x)*26),-.10,.40)*.8);
      mix('#ffe7c8',smooth(y,.81,.97));
    }else{
      outColor.set('#f6e4cd');mix('#947464',smooth(z,.62,.91)*(1-smooth(y,.48,.62)));
      mix('#a48477',smooth(ax,.57,.76)*smooth(z,.24,.49)*smooth(y,.12,.32));
      mix('#6e554e',1-smooth(y,-.85,-.68));
      mix('#fff7da',.13*(1+Math.cos(x*19)*Math.sin(y*18+z*13)));
    }
    return;
  }
  if (species === 'pig') {
    const colors = ['#ffb7a9', '#f39291', '#ef8986', '#803f41', '#c58275'].map(c => new T.Color(c));
    outColor.copy(colors[0]);
    const cheek = Math.exp(-((ax - 0.48) ** 2 / 0.025 + (y - 0.035) ** 2 / 0.016 + (z - 1.105) ** 2 / 0.10));
    outColor.lerp(colors[1], Math.min(1, cheek * 1.3));
    if (z > 1.24) outColor.lerp(colors[2], smooth(z, 1.26, 1.405));
    if (z > 1.39 && Math.hypot((ax - 0.135) / 0.066, (y - 0.048) / 0.088) < 1) {
      outColor.lerp(colors[3], clamp((1.542 - z) * 21, 0, 0.99));
    }
    const h = y - 0.76, u = ax - 0.50 - h * 0.55, v = z - 0.60 + h * 0.24 + Math.max(0, h) * 0.38;
    if (y > 0.63 && v > 0) outColor.lerp(colors[1], clamp(1 - (u / 0.167) ** 2 - ((h - 0.06) / 0.251) ** 2, 0, 1) * smooth(v, 0.035, 0.09));
    outColor.lerp(colors[4], (1 - smooth(y, -0.929, -0.857)) * 0.65);
    return;
  }
  if (species === 'rabbit') {
    const colors = ['#fff5e4', '#f3a7a4', '#fff0db', '#d9888a', '#e4c7ad'].map(c => new T.Color(c));
    outColor.copy(colors[0]);
    // 软萌甜桃苹果肌腮红
    const cheek = Math.exp(-((ax - 0.44) ** 2 / 0.032 + (y - 0.13) ** 2 / 0.020 + (z - 0.86) ** 2 / 0.09));
    outColor.lerp(colors[1], Math.min(0.85, cheek * 1.15));
    // 顺着微弯兔耳的柔粉内耳窝渐变
    const isRight = x >= 0;
    const h = y - 0.72;
    if (h > 0.06) {
      const s = clamp(h / 0.88, 0, 1);
      const outX = 0.28 + (isRight ? 0.19 : 0.27) * s + (isRight ? 0.04 : 0.08) * s * s;
      const backZ = 0.44 - 0.12 * s - 0.11 * s * s;
      const dx = (ax - outX) / 0.105;
      const dy = (h - 0.45) / 0.33;
      const frontMask = smooth(z - backZ, 0.025, 0.085);
      const inner = (1 - smooth(dx * dx + dy * dy, 0.30, 1.0)) * frontMask;
      outColor.lerp(colors[1], clamp(inner * 0.90, 0, 0.90));
    }
    // 脚底淡淡奶杏暖影
    outColor.lerp(colors[4], (1 - smooth(y, -0.84, -0.74)) * 0.55);
    return;
  }
  if (species === 'bear') {
    const colors = ['#bd8357', '#bd805d', '#efcea0', '#633d31', '#98704e'].map(c => new T.Color(c));
    outColor.copy(colors[0]);
    const cheek = Math.exp(-((ax - 0.48) ** 2 / 0.025 + (y - 0.035) ** 2 / 0.016 + (z - 1.105) ** 2 / 0.10));
    outColor.lerp(colors[1], Math.min(1, cheek * 1.3));
    if (z > 0.99) outColor.lerp(colors[2], 1 - smooth(Math.hypot(x / 0.41, (y - 0.07) / 0.255), 0.76, 1.02));
    if (y > 0.66 && z > 0.57) {
      outColor.lerp(colors[3], 0.60 * (1 - smooth(((ax - 0.54) / 0.144) ** 2 + ((y - 0.80) / 0.16) ** 2, 0.54, 1)));
    }
    outColor.lerp(colors[4], (1 - smooth(y, -0.929, -0.857)) * 0.65);
    return;
  }
  // 水豚君（卡皮巴拉）：暖焦糖焙茶棕主体 + 深焙茶大鼻吻 + 浅暖肚腹 + 淡淡温润腮红
  const bodyCol = new T.Color('#be8f63');
  const blushCol = new T.Color('#df9784');
  const snoutDark = new T.Color('#754f37');
  const earDark = new T.Color('#6a4731');
  const bellyCol = new T.Color('#d9b68e');
  const pawCol = new T.Color('#7a553d');
  outColor.copy(bodyCol);
  // 柔和浅暖肚皮与下颌
  const bellyMask = (1 - smooth(y, -0.58, -0.05)) * (1 - smooth(ax, 0.35, 0.78)) * smooth(z, -0.75, 0.75);
  outColor.lerp(bellyCol, bellyMask * 0.45);
  // 标志性深焙茶色宽吻前端与鼻梁晕染
  const snoutMask = smooth(z, 0.92, 1.36) * (1 - smooth(Math.hypot(x / 0.46, (y - 0.19) / 0.38), 0.65, 1.25));
  outColor.lerp(snoutDark, clamp(snoutMask * 0.82, 0, 0.86));
  // 鼻孔深暗处
  if (z > 1.32 && Math.hypot((ax - 0.135) / 0.065, (y - 0.30) / 0.05) < 1.1) {
    outColor.lerp(new T.Color('#472c1e'), 0.85);
  }
  // 靠后小圆耳深色耳缘
  const earMask = smooth(y, 0.54, 0.72) * (1 - smooth(Math.hypot((ax - 0.45) / 0.20, (z - 0.24) / 0.18), 0.55, 1.15));
  outColor.lerp(earDark, clamp(earMask * 0.72, 0, 0.75));
  // 暖桃色呆萌淡腮红
  const cheek = Math.exp(-((ax - 0.46) ** 2 / 0.028 + (y - 0.22) ** 2 / 0.018 + (z - 0.92) ** 2 / 0.08));
  outColor.lerp(blushCol, Math.min(0.68, cheek * 0.75));
  // 脚底深棕
  outColor.lerp(pawCol, (1 - smooth(y, -0.92, -0.80)) * 0.62);
}

/**
 * 离线等值面提取（Marching Tetrahedra）+ 无收缩 Taubin 光滑 + 面积加权平滑法线
 * 通过各物种微调体素步长，把三角面数稳定控制在 ~2.5w - 3.0w 面（兼顾精度与移动端性能）
 */
export function extractSmoothedMesh(species) {
  const field = SPECIES_FIELDS[species];
  if (!field) throw new Error(`Unknown species: ${species}`);

  // 针对不同物种微调步长，保证所有动物精准落在 ~25,000 - 30,000 三角面区间
  const gridCfg = {
    pig:      { step: 0.068, ox: -1.04, oy: -1.10, oz: -1.68, nx: 32, ny: 36, nz: 50 },
    rabbit:   { step: 0.062, ox: -1.00, oy: -1.06, oz: -1.48, nx: 34, ny: 47, nz: 47 },
    bear:     { step: 0.065, ox: -1.04, oy: -1.06, oz: -1.42, nx: 34, ny: 38, nz: 45 },
    capybara: { step: 0.066, ox: -1.02, oy: -1.06, oz: -1.46, nx: 33, ny: 36, nz: 48 }
  }[species] || {step:.067,ox:-1.18,oy:-1.07,oz:-1.66,nx:37,ny:38,nz:51};

  const { step, ox, oy, oz, nx, ny, nz } = gridCfg;
  const plane = nx * ny;
  const values = new Float32Array(nx * ny * nz);
  const xyz = i => [
    ox + (i % nx) * step,
    oy + (Math.floor(i / nx) % ny) * step,
    oz + Math.floor(i / plane) * step
  ];
  for (let i = 0; i < values.length; i++) {
    const [x, y, z] = xyz(i);
    values[i] = field(x, y, z);
  }

  const pos = [];
  const refined = [];
  const idx = [];
  const edges = new Map();

  function cut(a, b) {
    if (a > b) [a, b] = [b, a];
    const key = a * values.length + b;
    if (edges.has(key)) return edges.get(key);
    const pa = xyz(a), pb = xyz(b);
    const t = values[a] / (values[a] - values[b]);
    const lx = pa[0] + (pb[0] - pa[0]) * t;
    const ly = pa[1] + (pb[1] - pa[1]) * t;
    const lz = pa[2] + (pb[2] - pa[2]) * t;

    // 8 轮二分法把交点精准锁定在零等值面
    let lo = 0, hi = 1;
    const aInside = values[a] < 0;
    for (let j = 0; j < 8; j++) {
      const m = (lo + hi) * 0.5;
      const side = field(
        pa[0] + (pb[0] - pa[0]) * m,
        pa[1] + (pb[1] - pa[1]) * m,
        pa[2] + (pb[2] - pa[2]) * m
      ) < 0;
      if (side === aInside) lo = m;
      else hi = m;
    }
    const rm = (lo + hi) * 0.5;
    const id = pos.length / 3;
    pos.push(lx, ly, lz);
    refined.push(
      pa[0] + (pb[0] - pa[0]) * rm,
      pa[1] + (pb[1] - pa[1]) * rm,
      pa[2] + (pb[2] - pa[2]) * rm
    );
    edges.set(key, id);
    return id;
  }

  const grad = [0, 0, 0];
  function tri(a, b, c) {
    const i = a * 3, j = b * 3, k = c * 3;
    const ax = pos[j] - pos[i], ay = pos[j + 1] - pos[i + 1], az = pos[j + 2] - pos[i + 2];
    const bx = pos[k] - pos[i], by = pos[k + 1] - pos[i + 1], bz = pos[k + 2] - pos[i + 2];
    if ((ay * bz - az * by) * grad[0] + (az * bx - ax * bz) * grad[1] + (ax * by - ay * bx) * grad[2] > 0) {
      idx.push(a, b, c);
    } else {
      idx.push(a, c, b);
    }
  }

  const cells = [[0, 1, 3, 7], [0, 2, 3, 7], [0, 2, 6, 7], [0, 4, 6, 7], [0, 4, 5, 7], [0, 1, 5, 7]];
  for (let z = 0; z < nz - 1; z++) {
    for (let y = 0; y < ny - 1; y++) {
      for (let x = 0; x < nx - 1; x++) {
        const i = x + y * nx + z * plane;
        const corners = [i, i + 1, i + nx, i + nx + 1, i + plane, i + plane + 1, i + plane + nx, i + plane + nx + 1];
        let allPos = true, allNeg = true;
        for (let c = 0; c < 8; c++) {
          if (values[corners[c]] < 0) allPos = false;
          else allNeg = false;
        }
        if (allPos || allNeg) continue;
        for (const tet of cells) {
          for (let j = 0; j < 3; j++) {
            const axis = tet[j + 1] - tet[j];
            grad[axis === 1 ? 0 : axis === 2 ? 1 : 2] = values[corners[tet[j + 1]]] - values[corners[tet[j]]];
          }
          const inside = [], out = [];
          for (const k of tet) {
            const id = corners[k];
            (values[id] < 0 ? inside : out).push(id);
          }
          if (inside.length === 1 || out.length === 1) {
            let inn = inside, o = out;
            if (o.length === 1) [inn, o] = [o, inn];
            tri(cut(inn[0], o[0]), cut(inn[0], o[1]), cut(inn[0], o[2]));
          } else if (inside.length === 2) {
            const a = cut(inside[0], out[0]);
            const b = cut(inside[0], out[1]);
            const c = cut(inside[1], out[0]);
            const d = cut(inside[1], out[1]);
            tri(a, b, c);
            tri(b, d, c);
          }
        }
      }
    }
  }

  const vCount = refined.length / 3;
  const positions = new Float32Array(refined);

  // 构建邻接表用于 Taubin 无收缩光滑
  const adj = Array.from({ length: vCount }, () => new Set());
  for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t], b = idx[t + 1], c = idx[t + 2];
    adj[a].add(b); adj[a].add(c);
    adj[b].add(a); adj[b].add(c);
    adj[c].add(a); adj[c].add(b);
  }
  const neighbors = adj.map(s => Uint32Array.from(s));

  // Taubin 光滑（λ = 0.45, μ = -0.47，共 8 轮，彻底消除 Marching Tetrahedra 阶梯波纹同时严格保体积）
  const scratch = new Float32Array(positions.length);
  function laplacianStep(src, dst, factor) {
    for (let i = 0; i < vCount; i++) {
      const nb = neighbors[i];
      const deg = nb.length;
      const o = i * 3;
      if (!deg) {
        dst[o] = src[o]; dst[o + 1] = src[o + 1]; dst[o + 2] = src[o + 2];
        continue;
      }
      let sx = 0, sy = 0, sz = 0;
      for (let k = 0; k < deg; k++) {
        const no = nb[k] * 3;
        sx += src[no]; sy += src[no + 1]; sz += src[no + 2];
      }
      const inv = 1 / deg;
      dst[o]     = src[o]     + factor * (sx * inv - src[o]);
      dst[o + 1] = src[o + 1] + factor * (sy * inv - src[o + 1]);
      dst[o + 2] = src[o + 2] + factor * (sz * inv - src[o + 2]);
    }
  }

  for (let iter = 0; iter < 8; iter++) {
    laplacianStep(positions, scratch, 0.45);
    laplacianStep(scratch, positions, -0.47);
  }

  // 根据最终光滑网格计算面积加权顶点法线，保证陶瓷/软胶级丝滑高光
  const normals = new Float32Array(positions.length);
  for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
    const abx = positions[b] - positions[a], aby = positions[b + 1] - positions[a + 1], abz = positions[b + 2] - positions[a + 2];
    const acx = positions[c] - positions[a], acy = positions[c + 1] - positions[a + 1], acz = positions[c + 2] - positions[a + 2];
    const nxv = aby * acz - abz * acy;
    const nyv = abz * acx - abx * acz;
    const nzv = abx * acy - aby * acx;
    normals[a] += nxv; normals[a + 1] += nyv; normals[a + 2] += nzv;
    normals[b] += nxv; normals[b + 1] += nyv; normals[b + 2] += nzv;
    normals[c] += nxv; normals[c + 1] += nyv; normals[c + 2] += nzv;
  }
  for (let i = 0; i < vCount; i++) {
    const o = i * 3;
    const len = Math.hypot(normals[o], normals[o + 1], normals[o + 2]) || 1;
    normals[o] /= len; normals[o + 1] /= len; normals[o + 2] /= len;
  }

  // 计算每顶点的 sRGB 量化顶点色（Uint8）
  const colors = new Uint8Array(vCount * 3);
  const tmpCol = new T.Color();
  const linearToSrgbByte = v => {
    const clamped = clamp(v, 0, 1);
    const s = clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
    return Math.round(clamp(s, 0, 1) * 255);
  };
  for (let i = 0; i < vCount; i++) {
    const o = i * 3;
    shadeVertex(species, positions[o], positions[o + 1], positions[o + 2], tmpCol);
    colors[o] = linearToSrgbByte(tmpCol.r);
    colors[o + 1] = linearToSrgbByte(tmpCol.g);
    colors[o + 2] = linearToSrgbByte(tmpCol.b);
  }

  return {
    positions,
    normals,
    colors,
    indices: Uint16Array.from(idx),
    vertexCount: vCount,
    triangleCount: idx.length / 3
  };
}
