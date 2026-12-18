import { Geometry, Mesh, Program, Renderer, Texture } from "ogl";
import {
  type AtlasBitmap,
  SPIRAL_ATLAS_COLS,
  SPIRAL_ATLAS_ROWS,
  SPIRAL_DOT_INDEX,
  SPIRAL_TEXT,
} from "@/components/webgl/atlases";
import {
  HERO_SPIRAL_BG_COLOR,
  QUAD_POSITIONS,
  QUAD_UVS,
  hexToRgbNorm,
  invSmoothstep,
  smoothstep,
  wrapAngle,
} from "@/components/webgl/constants";
import type { StageEvent } from "@/components/webgl/glyph-field-engine";

export interface SpiralCamera {
  x: number;
  y: number;
  zoom: number;
  twist: number;
  light: number;
  hidden: boolean;
}

export interface SpiralInit {
  atlas: AtlasBitmap;
  alpha: boolean;
  entrance: boolean;
  camera: SpiralCamera;
  width: number;
  height: number;
  dpr: number;
  visible: boolean;
  allowMotion: boolean;
}

export type SpiralMessage =
  | { type: "size"; width: number; height: number }
  | { type: "atlas"; atlas: AtlasBitmap }
  | { type: "view"; inView: boolean }
  | { type: "visible"; visible: boolean }
  | { type: "motion"; allowed: boolean }
  | { type: "camera"; camera: SpiralCamera }
  | { type: "scroll"; velocity: number }
  | { type: "pointer"; kind: "enter" | "move"; x: number; y: number }
  | { type: "leave" }
  | { type: "down" }
  | { type: "up" };

export interface SpiralStageHandle {
  receive: (msg: SpiralMessage) => void;
  dispose: () => void;
}

const LETTER_INDICES = Array.from(SPIRAL_TEXT)
  .map((_, idx) => idx)
  .filter((idx) => idx !== SPIRAL_DOT_INDEX);

const RING_BAND_SPREAD = 0.65 * Math.PI;

