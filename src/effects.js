// 动态 ASMR 温泉拟音水声引擎 + 五声音阶部位洗净“叮” + 动物声线 + 手机微震动（Haptics）
const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0]; // C5 D5 E5 G5 A5

export function soundscape() {
  let ctx, master;
  let bodyGain, bodyFilter, sprayGain, sprayFilter, foamGain, foamFilter;
  let active = false;
  let enabled = true;
  let currentTool = 'shower';
  let lastImpact = 0;
  let lastPop = 0;
  let lastFoamTick = 0;
  let lastHaptic = 0;

  let userActivated = false;

  /** 安全触发手机端微震动（仅在用户已激活交互后触发，兼容标准 Vibration API 与微信/抖音小游戏接口） */
  function haptic(pattern = 10, minGap = 45) {
    if (!userActivated) return;
    const now = performance.now();
    if (now - lastHaptic < minGap) return;
    lastHaptic = now;
    try {
      const wxApi = typeof globalThis !== 'undefined' && (globalThis.wx || globalThis.tt);
      if (wxApi && typeof wxApi.vibrateShort === 'function') {
        wxApi.vibrateShort({ type: Array.isArray(pattern) ? 'medium' : pattern > 12 ? 'medium' : 'light' });
        return;
      }
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
        navigator.vibrate(pattern);
      }
    } catch {
      // 桌面端或不支持震动的 WebView 静默忽略
    }
  }

  /** 初始化多层动态 ASMR 音频节点 */
  function init() {
    userActivated = true;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = enabled ? 0.36 : 0;
      master.connect(ctx.destination);

      const len = ctx.sampleRate * 2;
      // 通道 A：温润棕红水幕噪声（柔和饱满的温泉水流底座）
      const brownBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const brownArr = brownBuf.getChannelData(0);
      let b = 0;
      for (let i = 0; i < len; i++) {
        b = 0.86 * b + 0.14 * (Math.random() * 2 - 1);
        brownArr[i] = b * 2.9;
      }
      const brownSrc = ctx.createBufferSource();
      brownSrc.buffer = brownBuf;
      brownSrc.loop = true;
      bodyFilter = ctx.createBiquadFilter();
      bodyFilter.type = 'lowpass';
      bodyFilter.frequency.value = 1800;
      bodyFilter.Q.value = 0.7;
      bodyGain = ctx.createGain();
      bodyGain.gain.value = 0;
      brownSrc.connect(bodyFilter);
      bodyFilter.connect(bodyGain);
      bodyGain.connect(master);
      brownSrc.start();

      // 通道 B：细腻粉红/高频水雾与高压射流气旋声
      const hissBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const hissArr = hissBuf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        hissArr[i] = (b0 + b1 + b2 + w * 0.18) * 1.45;
      }
      const hissSrc = ctx.createBufferSource();
      hissSrc.buffer = hissBuf;
      hissSrc.loop = true;
      sprayFilter = ctx.createBiquadFilter();
      sprayFilter.type = 'bandpass';
      sprayFilter.frequency.value = 2600;
      sprayFilter.Q.value = 1.1;
      sprayGain = ctx.createGain();
      sprayGain.gain.value = 0;
      hissSrc.connect(sprayFilter);
      sprayFilter.connect(sprayGain);
      sprayGain.connect(master);
      hissSrc.start();

      // 通道 C：轻盈绵密搓泡摩擦声（泡泡浴专用 ASMR 高频沙沙感）
      const foamSrc = ctx.createBufferSource();
      foamSrc.buffer = hissBuf;
      foamSrc.loop = true;
      foamFilter = ctx.createBiquadFilter();
      foamFilter.type = 'highpass';
      foamFilter.frequency.value = 3400;
      foamGain = ctx.createGain();
      foamGain.gain.value = 0;
      foamSrc.connect(foamFilter);
      foamFilter.connect(foamGain);
      foamGain.connect(master);
      foamSrc.start();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  }

  /** 播放平滑包络的单音合成器 */
  function note(f, end, dur, delay = 0, vol = 0.16, shape = 'sine') {
    if (!ctx || !enabled) return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = shape;
    o.frequency.setValueAtTime(Math.max(40, f), t);
    o.frequency.exponentialRampToValueAtTime(Math.max(40, end), t + dur);
    g.gain.setValueAtTime(0.0008, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.001, vol), t + Math.min(0.014, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g);
    g.connect(master);
    o.start(t);
    o.onended = () => { o.disconnect(); g.disconnect(); };
    o.stop(t + dur + 0.02);
  }

  /** 四位客人的专属拟音叫声 */
  function voice(kind, part, tap) {
    const jitter = 0.92 + Math.random() * 0.16;
    if (kind === 'capybara') {
      // 水豚君：情绪稳定、温暖低沉的慵懒咕噜声
      const base = 136 * jitter;
      note(base, base * (part === 'face' ? 1.12 : 1.05), tap ? 0.14 : 0.20, 0, 0.16, 'sine');
      if (tap || Math.random() > 0.5) note(base * 1.05, base * 0.94, 0.15, 0.10, 0.09, 'triangle');
      return;
    }
    if(kind==='lamb'){
      [0,.075,.15].forEach((at,i)=>note(335*jitter,(i===2?254:405)*jitter,.09,at,.085,'triangle'));return;
    }
    if(kind==='panda'){
      note(475*jitter,710*jitter,.09,0,.10,'sine');note(685*jitter,420*jitter,.12,.08,.09,'triangle');return;
    }
    const base = ({bear:168,rabbit:620,dumpling:216,ginger:380,pig:283}[kind]||283)*jitter;
    const face = part === 'face', high = face ? 1.34 : 1.13;
    note(base, base * high, tap ? 0.105 : 0.15, 0, kind === 'rabbit' ? 0.095 : 0.16, kind === 'bear' ? 'sine' : 'triangle');
    if (face || Math.random() > 0.42) note(base * high, base * (face ? 0.89 : 1.28), 0.12, 0.09, 0.10);
  }

  /** 控制水声总开关与道具音色切换 */
  function water(on, tool = currentTool) {
    currentTool = tool;
    if (!ctx || !bodyGain) {
      active = on;
      return;
    }
    const now = ctx.currentTime;
    if (!on) {
      active = false;
      bodyGain.gain.setTargetAtTime(0, now, 0.02);
      sprayGain.gain.setTargetAtTime(0, now, 0.018);
      foamGain.gain.setTargetAtTime(0, now, 0.02);
      return;
    }
    active = true;
    if (tool === 'jet') {
      // 高压水柱：强劲紧实的冲击嘶鸣 + 力量感底噪
      bodyGain.gain.setTargetAtTime(0.42, now, 0.028);
      sprayGain.gain.setTargetAtTime(0.58, now, 0.024);
      foamGain.gain.setTargetAtTime(0.0, now, 0.02);
      bodyFilter.frequency.setTargetAtTime(2450, now, 0.04);
      sprayFilter.frequency.setTargetAtTime(3400, now, 0.04);
      sprayFilter.Q.setTargetAtTime(1.85, now, 0.04);
    } else if (tool === 'foam') {
      // 泡泡浴：轻柔绵密的泡沫沙沙 ASMR
      bodyGain.gain.setTargetAtTime(0.08, now, 0.035);
      sprayGain.gain.setTargetAtTime(0.10, now, 0.035);
      foamGain.gain.setTargetAtTime(0.32, now, 0.035);
      bodyFilter.frequency.setTargetAtTime(950, now, 0.05);
      foamFilter.frequency.setTargetAtTime(3200, now, 0.05);
    } else {
      // 宽幅花洒：柔和治愈的立体宽幅温泉雨幕
      bodyGain.gain.setTargetAtTime(0.46, now, 0.035);
      sprayGain.gain.setTargetAtTime(0.28, now, 0.035);
      foamGain.gain.setTargetAtTime(0.0, now, 0.02);
      bodyFilter.frequency.setTargetAtTime(1850, now, 0.05);
      sprayFilter.frequency.setTargetAtTime(2350, now, 0.05);
      sprayFilter.Q.setTargetAtTime(0.95, now, 0.05);
    }
  }

  /** 根据命中表面、拖动速度、脏泥/泡沫互动实时调制 ASMR 水声 */
  function modulate(hitKind, speed = 0, tool = currentTool, onFoam = false) {
    if (!ctx || !active || !enabled) return;
    const now = ctx.currentTime;
    const boost = Math.min(900, speed * 260);
    if (tool === 'foam') {
      foamFilter.frequency.setTargetAtTime(2900 + boost * 1.1, now, 0.04);
      if (hitKind === 'body' && now - lastFoamTick > 0.075) {
        lastFoamTick = now;
        const f = 720 + Math.random() * 520;
        note(f, f * 1.48, 0.038, 0, 0.042, 'sine');
      }
      return;
    }
    const isJet = tool === 'jet';
    const baseBody = hitKind === 'body' ? (isJet ? 2650 : 1950) : hitKind === 'pool' ? 2300 : hitKind === 'stone' ? 2900 : 1450;
    const baseHiss = hitKind === 'body' ? (isJet ? 3650 : 2500) : hitKind === 'pool' ? 2950 : hitKind === 'stone' ? 3900 : 1900;
    bodyFilter.frequency.setTargetAtTime(baseBody + boost * 0.7, now, 0.045);
    sprayFilter.frequency.setTargetAtTime(baseHiss + boost, now, 0.045);

    // 冲刷到泡泡层时发出连环清脆治愈的泡泡爆裂音
    if (onFoam && now - lastPop > 0.055) {
      lastPop = now;
      const p = 680 + Math.random() * 680;
      note(p, p * 1.72, 0.045, 0, 0.068, 'sine');
      note(p * 1.5, p * 2.2, 0.032, 0.012, 0.032, 'triangle');
      haptic(6, 75);
    } else if (hitKind !== 'air' && now - lastImpact > (isJet ? 0.11 : 0.19)) {
      lastImpact = now;
      if (hitKind === 'pool') note(640 + Math.random() * 140, 260, 0.065, 0, 0.042);
      else if (hitKind === 'body') note((isJet ? 440 : 360) + Math.random() * 80, 230, 0.055, 0, isJet ? 0.050 : 0.034);
      else note(780 + Math.random() * 160, 480, 0.052, 0, 0.038);
    }
  }

  /** 泡泡爆裂气泡音（用于满屏泡泡炸裂和浮空泡泡破裂） */
  function pop(burst = false) {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;
    if (!burst && now - lastPop < 0.07) return;
    lastPop = now;
    const count = burst ? 4 : 1;
    for (let i = 0; i < count; i++) {
      const f = 580 + Math.random() * 720;
      note(f, f * 1.65, 0.055, i * 0.032, burst ? 0.078 : 0.052, 'sine');
    }
  }

  /** 5 部位洗净播报：大调五声音阶清脆风铃“叮！” */
  function chime(index) {
    if (!ctx || !enabled) return;
    const base = PENTATONIC[Math.max(0, Math.min(PENTATONIC.length - 1, index))];
    note(base, base * 1.004, 0.42, 0, 0.21, 'sine');
    note(base * 2, base * 2.008, 0.26, 0.015, 0.095, 'triangle');
    note(base * 3, base * 3.01, 0.16, 0.03, 0.04, 'sine');
    haptic([14, 34, 18], 20);
  }

  /** 65%+ 找残泥脉冲扫描提示音 */
  function scan() {
    if (!ctx || !enabled) return;
    note(440, 880, 0.22, 0, 0.11, 'sine');
    note(659.25, 1318.5, 0.28, 0.08, 0.085, 'triangle');
    haptic([10, 36, 10], 20);
  }

  /** 胜利出浴五声音阶治愈琶音 */
  function win() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) => {
      note(n, n * 1.006, 0.52, i * 0.095, 0.18, 'sine');
      note(n * 2, n * 2.005, 0.28, i * 0.095 + 0.01, 0.06, 'triangle');
    });
    haptic([18, 42, 22, 42, 34], 10);
  }

  function toggle() {
    init();
    enabled = !enabled;
    if (master) master.gain.setTargetAtTime(enabled ? 0.36 : 0, ctx.currentTime, 0.02);
    return enabled;
  }

  return {
    init,
    voice,
    water,
    modulate,
    pop,
    chime,
    scan,
    win,
    haptic,
    toggle,
    impact(kind) { modulate(kind, 0, currentTool, false); }
  };
}
