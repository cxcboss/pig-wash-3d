// 使用运行时相同的离线网格加载器与材质系统，烘焙 4 张 3D 动物头像及多角度质检图
import * as T from 'three';
import { makePig } from '../src/pig.js';
import { victoryTowel } from '../src/garden.js';

const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(320, 320);
renderer.setClearColor(0, 0);
renderer.outputColorSpace = T.SRGBColorSpace;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.09;

function buildStage() {
  const scene = new T.Scene();
  scene.add(new T.HemisphereLight('#fff5de', '#c5a698', 1.92));
  const key = new T.DirectionalLight('#fff2dd', 2.75);
  key.position.set(-3, 5, 4);
  scene.add(key);
  const rim = new T.DirectionalLight('#dcf8fc', 1.15);
  rim.position.set(3, 2.2, -2);
  scene.add(rim);
  return scene;
}

/** 烘焙单张 3D 动物标准头像（256x256 由外层裁剪居中） */
window.guestPortrait = async type => {
  const scene = buildStage();
  const a = await makePig(type, '/meshes');
  const camera = new T.OrthographicCamera(-1.32, 1.32, 1.42, -1.22, 0.1, 14);
  a.group.rotation.y = type === 'capybara' ? 0.48 : 0.43;
  scene.add(a.group);
  const lookY = type === 'rabbit' ? 0.36 : type === 'bear' ? 0.22 : type === 'capybara' ? 0.19 : 0.18;
  const zoom = type === 'rabbit' ? 0.90 : type === 'capybara' ? 1.02 : 1.06;
  camera.position.set(0, 1.22, 5.2);
  camera.lookAt(0, lookY, 0.12);
  camera.zoom = zoom;
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/png');
};

/** 质检专用：输出指定动物的多角度（含胜利头饰）检视图，用于排查断层与穿模 */
window.inspectGuest = async (type, yaw = 0.45, withCrown = true, withMud = false) => {
  const scene = buildStage();
  scene.background = new T.Color('#d7efe8');
  const a = await makePig(type, '/meshes');
  const crown = victoryTowel(a);
  crown.visible = withCrown;
  if (withMud) {
    for (let i = 0; i < a.p.count; i++) {
      const x = a.p.getX(i), y = a.p.getY(i), z = a.p.getZ(i);
      const d = Math.max(0, Math.min(1, 0.55 + 0.45 * Math.sin(x * 5 + z * 4 + y * 6)));
      a.dirt[i] = z > 0.85 && y > 0.15 ? d * 0.2 : d;
    }
    a.g.attributes.grime.needsUpdate = true;
  }
  a.group.rotation.y = yaw;
  scene.add(a.group);
  const camera = new T.OrthographicCamera(-1.45, 1.45, 1.60, -1.30, 0.1, 14);
  camera.position.set(0, 1.15, 5.4);
  camera.lookAt(0, type === 'rabbit' ? 0.34 : 0.22, 0.05);
  camera.zoom = type === 'rabbit' ? 0.92 : 1.02;
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/png');
};
