"use client";

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

interface ImageHoverProps {
    src: string;
    alt: string;
    className?: string;
}

const LAYER_COUNT = 8;

export default function ImageHover({ src, alt, className = '' }: ImageHoverProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const layersRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const container = containerRef.current;
        const layers = layersRef.current;
        if (!container || layers.length === 0) return;

        gsap.set(layers.slice(1), { scale: 0.95, opacity: 0 });

        const tl = gsap.timeline({ paused: true });
        tl.to([...layers].reverse(), {
            scale: (i, t) => Math.max(1 - 0.06 * layers.indexOf(t), 0),
            opacity: 1,
            duration: 0.8,
            ease: 'power2.inOut',
            stagger: 0.1,
        });

        let isHovered = false;
        let rafId: number | null = null;
        let pendingMouse: MouseEvent | null = null;

        const scaleInterval = 0.06;
        const followStrength = 0.15;

        const quickTos = layers.slice(1).map((layer, i) => {
            const idx = i + 1;
            const sv = 1 - scaleInterval * idx;
            const mult = sv > 0 ? (1 - sv) * 3 + 0.2 : 1;
            return {
                xTo: gsap.quickTo(layer, "x", { duration: 0.6, ease: "power3" }),
                yTo: gsap.quickTo(layer, "y", { duration: 0.6, ease: "power3" }),
                mult,
            };
        });

        function centerLayers() {
            quickTos.forEach(({ xTo, yTo }) => { xTo(0); yTo(0); });
        }

        function processMouse() {
            if (!pendingMouse || !container) { rafId = null; return; }
            const e = pendingMouse;
            pendingMouse = null;
            rafId = null;

            const rect = container.getBoundingClientRect();
            const rx = (e.clientX - rect.left) / rect.width - 0.5;
            const ry = (e.clientY - rect.top) / rect.height - 0.5;

            quickTos.forEach(({ xTo, yTo, mult }) => {
                xTo(rx * 2 * rect.width * followStrength * mult);
                yTo(ry * 2 * rect.height * followStrength * mult);
            });
        }

        const handleEnter = () => {
            isHovered = true;
            tl.play();
        };

        const handleLeave = () => {
            isHovered = false;
            tl.reverse();
            centerLayers();
        };

        const handleMove = (e: MouseEvent) => {
            if (!isHovered) return;
            pendingMouse = e;
            if (!rafId) rafId = requestAnimationFrame(processMouse);
        };

        container.addEventListener('mouseenter', handleEnter);
        container.addEventListener('mouseleave', handleLeave);
        container.addEventListener('mousemove', handleMove);

        return () => {
            container.removeEventListener('mouseenter', handleEnter);
            container.removeEventListener('mouseleave', handleLeave);
            container.removeEventListener('mousemove', handleMove);
            if (rafId) cancelAnimationFrame(rafId);
            tl.kill();
        };
    }, [src]);

    const setLayerRef = (el: HTMLDivElement | null, i: number) => {
        if (el) layersRef.current[i] = el;
    };

    return (
        <div
            ref={containerRef}
            className={`relative overflow-hidden cursor-pointer w-full aspect-square ${className}`}
        >
            {Array.from({ length: LAYER_COUNT }).map((_, i) => (
                <div
                    key={i}
                    ref={(el) => setLayerRef(el, i)}
                    className="absolute inset-0 will-change-transform"
                    style={{
                        backgroundImage: `url(${src})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                    }}
                    aria-hidden={i > 0}
                />
            ))}
            <span className="sr-only">{alt}</span>
        </div>
    );
};


