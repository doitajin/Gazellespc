"use client";

import { useEffect, useRef, useState } from "react";
import { Matrix3, PerspectiveCamera, Scene, Vector3, WebGLRenderer } from "three";
import { attachPointerSplats, FluidSimulation } from "three-fluid-fx";
import { createFlowParticles, ParticleMode } from "./flow-particles";

interface FluidParticlesCanvasProps {
  className?: string;
  mode?: ParticleMode;
  onReady?: () => void;
}

const DEFAULTS = {
  // Fluid solver parameters
  splatRadius: 0.0016,
  splatForce: 7.0,
  reflectWalls: false,
  // Field to particle response
  flowStrength: 1.25,
  depthLift: 1.55,
  flowThreshold: 0.018,
  maxFlowSpeed: 14,
  responseGamma: 1.9,
  perpendicularAngle: 1.6,
  sideVariation: 1,
  depthAttenuationScale: 2.2,
  // Particle physics (tuned for crisp G restitution & fluid responsiveness)
  spring: 2.3,
  zeta: 1.2,
  dragLin: 0.28,
  dragQuad: 0.05,
  aMax: 26,
  vMaxScale: 1,
  // Render & motion
  pointSize: 8.5,
  rotationSpeed: 0.08,
};

export default function FluidParticlesCanvas({
  className = "",
  mode = "letterG",
  onReady,
}: FluidParticlesCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isDisposed = false;
    let animationFrameId: number;
    let cleanupPointer: (() => void) | null = null;
    let particlesInstance: ReturnType<typeof createFlowParticles> | null = null;
    let rendererInstance: WebGLRenderer | null = null;

    try {
      // Setup WebGL Renderer with full transparency
      const renderer = new WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      rendererInstance = renderer;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0); // 100% transparent clear color
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.domElement.style.touchAction = "none";
      renderer.domElement.setAttribute("aria-label", "Interactive 3D G Fluid Particle Simulation");

      container.appendChild(renderer.domElement);

      const scene = new Scene();
      const camera = new PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0, 5.2);

      // Fluid simulation instance from three-fluid-fx
      const fluid = new FluidSimulation(renderer as unknown as any, {
        splatRadius: DEFAULTS.splatRadius,
        splatForce: DEFAULTS.splatForce,
        reflectWalls: DEFAULTS.reflectWalls,
      });

      // Pointer splats attachment (tracks pointer across canvas)
      cleanupPointer = attachPointerSplats(renderer.domElement, fluid, {
        coloredStrokes: false,
      });

      // Flow particles: 96x96 = 9,216 high-density GPGPU particles for crisp letter resolution
      const particles = createFlowParticles(renderer, {
        mode,
        size: 96,
      });
      particlesInstance = particles;
      scene.add(particles.points);

      const cameraRight = new Vector3(1, 0, 0);
      const cameraUp = new Vector3(0, 1, 0);
      const modelRotation = new Matrix3();
      let lastTime = performance.now();
      let idleTimer = 0;
      let startTime = performance.now();

      // Initial welcoming fluid splats that blossom through the G
      const initialSplats = [
        { x: 0.5, y: 0.52, dx: 0.7, dy: 0.2 },
        { x: 0.52, y: 0.48, dx: -0.6, dy: -0.3 },
      ];
      initialSplats.forEach((s) => {
        fluid.addSplat(s.x, s.y, s.dx * DEFAULTS.splatForce, s.dy * DEFAULTS.splatForce);
      });

      // Resize handler
      const handleResize = () => {
        if (!container || isDisposed) return;
        const width = Math.max(container.clientWidth, 10);
        const height = Math.max(container.clientHeight, 10);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        fluid.resize(width, height);
      };

      handleResize();
      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      // Animation Loop
      const renderLoop = (time: number) => {
        if (isDisposed) return;

        const rawDt = (time - lastTime) / 1000;
        lastTime = time;
        const dt = Math.min(Math.max(rawDt, 1e-6), 1 / 30);
        const fluidDt = Math.min(dt, 1 / 60);
        const elapsed = (time - startTime) * 0.001;

        // Step fluid simulation solver
        fluid.step(fluidDt);

        // Subtle ambient organic fluid pulse when idle
        idleTimer += dt;
        if (idleTimer > 2.6) {
          idleTimer = 0;
          const angle = elapsed * 0.9;
          const cx = 0.5 + Math.cos(angle) * 0.22;
          const cy = 0.5 + Math.sin(angle * 1.3) * 0.2;
          const sx = -Math.sin(angle) * 0.85;
          const sy = Math.cos(angle * 1.3) * 0.85;
          fluid.addSplat(cx, cy, sx * DEFAULTS.splatForce * 0.45, sy * DEFAULTS.splatForce * 0.45);
        }

        // For letter 'g', keep flat and upright so the glyph silhouette is always 100% sharp and readable
        if (mode === "letterG") {
          particles.points.rotation.y = 0;
          particles.points.rotation.x = 0;
        } else {
          particles.points.rotation.y += DEFAULTS.rotationSpeed * dt;
          particles.points.rotation.x = Math.sin(elapsed * 0.4) * 0.12;
        }

        particles.points.updateMatrixWorld(true);
        modelRotation.setFromMatrix4(particles.points.matrixWorld);

        cameraRight.setFromMatrixColumn(camera.matrixWorld, 0);
        cameraUp.setFromMatrixColumn(camera.matrixWorld, 1);

        // Step GPGPU particle physics
        particles.step({
          ...DEFAULTS,
          dt,
          dpr: renderer.getPixelRatio(),
          velocityField: fluid.velocityTexture as any,
          viewMatrix: camera.matrixWorldInverse,
          projectionMatrix: camera.projectionMatrix,
          cameraRight,
          cameraUp,
          modelRotation,
        });

        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(renderLoop);
      };

      animationFrameId = requestAnimationFrame(renderLoop);
      setIsLoaded(true);
      if (onReady) onReady();

      return () => {
        isDisposed = true;
        cancelAnimationFrame(animationFrameId);
        resizeObserver.disconnect();
        if (cleanupPointer) cleanupPointer();
        if (particlesInstance) particlesInstance.dispose();
        if (rendererInstance) {
          rendererInstance.dispose();
          if (rendererInstance.domElement.parentElement) {
            rendererInstance.domElement.parentElement.removeChild(rendererInstance.domElement);
          }
        }
      };
    } catch (err) {
      console.error("Failed to initialize 3D Fluid G Particles:", err);
    }
  }, [mode, onReady]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden select-none cursor-grab active:cursor-grabbing ${className}`}
    >
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex items-center gap-2 text-xs text-muted-foreground/60">
            <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
            <span>Loading 3D G Particles...</span>
          </div>
        </div>
      )}
    </div>
  );
}
