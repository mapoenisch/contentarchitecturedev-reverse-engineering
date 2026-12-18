import { Geometry, Mesh, Program, Renderer, Texture } from "ogl";
import type { AtlasBitmap } from "@/components/webgl/atlases";
import { CLAIMS_ATLAS_COLS } from "@/components/webgl/atlases";
import {
  QUAD_POSITIONS,
  QUAD_UVS,
  hexToRgbNorm,
} from "@/components/webgl/constants";

export interface GlyphFieldLayoutConfig {
  backgroundOnly: boolean;
  imageFit: "cover" | "contain";
  modelLayout: "right" | "bottom";
  modelMaxWidth: number;
  modelInsetTop: number;
  modelInsetBottom: number;
}

export interface GlyphFieldInit {
  atlas: AtlasBitmap;
  brightness: Uint8Array;
  phrase: Uint8Array;
  glyphCount: number;
  glyphAspect: number;
  sourceAspect: number;
  modelCols: number;
  modelRows: number;
  backgroundColor: string;
  color: string;
  layout: GlyphFieldLayoutConfig;
  travel: number | null;
  maxFps: number;
  width: number;
  height: number;
  dpr: number;
  visible: boolean;
  allowMotion: boolean;
}

export type GlyphFieldMessage =
  | { type: "size"; width: number; height: number }
  | { type: "layout"; layout: GlyphFieldLayoutConfig }
  | { type: "atlas"; atlas: AtlasBitmap }
  | { type: "maxFps"; maxFps: number }
  | { type: "view"; inView: boolean }
  | { type: "visible"; visible: boolean }
  | { type: "motion"; allowed: boolean }
  | { type: "entrance"; mode: "play" | "skip" }
  | { type: "travel"; px: number }
  | { type: "pointer"; kind: "enter" | "move" | "click"; x: number; y: number }
  | { type: "leave" };

export type StageEvent =
  | { type: "store"; width: number; height: number }
  | { type: "drawn" }
  | { type: "charged" };

export interface StageHandle {
  receive: (msg: GlyphFieldMessage) => void;
  dispose: () => void;
}

