"use client";

import { useEffect, useRef } from "react";
import { drawDotField, type Point } from "@/lib/dotField";

const MAX_PIXEL_RATIO = 2;
const POINTER_EASING = 0.12;

/** Moves one point part of the way towards another. */
function easeTowards(from: Point | null, to: Point | null): Point | null {
  if (!from || !to) return to;
  return {
    x: from.x + (to.x - from.x) * POINTER_EASING,
    y: from.y + (to.y - from.y) * POINTER_EASING,
  };
}

/**
 * Decorative, cursor-reactive dot surface along the bottom of its parent.
 * Pauses off screen and draws a single still frame for reduced motion.
 */
export function DotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let colors = { dotColor: "", accentColor: "" };
    let pointerTarget: Point | null = null;
    let pointer: Point | null = null;
    let frameId = 0;
    let isVisible = true;

    const draw = (time: number) =>
      drawDotField(context, {
        width: canvas.clientWidth,
        height: canvas.clientHeight,
        time,
        pointer,
        ...colors,
      });

    const tick = (time: number) => {
      pointer = easeTowards(pointer, pointerTarget);
      draw(time);
      frameId = requestAnimationFrame(tick);
    };

    const restart = () => {
      cancelAnimationFrame(frameId);
      if (!isVisible) return;
      if (motionQuery.matches) {
        pointer = null;
        draw(0);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const updateColors = () => {
      const styles = getComputedStyle(document.documentElement);
      colors = {
        dotColor: styles.getPropertyValue("--fg").trim(),
        accentColor: styles.getPropertyValue("--accent").trim(),
      };
      restart();
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      restart();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
      pointerTarget = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    };
    const handlePointerLeave = () => {
      pointerTarget = null;
    };

    const resizeObserver = new ResizeObserver(resize);
    const themeObserver = new MutationObserver(updateColors);
    const visibilityObserver = new IntersectionObserver((entries) => {
      isVisible = entries.at(-1)?.isIntersecting ?? true;
      restart();
    });

    updateColors();
    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    motionQuery.addEventListener("change", restart);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();
      motionQuery.removeEventListener("change", restart);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="dot-field-mask pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-72 w-full lg:h-[52%]"
    />
  );
}
