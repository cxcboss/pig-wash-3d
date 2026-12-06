// 运行时离线量化网格加载器：解码 meshes/*.bin、构建缓存，并在空闲时静默预加载其余客人与头像
import * as T from 'three';

const MAGIC = 0x44335750; // 'PW3D'
const VERSION = 2;

// 预计算 sRGB Byte (0..255) -> 线性 Float32 查表，解包顶点色零开销且零色偏
const SRGB_TO_LINEAR = new Float32Array(256);
for (let i = 0; i < 256; i++) {
  const s = i / 255;
  SRGB_TO_LINEAR[i] = s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

const meshCache = new Map();
const pendingFetches = new Map();
const preloadedImages = new Map();

/** 解码离线量化打包的 meshes/*.bin 为 Three.js BufferGeometry */
export function decodeBinaryMesh(buffer) {
  const view = new DataView(buffer);
  const magic = view.getUint32(0, true);
  const version = view.getUint16(4, true);
  if (magic !== MAGIC || version !== VERSION) {
    throw new Error(`Unsupported mesh binary format: 0x${magic.toString(16)} v${version}`);
  }
  const vertexCount = view.getUint32(8, true);
  const indexCount = view.getUint32(12, true);
  const minX = view.getFloat32(16, true), minY = view.getFloat32(20, true), minZ = view.getFloat32(24, true);
  const maxX = view.getFloat32(28, true), maxY = view.getFloat32(32, true), maxZ = view.getFloat32(36, true);
  const spanX = maxX - minX, spanY = maxY - minY, spanZ = maxZ - minZ;

  const headerBytes = 44;
  const posBytes = vertexCount * 3 * 2;
  const normBytes = vertexCount * 3;
  const colBytes = vertexCount * 3;
  const indexOffset = (headerBytes + posBytes + normBytes + colBytes + 1) & ~1;

  const qPos = new Uint16Array(buffer, headerBytes, vertexCount * 3);
  const qNorm = new Int8Array(buffer, headerBytes + posBytes, vertexCount * 3);
  const qCol = new Uint8Array(buffer, headerBytes + posBytes + normBytes, vertexCount * 3);
  const qIdx = new Uint16Array(buffer, indexOffset, indexCount);

  const positions = new Float32Array(vertexCount * 3);
  const normals = new Float32Array(vertexCount * 3);
  const colors = new Float32Array(vertexCount * 3);
  const inv65535 = 1 / 65535;

  for (let i = 0; i < vertexCount * 3; i += 3) {
    positions[i]     = minX + qPos[i]     * inv65535 * spanX;
    positions[i + 1] = minY + qPos[i + 1] * inv65535 * spanY;
    positions[i + 2] = minZ + qPos[i + 2] * inv65535 * spanZ;

    const nx = qNorm[i], ny = qNorm[i + 1], nz = qNorm[i + 2];
    const invLen = 1 / (Math.hypot(nx, ny, nz) || 1);
    normals[i]     = nx * invLen;
    normals[i + 1] = ny * invLen;
    normals[i + 2] = nz * invLen;

    colors[i]     = SRGB_TO_LINEAR[qCol[i]];
    colors[i + 1] = SRGB_TO_LINEAR[qCol[i + 1]];
    colors[i + 2] = SRGB_TO_LINEAR[qCol[i + 2]];
  }

  // 拷贝索引避免持有整块原始 ArrayBuffer
  const indices = new Uint16Array(indexCount);
  indices.set(qIdx);

  return { positions, normals, colors, indices, vertexCount, indexCount };
}

/** 异步拉取并解码指定动物的离线烘焙网格（带内存缓存与并发去重） */
export async function loadAnimalMesh(species, basePath = 'meshes') {
  if (meshCache.has(species)) return meshCache.get(species);
  if (pendingFetches.has(species)) return pendingFetches.get(species);

  const task = (async () => {
    const res = await fetch(`${basePath}/${species}.bin`, { cache: 'force-cache' });
    if (!res.ok) throw new Error(`Failed to load ${species}.bin (${res.status})`);
    const buffer = await res.arrayBuffer();
    const decoded = decodeBinaryMesh(buffer);
    meshCache.set(species, decoded);
    if(meshCache.size>3)meshCache.delete(meshCache.keys().next().value);
    pendingFetches.delete(species);
    return decoded;
  })().catch(err => {
    pendingFetches.delete(species);
    throw err;
  });

  pendingFetches.set(species, task);
  return task;
}

/** 利用浏览器空闲时间后台预加载其余动物网格，确保切换客人与“下一位客人”秒开 */
export function preloadOtherMeshes(allSpecies, currentSpecies, basePath = 'meshes') {
  const queue = allSpecies.filter(s => s !== currentSpecies && !meshCache.has(s));
  const schedule = typeof requestIdleCallback === 'function'
    ? cb => requestIdleCallback(cb, { timeout: 1800 })
    : cb => setTimeout(cb, 320);

  function next() {
    const item = queue.shift();
    if (!item) return;
    loadAnimalMesh(item, basePath)
      .catch(() => {})
      .finally(() => { if (queue.length) schedule(next); });
  }
  if (queue.length) schedule(next);
}

/** 预加载并解码所有头像与道具图片，彻底消除首次展开菜单闪白块 */
export function preloadImages(urls) {
  for (const url of urls) {
    if (preloadedImages.has(url)) continue;
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    if (typeof img.decode === 'function') img.decode().catch(() => {});
    preloadedImages.set(url, img);
  }
}