function buildVertexShader(glyphAspect: number): string {
  return `#version 300 es
precision highp float;
precision highp sampler2D;

in vec2 position;
in vec2 uv;

uniform vec2 uGridSize;
uniform vec2 uAtlasGrid;
uniform float uTime;
uniform float uRowOffset;
uniform float uRowShift;
uniform sampler2D tPhrase;
uniform float uPhraseLen;
uniform vec2 uModelStart;
uniform vec2 uModelSize;
uniform vec2 uModelUVScale;
uniform vec2 uModelUVOffset;
uniform float uBackgroundBrightness;
uniform float uBackgroundTwinkle;
uniform sampler2D tSourceBrightness;
uniform vec2 uEntranceCenter;
uniform float uEntranceStart;
uniform vec2 uMouse;
uniform float uMouseInfluence;
uniform float uMouseRadius;
uniform float uRippleMaxRadius;
uniform float uRippleWidth;
uniform float uRippleStarts[16];
uniform vec2 uRippleCenters[16];
uniform float uActiveRippleCount;

const float RIPPLE_DURATION_S = 1.8000;
const float ENTRANCE_FADE_S = 0.5000;
const float GLYPH_ASPECT_S = ${glyphAspect.toFixed(4)};
const float RIPPLE_SCALE_BOOST_S = 0.0000;
const float GENTLE_FLIP_OSC_HZ_S = 0.1800;
const float GENTLE_FLIP_THRESHOLD_S = 0.9850;
const float GENTLE_FLIP_SCRAMBLE_HZ_S = 2.5000;

out vec2 vUv;
out float vOpacity;

float screenDist(vec2 cellOffset) {
  cellOffset.y /= GLYPH_ASPECT_S;
  return length(cellOffset);
}

float cellHash(vec2 cell) {
  return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}

float hash1D(float x) {
  return fract(sin(x * 12.9898) * 43758.5453);
}

float pickRandomGlyph(float seed, float numGlyphs) {
  return 1.0 + floor(hash1D(seed) * (numGlyphs - 1.0));
}

void main() {
  int instanceID = gl_InstanceID;
  int cols = int(uGridSize.x);
  vec2 cell = vec2(float(instanceID % cols), float(instanceID / cols));
  vec2 field = cell + vec2(0.0, uRowOffset);

  vec2 modelOffset = cell - uModelStart;
  bool inModel = modelOffset.x >= 0.0 && modelOffset.x < uModelSize.x
              && modelOffset.y >= 0.0 && modelOffset.y < uModelSize.y;

  int activeRippleCount = int(uActiveRippleCount);
  float rippleInfluence = 0.0;
  for (int r = 0; r < 16; r++) {
    if (r >= activeRippleCount) break;
    float start = uRippleStarts[r];
    float elapsed = uTime - start;
    if (elapsed < 0.0 || elapsed >= RIPPLE_DURATION_S) continue;
    float t = elapsed / RIPPLE_DURATION_S;
    float waveRadius = smoothstep(0.0, 1.0, t) * uRippleMaxRadius;
    float distToCenter = screenDist(cell - uRippleCenters[r]);
    float bell = 1.0 - smoothstep(0.0, uRippleWidth * 0.5, abs(distToCenter - waveRadius));
    float lifeFade = smoothstep(0.0, 0.22, t) * (1.0 - smoothstep(0.78, 1.0, t));
    rippleInfluence = max(rippleInfluence, bell * lifeFade);
  }

  float mouseDist = screenDist(cell - uMouse);
  float hoverInfluence = (1.0 - smoothstep(0.0, uMouseRadius, mouseDist)) * uMouseInfluence;
  float threshold = cellHash(field);
  float dimMask = step(threshold, hoverInfluence * 2.5) * step(0.001, hoverInfluence);
  float boostMask = step(threshold, rippleInfluence * 0.5) * step(0.001, rippleInfluence);

  float rowPhraseOffset = floor(hash1D(field.y + 0.5) * uPhraseLen);
  float baseCharIdx = floor(
    texelFetch(tPhrase, ivec2(int(mod(field.x + rowPhraseOffset, uPhraseLen)), 0), 0).r * 255.0 + 0.5
  );
  float numAtlasGlyphs = uAtlasGrid.x * uAtlasGrid.y;

  float flipPhase = uTime * GENTLE_FLIP_OSC_HZ_S + threshold * 6.2831853;
  float flipActive = step(GENTLE_FLIP_THRESHOLD_S, sin(flipPhase) * 0.5 + 0.5) * max(float(inModel), uBackgroundTwinkle);
  float flipFrame = floor(uTime * GENTLE_FLIP_SCRAMBLE_HZ_S);
  float flipChar = pickRandomGlyph(threshold * 17.13 + flipFrame * 1.7, numAtlasGlyphs);
  float charIdx = mix(baseCharIdx, flipChar, flipActive);

  float scrambleFrame = floor(uTime * 24.0);
  float scrambleChar = pickRandomGlyph(threshold * 7.13 + scrambleFrame, numAtlasGlyphs);
  charIdx = mix(charIdx, scrambleChar, boostMask);
  charIdx = clamp(charIdx, 0.0, numAtlasGlyphs - 1.0);

  float atlasCol = mod(charIdx, uAtlasGrid.x);
  float atlasRow = floor(charIdx / uAtlasGrid.x);
  vUv = vec2((atlasCol + uv.x) / uAtlasGrid.x, (atlasRow + (1.0 - uv.y)) / uAtlasGrid.y);

  float brightness = uBackgroundBrightness;
  if (inModel) {
    vec2 modelUV = (modelOffset + 0.5) / uModelSize;
    modelUV = modelUV * uModelUVScale + uModelUVOffset;
    brightness = max(uBackgroundBrightness, texture(tSourceBrightness, modelUV).r);
  }

  float baseOpacity = pow(brightness, 0.6);
  float effectiveOpacity = baseOpacity * (1.0 - hoverInfluence);
  effectiveOpacity = mix(effectiveOpacity, 0.0, dimMask);
  effectiveOpacity = mix(effectiveOpacity, 1.0, boostMask);

  float entranceAlpha = 1.0;
  if (uEntranceStart > -1e8) {
    float arrivalDist = screenDist(cell - uEntranceCenter);
    float arrivalFrac = clamp((arrivalDist - uRippleWidth * 0.5) / uRippleMaxRadius, 0.0, 1.0);
    float invSmoothArg = clamp(1.0 - 2.0 * arrivalFrac, -1.0, 1.0);
    float arrival = (0.5 - sin(asin(invSmoothArg) / 3.0)) * RIPPLE_DURATION_S;
    entranceAlpha = clamp((uTime - uEntranceStart - arrival) / ENTRANCE_FADE_S, 0.0, 1.0);
  }
  vOpacity = effectiveOpacity * entranceAlpha;

  vec2 cellSize = 2.0 / uGridSize;
  vec2 cellCenter = -1.0 + (cell + 0.5) * cellSize;
  cellCenter.y = -cellCenter.y + uRowShift * cellSize.y;

  float scaleBoost = 1.0 + rippleInfluence * RIPPLE_SCALE_BOOST_S;
  vec2 worldPos = cellCenter + position * cellSize * scaleBoost;
  gl_Position = vec4(worldPos, 0.0, 1.0);
}`;
}

