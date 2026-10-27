"use client";

import { useCallback, useRef } from "react";
import {
  createHairlineField,
  readAccentRgb,
} from "@/lib/gl/hairline-field";
import { useGLStage, type GLFrame, type GLStageContext } from "@/lib/gl/use-gl-stage";

const LINE_COUNT = 40;

function readScroll(): number {
  const lenis = (window as unknown as { __lenis?: { animatedScroll?: number } })
    .__lenis;
  return lenis?.animatedScroll ?? window.scrollY;
}

/**
 * Vertical hairline spine behind the working-process section.
 *
 * One canvas serves all three step cards. Because `GlowCard` is `bg-card/60`,
 * the spine reads *through* the cards as faint paper texture and is clearly
 * legible in the inter-card gaps and the header block. Alpha is deliberately
 * low — this is texture, not decoration.
 */
export default function ProcessField() {
  const hostRef = useRef<HTMLDivElement>(null);
  const geometryRef = useRef({ topAbs: 0, height: 0 });

  const setup = useCallback(({ renderer, scene, camera }: GLStageContext) => {
    const field = createHairlineField({
      count: LINE_COUNT,
      orientation: "vertical",
      thickness: 1.5,
      maxAlpha: 0.22,
      fadeUnderText: false,
    });

    field.setAccent(readAccentRgb());
    field.setDirection(document.documentElement.dir === "rtl" ? -1 : 1);

    scene.add(field.object);

    return {
      resize: (width: number, height: number, dpr: number) => {
        field.setSize(width, height, dpr);

        const host = hostRef.current;
        if (!host) return;

        geometryRef.current = {
          topAbs: host.getBoundingClientRect().top + readScroll(),
          height,
        };
      },
      frame: ({ time }: GLFrame) => {
        field.update(time);

        const { topAbs, height } = geometryRef.current;
        if (height > 0) {
          const viewport = window.innerHeight;
          const progress =
            ((readScroll() + viewport - topAbs) / (viewport + height)) * 2 - 1;
          field.setScroll(Math.max(-1, Math.min(1, progress)));
        }

        renderer.render(scene, camera);
      },
      dispose: () => {
        scene.remove(field.object);
        field.dispose();
      },
    };
  }, []);

  useGLStage(hostRef, { setup, label: "process" });

  return (
    <div
      ref={hostRef}
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
