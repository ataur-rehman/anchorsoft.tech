"use client";

import { useEffect, useRef } from "react";

export type LineArtMode = "rings" | "streams" | "gauges" | "orbits" | "bloom" | "dots" | "spiral" | "knot" | "terrain" | "globe";

type Props = {
  mode: LineArtMode;
  /** Hue range of the lines, in degrees. */
  hue: [number, number];
  /** Background fill behind the lines. */
  bg: string;
  className?: string;
};

const N = 26;

function draw(x: CanvasRenderingContext2D, w: number, h: number, t: number, mode: LineArtMode, hue: [number, number], bg: string) {
  x.globalCompositeOperation = "source-over";
  x.fillStyle = bg;
  x.fillRect(0, 0, w, h);
  const g = x.createRadialGradient(w * (0.5 + 0.18 * Math.sin(t * 0.3)), h * (0.45 + 0.12 * Math.cos(t * 0.25)), 0, w * 0.5, h * 0.5, w * 0.75);
  g.addColorStop(0, `hsla(${hue[1]},80%,72%,.5)`);
  g.addColorStop(1, "transparent");
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  x.lineWidth = Math.max(1, w / 500);
  x.globalCompositeOperation = "lighter";

  if (mode === "dots") {
    const n = 22, m = 16, gx = w / (n + 1), gy = h / (m + 1);
    for (let p = 1; p <= n; p++)
      for (let q = 1; q <= m; q++) {
        const z = Math.sin(Math.hypot(p - n / 2, q - m / 2) * 0.6 - t * 1.6) * 0.5 + 0.5;
        x.fillStyle = `hsla(${hue[0] + (hue[1] - hue[0]) * z},85%,${50 + z * 30}%,${0.2 + z * 0.7})`;
        x.beginPath();
        x.arc(p * gx, q * gy - z * gy * 0.6, Math.max(1, w / 220) * (0.6 + z * 1.4), 0, 7);
        x.fill();
      }
    return;
  }

  if (mode === "globe") {
    // A turning sphere of light points, nearer points larger and brighter.
    const gx = w * 0.5, gy = h * 0.5, R = Math.min(w, h) * 0.38, rot = t * 0.25, tl = 0.35;
    for (let la = 1; la < 18; la++) {
      const ph = (la / 18) * Math.PI;
      for (let lo = 0; lo < 36; lo++) {
        const th = (lo / 36) * Math.PI * 2 + rot;
        const X = Math.sin(ph) * Math.cos(th), Y = Math.cos(ph), Z = Math.sin(ph) * Math.sin(th);
        const y2 = Y * Math.cos(tl) - Z * Math.sin(tl), z = (Y * Math.sin(tl) + Z * Math.cos(tl) + 1) / 2;
        x.fillStyle = `hsla(${hue[0] + (hue[1] - hue[0]) * z},85%,${45 + z * 35}%,${0.08 + z * 0.85})`;
        x.beginPath();
        x.arc(gx + X * R, gy + y2 * R, Math.max(0.8, w / 260) * (0.4 + z * 1.1), 0, 7);
        x.fill();
      }
    }
    return;
  }

  if (mode === "terrain") {
    // Rows of lines in perspective, lifted by a slow swell in the middle.
    for (let j = 0; j < N; j++) {
      const d = (j + 1) / N, Y0 = h * (0.28 + 0.72 * d ** 1.5), amp = h * 0.16 * d, sc = 0.55 + 0.6 * d;
      x.lineWidth = Math.max(1, w / 600) * (0.6 + d * 1.6);
      x.strokeStyle = `hsla(${hue[0] + (hue[1] - hue[0]) * (1 - d)},80%,${58 + 20 * (1 - d)}%,${0.15 + 0.75 * d})`;
      x.beginPath();
      for (let a = 0; a <= 100; a++) {
        const u = a / 100, X = w * 0.5 + (u - 0.5) * w * sc * 1.25, r = Math.hypot((u - 0.5) * 2.2, (d - 0.55) * 2.4);
        const Y = Y0 - amp * Math.exp(-r * r * 1.6) * (1.1 + 0.5 * Math.sin(t * 0.9 - r * 5)) - h * 0.015 * Math.sin(u * 9 + t + j);
        if (a) x.lineTo(X, Y);
        else x.moveTo(X, Y);
      }
      x.stroke();
    }
    return;
  }

  const cx = w * 0.5, cy = h * 0.5, mn = Math.min(w, h);
  for (let i = 0; i < N; i++) {
    const f = i / N;
    x.strokeStyle = `hsla(${hue[0] + (hue[1] - hue[0]) * f},75%,${55 + f * 25}%,${0.12 + 0.5 * Math.sin(Math.PI * f)})`;
    x.beginPath();
    const pt = (a: number, X: number, Y: number) => (a ? x.lineTo(X, Y) : x.moveTo(X, Y));
    if (mode === "rings") {
      const R = w * (0.06 + f * 0.5);
      for (let a = 0; a <= 64; a++) {
        const th = (a / 64) * Math.PI * 2, r = R * (1 + 0.12 * Math.sin(3 * th + t * 0.8 + f * 4) + 0.05 * Math.sin(5 * th - t));
        pt(a, cx + r * Math.cos(th), cy + r * Math.sin(th) * 0.78);
      }
    } else if (mode === "streams") {
      for (let a = 0; a <= 80; a++) pt(a, (a / 80) * w, h * (0.15 + f * 0.7) + h * 0.08 * Math.sin((a / 80) * 6 + t * 0.7 + f * 3) * Math.sin(t * 0.3 + f * 2));
    } else if (mode === "gauges") {
      const R = Math.min(w, h * 1.4) * (0.08 + f * 0.5), sw = Math.PI * (0.15 + 0.85 * (0.5 + 0.5 * Math.sin(t * 0.7 - f * 3)));
      x.arc(cx, h * 0.78, R, Math.PI, Math.PI + sw);
    } else if (mode === "orbits") {
      const A = w * 0.42 * (0.35 + f * 0.65), B = h * 0.36 * (0.35 + f * 0.65);
      for (let a = 0; a <= 120; a++) {
        const u = (a / 120) * Math.PI * 2;
        pt(a, cx + A * Math.sin(u * 2 + t * 0.3 + f), cy + B * Math.sin(u * 3 + f * 0.7));
      }
    } else if (mode === "bloom") {
      const R = mn * (0.12 + f * 0.36), ph = t * 0.2 + f * 0.5;
      for (let a = 0; a <= 160; a++) {
        const th = (a / 160) * Math.PI * 2, r = R * (0.55 + 0.45 * Math.abs(Math.cos(2.5 * th + ph)) * (1 + 0.08 * Math.sin(t + f * 6)));
        pt(a, cx + r * Math.cos(th + t * 0.05), cy + r * Math.sin(th + t * 0.05));
      }
    } else if (mode === "spiral") {
      const off = f * 1.4 + t * 0.25;
      for (let a = 0; a <= 140; a++) {
        const u = a / 140, r = mn * 0.48 * u, th = off + u * 7 * (1 + 0.15 * Math.sin(t * 0.4));
        pt(a, cx + r * Math.cos(th), cy + r * Math.sin(th) * 0.85);
      }
    } else {
      const sc = mn * 0.15 * (1 + f * 0.25);
      for (let a = 0; a <= 200; a++) {
        const q = (a / 200) * Math.PI * 2 + t * 0.15;
        pt(a, cx + sc * (Math.sin(q) + 2 * Math.sin(2 * q)) * (0.9 + f * 0.12), cy + sc * (Math.cos(q) - 2 * Math.cos(2 * q)) * (0.9 + f * 0.12) * 0.8 + f * 3);
      }
    }
    x.stroke();
  }
}

/**
 * Slowly moving generative line art on a 2D canvas. It fills its parent,
 * draws at about 30 frames a second, and stops while off screen.
 */
export function LineArt({ mode, hue, bg, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [h0, h1] = hue;
  useEffect(() => {
    const hues: [number, number] = [h0, h1];
    const c = ref.current;
    const x = c?.getContext("2d");
    if (!c || !x) return;
    let raf = 0, last = 0, visible = false;
    const t0 = performance.now() - Math.random() * 20000;
    const size = () => {
      const r = c.getBoundingClientRect(), d = Math.min(1.5, window.devicePixelRatio || 1);
      c.width = Math.max(1, Math.round(r.width * d));
      c.height = Math.max(1, Math.round(r.height * d));
      draw(x, c.width, c.height, (performance.now() - t0) / 1000, mode, hues, bg);
    };
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 33) return;
      last = now;
      draw(x, c.width, c.height, (now - t0) / 1000, mode, hues, bg);
    };
    const ro = new ResizeObserver(size);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(c);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [mode, h0, h1, bg]);
  return <canvas ref={ref} aria-hidden="true" className={className ?? "absolute inset-0 size-full"} />;
}
