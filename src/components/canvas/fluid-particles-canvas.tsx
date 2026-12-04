"use client";

import { useEffect, useRef, useState } from "react";
import {
  ACESFilmicToneMapping,
  MathUtils,
  Matrix3,
  PerspectiveCamera,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import { attachPointerSplats, FluidSimulation } from "three-fluid-fx";
import { createFlowParticles, ParticleMode } from "./flow-particles";
import {
  detectSoftwareWebGL,
  HERO_PRESET_CONFIGS,
  HeroVisualPreset,
  scheduleAfterDraw,
} from "./hero-shader-presets";

interface FluidParticlesCanvasProps {
  className?: string;
  mode?: ParticleMode;
  preset?: HeroVisualPreset;
  theme?: "light" | "dark";
  isActive?: boolean;
  loadingLabel?: string;
  ariaLabel?: string;
  onReady?: () => void;
  onShockwave?: (clientX: number, clientY: number) => void;
}

const DEFAULTS = {
  splatRadius: 0.0018,
  splatForce: 7.4,
  reflectWalls: false,
  flowThreshold: 0.018,
  maxFlowSpeed: 14,
  responseGamma: 1.9,
  perpendicularAngle: 1.65,
  sideVariation: 1,
  depthAttenuationScale: 2.2,
  dragLin: 0.28,
  dragQuad: 0.05,
  aMax: 28,
  vMaxScale: 1,
  rotationSpeed: 0.08,
};

// Pre-allocated math helpers outside component loop (zero per-frame GC)
const _cameraRight = new Vector3(1, 0, 0);
const _cameraUp = new Vector3(0, 1, 0);
const _modelRotation = new Matrix3();
const _rayPoint = new Vector3();
const _rayDir = new Vector3();

export default function FluidParticlesCanvas({
  className = "",
  mode = "letterG",
  preset = "sculpt",
  theme = "dark",
  isActive = true,
  loadingLabel = "Preparing 3D stage…",
  ariaLabel = "Interactive 3D G Fluid Particle Simulation",
  onReady,
  onShockwave,
}: FluidParticlesCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const presetRef = useRef<HeroVisualPreset>(preset);
  const themeRef = useRef<"light" | "dark">(theme);
  const isActiveRef = useRef<boolean>(isActive);
  const onReadyRef = useRef(onReady);
  const onShockwaveRef = useRef(onShockwave);
  const ariaLabelRef = useRef(ariaLabel);
  const wakeLoopRef = useRef<(() => void) | null>(null);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    presetRef.current = preset;
    wakeLoopRef.current?.();
  }, [preset]);

  useEffect(() => {
    themeRef.current = theme;
    wakeLoopRef.current?.();
  }, [theme]);

  useEffect(() => {
    isActiveRef.current = isActive;
    if (isActive) {
      wakeLoopRef.current?.();
    }
  }, [isActive]);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    onShockwaveRef.current = onShockwave;
  }, [onShockwave]);

  useEffect(() => {
    ariaLabelRef.current = ariaLabel;
    if (canvasElRef.current) {
      canvasElRef.current.setAttribute("aria-label", ariaLabel);
    }
  }, [ariaLabel]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isDisposed = false;
    let frameId = 0;
    let timerId = 0;
    let cleanupPointer: (() => void) | null = null;
    let particlesInstance: ReturnType<typeof createFlowParticles> | null = null;
    let rendererInstance: WebGLRenderer | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const registerTimer = (id: number) => {
      timerId = id;
    };

    try {
      const isSoftwareGl = detectSoftwareWebGL();
      const renderer = new WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: "high-performance",
      });
      rendererInstance = renderer;
      renderer.outputColorSpace = SRGBColorSpace;
      renderer.toneMapping = ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      // Allow vertical scrolling over the canvas on touch screens while supporting taps/swirls
      renderer.domElement.style.touchAction = "pan-y";
      renderer.domElement.setAttribute("aria-label", ariaLabelRef.current);
      canvasElRef.current = renderer.domElement;

      container.appendChild(renderer.domElement);

      const scene = new Scene();
      const camera = new PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0, 5.2);

      const fluid = new FluidSimulation(renderer as unknown as any, {
        splatRadius: DEFAULTS.splatRadius,
        splatForce: DEFAULTS.splatForce,
        reflectWalls: DEFAULTS.reflectWalls,
      });

      cleanupPointer = attachPointerSplats(renderer.domElement, fluid, {
        coloredStrokes: false,
      });

      // 96x96 = 9,216 dense GPGPU particles across hardware & software GPUs for identical visual detail
      const particles = createFlowParticles(renderer, {
        mode,
        size: 96,
      });
      particlesInstance = particles;
      scene.add(particles.points);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      // Smoothly damped live parameters (never snaps abruptly when changing preset or theme)
      const initialPreset = HERO_PRESET_CONFIGS[presetRef.current];
      let curThemeMix = themeRef.current === "dark" ? 1 : 0;
      let curSpring = initialPreset.spring;
      let curZeta = initialPreset.zeta;
      let curFlowStrength = initialPreset.flowStrength;
      let curDepthLift = initialPreset.depthLift;
      let curPointSize = initialPreset.pointSize;
      let curRimIntensity = initialPreset.rimIntensity;
      let curRimPower = initialPreset.rimPower;
      let curTurbulence = initialPreset.ambientTurbulence;
      let curDepthSpread = initialPreset.depthSpread;

      let targetTiltX = 0;
      let targetTiltY = 0;
      let curTiltX = 0;
      let curTiltY = 0;

      let lastTime = performance.now();
      let idleTimer = 0;
      let elapsedSim = 0;

      const motionQuery =
        typeof window.matchMedia === "function"
          ? window.matchMedia("(prefers-reduced-motion: reduce)")
          : null;
      let prefersReducedMotion = Boolean(motionQuery?.matches);
      let isTabHidden = typeof document !== "undefined" ? document.hidden : false;

      // Initial welcoming fluid blossom (skipped static jitter in reduced-motion)
      if (!prefersReducedMotion) {
        fluid.addSplat(0.5, 0.52, 0.7 * DEFAULTS.splatForce, 0.2 * DEFAULTS.splatForce);
        fluid.addSplat(0.52, 0.48, -0.6 * DEFAULTS.splatForce, -0.3 * DEFAULTS.splatForce);
      }

      const handleResize = () => {
        if (!container || isDisposed) return;
        const width = Math.max(container.clientWidth, 16);
        const height = Math.max(container.clientHeight, 16);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        fluid.resize(width, height);
      };

      handleResize();
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      const onPointerMove = (e: PointerEvent) => {
        if (prefersReducedMotion) return;
        const rect = renderer.domElement.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        targetTiltY = MathUtils.clamp(nx * 0.24, -0.26, 0.26);
        targetTiltX = MathUtils.clamp(-ny * 0.14, -0.16, 0.16);
      };

      const onPointerLeave = () => {
        targetTiltX = 0;
        targetTiltY = 0;
      };

      const onPointerDown = (e: PointerEvent) => {
        if (prefersReducedMotion) return;
        const rect = renderer.domElement.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const u = MathUtils.clamp((e.clientX - rect.left) / rect.width, 0, 1);
        const v = MathUtils.clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1);
        const ndcX = u * 2 - 1;
        const ndcY = v * 2 - 1;

        // Screen-to-world Z=0 intersection without allocating Vector3 objects
        _rayPoint.set(ndcX, ndcY, 0.5).unproject(camera);
        _rayDir.copy(_rayPoint).sub(camera.position).normalize();
        const distToZeroPlane = Math.abs(_rayDir.z) > 1e-4 ? -camera.position.z / _rayDir.z : 5.2;
        const worldX = camera.position.x + _rayDir.x * distToZeroPlane;
        const worldY = camera.position.y + _rayDir.y * distToZeroPlane;

        particles.triggerShockwave(worldX, worldY, 1.05);

        // Multi-directional outward fluid burst splats for dramatic ThreeUI shockwave swirl
        const ringDirs = 4;
        for (let i = 0; i < ringDirs; i += 1) {
          const ang = (i / ringDirs) * Math.PI * 2 + 0.4;
          const dx = Math.cos(ang);
          const dy = Math.sin(ang);
          fluid.addSplat(
            MathUtils.clamp(u + dx * 0.03, 0.05, 0.95),
            MathUtils.clamp(v + dy * 0.03, 0.05, 0.95),
            dx * DEFAULTS.splatForce * 1.15,
            dy * DEFAULTS.splatForce * 1.15,
          );
        }

        onShockwaveRef.current?.(e.clientX, e.clientY);
      };

      renderer.domElement.addEventListener("pointermove", onPointerMove, { passive: true });
      renderer.domElement.addEventListener("pointerleave", onPointerLeave, { passive: true });
      renderer.domElement.addEventListener("pointerdown", onPointerDown, { passive: true });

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

      const renderOnce = (dt: number, runSim: boolean) => {
        const target = HERO_PRESET_CONFIGS[presetRef.current];
        const targetTheme = themeRef.current === "dark" ? 1 : 0;

        if (runSim) {
          const fluidDt = Math.min(dt, 1 / 60);
          fluid.step(fluidDt);
          elapsedSim += dt;

          curThemeMix = MathUtils.damp(curThemeMix, targetTheme, 6.0, dt);
          curSpring = MathUtils.damp(curSpring, target.spring, 5.0, dt);
          curZeta = MathUtils.damp(curZeta, target.zeta, 5.0, dt);
          curFlowStrength = MathUtils.damp(curFlowStrength, target.flowStrength, 5.0, dt);
          curDepthLift = MathUtils.damp(curDepthLift, target.depthLift, 5.0, dt);
          curPointSize = MathUtils.damp(curPointSize, target.pointSize, 5.0, dt);
          curRimIntensity = MathUtils.damp(curRimIntensity, target.rimIntensity, 5.0, dt);
          curRimPower = MathUtils.damp(curRimPower, target.rimPower, 5.0, dt);
          curTurbulence = MathUtils.damp(curTurbulence, target.ambientTurbulence, 5.0, dt);
          curDepthSpread = MathUtils.damp(curDepthSpread, target.depthSpread, 5.0, dt);

          curTiltX = MathUtils.damp(curTiltX, targetTiltX, 4.5, dt);
          curTiltY = MathUtils.damp(curTiltY, targetTiltY, 4.5, dt);

          // Gentle ambient fluid ripple scaled by preset turbulence
          idleTimer += dt * curTurbulence;
          if (idleTimer > 2.4) {
            idleTimer = 0;
            const angle = elapsedSim * 0.95;
            const cx = 0.5 + Math.cos(angle) * 0.22;
            const cy = 0.5 + Math.sin(angle * 1.3) * 0.2;
            const sx = -Math.sin(angle) * 0.85;
            const sy = Math.cos(angle * 1.3) * 0.85;
            fluid.addSplat(
              cx,
              cy,
              sx * DEFAULTS.splatForce * 0.45 * curTurbulence,
              sy * DEFAULTS.splatForce * 0.45 * curTurbulence,
            );
          }

          if (mode === "letterG") {
            const floatYaw = Math.sin(elapsedSim * 0.55) * 0.05;
            const floatPitch = Math.cos(elapsedSim * 0.42) * 0.03;
            particles.points.rotation.y = curTiltY + floatYaw;
            particles.points.rotation.x = curTiltX + floatPitch;
          } else {
            particles.points.rotation.y += DEFAULTS.rotationSpeed * dt;
            particles.points.rotation.x = Math.sin(elapsedSim * 0.4) * 0.12;
          }
        } else {
          // Reduced motion: snap theme/preset immediately and keep sculpture level & upright
          curThemeMix = targetTheme;
          curSpring = target.spring;
          curZeta = target.zeta;
          curFlowStrength = target.flowStrength;
          curDepthLift = target.depthLift;
          curPointSize = target.pointSize;
          curRimIntensity = target.rimIntensity;
          curRimPower = target.rimPower;
          curDepthSpread = target.depthSpread;
          particles.points.rotation.set(0.03, -0.06, 0);
        }

        particles.points.updateMatrixWorld(true);
        _modelRotation.setFromMatrix4(particles.points.matrixWorld);
        _cameraRight.setFromMatrixColumn(camera.matrixWorld, 0);
        _cameraUp.setFromMatrixColumn(camera.matrixWorld, 1);

        particles.step({
          ...DEFAULTS,
          dt: runSim ? dt : 0.001,
          dpr: renderer.getPixelRatio(),
          velocityField: fluid.velocityTexture as any,
          viewMatrix: camera.matrixWorldInverse,
          projectionMatrix: camera.projectionMatrix,
          cameraRight: _cameraRight,
          cameraUp: _cameraUp,
          modelRotation: _modelRotation,
          spring: curSpring,
          zeta: curZeta,
          flowStrength: curFlowStrength,
          depthLift: curDepthLift,
          pointSize: curPointSize,
          themeMix: curThemeMix,
          rimIntensity: curRimIntensity,
          rimPower: curRimPower,
          depthSpread: curDepthSpread,
        });

        renderer.render(scene, camera);
      };

      let staticPending = false;
      const drawSettledFrame = () => {
        if (isDisposed || staticPending) return;
        staticPending = true;
        frameId = requestAnimationFrame(() => {
          staticPending = false;
          if (isDisposed) return;
          renderOnce(0.016, false);
        });
      };

      const canAnimate = () =>
        !isDisposed && !isTabHidden && isActiveRef.current && !prefersReducedMotion;

      const tick = (time = performance.now()) => {
        if (!canAnimate()) {
          frameId = 0;
          return;
        }
        const rawDt = (time - lastTime) / 1000;
        lastTime = time;
        const dt = Math.min(Math.max(rawDt, 1e-6), 1 / 30);

        renderOnce(dt, true);

        if (isSoftwareGl) {
          scheduleAfterDraw(
            renderer,
            () => {
              if (canAnimate()) tick(performance.now());
            },
            registerTimer,
            () => isDisposed,
          );
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      const syncLoopState = () => {
        cancelScheduled();
        if (isDisposed) return;
        if (prefersReducedMotion) {
          drawSettledFrame();
        } else if (!isTabHidden && isActiveRef.current) {
          lastTime = performance.now();
          frameId = requestAnimationFrame(tick);
        }
      };

      wakeLoopRef.current = () => {
        if (prefersReducedMotion) {
          drawSettledFrame();
        } else if (!frameId && !timerId && !isTabHidden && isActiveRef.current) {
          lastTime = performance.now();
          frameId = requestAnimationFrame(tick);
        }
      };

      const onVisibilityChange = () => {
        isTabHidden = document.hidden;
        syncLoopState();
      };

      const onMotionChange = (e: MediaQueryListEvent) => {
        prefersReducedMotion = e.matches;
        syncLoopState();
      };

      document.addEventListener("visibilitychange", onVisibilityChange);
      motionQuery?.addEventListener?.("change", onMotionChange);

      syncLoopState();
      setIsLoaded(true);
      onReadyRef.current?.();

      return () => {
        isDisposed = true;
        wakeLoopRef.current = null;
        canvasElRef.current = null;
        cancelScheduled();
        resizeObserver?.disconnect();
        document.removeEventListener("visibilitychange", onVisibilityChange);
        motionQuery?.removeEventListener?.("change", onMotionChange);
        renderer.domElement.removeEventListener("pointermove", onPointerMove);
        renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
        renderer.domElement.removeEventListener("pointerdown", onPointerDown);
        if (cleanupPointer) cleanupPointer();
        if (particlesInstance) particlesInstance.dispose();
        if (rendererInstance) {
          rendererInstance.dispose();
          rendererInstance.domElement.parentElement?.removeChild(rendererInstance.domElement);
        }
      };
    } catch (err) {
      console.error("Failed to initialize 3D Fluid G Particles:", err);
      return () => {
        isDisposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(timerId);
        resizeObserver?.disconnect();
      };
    }
  }, [mode]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden select-none cursor-pointer ${className}`}
    >
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-xs font-medium tracking-wide text-muted-foreground">
            {loadingLabel}
          </span>
        </div>
      )}
    </div>
  );
}
