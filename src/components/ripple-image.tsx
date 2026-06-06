
"use client";

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';

interface RippleImageProps extends React.HTMLAttributes<HTMLDivElement> {
    imageUrl: string;
    alt: string;
    className?: string;
}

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
            // Update aspect ratio once texture is loaded
            const canvasAspect = container.clientWidth / container.clientHeight;
            const imageAspect = tex.image.width / tex.image.height;
            const scale = new THREE.Vector2(1, 1);
            if (canvasAspect > imageAspect) {
                scale.set(1, imageAspect / canvasAspect);
            } else {
                scale.set(canvasAspect / imageAspect, 1);
            }
            mesh.scale.set(scale.x, scale.y, 1);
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

        let reqId: number;

        function animate() {
            reqId = requestAnimationFrame(animate);
            material.uniforms.uTime.value += 0.05;
            renderer.render(scene, camera);
        }
        animate();

        const handleMouseMove = (event: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            const mouse = new THREE.Vector2(
                (event.clientX - rect.left) / rect.width,
                1 - (event.clientY - rect.top) / rect.height
            );
            material.uniforms.uMouse.value.copy(mouse);
        };

        const handleMouseEnter = () => {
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
            });
        };

        let resizeRaf: number | null = null;
        const resizeObserver = new ResizeObserver(entries => {
            if (entries[0]) {
                // Throttle resize with requestAnimationFrame
                if (resizeRaf) cancelAnimationFrame(resizeRaf);
                resizeRaf = requestAnimationFrame(() => {
                    const { width, height } = entries[0].contentRect;
                    renderer.setSize(width, height);
                    camera.updateProjectionMatrix();

                    // Recalculate aspect ratio correction on resize
                    const canvasAspect = width / height;
                    const imageAspect = material.uniforms.uTexture.value.image ? material.uniforms.uTexture.value.image.width / material.uniforms.uTexture.value.image.height : 1;
                    const scale = new THREE.Vector2(1, 1);
                    if (canvasAspect > imageAspect) {
                        scale.set(1, imageAspect / canvasAspect);
                    } else {
                        scale.set(canvasAspect / imageAspect, 1);
                    }
                    mesh.scale.set(scale.x, scale.y, 1);
                });
            }
        });

        resizeObserver.observe(container);

        container.addEventListener("mousemove", handleMouseMove, { passive: true });
        container.addEventListener("mouseenter", handleMouseEnter, { passive: true });
        container.addEventListener("mouseleave", handleMouseLeave, { passive: true });

        return () => {
            cancelAnimationFrame(reqId);
            if (resizeRaf) cancelAnimationFrame(resizeRaf);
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
