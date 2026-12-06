// 校验全部 4 个离线烘焙网格 meshes/*.bin 的面数、闭合流形拓扑与连通分量
import { readFile } from 'node:fs/promises';
import { decodeBinaryMesh } from '../src/mesh-loader.js';

for (const species of ['pig', 'rabbit', 'bear', 'capybara', 'dumpling', 'ginger', 'panda', 'lamb']) {
  const raw = await readFile(`meshes/${species}.bin`);
  const buf = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
  const { vertexCount, indices } = decodeBinaryMesh(buf);
  const edges = new Map(), winding = new Map(), parents = Array.from({ length: vertexCount }, (_, i) => i);
  const root = i => { while (i !== parents[i]) { parents[i] = parents[parents[i]]; i = parents[i]; } return i; };
  for (let j = 0; j < indices.length; j += 3) {
    for (let k = 0; k < 3; k++) {
      const u = indices[j + k], v = indices[j + (k + 1) % 3];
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
  console.log(JSON.stringify({
    species,
    kb: Number((raw.byteLength / 1024).toFixed(1)),
    vertices: vertexCount,
    triangles: indices.length / 3,
    conflictingWinding: [...winding.values()].filter(x => x !== 0).length,
    edgesWithoutTwoFaces: [...edges.values()].filter(x => x !== 2).length,
    components: [...groups.values()].sort((a, b) => b - a)
  }));
}