const SPIRAL_VERTEX_SHADER = `#version 300 es
precision highp float;

in vec2 position;
in vec2 uv;
in float aRadius;
in float aTheta0;
in float aSpeed;
in float aSize;
in float aCharIdx;
in float aRingIdx;

uniform float uTime;
uniform vec2 uFitScale;
uniform vec2 uCenter;
uniform vec2 uAtlasGrid;
uniform float uPxToDesign;
uniform vec2 uMouse;
uniform float uMouseInfluence;
uniform float uMouseRadius;
uniform float uRingCharge[30];
uniform float uRingGather[30];
uniform float uRippleStarts[16];
uniform float uRingOffsets[30];
uniform float uRingArrivalTime[30];
uniform float uLight;

const float LIGHT_CRUMBLE_S = 0.4500;
const float LIGHT_FADE_S = 0.1000;
const float RIPPLE_DURATION_S = 1.8000;
const float RIPPLE_MAX_RADIUS_S = 1.6000;
const float RIPPLE_WIDTH_S = 0.8500;
const float RIPPLE_RADIAL_PUSH_S = 0.0450;
const float RIPPLE_SCALE_BOOST_S = 0.5000;
const float DOT_SIZE_PX_S = 5.0000;
const float ENTRANCE_FADE_S = 0.5000;
const float HOLD_GATHER_SCALE_S = 0.1200;
const float HOLD_SHAKE_AMPLITUDE_S = 0.0020;
const float HOLD_SHAKE_FRACTION_S = 0.1800;
const float HOLD_GLITCH_RATE_S = 9.0000;
const float HOLD_GLITCH_FRACTION_S = 0.1500;

out vec2 vUv;
out float vRingT;
out float vAlpha;

void main() {
  float rippleInfluence = 0.0;
  for (int r = 0; r < 16; r++) {
    float start = uRippleStarts[r];
    if (start < 0.0) continue;
    float elapsed = uTime - start;
    if (elapsed < 0.0 || elapsed >= RIPPLE_DURATION_S) continue;
    float t = elapsed / RIPPLE_DURATION_S;
    float waveRadius = smoothstep(0.0, 1.0, t) * RIPPLE_MAX_RADIUS_S;
    float bell = 1.0 - smoothstep(0.0, RIPPLE_WIDTH_S * 0.5, abs(aRadius - waveRadius));
    float lifeFade = smoothstep(0.0, 0.22, t) * (1.0 - smoothstep(0.78, 1.0, t));
    rippleInfluence = max(rippleInfluence, bell * lifeFade);
  }

  float holdCharge = uRingCharge[int(aRingIdx)];
  float gatherAmt = uRingGather[int(aRingIdx)];
  float effectiveRadius = aRadius * (1.0 - gatherAmt * HOLD_GATHER_SCALE_S) + rippleInfluence * RIPPLE_RADIAL_PUSH_S;

  float theta = aTheta0 + uTime * aSpeed + uRingOffsets[int(aRingIdx)];
  float c = cos(theta);
  float s = sin(theta);
  vec2 ringCenter = vec2(c, s) * effectiveRadius;

  float mouseDist = length(ringCenter - uMouse);
  float hoverInfluence = (1.0 - smoothstep(0.0, uMouseRadius, mouseDist)) * uMouseInfluence;
  float lightReach = 1.0 - smoothstep(uLight, uLight * (1.0 + LIGHT_CRUMBLE_S) + 1e-5, effectiveRadius);

  float strength = max(max(hoverInfluence * 2.5, rippleInfluence), lightReach);
  float seed = aTheta0 * 7.13 + aRadius * 13.97;
  float threshold = fract(sin(seed * 12.9898) * 43758.5453);
  float isDot = step(threshold, strength);

  float glitchTick = floor(uTime * HOLD_GLITCH_RATE_S);
  float glitchNoise = fract(sin(seed * 91.7 + glitchTick * 7.31) * 43758.5453);
  isDot = max(isDot, step(glitchNoise, holdCharge * HOLD_GLITCH_FRACTION_S));

  float charIdxNow = mix(aCharIdx, ${SPIRAL_DOT_INDEX}.0, isDot);
  float sizePx = mix(aSize, DOT_SIZE_PX_S, isDot) * (1.0 + rippleInfluence * RIPPLE_SCALE_BOOST_S);

  float designSize = sizePx * uPxToDesign;
  vec2 rotated = vec2(
    -position.x * s - position.y * c,
    position.x * c - position.y * s
  ) * designSize;

  float shakeSeed = fract(sin(aTheta0 * 91.17 + aRadius * 47.91) * 24634.6345);
  float shakes = step(shakeSeed, HOLD_SHAKE_FRACTION_S);
  vec2 tremor = vec2(
    sin(uTime * (38.0 + shakeSeed * 14.0) + shakeSeed * 271.0),
    cos(uTime * (34.0 + shakeSeed * 17.0) + shakeSeed * 113.0)
  ) * (holdCharge * shakes * HOLD_SHAKE_AMPLITUDE_S);

  vec2 worldPos = (ringCenter + rotated + tremor) * uFitScale + uCenter;

  float col = mod(charIdxNow, uAtlasGrid.x);
  float row = floor(charIdxNow / uAtlasGrid.x);
  vUv = vec2((col + uv.x) / uAtlasGrid.x, (row + (1.0 - uv.y)) / uAtlasGrid.y);

  vRingT = clamp(aRadius, 0.0, 1.2);

  float arrival = uRingArrivalTime[int(aRingIdx)];
  vAlpha = clamp((uTime - arrival) / ENTRANCE_FADE_S, 0.0, 1.0);
  vAlpha *= smoothstep(uLight, uLight * (1.0 + LIGHT_FADE_S) + 1e-5, effectiveRadius);

  gl_Position = vec4(worldPos, 0.0, 1.0);
}`;

const SPIRAL_FRAGMENT_SHADER = `#version 300 es
precision mediump float;

uniform sampler2D tAtlas;

in vec2 vUv;
in float vRingT;
in float vAlpha;

out vec4 fragColor;

void main() {
  vec4 sampled = texture(tAtlas, vUv);
  float dim = mix(0.85, 1.0, smoothstep(0.0, 0.85, vRingT));
  fragColor = vec4(vec3(dim), sampled.a * vAlpha);
}`;

