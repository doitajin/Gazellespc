"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { useTheme } from "@/components/theme-provider";
import { detectSoftwareWebGL, scheduleAfterDraw } from "./hero-shader-presets";
import {
  OMAN_COORDINATES,
  computeOrbitalSlotAngle,
  computeShortestAngleDelta,
  getGlobeTargetYawForLon,
  getTargetRingRotationForIndex,
  globeLatLonToUv,
  latLonToGlobeVector,
  resolveFrontIndexFromAngle,
  type ShowcaseProjectItem,
} from "@/lib/orbital-showcase-math";

interface OrbitalShowcaseCanvasProps {
  projects: ShowcaseProjectItem[];
  activeProjectIndex: number;
  isPaused: boolean;
  isRtl: boolean;
  onSelectProject: (index: number) => void;
  onHoverPauseChange?: (hovered: boolean) => void;
  onFocusIndexDrift?: (index: number) => void;
}

const _raycaster = new THREE.Raycaster();
const _pointerNdc = new THREE.Vector2();
const _targetBgColor = new THREE.Color();
const _darkBgColor = new THREE.Color("#070b15");
const _lightBgColor = new THREE.Color("#eef3fa");
const _activeAccentColor = new THREE.Color("#5196fe");
const _upAxis = new THREE.Vector3(0, 1, 0);

interface MonitorBundle {
  group: THREE.Group;
  frameMat: THREE.MeshStandardMaterial;
  screenTexture: THREE.CanvasTexture;
  accentMat: THREE.MeshStandardMaterial;
  baseY: number;
  slotAngle: number;
}

// Simplified [lon, lat] continental outlines so grid lines & Oman beacon align 1:1
const CONTINENT_POLYGONS: Array<Array<[number, number]>> = [
  // North America
  [
    [-168, 66], [-152, 71], [-130, 70], [-102, 72], [-82, 68], [-62, 54],
    [-68, 44], [-80, 26], [-88, 21], [-83, 10], [-78, 8], [-92, 14],
    [-106, 20], [-116, 32], [-125, 48], [-146, 60], [-164, 56],
  ],
  // South America
  [
    [-78, 10], [-68, 12], [-50, 1], [-35, -6], [-39, -18], [-48, -28],
    [-60, -40], [-68, -54], [-74, -46], [-72, -20], [-81, -5],
  ],
  // Europe
  [
    [-10, 36], [-9, 43], [-2, 49], [6, 54], [10, 58], [24, 70], [42, 68],
    [52, 56], [40, 44], [26, 40], [16, 38], [6, 43], [0, 38],
  ],
  // Africa
  [
    [-16, 15], [-12, 28], [-5, 36], [10, 37], [25, 32], [33, 30], [42, 12],
    [51, 11], [41, -2], [38, -18], [28, -33], [18, -34], [13, -18],
    [9, 4], [-5, 5], [-16, 12],
  ],
  // Arabian Peninsula (explicit Oman coastline bulge around ~58E, 20-24N)
  [
    [34, 30], [39, 32], [46, 30], [50, 27], [56, 26], [59.8, 22.6],
    [58.5, 19.5], [53.2, 16.6], [44.2, 12.6], [40, 20], [35.5, 27],
  ],
  // Asia
  [
    [46, 36], [54, 42], [68, 56], [85, 72], [116, 73], [148, 66], [170, 65],
    [160, 54], [136, 44], [128, 35], [122, 24], [108, 16], [103, 2],
    [96, 14], [88, 22], [78, 8], [72, 20], [62, 25], [52, 29],
  ],
  // Australia
  [
    [114, -22], [130, -12], [142, -11], [153, -26], [148, -38], [136, -35],
    [122, -34], [114, -28],
  ],
  // Greenland
  [
    [-52, 60], [-42, 60], [-20, 72], [-28, 82], [-58, 80], [-62, 70],
  ],
];

function resolveCanvasSafeImageUrl(rawUrl: string): string {
  if (!rawUrl) return rawUrl;
  if (rawUrl.startsWith("http://") || rawUrl.startsWith("https://")) {
    return `/_next/image?url=${encodeURIComponent(rawUrl)}&w=828&q=75`;
  }
  return rawUrl;
}

function createRoundedFrameGeometry(
  width: number,
  height: number,
  depth: number,
  radius: number,
  isSoftwareGl: boolean,
) {
  const w = width * 0.5;
  const h = height * 0.5;
  const r = Math.min(radius, w * 0.4, h * 0.4);

  const shape = new THREE.Shape();
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.026,
    bevelSize: 0.022,
    bevelSegments: isSoftwareGl ? 1 : 2,
    curveSegments: isSoftwareGl ? 4 : 7,
  });
  geom.center();
  return geom;
}

function createGroundShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);
    const cx = 256;
    const cy = 256;

    const grad = ctx.createRadialGradient(cx, cy, 18, cx, cy, 244);
    grad.addColorStop(0, "rgba(18, 36, 68, 0.30)");
    grad.addColorStop(0.42, "rgba(81, 150, 254, 0.14)");
    grad.addColorStop(0.75, "rgba(81, 150, 254, 0.04)");
    grad.addColorStop(1, "rgba(81, 150, 254, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDigitalGlobeTexture(maxAniso: number): {
  colorMap: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
} {
  const w = 1024;
  const h = 512;

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext("2d");

  const emissiveCanvas = document.createElement("canvas");
  emissiveCanvas.width = w;
  emissiveCanvas.height = h;
  const eCtx = emissiveCanvas.getContext("2d");

  const toCanvasXY = (lat: number, lon: number): [number, number] => {
    const { u, v } = globeLatLonToUv(lat, lon);
    return [u * w, (1 - v) * h];
  };

  if (ctx && eCtx) {
    // Deep ocean slate base
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, h);
    oceanGrad.addColorStop(0, "#081224");
    oceanGrad.addColorStop(0.5, "#0d2040");
    oceanGrad.addColorStop(1, "#081224");
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, w, h);

    eCtx.fillStyle = "#000000";
    eCtx.fillRect(0, 0, w, h);

    // Continental landmass silhouettes
    for (const poly of CONTINENT_POLYGONS) {
      ctx.beginPath();
      eCtx.beginPath();
      poly.forEach(([lon, lat], idx) => {
        const [px, py] = toCanvasXY(lat, lon);
        if (idx === 0) {
          ctx.moveTo(px, py);
          eCtx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
          eCtx.lineTo(px, py);
        }
      });
      ctx.closePath();
      eCtx.closePath();

      ctx.fillStyle = "rgba(44, 110, 206, 0.34)";
      ctx.fill();
      ctx.strokeStyle = "rgba(130, 194, 255, 0.56)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      eCtx.fillStyle = "rgba(45, 115, 220, 0.24)";
      eCtx.fill();
      eCtx.strokeStyle = "rgba(110, 185, 255, 0.6)";
      eCtx.lineWidth = 1.5;
      eCtx.stroke();
    }

    // Crisp Latitude & Longitude Grid Lines (every 15 deg)
    for (let lon = -180; lon <= 180; lon += 15) {
      const [x] = toCanvasXY(0, lon);
      const isPrime = lon === 0;
      ctx.strokeStyle = isPrime
        ? "rgba(132, 198, 255, 0.62)"
        : "rgba(96, 165, 250, 0.28)";
      ctx.lineWidth = isPrime ? 1.8 : 1;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();

      eCtx.strokeStyle = isPrime
        ? "rgba(110, 185, 255, 0.68)"
        : "rgba(81, 150, 254, 0.32)";
      eCtx.lineWidth = isPrime ? 1.6 : 0.9;
      eCtx.beginPath();
      eCtx.moveTo(x, 0);
      eCtx.lineTo(x, h);
      eCtx.stroke();
    }

    for (let lat = -75; lat <= 75; lat += 15) {
      const [, y] = toCanvasXY(lat, 0);
      const isEquator = lat === 0;
      ctx.strokeStyle = isEquator
        ? "rgba(132, 198, 255, 0.68)"
        : "rgba(96, 165, 250, 0.28)";
      ctx.lineWidth = isEquator ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();

      eCtx.strokeStyle = isEquator
        ? "rgba(110, 185, 255, 0.72)"
        : "rgba(81, 150, 254, 0.32)";
      eCtx.lineWidth = isEquator ? 1.8 : 0.9;
      eCtx.beginPath();
      eCtx.moveTo(0, y);
      eCtx.lineTo(w, y);
      eCtx.stroke();
    }

    // Subtle grid intersection nodes
    for (let lon = -165; lon <= 165; lon += 30) {
      for (let lat = -60; lat <= 60; lat += 30) {
        const [gx, gy] = toCanvasXY(lat, lon);
        ctx.fillStyle = "rgba(155, 210, 255, 0.42)";
        ctx.beginPath();
        ctx.arc(gx, gy, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Highlighted Oman / Muscat surface glow reticle directly on globe texture
    const [omanX, omanY] = toCanvasXY(OMAN_COORDINATES.lat, OMAN_COORDINATES.lon);
    const omanGlow = ctx.createRadialGradient(omanX, omanY, 2, omanX, omanY, 22);
    omanGlow.addColorStop(0, "rgba(125, 225, 255, 0.95)");
    omanGlow.addColorStop(0.45, "rgba(81, 150, 254, 0.45)");
    omanGlow.addColorStop(1, "rgba(81, 150, 254, 0)");
    ctx.fillStyle = omanGlow;
    ctx.beginPath();
    ctx.arc(omanX, omanY, 22, 0, Math.PI * 2);
    ctx.fill();

    const omanEmissiveGlow = eCtx.createRadialGradient(omanX, omanY, 2, omanX, omanY, 22);
    omanEmissiveGlow.addColorStop(0, "rgba(180, 235, 255, 1)");
    omanEmissiveGlow.addColorStop(0.45, "rgba(81, 150, 254, 0.6)");
    omanEmissiveGlow.addColorStop(1, "rgba(81, 150, 254, 0)");
    eCtx.fillStyle = omanEmissiveGlow;
    eCtx.beginPath();
    eCtx.arc(omanX, omanY, 22, 0, Math.PI * 2);
    eCtx.fill();
  }

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = maxAniso;
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.ClampToEdgeWrapping;

  const emissiveMap = new THREE.CanvasTexture(emissiveCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = maxAniso;
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.ClampToEdgeWrapping;

  return { colorMap, emissiveMap };
}

function paintProjectCanvas(
  canvas: HTMLCanvasElement,
  project: ShowcaseProjectItem,
  index: number,
  loadedImage?: HTMLImageElement,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, "#0b1222");
  bgGrad.addColorStop(1, "#131e36");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  if (loadedImage && loadedImage.naturalWidth > 0) {
    const imgRatio = loadedImage.naturalWidth / loadedImage.naturalHeight;
    const targetRatio = w / h;
    let drawW = w;
    let drawH = h;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > targetRatio) {
      drawW = h * imgRatio;
      offsetX = (w - drawW) * 0.5;
    } else {
      drawH = w / imgRatio;
      offsetY = (h - drawH) * 0.5;
    }
    ctx.drawImage(loadedImage, offsetX, offsetY, drawW, drawH);

    const scrim = ctx.createLinearGradient(0, 0, 0, h);
    scrim.addColorStop(0, "rgba(6, 10, 20, 0.64)");
    scrim.addColorStop(0.55, "rgba(6, 10, 20, 0.56)");
    scrim.addColorStop(1, "rgba(5, 8, 17, 0.94)");
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, w, h);
  } else {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
    ctx.lineWidth = 1;
    for (let x = 32; x < w; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 32; y < h; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }

  ctx.fillStyle = project.accent;
  ctx.fillRect(36, 36, 44, 4);

  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.font = "600 18px sans-serif";
  ctx.fillText(
    `${String(index + 1).padStart(2, "0")}  •  ${project.category.toUpperCase()}`,
    36,
    68,
  );

  ctx.fillStyle = "#ffffff";
  ctx.font = "600 30px sans-serif";
  const words = project.title.split(/\s+/);
  const lines: string[] = [];
  let currentLine = "";
  for (const word of words) {
    const test = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(test).width > w - 72 && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = test;
    }
  }
  if (currentLine) lines.push(currentLine);
  const clamped = lines.slice(0, 2);
  const baseY = h - (project.impact ? 68 : 42) - (clamped.length - 1) * 36;
  clamped.forEach((line, li) => {
    ctx.fillText(line, 36, baseY + li * 36);
  });

  if (project.impact) {
    ctx.fillStyle = project.accent;
    ctx.font = "600 19px sans-serif";
    ctx.fillText(project.impact, 36, h - 30);
  }
}

