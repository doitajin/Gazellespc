"use client";

import { useCallback, useRef } from "react";
import {
  createHairlineField,
  readAccentRgb,
} from "@/lib/gl/hairline-field";
import { useGLStage, type GLFrame, type GLStageContext } from "@/lib/gl/use-gl-stage";

const LINE_COUNT = 56;

function readScroll(): number {
  const lenis = (window as unknown as { __lenis?: { animatedScroll?: number } })
    .__lenis;
  return lenis?.animatedScroll ?? window.scrollY;
}

/**
 * Hairline field behind the statement band.
 *
 * The lines are masked out from under the heading so the type keeps its
 * contrast — the mask is measured from the real `<h2>` rect, which means it
 * tracks the Arabic run without any locale branching.
 */
export default function StatementField() {
  const hostRef = useRef<HTMLDivElement>(null);
  const geometryRef = useRef({ topAbs: 0, height: 0 });

  const setup = useCallback(({ renderer, scene, camera }: GLStageContext) => {
    const field = createHairlineField({
      count: LINE_COUNT,
      orientation: "horizontal",
      thickness: 1.5,
      maxAlpha: 0.38,
      fadeUnderText: true,
    });

    field.setAccent(readAccentRgb());
    field.setDirection(document.documentElement.dir === "rtl" ? -1 : 1);

    scene.add(field.object);

    return {
      resize: (width: number, height: number, dpr: number) => {
        field.setSize(width, height, dpr);

        const host = hostRef.current;
        if (!host) return;

        const hostRect = host.getBoundingClientRect();
        geometryRef.current = {
          topAbs: hostRect.top + readScroll(),
          height,
        };

        const heading = document.getElementById("statement-heading");
        if (!heading) return;

        const rect = heading.getBoundingClientRect();
        const cx =
          ((rect.left + rect.width / 2 - hostRect.left) / hostRect.width) * 2 - 1;
        const cy =
          -(((rect.top + rect.height / 2 - hostRect.top) / hostRect.height) * 2 - 1);
        field.setTextRect(
          cx,
          cy,
          rect.width / hostRect.width,
          rect.height / hostRect.height,
        );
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

  useGLStage(hostRef, { setup, label: "statement" });

  return (
    <div
      ref={hostRef}
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
