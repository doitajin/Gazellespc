
"use client";

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';

interface RippleImageProps extends React.HTMLAttributes<HTMLDivElement> {
    imageUrl: string;
    alt: string;
    className?: string;
}

/**
 * "Cover" scale for the full-viewport quad: the mesh is scaled *up* on the
 * axis where the image is relatively wider, so the image always fills the
 * container edge-to-edge (cropping the overflow) instead of letterboxing.
 */
const coverScale = (canvasAspect: number, imageAspect: number) => {
    if (!isFinite(canvasAspect) || !isFinite(imageAspect) || canvasAspect <= 0 || imageAspect <= 0) {
        return { x: 1, y: 1 };
    }
    return canvasAspect > imageAspect
        ? { x: canvasAspect / imageAspect, y: 1 }
        : { x: 1, y: imageAspect / canvasAspect };
};

const RippleImage: React.FC<RippleImageProps> = ({ imageUrl, alt, className, ...props }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!canvasRef.current || !containerRef.current) return;

        const canvas = canvasRef.current;
        const container = containerRef.current;

        const textureLoader = new THREE.TextureLoader();
        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
        camera.position.z = 1;

        // Optimize for better performance
        const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        const renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: !isMobileDevice,
            alpha: true,
            powerPreference: 'high-performance',
            stencil: false
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

        const texture = textureLoader.load(imageUrl, (tex) => {
            // Fill the container edge-to-edge ("cover"), cropping overflow.
            const canvasAspect = container.clientWidth / container.clientHeight;
            const imageAspect = tex.image.width / tex.image.height;
            const scale = coverScale(canvasAspect, imageAspect);
            mesh.scale.set(scale.x, scale.y, 1);
            render();
        });

        const geometry = new THREE.PlaneGeometry(2, 2);
        const material = new THREE.ShaderMaterial({
            uniforms: {
                uTexture: { value: texture },
                uTime: { value: 0 },
                uMouse: { value: new THREE.Vector2(0, 0) },
                uHover: { value: 0 },
                uRippleStrength: { value: 0.1 },
                uRippleSpeed: { value: 2.0 },
            },
            vertexShader: `
              varying vec2 vUv;
              void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
              }
            `,
            fragmentShader: `
              uniform sampler2D uTexture;
              uniform float uTime;
              uniform vec2 uMouse;
              uniform float uHover;
              uniform float uRippleStrength;
              uniform float uRippleSpeed;
              varying vec2 vUv;
    
              void main() {
                vec2 uv = vUv;
                float dist = distance(uv, uMouse);
                float ripple = sin(dist * 20.0 - uTime * uRippleSpeed) * uHover * uRippleStrength;
                uv += ripple * 0.03;
                
                // Clamp UVs to prevent edge artifacts
                uv = clamp(uv, 0.0, 1.0);
                
                vec4 color = texture2D(uTexture, uv);
                gl_FragColor = color;
              }
            `,
            transparent: true,
        });

        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        // Render on demand. The shader multiplies the ripple by `uHover`, so any
        // frame drawn while the pointer is elsewhere is pixel-identical to the
        // last one — the old unconditional rAF loop burned a WebGL draw per
        // instance per frame, off-screen included (three of these run on the
        // home page, ~19k px below the fold).
        let rafId: number | null = null;
        let isVisible = false;
        let isHovered = false;
        let pageVisible = !document.hidden;

        const render = () => renderer.render(scene, camera);
        const shouldAnimate = () => isHovered && isVisible && pageVisible;

        const tick = () => {
            rafId = null;
            material.uniforms.uTime.value += 0.05;
            render();
            if (shouldAnimate()) rafId = requestAnimationFrame(tick);
        };

        const startLoop = () => {
            if (rafId === null && shouldAnimate()) rafId = requestAnimationFrame(tick);
        };

        const stopLoop = () => {
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        };

        // Size the drawing buffer to the container immediately — without this
        // the canvas renders at the default 300x150 until the first resize,
        // and inline styles are left to the CSS classes (updateStyle=false).
        renderer.setSize(
            Math.max(1, container.clientWidth),
            Math.max(1, container.clientHeight),
            false
        );
        render();

        const handleMouseMove = (event: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            const mouse = new THREE.Vector2(
                (event.clientX - rect.left) / rect.width,
                1 - (event.clientY - rect.top) / rect.height
            );
            material.uniforms.uMouse.value.copy(mouse);
        };

        const handleMouseEnter = () => {
            isHovered = true;
            startLoop();
            gsap.to(material.uniforms.uHover, {
                value: 1,
                duration: 0.5,
                ease: "power2.out",
            });
        };

        const handleMouseLeave = () => {
            gsap.to(material.uniforms.uHover, {
                value: 0,
                duration: 0.5,
                ease: "power2.out",
                // Keep animating through the fade-out, then park the loop.
                onComplete: () => {
                    isHovered = false;
                    stopLoop();
                    render();
                },
            });
        };

        let resizeRaf: number | null = null;
        const resizeObserver = new ResizeObserver(entries => {
            if (entries[0]) {
                // Throttle resize with requestAnimationFrame
                if (resizeRaf) cancelAnimationFrame(resizeRaf);
                resizeRaf = requestAnimationFrame(() => {
                    const { width, height } = entries[0].contentRect;
                    renderer.setSize(Math.max(1, width), Math.max(1, height), false);

                    // Recalculate cover-fit on resize
                    const canvasAspect = width / height;
                    const imageAspect = material.uniforms.uTexture.value.image ? material.uniforms.uTexture.value.image.width / material.uniforms.uTexture.value.image.height : 1;
                    const scale = coverScale(canvasAspect, imageAspect);
                    mesh.scale.set(scale.x, scale.y, 1);
                    render();
                });
            }
        });

        resizeObserver.observe(container);

        // Only a hovered, on-screen, foreground instance may run its loop.
        const intersectionObserver = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting;
                if (isVisible) {
                    render();
                    startLoop();
                } else {
                    stopLoop();
                }
            },
            { rootMargin: "200px" }
        );
        intersectionObserver.observe(container);

        const onVisibilityChange = () => {
            pageVisible = !document.hidden;
            if (pageVisible) {
                render();
                startLoop();
            } else {
                stopLoop();
            }
        };
        document.addEventListener("visibilitychange", onVisibilityChange);

        container.addEventListener("mousemove", handleMouseMove, { passive: true });
        container.addEventListener("mouseenter", handleMouseEnter, { passive: true });
        container.addEventListener("mouseleave", handleMouseLeave, { passive: true });

        return () => {
            stopLoop();
            if (resizeRaf) cancelAnimationFrame(resizeRaf);
            document.removeEventListener("visibilitychange", onVisibilityChange);
            intersectionObserver.disconnect();
            container.removeEventListener("mousemove", handleMouseMove);
            container.removeEventListener("mouseenter", handleMouseEnter);
            container.removeEventListener("mouseleave", handleMouseLeave);
            resizeObserver.disconnect();
            renderer.dispose();
            material.dispose();
            geometry.dispose();
            texture.dispose();
        };

    }, [imageUrl]);

    return (
        <div ref={containerRef} className={`w-full h-full ${className || ''}`} {...props}>
            <canvas ref={canvasRef} className="w-full h-full block" />
            <span className="sr-only">{alt}</span>
        </div>
    );
};

export default RippleImage;