export default function OrbitalShowcaseCanvas({
  projects,
  activeProjectIndex,
  isPaused,
  isRtl,
  onSelectProject,
  onHoverPauseChange,
  onFocusIndexDrift,
}: OrbitalShowcaseCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const [webglStatus, setWebglStatus] = useState<"active" | "fallback">("active");
  const [isHovered, setIsHovered] = useState(false);

  const activeProjectRef = useRef(activeProjectIndex);
  const isPausedRef = useRef(isPaused);
  const isHoveredRef = useRef(false);
  const isRtlRef = useRef(isRtl);
  const themeRef = useRef<"dark" | "light">(resolvedTheme === "light" ? "light" : "dark");

  const callbacksRef = useRef({
    onSelectProject,
    onHoverPauseChange,
    onFocusIndexDrift,
  });
  callbacksRef.current = {
    onSelectProject,
    onHoverPauseChange,
    onFocusIndexDrift,
  };

  const focusProjectFnRef = useRef<((index: number, instant?: boolean) => void) | null>(null);
  const requestSingleRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    isPausedRef.current = isPaused;
    requestSingleRenderRef.current?.();
  }, [isPaused]);

  useEffect(() => {
    isRtlRef.current = isRtl;
  }, [isRtl]);

  useEffect(() => {
    themeRef.current = resolvedTheme === "light" ? "light" : "dark";
    requestSingleRenderRef.current?.();
  }, [resolvedTheme]);

  useEffect(() => {
    if (activeProjectRef.current !== activeProjectIndex) {
      activeProjectRef.current = activeProjectIndex;
      focusProjectFnRef.current?.(activeProjectIndex, false);
    }
  }, [activeProjectIndex]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || projects.length === 0) return;

    let isDisposed = false;
    let frameId = 0;
    let timerId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let pmremTarget: THREE.WebGLRenderTarget | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];

    const registerTimer = (id: number) => {
      timerId = id;
    };

    try {
      const isSoftwareGl = detectSoftwareWebGL();

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: "high-performance",
        alpha: false,
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
      );
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const domEl = renderer.domElement;
      domEl.style.width = "100%";
      domEl.style.height = "100%";
      domEl.style.display = "block";
      domEl.style.touchAction = "pan-y";
      domEl.setAttribute("aria-hidden", "true");
      host.appendChild(domEl);

      const scene = new THREE.Scene();
      const initialDark = themeRef.current === "dark";
      scene.background = (initialDark ? _darkBgColor : _lightBgColor).clone();
      scene.fog = new THREE.FogExp2(
        initialDark ? _darkBgColor.getHex() : _lightBgColor.getHex(),
        0.025,
      );

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      pmremTarget = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = pmremTarget.texture;
      roomEnv.dispose();
      pmremGenerator.dispose();

      const camera = new THREE.PerspectiveCamera(
        36,
        Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1),
        0.1,
        70,
      );
      camera.position.set(0, 2.75, 10.65);
      camera.lookAt(0, 0.18, 0);

      // 3-point warm/cool studio lighting
      const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
      keyLight.position.set(5.5, 8.0, 6.5);
      if (!isSoftwareGl) {
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 24;
        keyLight.shadow.camera.left = -7;
        keyLight.shadow.camera.right = 7;
        keyLight.shadow.camera.top = 7;
        keyLight.shadow.camera.bottom = -7;
        keyLight.shadow.bias = -0.0005;
        keyLight.shadow.normalBias = 0.02;
      }
      scene.add(keyLight);

      const hemiFill = new THREE.HemisphereLight(0xd6e8ff, 0x16223a, 1.15);
      scene.add(hemiFill);

      const rimLight = new THREE.PointLight(0x5196fe, 14, 18, 1.6);
      rimLight.position.set(-4.5, 2.8, -5.2);
      scene.add(rimLight);

      const frontFill = new THREE.PointLight(0x9ec5ff, 6.5, 14, 1.4);
      frontFill.position.set(0, 0.8, 5.8);
      scene.add(frontFill);

      // Soft radial contact shadow beneath the globe & orbital track
      const plinthTex = createGroundShadowTexture();
      disposableTextures.push(plinthTex);
      const plinthGeom = new THREE.CircleGeometry(5.2, 64);
      disposableGeometries.push(plinthGeom);
      const plinthMat = new THREE.MeshBasicMaterial({
        map: plinthTex,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      });
      disposableMaterials.push(plinthMat);
      const plinthMesh = new THREE.Mesh(plinthGeom, plinthMat);
      plinthMesh.rotation.x = -Math.PI / 2;
      plinthMesh.position.y = -1.72;
      scene.add(plinthMesh);

      const maxAniso = renderer.capabilities.getMaxAnisotropy();

      // =========================================================================
      // CENTRAL DIGITAL GLOBE + OMAN BEACON
      // =========================================================================
      const GLOBE_RADIUS = 1.48;
      const globeTiltGroup = new THREE.Group();
      globeTiltGroup.position.set(0, 0.56, 0);
      globeTiltGroup.rotation.x = 0.16;
      globeTiltGroup.rotation.z = -0.05;
      scene.add(globeTiltGroup);

      const globeSpinGroup = new THREE.Group();
      globeTiltGroup.add(globeSpinGroup);

      const globeWSegs = isSoftwareGl ? 28 : 48;
      const globeHSegs = isSoftwareGl ? 20 : 32;
      const globeGeom = new THREE.SphereGeometry(GLOBE_RADIUS, globeWSegs, globeHSegs);
      disposableGeometries.push(globeGeom);

      const { colorMap: globeColorMap, emissiveMap: globeEmissiveMap } =
        createDigitalGlobeTexture(maxAniso);
      disposableTextures.push(globeColorMap, globeEmissiveMap);

      const globeMat = new THREE.MeshStandardMaterial({
        map: globeColorMap,
        emissiveMap: globeEmissiveMap,
        emissive: new THREE.Color(0x4b93ff),
        emissiveIntensity: 0.62,
        roughness: 0.64,
        metalness: 0.14,
      });
      disposableMaterials.push(globeMat);

      const globeMesh = new THREE.Mesh(globeGeom, globeMat);
      globeMesh.castShadow = !isSoftwareGl;
      globeMesh.receiveShadow = !isSoftwareGl;
      globeSpinGroup.add(globeMesh);

      // Subtle atmospheric rim halo
      const atmosGeom = new THREE.SphereGeometry(
        GLOBE_RADIUS * 1.052,
        isSoftwareGl ? 24 : 40,
        isSoftwareGl ? 16 : 26,
      );
      disposableGeometries.push(atmosGeom);
      const atmosMat = new THREE.MeshBasicMaterial({
        color: 0x5196fe,
        transparent: true,
        opacity: 0.14,
        side: THREE.BackSide,
        depthWrite: false,
      });
      disposableMaterials.push(atmosMat);
      const atmosMesh = new THREE.Mesh(atmosGeom, atmosMat);
      globeSpinGroup.add(atmosMesh);

      // 3D Oman (Muscat) Beacon pinned directly to surface coordinates
      const omanSurfacePos = latLonToGlobeVector(
        OMAN_COORDINATES.lat,
        OMAN_COORDINATES.lon,
        GLOBE_RADIUS + 0.005,
      );
      const omanBeaconGroup = new THREE.Group();
      omanBeaconGroup.position.set(omanSurfacePos.x, omanSurfacePos.y, omanSurfacePos.z);
      const omanNormal = new THREE.Vector3(
        omanSurfacePos.x,
        omanSurfacePos.y,
        omanSurfacePos.z,
      ).normalize();
      omanBeaconGroup.quaternion.setFromUnitVectors(_upAxis, omanNormal);
      globeSpinGroup.add(omanBeaconGroup);

      const beaconMetalMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.72,
        roughness: 0.28,
      });
      const beaconGlowMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.9,
        roughness: 0.18,
        metalness: 0.2,
      });
      const beaconPulseMat = new THREE.MeshBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
      });
      disposableMaterials.push(beaconMetalMat, beaconGlowMat, beaconPulseMat);

      const beaconBaseGeom = new THREE.CylinderGeometry(0.052, 0.068, 0.026, 16);
      const beaconRingGeom = new THREE.TorusGeometry(0.105, 0.013, 8, 28);
      const beaconPulseGeom = new THREE.TorusGeometry(0.16, 0.009, 8, 28);
      const beaconSpireGeom = new THREE.CylinderGeometry(0.014, 0.024, 0.34, 12);
      const beaconOrbGeom = new THREE.SphereGeometry(0.064, 16, 12);
      disposableGeometries.push(
        beaconBaseGeom,
        beaconRingGeom,
        beaconPulseGeom,
        beaconSpireGeom,
        beaconOrbGeom,
      );

      const beaconBaseMesh = new THREE.Mesh(beaconBaseGeom, beaconMetalMat);
      beaconBaseMesh.position.y = 0.012;
      omanBeaconGroup.add(beaconBaseMesh);

      const beaconRingMesh = new THREE.Mesh(beaconRingGeom, beaconGlowMat);
      beaconRingMesh.rotation.x = Math.PI / 2;
      beaconRingMesh.position.y = 0.016;
      omanBeaconGroup.add(beaconRingMesh);

      const beaconPulseMesh = new THREE.Mesh(beaconPulseGeom, beaconPulseMat);
      beaconPulseMesh.rotation.x = Math.PI / 2;
      beaconPulseMesh.position.y = 0.018;
      omanBeaconGroup.add(beaconPulseMesh);

      const beaconSpireMesh = new THREE.Mesh(beaconSpireGeom, beaconMetalMat);
      beaconSpireMesh.position.y = 0.175;
      omanBeaconGroup.add(beaconSpireMesh);

      const beaconOrbMesh = new THREE.Mesh(beaconOrbGeom, beaconGlowMat);
      beaconOrbMesh.position.y = 0.355;
      omanBeaconGroup.add(beaconOrbMesh);

      // =========================================================================
      // SINGLE THIN ORBITAL RING + ROTATING PROJECT MONITORS
      // =========================================================================
      const outerTiltGroup = new THREE.Group();
      outerTiltGroup.rotation.x = 0.08;
      scene.add(outerTiltGroup);

      const outerSpinGroup = new THREE.Group();
      outerTiltGroup.add(outerSpinGroup);

      const OUTER_RADIUS = 3.45;
      const guideRailGeom = new THREE.TorusGeometry(
        OUTER_RADIUS,
        0.02,
        isSoftwareGl ? 8 : 12,
        isSoftwareGl ? 48 : 88,
      );
      disposableGeometries.push(guideRailGeom);
      const guideRailMat = new THREE.MeshStandardMaterial({
        color: 0x455a80,
        metalness: 0.86,
        roughness: 0.22,
      });
      disposableMaterials.push(guideRailMat);
      const guideRailMesh = new THREE.Mesh(guideRailGeom, guideRailMat);
      guideRailMesh.rotation.x = Math.PI / 2;
      guideRailMesh.position.y = -0.68;
      outerSpinGroup.add(guideRailMesh);

      const coreMetalMat = new THREE.MeshStandardMaterial({
        color: 0x2a354d,
        metalness: 0.88,
        roughness: 0.22,
      });
      disposableMaterials.push(coreMetalMat);

      const frameGeom = createRoundedFrameGeometry(1.88, 1.22, 0.09, 0.1, isSoftwareGl);
      const screenGeom = new THREE.PlaneGeometry(1.72, 1.06);
      const glazeGeom = new THREE.PlaneGeometry(1.72, 1.06);
      const accentBarGeom = new THREE.BoxGeometry(1.5, 0.04, 0.125);
      const rearSpineGeom = new THREE.BoxGeometry(0.2, 0.94, 0.12);
      const couplerGeom = new THREE.CylinderGeometry(0.046, 0.064, 0.24, 10);
      const hitProxyGeom = new THREE.BoxGeometry(2.15, 1.55, 0.42);
      disposableGeometries.push(
        frameGeom,
        screenGeom,
        glazeGeom,
        accentBarGeom,
        rearSpineGeom,
        couplerGeom,
        hitProxyGeom,
      );

      const rearSpineMat = new THREE.MeshStandardMaterial({
        color: 0x1b2436,
        metalness: 0.35,
        roughness: 0.62,
      });
      const glazeMat: THREE.Material = isSoftwareGl
        ? new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.14,
            metalness: 0.22,
            transparent: true,
            opacity: 0.09,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -1,
            polygonOffsetUnits: -1,
          })
        : new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            roughness: 0.08,
            metalness: 0.05,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05,
            transparent: true,
            opacity: 0.12,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -1,
            polygonOffsetUnits: -1,
          });
      const hitProxyMat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      disposableMaterials.push(rearSpineMat, glazeMat, hitProxyMat);

      const interactiveTargets: THREE.Object3D[] = [];
      const monitors: MonitorBundle[] = [];

      projects.forEach((project, idx) => {
        const slotAngle = computeOrbitalSlotAngle(idx, projects.length, isRtlRef.current);
        const group = new THREE.Group();
        const baseY = 0.04;
        group.position.set(
          Math.sin(slotAngle) * OUTER_RADIUS,
          baseY,
          Math.cos(slotAngle) * OUTER_RADIUS,
        );
        group.rotation.y = slotAngle;
        outerSpinGroup.add(group);

        const frameMat = new THREE.MeshStandardMaterial({
          color: 0x202c42,
          metalness: 0.84,
          roughness: 0.24,
        });
        disposableMaterials.push(frameMat);
        const frameMesh = new THREE.Mesh(frameGeom, frameMat);
        frameMesh.castShadow = !isSoftwareGl;
        group.add(frameMesh);

        const cardCanvas = document.createElement("canvas");
        cardCanvas.width = 640;
        cardCanvas.height = 400;
        paintProjectCanvas(cardCanvas, project, idx);

        const screenTexture = new THREE.CanvasTexture(cardCanvas);
        screenTexture.colorSpace = THREE.SRGBColorSpace;
        screenTexture.anisotropy = maxAniso;
        disposableTextures.push(screenTexture);

        const screenMat = new THREE.MeshStandardMaterial({
          map: screenTexture,
          roughness: 0.35,
          metalness: 0.08,
        });
        disposableMaterials.push(screenMat);
        const screenMesh = new THREE.Mesh(screenGeom, screenMat);
        screenMesh.position.z = 0.074;
        group.add(screenMesh);

        const img = new window.Image();
        img.onload = () => {
          if (isDisposed) return;
          paintProjectCanvas(cardCanvas, project, idx, img);
          screenTexture.needsUpdate = true;
          requestSingleRenderRef.current?.();
        };
        img.src = resolveCanvasSafeImageUrl(project.image);

        const glazeMesh = new THREE.Mesh(glazeGeom, glazeMat);
        glazeMesh.position.z = 0.08;
        group.add(glazeMesh);

        const accentColor = new THREE.Color(project.accent);
        const accentMat = new THREE.MeshStandardMaterial({
          color: accentColor,
          emissive: accentColor,
          emissiveIntensity: idx === activeProjectRef.current ? 1.5 : 0.25,
          metalness: 0.3,
          roughness: 0.25,
        });
        disposableMaterials.push(accentMat);
        const accentBar = new THREE.Mesh(accentBarGeom, accentMat);
        accentBar.position.set(0, -0.62, 0.025);
        group.add(accentBar);

        const spineMesh = new THREE.Mesh(rearSpineGeom, rearSpineMat);
        spineMesh.position.set(0, -0.04, -0.075);
        group.add(spineMesh);

        const couplerMesh = new THREE.Mesh(couplerGeom, coreMetalMat);
        couplerMesh.position.set(0, -0.71, 0);
        group.add(couplerMesh);

        const hitMesh = new THREE.Mesh(hitProxyGeom, hitProxyMat);
        hitMesh.layers.set(1);
        hitMesh.userData = { kind: "project", index: idx };
        group.add(hitMesh);
        interactiveTargets.push(hitMesh);

        monitors.push({
          group,
          frameMat,
          screenTexture,
          accentMat,
          baseY,
          slotAngle,
        });
      });

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const initialGlobeYaw = getGlobeTargetYawForLon(OMAN_COORDINATES.lon) - 0.24;
      const orbitState = {
        outerAngle: getTargetRingRotationForIndex(
          activeProjectRef.current,
          projects.length,
          0,
          isRtlRef.current,
        ),
        globeAngle: initialGlobeYaw,
        velocity: 0,
        camFocus: 0,
      };
      outerSpinGroup.rotation.y = orbitState.outerAngle;
      globeSpinGroup.rotation.y = orbitState.globeAngle;

      const motionQuery =
        typeof window.matchMedia === "function"
          ? window.matchMedia("(prefers-reduced-motion: reduce)")
          : null;
      let prefersReducedMotion = Boolean(motionQuery?.matches);
      let isVisible = true;
      let isTabHidden = typeof document !== "undefined" ? document.hidden : false;
      let hoveredProjectIdx: number | null = null;
      let lastRaycastMs = 0;
      let elapsedTime = 0;
      let restCameraZ = 10.65;

      const drag = {
        active: false,
        startX: 0,
        lastX: 0,
        lastTime: 0,
        movedPx: 0,
      };

      const cancelScheduled = () => {
        if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
        if (timerId) {
          clearTimeout(timerId);
          timerId = 0;
        }
      };

      const renderSceneOnce = (dt: number) => {
        if (!renderer || isDisposed) return;

        elapsedTime += dt;
        const dark = themeRef.current === "dark";
        _targetBgColor.copy(dark ? _darkBgColor : _lightBgColor);
        if (scene.background instanceof THREE.Color) {
          scene.background.lerp(_targetBgColor, Math.min(1, dt * 8));
        }
        if (scene.fog instanceof THREE.FogExp2) {
          scene.fog.color.lerp(_targetBgColor, Math.min(1, dt * 8));
        }

        const idleActive =
          !prefersReducedMotion &&
          !isPausedRef.current &&
          !isHoveredRef.current &&
          !drag.active &&
          !gsap.isTweening(orbitState);

        const dir = isRtlRef.current ? -1 : 1;
        if (idleActive) {
          orbitState.outerAngle -= dt * 0.14 * dir;
          orbitState.globeAngle += dt * 0.11 * dir;
        }

        if (!drag.active && Math.abs(orbitState.velocity) > 0.0005) {
          orbitState.outerAngle += orbitState.velocity * dt;
          orbitState.velocity *= Math.exp(-4.8 * dt);
          if (Math.abs(orbitState.velocity) <= 0.001) {
            orbitState.velocity = 0;
            const settledIdx = resolveFrontIndexFromAngle(
              orbitState.outerAngle,
              projects.length,
              isRtlRef.current,
            );
            if (settledIdx !== activeProjectRef.current) {
              activeProjectRef.current = settledIdx;
              callbacksRef.current.onFocusIndexDrift?.(settledIdx);
            }
          }
        }

        outerSpinGroup.rotation.y = orbitState.outerAngle;
        globeSpinGroup.rotation.y = orbitState.globeAngle;

        const currentProject = projects[activeProjectRef.current] || projects[0];
        if (currentProject) {
          _activeAccentColor.set(currentProject.accent);
          beaconGlowMat.color.lerp(_activeAccentColor, Math.min(1, dt * 6));
          beaconGlowMat.emissive.lerp(_activeAccentColor, Math.min(1, dt * 6));
          beaconPulseMat.color.lerp(_activeAccentColor, Math.min(1, dt * 6));
          rimLight.color.lerp(_activeAccentColor, Math.min(1, dt * 5));
        }

        if (!prefersReducedMotion) {
          const pulsePhase = (elapsedTime * 0.75) % 1;
          const ringScale = 0.8 + pulsePhase * 0.9;
          beaconPulseMesh.scale.setScalar(ringScale);
          beaconPulseMat.opacity = (1 - pulsePhase) * 0.65;
        } else {
          beaconPulseMesh.scale.setScalar(1);
          beaconPulseMat.opacity = 0.45;
        }

        monitors.forEach((m, idx) => {
          const isSelected = idx === activeProjectRef.current;
          const isHov = idx === hoveredProjectIdx;
          const targetY = m.baseY + (isSelected ? 0.16 : 0) + (isHov ? 0.1 : 0);
          m.group.position.y = THREE.MathUtils.damp(m.group.position.y, targetY, 8, dt);

          const targetScale = isSelected ? 1.07 : isHov ? 1.03 : 0.96;
          const nextScale = THREE.MathUtils.damp(m.group.scale.x, targetScale, 8, dt);
          m.group.scale.setScalar(nextScale);

          const targetEmissive = isSelected ? 1.65 : isHov ? 1.15 : 0.22;
          m.accentMat.emissiveIntensity = THREE.MathUtils.damp(
            m.accentMat.emissiveIntensity,
            targetEmissive,
            8,
            dt,
          );
        });

        const baseZ = restCameraZ - orbitState.camFocus * 0.45;
        const baseY = 2.75 - orbitState.camFocus * 0.16;
        camera.position.z = THREE.MathUtils.damp(camera.position.z, baseZ, 6, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, baseY, 6, dt);
        camera.lookAt(0, 0.18, 0);

        host.setAttribute("data-ring-angle", orbitState.outerAngle.toFixed(3));
        host.setAttribute("data-globe-angle", orbitState.globeAngle.toFixed(3));
        renderer.render(scene, camera);
      };

      const canLoop = () => !isDisposed && isVisible && !isTabHidden;
      let lastTickTime = performance.now();

      const tick = (now = performance.now()) => {
        if (!canLoop()) {
          frameId = 0;
          return;
        }
        const rawDt = (now - lastTickTime) * 0.001;
        lastTickTime = now;
        const dt = Math.min(Math.max(rawDt, 1e-4), 1 / 20);
        renderSceneOnce(dt);

        if (isSoftwareGl && renderer) {
          scheduleAfterDraw(
            renderer,
            () => {
              if (canLoop()) tick(performance.now());
            },
            registerTimer,
            () => isDisposed,
          );
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      const syncLoop = () => {
        cancelScheduled();
        if (!canLoop()) return;
        lastTickTime = performance.now();
        frameId = requestAnimationFrame(tick);
      };

      requestSingleRenderRef.current = () => {
        if (!frameId && canLoop()) {
          syncLoop();
        }
      };

      focusProjectFnRef.current = (index: number, instant = false) => {
        gsap.killTweensOf(orbitState, "outerAngle,globeAngle,camFocus");
        orbitState.velocity = 0;
        const targetOuter = getTargetRingRotationForIndex(
          index,
          projects.length,
          orbitState.outerAngle,
          isRtlRef.current,
        );
        const omanBaseYaw = getGlobeTargetYawForLon(OMAN_COORDINATES.lon) - 0.16;
        const desiredGlobe = omanBaseYaw + (index - (projects.length - 1) * 0.5) * 0.12;
        const targetGlobe =
          orbitState.globeAngle +
          computeShortestAngleDelta(orbitState.globeAngle, desiredGlobe);

        if (prefersReducedMotion || instant) {
          orbitState.outerAngle = targetOuter;
          orbitState.globeAngle = targetGlobe;
          orbitState.camFocus = 0;
          renderSceneOnce(0.016);
          return;
        }
        gsap.to(orbitState, {
          outerAngle: targetOuter,
          globeAngle: targetGlobe,
          camFocus: 1,
          duration: 0.92,
          ease: "power3.out",
          onComplete: () => {
            gsap.to(orbitState, {
              camFocus: 0,
              duration: 0.72,
              ease: "power2.out",
            });
          },
        });
        requestSingleRenderRef.current?.();
      };

      const updateRayFromPointer = (clientX: number, clientY: number) => {
        const rect = domEl.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return null;
        _pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        _pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        _raycaster.layers.set(1);
        _raycaster.setFromCamera(_pointerNdc, camera);
        const hits = _raycaster.intersectObjects(interactiveTargets, false);
        return hits.length > 0 ? hits[0].object : null;
      };

      const onPointerDown = (e: PointerEvent) => {
        gsap.killTweensOf(orbitState, "outerAngle");
        orbitState.velocity = 0;
        drag.active = true;
        drag.startX = e.clientX;
        drag.lastX = e.clientX;
        drag.lastTime = performance.now();
        drag.movedPx = 0;
        domEl.style.cursor = "grabbing";
      };

      const onPointerMove = (e: PointerEvent) => {
        if (drag.active) {
          const now = performance.now();
          const dx = e.clientX - drag.lastX;
          const segDt = Math.max((now - drag.lastTime) * 0.001, 0.008);
          drag.movedPx += Math.abs(dx);
          drag.lastX = e.clientX;
          drag.lastTime = now;

          const angleDelta = dx * 0.0068;
          orbitState.outerAngle += angleDelta;
          orbitState.globeAngle += angleDelta * 0.45;
          orbitState.velocity = THREE.MathUtils.clamp(angleDelta / segDt, -4.5, 4.5);
          return;
        }

        const now = performance.now();
        if (now - lastRaycastMs < 35) return;
        lastRaycastMs = now;

        const hit = updateRayFromPointer(e.clientX, e.clientY);
        if (hit && hit.userData.kind === "project") {
          hoveredProjectIdx = hit.userData.index as number;
          domEl.style.cursor = "pointer";
        } else {
          hoveredProjectIdx = null;
          domEl.style.cursor = "grab";
        }
      };

      const onPointerUp = (e: PointerEvent) => {
        if (!drag.active) return;
        drag.active = false;
        domEl.style.cursor = "grab";

        if (drag.movedPx < 6) {
          const hit = updateRayFromPointer(e.clientX, e.clientY);
          if (hit && hit.userData.kind === "project") {
            const idx = hit.userData.index as number;
            activeProjectRef.current = idx;
            callbacksRef.current.onSelectProject(idx);
            focusProjectFnRef.current?.(idx, false);
          }
        }
      };

      const onPointerEnter = () => {
        isHoveredRef.current = true;
        setIsHovered(true);
        callbacksRef.current.onHoverPauseChange?.(true);
      };

      const onPointerLeave = () => {
        drag.active = false;
        isHoveredRef.current = false;
        hoveredProjectIdx = null;
        domEl.style.cursor = "grab";
        setIsHovered(false);
        callbacksRef.current.onHoverPauseChange?.(false);
      };

      const onContextLost = (e: Event) => {
        e.preventDefault();
        cancelScheduled();
        setWebglStatus("fallback");
      };

      const onContextRestored = () => {
        setWebglStatus("active");
        syncLoop();
      };

      domEl.style.cursor = "grab";
      domEl.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      domEl.addEventListener("pointerenter", onPointerEnter);
      domEl.addEventListener("pointerleave", onPointerLeave);
      domEl.addEventListener("webglcontextlost", onContextLost);
      domEl.addEventListener("webglcontextrestored", onContextRestored);

      const handleResize = () => {
        if (!host || !renderer || isDisposed) return;
        const w = Math.max(host.clientWidth, 16);
        const h = Math.max(host.clientHeight, 16);
        camera.aspect = w / h;
        restCameraZ = Math.max(10.65, 13.8 / Math.max(camera.aspect, 0.55));
        camera.position.z = restCameraZ;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };
      handleResize();
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(host);

      if (typeof IntersectionObserver !== "undefined") {
        intersectionObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            isVisible = entry.isIntersecting;
            if (isVisible) {
              syncLoop();
            } else {
              cancelScheduled();
            }
          },
          { rootMargin: "120px 0px", threshold: 0.02 },
        );
        intersectionObserver.observe(host);
      }

      const onVisibility = () => {
        isTabHidden = document.hidden;
        if (isTabHidden) cancelScheduled();
        else syncLoop();
      };
      const onMotionChange = (ev: MediaQueryListEvent) => {
        prefersReducedMotion = ev.matches;
        renderSceneOnce(0.016);
      };

      document.addEventListener("visibilitychange", onVisibility);
      motionQuery?.addEventListener?.("change", onMotionChange);

      renderSceneOnce(0.016);
      syncLoop();

      return () => {
        isDisposed = true;
        focusProjectFnRef.current = null;
        requestSingleRenderRef.current = null;
        gsap.killTweensOf(orbitState);
        cancelScheduled();
        resizeObserver?.disconnect();
        intersectionObserver?.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        motionQuery?.removeEventListener?.("change", onMotionChange);
        domEl.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        domEl.removeEventListener("pointerenter", onPointerEnter);
        domEl.removeEventListener("pointerleave", onPointerLeave);
        domEl.removeEventListener("webglcontextlost", onContextLost);
        domEl.removeEventListener("webglcontextrestored", onContextRestored);

        disposableGeometries.forEach((g) => g.dispose());
        disposableMaterials.forEach((m) => m.dispose());
        disposableTextures.forEach((t) => t.dispose());
        pmremTarget?.dispose();

        if (renderer) {
          const gl = renderer.getContext();
          renderer.dispose();
          gl?.getExtension("WEBGL_lose_context")?.loseContext();
          domEl.parentElement?.removeChild(domEl);
        }
      };
    } catch {
      setWebglStatus("fallback");
      return () => {
        isDisposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(timerId);
        resizeObserver?.disconnect();
        intersectionObserver?.disconnect();
      };
    }
  }, [projects]);

  const effectivePaused = isPaused || isHovered;
  const current = projects[activeProjectIndex] || projects[0];

  return (
    <div
      className="relative w-full h-[410px] sm:h-[470px] lg:h-[540px] rounded-2xl border border-border/60 overflow-hidden bg-[#eef3fa] dark:bg-[#070b15] shadow-xl select-none"
      data-testid="orbital-showcase-stage"
      data-webgl-status={webglStatus}
      data-active-index={activeProjectIndex}
      data-paused={effectivePaused ? "true" : "false"}
    >
      {webglStatus === "active" ? (
        <div
          ref={hostRef}
          data-testid="orbital-showcase-canvas"
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-secondary/60 via-background to-secondary/40">
          {current && (
            <div className="max-w-md w-full rounded-xl border border-border bg-card p-4 shadow-md">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-secondary/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.image}
                  alt={current.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-accent-ink">
                {current.category}
              </p>
              <h3 className="mt-1 text-lg font-medium font-headline text-foreground">
                {current.title}
              </h3>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
