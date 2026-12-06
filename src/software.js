// 无 WebGL 兼容 2D 软件光栅化渲染器（同步支持 4 位客人定制泥色、珠光泡沫层、找残泥金光脉冲与高压 Q 弹凹陷）
import * as T from 'three';

const plates = [
  { url: 'art/courtyard-near.webp', w: 5, h: 9 },
  { url: 'art/courtyard-middle.webp', w: 7, h: 7 },
  { url: 'art/courtyard-wide.webp', w: 15, h: 6 }
];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const display = new Uint8ClampedArray(4097);
for (let i = 0; i < display.length; i++) {
  const linear = i / 2048;
  const tone = clamp((linear * (2.51 * linear + 0.03)) / (linear * (2.43 * linear + 0.59) + 0.14), 0, 1);
  display[i] = 255 * (tone <= 0.0031308 ? 12.92 * tone : 1.055 * Math.pow(tone, 1 / 2.4) - 0.055);
}
const colorByte = v => display[clamp(Math.round(v * 2048), 0, 4096)];

export class SoftwareBath {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
    if (!this.ctx) throw new Error('2D canvas unavailable');
    this.buffers = new WeakMap();
    this.skinNoise = new WeakMap();
    this.textures = new Map();
    this.combined = new T.Matrix4();
    this.viewProjection = new T.Matrix4();
    this.normalMatrix = new T.Matrix3();
    this.instance = new T.Matrix4();
    this.instanceWorld = new T.Matrix4();
    this.tint = new T.Color();
    this.mudLight = new T.Color('#915030');
    this.mudDark = new T.Color('#472213');
    this.last = 0;
  }

  setSize(w, h) {
    this.aspect = w / h;
    const scale = Math.min(devicePixelRatio, 1.3, 600 / Math.max(w, h));
    this.width = this.canvas.width = Math.max(1, Math.round(w * scale));
    this.height = this.canvas.height = Math.max(1, Math.round(h * scale));
    this.frame = this.ctx.createImageData(this.width, this.height);
    this.depth = new Float32Array(this.width * this.height);
    this.plateKey = '';
  }

  background(camera) {
    const plate = plates[this.aspect < 0.8 ? 0 : this.aspect < 1.36 ? 1 : 2];
    let image = this.textures.get(plate);
    if (!image) {
      image = new Image();
      image.src = plate.url;
      this.textures.set(plate, image);
    }
    const key = plate.url + '/' + camera.zoom.toFixed(2) + '/' + image.naturalWidth;
    if (key !== this.plateKey) {
      const ctx = this.ctx, w = this.width, h = this.height, px = h * camera.zoom / (camera.top - camera.bottom);
      ctx.fillStyle = '#a4d6ce';
      ctx.fillRect(0, 0, w, h);
      if (image.naturalWidth) ctx.drawImage(image, (w - plate.w * px) / 2, (h - plate.h * px) / 2, plate.w * px, plate.h * px);
      this.base = ctx.getImageData(0, 0, w, h).data;
      this.plateKey = key;
    }
    this.frame.data.set(this.base);
    this.depth.fill(Infinity);
  }

  render(scene, camera) {
    const now = performance.now();
    if (now - this.last < 31) return;
    this.last = now;
    this.background(camera);
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    this.viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (this.pig?.config) {
      this.mudLight.set(this.pig.config.mudLight);
      this.mudDark.set(this.pig.config.mudDark);
    }
    let films;
    scene.traverseVisible(o => {
      if(o.userData.film){films=o;return}
      if (!o.isMesh) return;
      if (!o.isInstancedMesh) { this.mesh(o, o.matrixWorld, o.material.color); return; }
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, this.instance);
        if (this.instance.elements[0] === 0) continue;
        this.instanceWorld.multiplyMatrices(o.matrixWorld, this.instance);
        if (o.instanceColor) o.getColorAt(i, this.tint);
        else this.tint.copy(o.material.color);
        this.mesh(o, this.instanceWorld, this.tint);
      }
    });
    this.ctx.putImageData(this.frame, 0, 0);
    if(films){const center=new T.Vector3();for(let i=0;i<films.count;i++){
      films.getMatrixAt(i,this.instance);center.setFromMatrixPosition(this.instance).project(camera);
      const x=(center.x+1)*this.width/2,y=(1-center.y)*this.height/2;
      if(x<0||y<0||x>=this.width||y>=this.height||center.z>this.depth[(y|0)*this.width+(x|0)]+.001)continue;
      const radius=this.height*camera.zoom/(camera.top-camera.bottom)*Math.hypot(...this.instance.elements.slice(0,3));
      if(radius>0.5)this.ctx.drawImage(films.userData.film,x-radius,y-radius,2*radius,2*radius);
    }}
  }

  mesh(o, world, tint) {
    const g = o.geometry, p = g.attributes.position, n = g.attributes.normal, vc = g.attributes.color;
    const dirt = g.attributes.grime, latherAttr = g.attributes.lather;
    const proj = this.combined.multiplyMatrices(this.viewProjection, world).elements;
    const nm = this.normalMatrix.getNormalMatrix(world).elements, mat = o.material, w = this.width, h = this.height;
    let verts = this.buffers.get(g);
    if (!verts) { verts = new Float32Array(p.count * 6); this.buffers.set(g, verts); }
    const scanPulse = this.pig?.scanPulse?.value || 0;
    const scanTime = this.pig?.scanTime?.value || 0;
    const ml = this.mudLight, md = this.mudDark;
    let noise=this.skinNoise.get(g);
    if(dirt && !noise){noise=new Float32Array(p.count);for(let i=0;i<p.count;i++)noise[i]=Math.sin(p.getX(i)*18+3*Math.sin(p.getZ(i)*8.5)+p.getY(i)*9);this.skinNoise.set(g,noise)}

    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i), nx = n ? n.getX(i) : 0, ny = n ? n.getY(i) : 1, nz = n ? n.getZ(i) : 0;
      let r = vc ? vc.getX(i) : tint.r, green = vc ? vc.getY(i) : tint.g, b = vc ? vc.getZ(i) : tint.b;
      let emissiveR = 0, emissiveG = 0, emissiveB = 0;

      if (dirt && this.pig) {
        const d = dirt.getX(i);
        const f = latherAttr ? latherAttr.getX(i) : 0;
        const impact = this.pig.hit.value, force = this.pig.force.value, depth = this.pig.pressDepth.value;
        const ds = (x - impact.x) ** 2 + (y - impact.y) ** 2 + (z - impact.z) ** 2;
        let push = 0.025 * d + 0.042 * f;
        if (force > 0.002 && ds < 0.9) {
          push += force * (-depth * Math.exp(-15 * ds) + depth * 0.24 * Math.exp(-88 * (Math.sqrt(ds) - 0.30) ** 2));
        }
        const edge = clamp((d - 0.032) / 0.168, 0, 1);
        const mix = edge * edge * (3 - 2 * edge);
        const tone = clamp(d * 0.80 + 0.10 + 0.10 * noise[i], 0, 1);
        const mr = ml.r + (md.r - ml.r) * tone;
        const mg = ml.g + (md.g - ml.g) * tone;
        const mb = ml.b + (md.b - ml.b) * tone;
        r += (mr - r) * mix; green += (mg - green) * mix; b += (mb - b) * mix;

        if (f > 0.04) {
          const fm = clamp((f - 0.04) / 0.30, 0, 1);
          r += (0.95 - r) * fm * 0.92;
          green += (0.98 - green) * fm * 0.92;
          b += (1.0 - b) * fm * 0.92;
        }
        if (scanPulse > 0.01 && d > 0.03) {
          const glow = scanPulse * (0.7 + 0.3 * Math.sin(scanTime * 13.5));
          emissiveR += 1.0 * glow; emissiveG += 0.68 * glow; emissiveB += 0.10 * glow;
        }
        x += this.pig.earFlex.value * T.MathUtils.smoothstep(y, 0.61, 1.55) * (0.7 + 0.3 * Math.sign(x));
        y += this.pig.sniff.value * T.MathUtils.smoothstep(z, 0.96, 1.44);
        x += nx * push; y += ny * push; z += nz * push;
      }

      let light = 1, spec = 0;
      if (!mat.isMeshBasicMaterial) {
        let ax = nm[0] * nx + nm[3] * ny + nm[6] * nz;
        let ay = nm[1] * nx + nm[4] * ny + nm[7] * nz;
        let az = nm[2] * nx + nm[5] * ny + nm[8] * nz;
        const inv = 1 / (Math.sqrt(ax * ax + ay * ay + az * az) || 1);
        ax *= inv; ay *= inv; az *= inv;
        const diffuse = Math.max(0, -0.42 * ax + 0.75 * ay + 0.51 * az);
        light = 0.36 + 0.15 * ay + 0.85 * diffuse + 0.14 * Math.max(0, 0.6 * ax + 0.5 * ay - 0.62 * az);
        spec = (0.15 + (g.attributes.wetness?.getX(i) || 0) * 0.16) * Math.pow(Math.max(0, -0.27 * ax + 0.56 * ay + 0.78 * az), 36);
      }
      const j = i * 6;
      verts[j] = (proj[0] * x + proj[4] * y + proj[8] * z + proj[12] + 1) * w * 0.5;
      verts[j + 1] = (1 - proj[1] * x - proj[5] * y - proj[9] * z - proj[13]) * h * 0.5;
      verts[j + 2] = proj[2] * x + proj[6] * y + proj[10] * z + proj[14];
      verts[j + 3] = colorByte(r * light * 1.09 + spec + emissiveR);
      verts[j + 4] = colorByte(green * light + spec * 0.96 + emissiveG);
      verts[j + 5] = colorByte(b * light * 0.96 + spec * 0.90 + emissiveB);
    }
    const indices = g.index?.array, count = indices ? indices.length : p.count;
    for (let k = 0; k < count; k += 3) {
      this.triangle(verts, (indices ? indices[k] : k) * 6, (indices ? indices[k + 1] : k + 1) * 6, (indices ? indices[k + 2] : k + 2) * 6, mat.opacity, mat.side === T.DoubleSide);
    }
  }

  triangle(v, a, b, c, alpha, both) {
    const x = v[a], y = v[a + 1], bx = v[b] - x, by = v[b + 1] - y, cx = v[c] - x, cy = v[c + 1] - y, det = bx * cy - by * cx;
    if ((both ? Math.abs(det) : -det) < 0.002) return;
    const w = this.width, h = this.height, inv = 1 / det;
    const loX = Math.max(0, Math.ceil(Math.min(x, x + bx, x + cx) - 0.5));
    const hiX = Math.min(w - 1, Math.floor(Math.max(x, x + bx, x + cx) - 0.5));
    const loY = Math.max(0, Math.ceil(Math.min(y, y + by, y + cy) - 0.5));
    const hiY = Math.min(h - 1, Math.floor(Math.max(y, y + by, y + cy) - 0.5));
    const du = cy * inv, dv = -by * inv, px = this.frame.data, depth = this.depth;
    for (let j = loY; j <= hiY; j++) {
      let u = ((loX + 0.5 - x) * cy - (j + 0.5 - y) * cx) * inv;
      let vv = ((j + 0.5 - y) * bx - (loX + 0.5 - x) * by) * inv;
      for (let i = loX, index = j * w + loX; i <= hiX; i++, index++, u += du, vv += dv) {
        const s = 1 - u - vv;
        if (u < 0 || vv < 0 || s < 0) continue;
        const z = s * v[a + 2] + u * v[b + 2] + vv * v[c + 2];
        if (z >= depth[index]) continue;
        depth[index] = z;
        const offset = index * 4;
        for (let k = 0; k < 3; k++) {
          const color = s * v[a + 3 + k] + u * v[b + 3 + k] + vv * v[c + 3 + k];
          px[offset + k] += alpha * (color - px[offset + k]);
        }
      }
    }
  }
}