const PUNCHOUT_VERTEX_SHADER = `#version 300 es
precision highp float;

in vec2 position;
in vec2 uv;

uniform vec2 uCenter;
uniform vec2 uHalfSize;

out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(uCenter + position * 2.0 * uHalfSize, 0.0, 1.0);
}`;

const PUNCHOUT_FRAGMENT_SHADER = `#version 300 es
precision mediump float;

in vec2 vUv;
out vec4 fragColor;

void main() {
  float d = length(vUv - 0.5) * 2.0;
  float edge = fwidth(d);
  fragColor = vec4(0.0, 0.0, 0.0, 1.0 - smoothstep(1.0 - edge, 1.0, d));
}`;

function toPixelBytes(atlas: AtlasBitmap): Uint8Array {
  return new Uint8Array(atlas.pixels.buffer, atlas.pixels.byteOffset, atlas.pixels.byteLength);
}

interface RingDef {
  radius: number;
  charsCount: number;
  speed: number;
  letterSizePx: number;
  bandCenter: number;
  bandHalfWidth: number;
  bandSoftness: number;
}

function buildRingConfigs(): RingDef[] {
  const rings: RingDef[] = new Array(30);
  for (let i = 0; i < 30; i++) {
    const t = i / 29;
    const radius = 0.06 + 1.39 * t;
    const speed = (i % 2 === 0 ? 1 : -1) * (0.006 + (1 - t) * (0.035 - 0.006));
    const letterSizePx = 14 + 16 * t;
    const charsCount = Math.max(
      8,
      Math.floor((2 * Math.PI * radius) / (0.6 * letterSizePx * (2 / 1080)))
    );
    const bandCenter =
      Math.random() < 0.15
        ? Math.random() * Math.PI * 2
        : 0.25 + (Math.random() - 0.5) * RING_BAND_SPREAD;
    const bandFrac =
      Math.random() < 0.1
        ? 0.05 + 0.15 * Math.random()
        : 0.25 + 0.35 * t + 0.3 * Math.random();
    rings[i] = {
      radius,
      charsCount,
      speed,
      letterSizePx,
      bandCenter,
      bandHalfWidth: Math.min(0.98, bandFrac) * Math.PI,
      bandSoftness: Math.PI * (0.07 + 0.13 * Math.random()),
    };
  }
  return rings;
}

function buildRingAttributes(rings: RingDef[]) {
  let total = 0;
  for (const r of rings) total += r.charsCount;

  const aRadius = new Float32Array(total);
  const aTheta0 = new Float32Array(total);
  const aSpeed = new Float32Array(total);
  const aSize = new Float32Array(total);
  const aCharIdx = new Float32Array(total);
  const aRingIdx = new Float32Array(total);

  let writeIdx = 0;
  for (let ringIdx = 0; ringIdx < rings.length; ringIdx++) {
    const ring = rings[ringIdx];
    const isLetter = new Uint8Array(ring.charsCount);
    const letterIdx = new Uint16Array(ring.charsCount);

    let slot = 0;
    while (slot < ring.charsCount) {
      for (let k = 0; k < LETTER_INDICES.length && slot < ring.charsCount; k++) {
        isLetter[slot] = 1;
        letterIdx[slot] = LETTER_INDICES[k] ?? 0;
        slot++;
      }
      const gap = 1 + Math.floor(3 * Math.random());
      slot += gap;
    }

    const startAngle = Math.random() * Math.PI * 2;
    const angleStep = (2 * Math.PI) / ring.charsCount;
    const bandOuter = ring.bandHalfWidth + ring.bandSoftness;
    const bandInner = Math.max(0, ring.bandHalfWidth - ring.bandSoftness);

    for (let i = 0; i < ring.charsCount; i++) {
      const theta = startAngle + i * angleStep;
      const angularDist = Math.abs(wrapAngle(theta - ring.bandCenter));
      const p = smoothstep(bandOuter, bandInner, angularDist);
      const showLetter =
        isLetter[i] === 1 && (p > 0.7 || (p >= 0.3 && Math.random() < p));

      aRadius[writeIdx] = ring.radius;
      aTheta0[writeIdx] = theta;
      aSpeed[writeIdx] = ring.speed;
      aRingIdx[writeIdx] = ringIdx;
      if (showLetter) {
        aCharIdx[writeIdx] = letterIdx[i] ?? 0;
        aSize[writeIdx] = ring.letterSizePx * (0.85 + 0.15 * p);
      } else {
        aCharIdx[writeIdx] = SPIRAL_DOT_INDEX;
        aSize[writeIdx] = 5;
      }
      writeIdx++;
    }
  }

  return { aRadius, aTheta0, aSpeed, aSize, aCharIdx, aRingIdx, total };
}

