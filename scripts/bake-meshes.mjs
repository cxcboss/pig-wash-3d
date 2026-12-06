// 构建期离线网格烘焙脚本：将 4 位客人的 SDF 模型执行 Taubin 光滑并量化打包为 meshes/*.bin
import { mkdir, writeFile } from 'node:fs/promises';
import { extractSmoothedMesh, SPECIES_FIELDS } from '../src/animals-sdf.js';

const MAGIC = 0x44335750; // ASCII 'PW3D' 小端序
const VERSION = 2;
const SPECIES_LIST = process.argv.length>2 ? process.argv.slice(2) : Object.keys(SPECIES_FIELDS);

/** 校验闭合流形网格拓扑，确保零反转面、零裂边、单一连通分量 */
function verifyTopology(indices, vertexCount) {
  const edges = new Map();
  const winding = new Map();
  const parents = Array.from({ length: vertexCount }, (_, i) => i);
  const root = i => {
    while (i !== parents[i]) {
      parents[i] = parents[parents[i]];
      i = parents[i];
    }
    return i;
  };
  for (let j = 0; j < indices.length; j += 3) {
    for (let k = 0; k < 3; k++) {
      const u = indices[j + k];
      const v = indices[j + (k + 1) % 3];
      const key = Math.min(u, v) * vertexCount + Math.max(u, v);
      edges.set(key, 1 + (edges.get(key) || 0));
      winding.set(key, (winding.get(key) || 0) + (u < v ? 1 : -1));
      parents[root(u)] = root(v);
    }
  }
  const groups = new Map();
  for (let i = 0; i < vertexCount; i++) {
    const r = root(i);
    groups.set(r, 1 + (groups.get(r) || 0));
  }
  return {
    conflictingWinding: [...winding.values()].filter(x => x !== 0).length,
    edgesWithoutTwoFaces: [...edges.values()].filter(x => x !== 2).length,
    components: [...groups.values()].sort((a, b) => b - a)
  };
}

/** 测量头顶接触点表面高度与 SDF 净空（用于零穿模校准胜利头饰） */
function inspectCrownClearance(species, positions, indices) {
  const field = SPECIES_FIELDS[species];
  const probeZ = species === 'pig' ? 0.62 : species === 'rabbit' ? 0.50 : species === 'bear' ? 0.58 : 0.52;
  let topY = -2;
  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i], y = positions[i + 1], z = positions[i + 2];
    if (Math.abs(x) < 0.14 && Math.abs(z - probeZ) < 0.14 && y > topY) topY = y;
  }
  const clearance = species === 'rabbit'
    ? {
        atY089: Number(field(0, 0.89, 0.50).toFixed(4)),
        atY094: Number(field(0, 0.94, 0.50).toFixed(4)),
        atY100: Number(field(0, 1.00, 0.50).toFixed(4))
      }
    : undefined;
  return { probeZ, topY: Number(topY.toFixed(4)), clearance };
}

/**
 * 二进制量化布局（44 字节对齐头）：
 * - [0..3]   uint32 magic ('PW3D')
 * - [4..5]   uint16 version (2)
 * - [6..7]   uint16 flags (0)
 * - [8..11]  uint32 vertexCount
 * - [12..15] uint32 indexCount
 * - [16..27] float32[3] bboxMin
 * - [28..39] float32[3] bboxMax
 * - [40..43] uint32 reserved
 * - 随后紧接：
 *   1. Uint16Array(vertexCount * 3) 量化坐标（映射至 [bboxMin, bboxMax]）
 *   2. Int8Array(vertexCount * 3)   量化法线（[-127, 127]）
 *   3. Uint8Array(vertexCount * 3)  sRGB 顶点色（[0, 255]）
 *   4. 2 字节对齐填充（若需要）
 *   5. Uint16Array(indexCount)      三角形索引
 */
function packBinary(mesh) {
  const { positions, normals, colors, indices, vertexCount } = mesh;
  if (vertexCount > 65535) throw new Error(`Vertex count ${vertexCount} exceeds Uint16 limit`);

  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < positions.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      const val = positions[i + k];
      if (val < min[k]) min[k] = val;
      if (val > max[k]) max[k] = val;
    }
  }
  const span = [
    Math.max(1e-6, max[0] - min[0]),
    Math.max(1e-6, max[1] - min[1]),
    Math.max(1e-6, max[2] - min[2])
  ];

  const headerBytes = 44;
  const posBytes = vertexCount * 3 * 2;
  const normBytes = vertexCount * 3;
  const colBytes = vertexCount * 3;
  const rawBeforeIndex = headerBytes + posBytes + normBytes + colBytes;
  const indexOffset = (rawBeforeIndex + 1) & ~1; // 2 字节对齐
  const totalBytes = indexOffset + indices.length * 2;

  const buf = new ArrayBuffer(totalBytes);
  const view = new DataView(buf);
  view.setUint32(0, MAGIC, true);
  view.setUint16(4, VERSION, true);
  view.setUint16(6, 0, true);
  view.setUint32(8, vertexCount, true);
  view.setUint32(12, indices.length, true);
  for (let k = 0; k < 3; k++) {
    view.setFloat32(16 + k * 4, min[k], true);
    view.setFloat32(28 + k * 4, max[k], true);
  }
  view.setUint32(40, 0, true);

  // 量化位置至 Uint16（精度约 0.04 毫米）
  const qPos = new Uint16Array(buf, headerBytes, vertexCount * 3);
  for (let i = 0; i < positions.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      qPos[i + k] = Math.round(((positions[i + k] - min[k]) / span[k]) * 65535);
    }
  }

  // 量化法线至 Int8
  const qNorm = new Int8Array(buf, headerBytes + posBytes, vertexCount * 3);
  for (let i = 0; i < normals.length; i++) {
    qNorm[i] = Math.max(-127, Math.min(127, Math.round(normals[i] * 127)));
  }

  // 拷贝 sRGB 顶点色
  const qCol = new Uint8Array(buf, headerBytes + posBytes + normBytes, vertexCount * 3);
  qCol.set(colors);

  // 写入索引
  const qIdx = new Uint16Array(buf, indexOffset, indices.length);
  qIdx.set(indices);

  return new Uint8Array(buf);
}

await mkdir('meshes', { recursive: true });
for (const species of SPECIES_LIST) {
  const t0 = performance.now();
  const mesh = extractSmoothedMesh(species);
  const topo = verifyTopology(mesh.indices, mesh.vertexCount);
  const crown = inspectCrownClearance(species, mesh.positions, mesh.indices);
  const bytes = packBinary(mesh);
  await writeFile(`meshes/${species}.bin`, bytes);
  const ms = Math.round(performance.now() - t0);
  console.log(JSON.stringify({
    species,
    vertices: mesh.vertexCount,
    triangles: mesh.triangleCount,
    kb: Number((bytes.byteLength / 1024).toFixed(1)),
    ms,
    topo,
    crown
  }));
  if (topo.conflictingWinding !== 0 || topo.edgesWithoutTwoFaces !== 0 || topo.components.length !== 1) {
    throw new Error(`Topology error on ${species}: ${JSON.stringify(topo)}`);
  }
}