const FRAGMENT_SHADER = `#version 300 es
precision mediump float;

uniform sampler2D tAtlas;
uniform vec3 uColor;

in vec2 vUv;
in float vOpacity;

out vec4 fragColor;

void main() {
  vec4 sampled = texture(tAtlas, vUv);
  fragColor = vec4(uColor, sampled.a * vOpacity);
}`;

function toPixelBytes(atlas: AtlasBitmap): Uint8Array {
  return new Uint8Array(atlas.pixels.buffer, atlas.pixels.byteOffset, atlas.pixels.byteLength);
}

export function createGlyphFieldStage(
  canvas: HTMLCanvasElement,
  init: GlyphFieldInit,
  emit: (event: StageEvent) => void
): StageHandle | null {
  const probe = canvas.getContext("webgl2", {
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
    alpha: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: false,
  });
  if (!probe) return null;

  const { glyphAspect, sourceAspect, modelCols, modelRows, phrase } = init;
  const atlasRows = Math.ceil(init.glyphCount / CLAIMS_ATLAS_COLS);
  const hasTravel = init.travel !== null;
  let layout = init.layout;
  let maxFps = init.maxFps;

  const renderer = new Renderer({
    canvas,
    webgl: 2,
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
    dpr: init.dpr,
  });

  const gl = renderer.gl;
  const [bgR, bgG, bgB] = hexToRgbNorm(init.backgroundColor);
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

  const brightnessTex = new Texture(gl, {
    image: init.brightness,
    width: modelCols,
    height: modelRows,
    format: WebGL2RenderingContext.RED,
    internalFormat: WebGL2RenderingContext.R8,
    unpackAlignment: 1,
    generateMipmaps: false,
    premultiplyAlpha: false,
    flipY: false,
    minFilter: gl.LINEAR,
    magFilter: gl.LINEAR,
    wrapS: gl.CLAMP_TO_EDGE,
    wrapT: gl.CLAMP_TO_EDGE,
  });

  const phraseTex = new Texture(gl, {
    image: phrase,
    width: phrase.length,
    height: 1,
    format: WebGL2RenderingContext.RED,
    internalFormat: WebGL2RenderingContext.R8,
    unpackAlignment: 1,
    generateMipmaps: false,
    premultiplyAlpha: false,
    flipY: false,
    minFilter: gl.NEAREST,
    magFilter: gl.NEAREST,
    wrapS: gl.CLAMP_TO_EDGE,
    wrapT: gl.CLAMP_TO_EDGE,
  });

  const geometry = new Geometry(gl, {
    position: { size: 2, data: QUAD_POSITIONS },
    uv: { size: 2, data: QUAD_UVS },
    aInstance: { instanced: 1, size: 1, data: new Float32Array(1) },
  });

  const program = new Program(gl, {
    vertex: buildVertexShader(glyphAspect),
    fragment: FRAGMENT_SHADER,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    cullFace: 0,
    uniforms: {
      tAtlas: { value: atlasTex },
      uColor: { value: new Float32Array(hexToRgbNorm(init.color)) },
      tSourceBrightness: { value: brightnessTex },
      uGridSize: { value: new Float32Array([1, 1]) },
      uAtlasGrid: { value: new Float32Array([CLAIMS_ATLAS_COLS, atlasRows]) },
      uModelStart: { value: new Float32Array([0, 0]) },
      uModelSize: { value: new Float32Array([1, 1]) },
      uModelUVScale: { value: new Float32Array([1, 1]) },
      uModelUVOffset: { value: new Float32Array([0, 0]) },
      uEntranceCenter: { value: new Float32Array([0, 0]) },
      uEntranceStart: { value: 1e9 },
      uBackgroundBrightness: { value: 0.01 },
      uBackgroundTwinkle: { value: 0 },
      tPhrase: { value: phraseTex },
      uPhraseLen: { value: phrase.length },
      uTime: { value: 0 },
      uRowOffset: { value: 0 },
      uRowShift: { value: 0 },
      uMouse: { value: new Float32Array([-999, -999]) },
      uMouseInfluence: { value: 0 },
      uMouseRadius: { value: 1 },
      uRippleMaxRadius: { value: 1 },
      uRippleWidth: { value: 1 },
      uRippleStarts: { value: Array<number>(16).fill(-1) },
      uRippleCenters: { value: Array.from({ length: 16 }, () => [0, 0]) },
      uActiveRippleCount: { value: 0 },
    },
  });

  const mesh = new Mesh(gl, { geometry, program, frustumCulled: false });

  if (!gl.getProgramParameter(program.program, gl.LINK_STATUS)) {
    console.error("[GlyphField] shader link failed", {
      vsLog: gl.getShaderInfoLog(program.vertexShader),
      fsLog: gl.getShaderInfoLog(program.fragmentShader),
      linkLog: gl.getProgramInfoLog(program.program),
    });
    return null;
  }

  const uTime = program.uniforms.uTime;
  const uGridSize = program.uniforms.uGridSize;
  const uModelStart = program.uniforms.uModelStart;
  const uModelSize = program.uniforms.uModelSize;
  const uModelUVScale = program.uniforms.uModelUVScale;
  const uModelUVOffset = program.uniforms.uModelUVOffset;
  const uEntranceCenter = program.uniforms.uEntranceCenter;
  const uEntranceStart = program.uniforms.uEntranceStart;
  const uMouseRadius = program.uniforms.uMouseRadius;
  const uRippleMaxRadius = program.uniforms.uRippleMaxRadius;
  const uRippleWidth = program.uniforms.uRippleWidth;
  const uMouse = program.uniforms.uMouse;
  const uMouseInfluence = program.uniforms.uMouseInfluence;
  const uRippleStarts = program.uniforms.uRippleStarts;
  const uRippleCenters = program.uniforms.uRippleCenters;
  const uActiveRippleCount = program.uniforms.uActiveRippleCount;
  const uBackgroundTwinkle = program.uniforms.uBackgroundTwinkle;
  const uRowOffset = program.uniforms.uRowOffset;
  const uRowShift = program.uniforms.uRowShift;

  let viewW = Math.max(1, init.width);
  let viewH = Math.max(1, init.height);
  let cellW = 1;
  let cellH = 14;
  let cols = 1;
  let rows = 1;
  let storeW = 0;
  let storeH = 0;

  const resize = (extraRows = 0): boolean => {
    cellH = 14;
    cellW = cellH * glyphAspect;
    cols = Math.max(8, Math.round(viewW / cellW));
    cellW = viewW / cols;

    let canvasHeightPx: number;
    if (layout.backgroundOnly) {
      const neededRows = Math.max(8, Math.ceil(viewH / cellH) + (hasTravel ? 1 : 0));
      if (neededRows > rows || rows - neededRows > 32) {
        rows = 16 * Math.ceil((neededRows + extraRows) / 16);
      }
      canvasHeightPx = rows * cellH;
    } else {
      rows = Math.max(8, Math.round(viewH / cellH));
      cellH = viewH / rows;
      canvasHeightPx = Math.max(1, Math.floor(viewH));
    }

    const canvasWidthPx = Math.max(1, Math.floor(viewW));
    const sizeChanged = canvasWidthPx !== storeW || canvasHeightPx !== storeH;
    if (sizeChanged) {
      storeW = canvasWidthPx;
      storeH = canvasHeightPx;
      renderer.setSize(canvasWidthPx, canvasHeightPx);
      emit({ type: "store", width: canvasWidthPx, height: canvasHeightPx });
    }

    let modelStartX = 0;
    let modelStartY = 0;
    let modelSizeX = 0;
    let modelSizeY = 0;
    let uvScaleX = 1;
    let uvScaleY = 1;
    let uvOffsetX = 0;
    let uvOffsetY = 0;

    if (layout.backgroundOnly) {
      modelStartX = 0;
      modelStartY = 0;
      modelSizeX = 0;
      modelSizeY = 0;
    } else if (layout.imageFit === "cover") {
      modelSizeX = cols;
      modelSizeY = rows;
      const gridAspect = (cols * glyphAspect) / rows;
      if (sourceAspect > gridAspect) {
        uvScaleX = gridAspect / sourceAspect;
        uvOffsetX = (1 - uvScaleX) / 2;
      } else {
        uvScaleY = sourceAspect / gridAspect;
        uvOffsetY = (1 - uvScaleY) / 2;
      }
    } else {
      const aspectRatio = sourceAspect / glyphAspect;
      const maxModelCols = cols * Math.min(1, Math.max(0.05, layout.modelMaxWidth));
      const topRows = Math.round(layout.modelInsetTop / cellH);
      const bottomRows = Math.round(layout.modelInsetBottom / cellH);
      const availableRows = Math.max(1, rows - topRows - bottomRows);
      const fitRows = Math.min(availableRows, maxModelCols / aspectRatio);
      modelSizeY = Math.max(1, Math.round(fitRows));
      modelSizeX = Math.max(1, Math.min(cols, Math.round(fitRows * aspectRatio)));

      if (layout.modelLayout === "bottom") {
        modelStartX = Math.round((cols - modelSizeX) / 2);
        modelStartY = rows - bottomRows - modelSizeY;
      } else {
        modelStartX = cols - modelSizeX;
        modelStartY = topRows + Math.round((availableRows - modelSizeY) / 2);
      }
    }

    (uGridSize.value as Float32Array)[0] = cols;
    (uGridSize.value as Float32Array)[1] = rows;
    (uModelStart.value as Float32Array)[0] = modelStartX;
    (uModelStart.value as Float32Array)[1] = modelStartY;
    (uModelSize.value as Float32Array)[0] = modelSizeX;
    (uModelSize.value as Float32Array)[1] = modelSizeY;
    (uModelUVScale.value as Float32Array)[0] = uvScaleX;
    (uModelUVScale.value as Float32Array)[1] = uvScaleY;
    (uModelUVOffset.value as Float32Array)[0] = uvOffsetX;
    (uModelUVOffset.value as Float32Array)[1] = uvOffsetY;
    uBackgroundTwinkle.value = layout.backgroundOnly ? 1 : 0;

    (uEntranceCenter.value as Float32Array)[0] = layout.backgroundOnly
      ? cols / 2
      : modelStartX + modelSizeX / 2;
    (uEntranceCenter.value as Float32Array)[1] = layout.backgroundOnly
      ? Math.min(rows, viewH / cellH) / 2
      : modelStartY + modelSizeY / 2;

    const halfCols = cols / 2;
    uMouseRadius.value = 0.35 * halfCols;
    uRippleMaxRadius.value = 1.6 * halfCols;
    uRippleWidth.value = 0.85 * halfCols;

    geometry.setInstancedCount(cols * rows);
    return sizeChanged;
  };

  resize();

  let rafId = 0;
  let inView = true;
  let tabVisible = init.visible;
  let allowMotion = init.allowMotion;
  let lastPerf = performance.now();
  let simTime = 0;
  const ripples: Array<{ start: number; centerX: number; centerY: number }> = [];
  let targetMouseInfluence = 0;
  const targetMouse = new Float32Array([-999, -999]);
  let lastDrawTime = -Infinity;
  let pendingResizeOnView = false;
  let resizeTimer: ReturnType<typeof setTimeout> | null = null;
  let pendingDebouncedResize = false;
  let entranceHandled = false;

  const renderFrame = () => {
    uTime.value = simTime;
    renderer.render({ scene: mesh, update: false, sort: false, frustumCull: false });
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

    while (ripples[0] && simTime - ripples[0].start >= 1.8) {
      ripples.shift();
    }

    const starts = uRippleStarts.value as number[];
    const centers = uRippleCenters.value as number[][];
    for (let i = 0; i < 16; i++) {
      const centerSlot = centers[i];
      if (!centerSlot) continue;
      const r = ripples[i];
      starts[i] = r ? r.start : -1;
      centerSlot[0] = r?.centerX ?? 0;
      centerSlot[1] = r?.centerY ?? 0;
    }
    uActiveRippleCount.value = ripples.length;

    const entStart = uEntranceStart.value as number;
    if (entStart > -1e8 && entStart < 1e8 && simTime - entStart > 2.35) {
      uEntranceStart.value = -1e9;
    }

    const infEase = 1 - Math.exp(-6 * dt);
    uMouseInfluence.value =
      (uMouseInfluence.value as number) +
      (targetMouseInfluence - (uMouseInfluence.value as number)) * infEase;

    const posEase = 1 - Math.exp(-14 * dt);
    const mArr = uMouse.value as Float32Array;
    mArr[0] = mArr[0] + (targetMouse[0] - mArr[0]) * posEase;
    mArr[1] = mArr[1] + (targetMouse[1] - mArr[1]) * posEase;

    const isInteractiveFrame =
      ripples.length > 0 ||
      (uMouseInfluence.value as number) > 0.001 ||
      (entStart > -1e8 && entStart < 1e8);

    if (!maxFps || isInteractiveFrame || now - lastDrawTime >= 1000 / maxFps) {
      lastDrawTime = now;
      renderFrame();
    }

    rafId = inView && tabVisible && allowMotion ? requestAnimationFrame(tick) : 0;
  };

  const syncLoop = () => {
    if (inView && tabVisible && allowMotion) {
      if (rafId === 0) {
        lastPerf = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    } else {
      stopLoop();
      renderFrame();
    }
  };

  const relayoutAndDraw = (extraRows = 0) => {
    if (resize(extraRows) || rafId === 0) {
      renderFrame();
    }
  };

  const updateTravel = (px: number) => {
    const row = px / cellH;
    uRowOffset.value = Math.floor(row);
    uRowShift.value = row - Math.floor(row);
  };

  if (init.travel !== null) {
    updateTravel(init.travel);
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
            relayoutAndDraw(16);
          } else {
            if (layout.backgroundOnly && viewH > storeH) relayoutAndDraw(16);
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
        case "layout":
          layout = msg.layout;
          relayoutAndDraw();
          break;
        case "atlas":
          atlasTex.image = toPixelBytes(msg.atlas);
          atlasTex.width = msg.atlas.width;
          atlasTex.height = msg.atlas.height;
          atlasTex.needsUpdate = true;
          renderFrame();
          break;
        case "maxFps":
          maxFps = msg.maxFps;
          break;
        case "view":
          inView = msg.inView;
          if (inView && pendingResizeOnView) {
            pendingResizeOnView = false;
            relayoutAndDraw();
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
        case "entrance":
          if (entranceHandled) break;
          entranceHandled = true;
          if (msg.mode === "skip") {
            uEntranceStart.value = -1e9;
            break;
          }
          uEntranceStart.value = simTime;
          ripples.push({
            start: simTime,
            centerX: (uEntranceCenter.value as Float32Array)[0],
            centerY: (uEntranceCenter.value as Float32Array)[1],
          });
          break;
        case "travel":
          updateTravel(msg.px);
          lastDrawTime = performance.now();
          renderFrame();
          break;
        case "pointer": {
          const cx = msg.x / cellW;
          const cy = msg.y / cellH;
          if (msg.kind === "click") {
            ripples.push({ start: simTime, centerX: cx, centerY: cy });
            while (ripples.length > 16) ripples.shift();
            break;
          }
          targetMouse[0] = cx;
          targetMouse[1] = cy;
          if (msg.kind === "enter" || targetMouseInfluence === 0) {
            const mArr = uMouse.value as Float32Array;
            mArr[0] = cx;
            mArr[1] = cy;
            targetMouseInfluence = 1;
          }
          break;
        }
        case "leave":
          targetMouseInfluence = 0;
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