export function createSpiralStage(
  canvas: HTMLCanvasElement,
  init: SpiralInit,
  emit: (event: StageEvent) => void
): SpiralStageHandle | null {
  const { alpha } = init;
  const probe = canvas.getContext("webgl2", {
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
    alpha,
    premultipliedAlpha: false,
    preserveDrawingBuffer: false,
  });
  if (!probe) return null;

  const renderer = new Renderer({
    canvas,
    webgl: 2,
    alpha,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
    dpr: init.dpr,
  });

  const gl = renderer.gl;
  const [bgR, bgG, bgB] = hexToRgbNorm(HERO_SPIRAL_BG_COLOR);
  gl.clearColor(bgR, bgG, bgB, 1);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const atlasTex = new Texture(gl, {
    image: toPixelBytes(init.atlas),
    width: init.atlas.width,
    height: init.atlas.height,
    generateMipmaps: true,
    premultiplyAlpha: false,
    flipY: false,
  });

  const rings = buildRingConfigs();
  const ringArrivalTimes = Array<number>(30).fill(0);
  for (let i = 0; i < 30; i++) {
    const ring = rings[i];
    if (!ring) continue;
    const dist = Math.max(0, ring.radius - 0.425);
    ringArrivalTimes[i] = 1.8 * invSmoothstep(Math.min(1, dist / 1.6));
  }

  const attrs = buildRingAttributes(rings);
  const geometry = new Geometry(gl, {
    position: { size: 2, data: QUAD_POSITIONS },
    uv: { size: 2, data: QUAD_UVS },
    aRadius: { instanced: 1, size: 1, data: attrs.aRadius },
    aTheta0: { instanced: 1, size: 1, data: attrs.aTheta0 },
    aSpeed: { instanced: 1, size: 1, data: attrs.aSpeed },
    aSize: { instanced: 1, size: 1, data: attrs.aSize },
    aCharIdx: { instanced: 1, size: 1, data: attrs.aCharIdx },
    aRingIdx: { instanced: 1, size: 1, data: attrs.aRingIdx },
  });

  const program = new Program(gl, {
    vertex: SPIRAL_VERTEX_SHADER,
    fragment: SPIRAL_FRAGMENT_SHADER,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    cullFace: 0,
    uniforms: {
      uTime: { value: 0 },
      uFitScale: { value: new Float32Array([1, 1]) },
      uCenter: { value: new Float32Array([0, 0]) },
      uAtlasGrid: { value: new Float32Array([SPIRAL_ATLAS_COLS, SPIRAL_ATLAS_ROWS]) },
      uPxToDesign: { value: 2 / 1080 },
      uMouse: { value: new Float32Array([999, 999]) },
      uMouseInfluence: { value: 0 },
      uMouseRadius: { value: 0.35 },
      uRingCharge: { value: Array<number>(30).fill(0) },
      uRingGather: { value: Array<number>(30).fill(0) },
      uRippleStarts: { value: Array<number>(16).fill(-1) },
      uRingOffsets: { value: Array<number>(30).fill(0) },
      uRingArrivalTime: { value: ringArrivalTimes },
      uLight: { value: 0 },
      tAtlas: { value: atlasTex },
    },
  });
  program.setBlendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const spiralMesh = new Mesh(gl, { geometry, program, frustumCulled: false });

  const punchProgram = new Program(gl, {
    vertex: PUNCHOUT_VERTEX_SHADER,
    fragment: PUNCHOUT_FRAGMENT_SHADER,
    depthTest: false,
    depthWrite: false,
    cullFace: 0,
    uniforms: {
      uCenter: { value: new Float32Array([0, 0]) },
      uHalfSize: { value: new Float32Array([0, 0]) },
    },
  });
  punchProgram.setBlendFunc(gl.ONE, gl.ONE, gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);

  const punchMesh = new Mesh(gl, {
    geometry: new Geometry(gl, {
      position: { size: 2, data: QUAD_POSITIONS },
      uv: { size: 2, data: QUAD_UVS },
    }),
    program: punchProgram,
    frustumCulled: false,
  });

  if (!gl.getProgramParameter(program.program, gl.LINK_STATUS)) {
    console.error("[Spiral] shader link failed", {
      vsLog: gl.getShaderInfoLog(program.vertexShader),
      fsLog: gl.getShaderInfoLog(program.fragmentShader),
      linkLog: gl.getProgramInfoLog(program.program),
    });
    return null;
  }

  const uTime = program.uniforms.uTime;
  const uFitScale = program.uniforms.uFitScale;
  const uCenter = program.uniforms.uCenter;
  const uMouse = program.uniforms.uMouse;
  const uMouseInfluence = program.uniforms.uMouseInfluence;
  const uRingCharge = program.uniforms.uRingCharge;
  const uRingGather = program.uniforms.uRingGather;
  const uRippleStarts = program.uniforms.uRippleStarts;
  const uRingOffsets = program.uniforms.uRingOffsets;
  const uLight = program.uniforms.uLight;
  const uPunchCenter = punchProgram.uniforms.uCenter;
  const uPunchHalfSize = punchProgram.uniforms.uHalfSize;

  let viewW = Math.max(1, init.width);
  let viewH = Math.max(1, init.height);
  let fitX = 1;
  let fitY = 1;

  const updateViewportFit = () => {
    const w = Math.max(1, Math.floor(viewW));
    const h = Math.max(1, Math.floor(viewH));
    renderer.setSize(w, h);
    emit({ type: "store", width: w, height: h });
    const aspect = viewW / viewH;
    if (aspect >= 1) {
      fitX = 1;
      fitY = aspect;
    } else {
      fitX = 1 / aspect;
      fitY = 1;
    }
  };
  updateViewportFit();

  let camera = init.camera;
  let rafId = 0;
  let inView = true;
  let tabVisible = init.visible;
  let allowMotion = init.allowMotion;
  let cameraHidden = camera.hidden;
  let lastPerf = performance.now();
  let simTime = 0;
  let scrollVelocity = 0;
  const ringAngleAccel = new Float32Array(30);
  const ringAngleCurr = new Float32Array(30);
  const ripples: Array<{ start: number; strength: number }> = [];
  let targetMouseInf = 0;
  const targetMouse = new Float32Array([999, 999]);
  let pointerDown = false;
  let charged = false;
  let holdProgress = 0;
  let holdGather = 0;
  let scrollKick = 0;
  let releaseWaveStart = -1;
  const perRingCharge = new Float32Array(30);
  const perRingGather = new Float32Array(30);
  const perRingHoldOffset = new Float32Array(30);

  const shouldAnimate = () =>
    inView && tabVisible && allowMotion && !cameraHidden;

  const renderFrame = () => {
    const { x, y, zoom, light } = camera;
    const fitArr = uFitScale.value as Float32Array;
    const centerArr = uCenter.value as Float32Array;
    fitArr[0] = fitX * zoom;
    fitArr[1] = fitY * zoom;
    centerArr[0] = x;
    centerArr[1] = y;
    uLight.value = light / (0.5 * viewW * fitX * zoom);
    uTime.value = simTime;

    renderer.render({
      scene: spiralMesh,
      update: false,
      sort: false,
      frustumCull: false,
    });

    if (alpha && light > 0) {
      const pc = uPunchCenter.value as Float32Array;
      const ph = uPunchHalfSize.value as Float32Array;
      pc[0] = x;
      pc[1] = y;
      ph[0] = light / (0.5 * viewW);
      ph[1] = light / (0.5 * viewH);
      renderer.render({
        scene: punchMesh,
        update: false,
        sort: false,
        frustumCull: false,
        clear: false,
      });
    }
  };

  const stopLoop = () => {
    if (rafId !== 0) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - lastPerf) * 0.001);
    lastPerf = now;
    if (allowMotion) simTime += dt;

    while (ripples.length > 0 && simTime - ripples[0].start >= 1.8) {
      ripples.shift();
    }

    const rStarts = uRippleStarts.value as number[];
    for (let i = 0; i < 16; i++) {
      const r = ripples[i];
      rStarts[i] = r ? r.start : -1;
    }

    uMouseInfluence.value =
      (uMouseInfluence.value as number) +
      (targetMouseInf - (uMouseInfluence.value as number)) * (1 - Math.exp(-6 * dt));

    const posEase = 1 - Math.exp(-14 * dt);
    const mArr = uMouse.value as Float32Array;
    mArr[0] = mArr[0] + (targetMouse[0] - mArr[0]) * posEase;
    mArr[1] = mArr[1] + (targetMouse[1] - mArr[1]) * posEase;

    if (pointerDown) {
      holdProgress = Math.min(1, holdProgress + dt / 0.9);
      holdGather = 1 - (1 - holdGather) * Math.exp(-dt / 4);
      if (!charged && holdProgress >= 1) {
        charged = true;
        emit({ type: "charged" });
      }
    } else {
      holdProgress *= Math.exp(-10 * dt);
      holdGather *= Math.exp(-10 * dt);
    }

    const decay = Math.exp(-10 * dt);
    const releaseElapsed = simTime - releaseWaveStart;
    const waveActive = releaseWaveStart >= 0 && releaseElapsed < 1.8;
    const waveRadius = waveActive
      ? 1.6 * smoothstep(0, 1, releaseElapsed / 1.8) + 0.425
      : Infinity;

    const chargeArr = uRingCharge.value as number[];
    const gatherArr = uRingGather.value as number[];
    for (let i = 0; i < 30; i++) {
      const ring = rings[i];
      if (!ring) continue;
      let ch = perRingCharge[i] ?? 0;
      let g = perRingGather[i] ?? 0;
      if (pointerDown) {
        const k = 1 - Math.exp(-14 * dt);
        ch += (holdProgress - ch) * k;
        g += (smoothstep(0, 1, holdProgress) * holdGather - g) * k;
      } else if (!waveActive || waveRadius >= ring.radius) {
        ch *= decay;
        g *= decay;
      }
      perRingCharge[i] = ch;
      perRingGather[i] = g;
      gatherArr[i] = g;
      const easedCh = smoothstep(0, 1, ch);
      chargeArr[i] = easedCh;
      perRingHoldOffset[i] = (perRingHoldOffset[i] ?? 0) - easedCh * ring.speed * dt;
    }

    scrollVelocity *= Math.exp(-5 * dt);
    const clampedVel = Math.min(40, Math.abs(scrollVelocity));
    scrollKick += (clampedVel - scrollKick) * (1 - Math.exp(-4 * dt));

    const kickEase = 1 - Math.exp(-3 * dt);
    const offsetArr = uRingOffsets.value as number[];
    const { twist } = camera;

    for (let i = 0; i < 30; i++) {
      const ring = rings[i];
      if (!ring) continue;
      let maxRipple = 0;
      for (const r of ripples) {
        const e = simTime - r.start;
        if (e < 0 || e >= 1.8) continue;
        const frac = e / 1.8;
        const rWave = 1.6 * smoothstep(0, 1, frac);
        const envelope =
          (1 - smoothstep(0, 0.425, Math.abs(ring.radius - rWave))) *
          (smoothstep(0, 0.22, frac) * (1 - smoothstep(0.78, 1, frac))) *
          r.strength;
        if (envelope > maxRipple) maxRipple = envelope;
      }
      const dir = Math.sign(ring.speed) || 1;
      ringAngleAccel[i] += (0.55 * maxRipple * dir + ring.speed * scrollKick) * dt;
      ringAngleCurr[i] += (ringAngleAccel[i] - ringAngleCurr[i]) * kickEase;
      offsetArr[i] = ringAngleCurr[i] + (perRingHoldOffset[i] ?? 0) + twist;
    }

    renderFrame();
    rafId = shouldAnimate() ? requestAnimationFrame(tick) : 0;
  };

  const syncLoop = () => {
    if (shouldAnimate()) {
      if (rafId === 0) {
        lastPerf = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    } else {
      stopLoop();
      if (!cameraHidden) renderFrame();
    }
  };

  let pendingResizeOnView = false;
  let resizeTimer: ReturnType<typeof setTimeout> | null = null;
  let pendingDebouncedResize = false;

  const relayoutAndDraw = () => {
    updateViewportFit();
    if (rafId === 0) renderFrame();
  };

  if (allowMotion && init.entrance) {
    ripples.push({ start: 0, strength: 1 });
  } else {
    simTime = 2.3;
  }

  renderFrame();
  emit({ type: "drawn" });
  syncLoop();

  return {
    receive(msg) {
      switch (msg.type) {
        case "size":
          viewW = Math.max(1, msg.width);
          viewH = Math.max(1, msg.height);
          if (!inView) {
            pendingResizeOnView = true;
            return;
          }
          if (resizeTimer === null) {
            relayoutAndDraw();
          } else {
            clearTimeout(resizeTimer);
            pendingDebouncedResize = true;
          }
          resizeTimer = setTimeout(() => {
            resizeTimer = null;
            if (pendingDebouncedResize) {
              pendingDebouncedResize = false;
              relayoutAndDraw();
            }
          }, 150);
          break;
        case "atlas":
          atlasTex.image = toPixelBytes(msg.atlas);
          atlasTex.needsUpdate = true;
          renderFrame();
          break;
        case "view":
          inView = msg.inView;
          if (inView && pendingResizeOnView) {
            pendingResizeOnView = false;
            updateViewportFit();
          }
          syncLoop();
          break;
        case "visible":
          tabVisible = msg.visible;
          syncLoop();
          break;
        case "motion":
          allowMotion = msg.allowed;
          syncLoop();
          break;
        case "camera": {
          const revealed = cameraHidden && !msg.camera.hidden;
          camera = msg.camera;
          cameraHidden = msg.camera.hidden;
          if (rafId === 0) syncLoop();
          if (revealed) renderFrame();
          break;
        }
        case "scroll":
          scrollVelocity = msg.velocity;
          break;
        case "pointer": {
          const centerArr = uCenter.value as Float32Array;
          const fitArr = uFitScale.value as Float32Array;
          const ndcX = (msg.x / viewW) * 2 - 1;
          const ndcY = -((msg.y / viewH) * 2 - 1);
          const worldX = (ndcX - centerArr[0]) / fitArr[0];
          const worldY = (ndcY - centerArr[1]) / fitArr[1];
          targetMouse[0] = worldX;
          targetMouse[1] = worldY;
          if (msg.kind === "enter" || targetMouseInf === 0) {
            const mArr = uMouse.value as Float32Array;
            mArr[0] = worldX;
            mArr[1] = worldY;
            targetMouseInf = 1;
          }
          break;
        }
        case "leave":
          targetMouseInf = 0;
          pointerDown = false;
          charged = false;
          break;
        case "down":
          pointerDown = true;
          charged = false;
          break;
        case "up":
          if (!pointerDown) break;
          pointerDown = false;
          if (charged) {
            releaseWaveStart = simTime;
            ripples.push({
              start: simTime,
              strength: 0.7 + 0.6 * holdGather,
            });
            while (ripples.length > 16) ripples.shift();
          }
          charged = false;
          break;
      }
    },
    dispose() {
      stopLoop();
      if (resizeTimer !== null) clearTimeout(resizeTimer);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
