"use client";
import { useEffect, useRef } from "react";

interface Bird {
  x: number;
  y: number;
  // Extra speed picked up when the pointer startles the bird.
  pushX: number;
  pushY: number;
  angle: number;
  speed: number;
  size: number;
  age: number;
  phase: number;
}

const STARTLE_RADIUS = 150;

/**
 * Folded-paper birds, like the ones in the blue painting. They take off from
 * the sibling marked data-bird-origin, or from the bottom right without one.
 */
export function PaperBirds({
  count = 14,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let origin = { x: 0, y: 0 };
    let flock: Bird[] = [];
    let frame = 0;
    let last = 0;
    let visible = false;

    function takeOff(): Bird {
      return {
        x: origin.x,
        y: origin.y,
        pushX: 0,
        pushY: 0,
        // Up and to the left, the way they fly in the painting.
        angle: Math.PI + 0.15 + Math.random() * 1.1,
        speed: 32 + Math.random() * 34,
        size: 13 + Math.random() * 13,
        age: 0,
        phase: Math.random() * Math.PI * 2,
      };
    }

    function step(bird: Bird, dt: number) {
      bird.age += dt;
      const angle = bird.angle + Math.sin(bird.age * 0.6 + bird.phase) * 0.45;
      const dx = bird.x - pointer.x;
      const dy = bird.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance > 0 && distance < STARTLE_RADIUS) {
        const force = (1 - distance / STARTLE_RADIUS) * 900 * dt;
        bird.pushX += (dx / distance) * force;
        bird.pushY += (dy / distance) * force;
      }
      const drag = Math.exp(-1.6 * dt);
      bird.pushX *= drag;
      bird.pushY *= drag;
      bird.x += (Math.cos(angle) * bird.speed + bird.pushX) * dt;
      bird.y += (Math.sin(angle) * bird.speed + bird.pushY) * dt;

      const edge = 40;
      if (
        bird.x < -edge ||
        bird.y < -edge ||
        bird.x > width + edge ||
        bird.y > height + edge
      ) {
        Object.assign(bird, takeOff());
      }
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      for (const bird of flock) {
        const flap = 0.65 + Math.sin(bird.age * 5 + bird.phase) * 0.35;
        const size = bird.size * Math.min(1, 0.35 + bird.age / 5);
        ctx!.save();
        ctx!.globalAlpha = Math.min(1, bird.age);
        ctx!.translate(bird.x, bird.y);
        ctx!.rotate(
          bird.angle +
            Math.PI / 2 +
            Math.sin(bird.age * 0.6 + bird.phase) * 0.45,
        );
        ctx!.scale(size, size);
        // Shaded wing, then the lit wing.
        ctx!.fillStyle = "#8fb4f2";
        ctx!.beginPath();
        ctx!.moveTo(0, -1);
        ctx!.lineTo(0.25 + flap * 0.75, 0.8);
        ctx!.lineTo(0.12, 0.25);
        ctx!.fill();
        ctx!.fillStyle = "#f4f8ff";
        ctx!.beginPath();
        ctx!.moveTo(0, -1);
        ctx!.lineTo(-0.2 - flap * 0.6, 0.95);
        ctx!.lineTo(0.12, 0.25);
        ctx!.fill();
        ctx!.restore();
      }
    }

    function tick(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      flock.forEach((bird) => step(bird, dt));
      draw();
      frame = requestAnimationFrame(tick);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (visible && !reducedMotion.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else {
        draw();
      }
    }

    function resize() {
      const box = parent!.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas!.width = width * ratio;
      canvas!.height = height * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);

      const from = parent!
        .querySelector("[data-bird-origin]")
        ?.getBoundingClientRect();
      origin = from
        ? { x: from.left - box.left, y: from.top - box.top }
        : { x: width + 20, y: height * 0.75 };

      if (flock.length === 0) {
        flock = Array.from({ length: count }, takeOff);
        // Spread the flock out so the sky isn't empty at first.
        flock.forEach((bird, i) => {
          for (let t = 0; t < (i / count) * 16; t += 0.05) step(bird, 0.05);
        });
      }
      draw();
    }

    function onPointerMove(e: PointerEvent) {
      const box = canvas!.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    }

    function onPointerLeave() {
      pointer.x = pointer.y = -9999;
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    visibilityObserver.observe(canvas);
    parent.addEventListener("pointermove", onPointerMove);
    parent.addEventListener("pointerleave", onPointerLeave);
    reducedMotion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerleave", onPointerLeave);
      reducedMotion.removeEventListener("change", update);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
}
