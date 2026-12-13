"use client";

import { useEffect, useRef } from "react";

/**
 * ParticleGlobe — a lightweight canvas-based rotating wireframe globe.
 * - Thousands of glowing particles distributed on a sphere via Fibonacci lattice.
 * - Animated network arcs between near-by particles.
 * - Soft cursor parallax (rotates sphere slightly toward pointer).
 * - Degrades gracefully on prefers-reduced-motion (static frame).
 *
 * Performance: ~1,800 particles + ~40 arcs rendered with simple 2D canvas,
 * easily 60fps on modern hardware. No three.js needed.
 */
export function ParticleGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;
    let radius = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      cx = width / 2;
      cy = height / 2;
      radius = Math.min(width, height) * 0.42;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Fibonacci sphere distribution
    const N = 1700;
    const points: { x: number; y: number; z: number; hue: number }[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      points.push({
        x,
        y,
        z,
        hue: 195 + Math.random() * 90, // cyan -> violet range
      });
    }

    // Cursor parallax
    let pointerX = 0;
    let pointerY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let tiltX = 0;
    let tiltY = 0;

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = (e.clientX - rect.left) / rect.width - 0.5;
      pointerY = (e.clientY - rect.top) / rect.height - 0.5;
      targetTiltY = pointerX * 0.6;
      targetTiltX = pointerY * 0.4;
    };
    const onLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    // Animated arcs (network connections)
    const arcs: Array<{ a: number; b: number; life: number; max: number }> = [];
    const spawnArc = () => {
      const a = Math.floor(Math.random() * N);
      // find a near-ish neighbor
      let b = Math.floor(Math.random() * N);
      let tries = 0;
      while (b === a && tries < 4) {
        b = Math.floor(Math.random() * N);
        tries++;
      }
      arcs.push({ a, b, life: 0, max: 60 + Math.random() * 60 });
    };
    for (let i = 0; i < 30; i++) spawnArc();

    let rotY = 0;
    let raf = 0;
    let frame = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth tilt
      tiltX += (targetTiltX - tiltX) * 0.05;
      tiltY += (targetTiltY - tiltY) * 0.05;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);

      // Project all points
      const projected: Array<{ sx: number; sy: number; z: number; hue: number }> = [];
      for (let i = 0; i < N; i++) {
        const p = points[i];
        // Rotate around Y
        let x = p.x * cosY - p.z * sinY;
        let z = p.x * sinY + p.z * cosY;
        let y = p.y;
        // Rotate around X (tilt)
        const y2 = y * cosX - z * sinX;
        const z2 = y * sinX + z * cosX;
        y = y2;
        z = z2;

        const persp = 1 / (1 + z * 0.4);
        const sx = cx + x * radius * persp;
        const sy = cy + y * radius * persp;
        projected.push({ sx, sy, z, hue: p.hue });
      }

      // Draw subtle wireframe meridians / parallels (very faint)
      ctx.strokeStyle = "rgba(14,165,233,0.05)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        const phi = (i / 6) * Math.PI;
        for (let j = 0; j <= 80; j++) {
          const t = (j / 80) * Math.PI * 2;
          const x = Math.cos(t) * Math.sin(phi);
          const y = Math.cos(phi);
          const z = Math.sin(t) * Math.sin(phi);
          let xr = x * cosY - z * sinY;
          let zr = x * sinY + z * cosY;
          const yr2 = y * cosX - zr * sinX;
          const zr2 = y * sinX + zr * cosX;
          const persp = 1 / (1 + zr2 * 0.4);
          const sx = cx + xr * radius * persp;
          const sy = cy + yr2 * radius * persp;
          if (j === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }

      // Draw arcs (network connections) — only on near side
      for (let i = arcs.length - 1; i >= 0; i--) {
        const arc = arcs[i];
        arc.life++;
        if (arc.life > arc.max) {
          arcs.splice(i, 1);
          spawnArc();
          continue;
        }
        const pa = projected[arc.a];
        const pb = projected[arc.b];
        if (!pa || !pb) continue;
        // Skip if either point is on the far side
        if (pa.z > 0.4 || pb.z > 0.4) continue;
        const t = arc.life / arc.max;
        const alpha = Math.sin(t * Math.PI) * 0.55;
        const grad = ctx.createLinearGradient(pa.sx, pa.sy, pb.sx, pb.sy);
        grad.addColorStop(0, `hsla(${pa.hue}, 95%, 60%, ${alpha})`);
        grad.addColorStop(1, `hsla(${pb.hue}, 95%, 60%, ${alpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        // Quadratic curve through midpoint pulled toward center for arc feel
        const mx = (pa.sx + pb.sx) / 2;
        const my = (pa.sy + pb.sy) / 2;
        const dx = mx - cx;
        const dy = my - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const pull = Math.max(0, 1 - dist / radius) * 30;
        const cx2 = mx - (dx / (dist || 1)) * pull;
        const cy2 = my - (dy / (dist || 1)) * pull;
        ctx.moveTo(pa.sx, pa.sy);
        ctx.quadraticCurveTo(cx2, cy2, pb.sx, pb.sy);
        ctx.stroke();
      }

      // Draw particles
      for (let i = 0; i < N; i++) {
        const p = projected[i];
        if (p.z > 0.6) continue; // cull back-facing
        const depth = (p.z + 1) / 2; // 0..1
        const alpha = (1 - depth) * 0.9 + 0.1;
        const size = (1 - depth) * 1.6 + 0.4;
        // Cyan-violet palette
        ctx.fillStyle = `hsla(${p.hue}, 95%, ${55 + (1 - depth) * 15}%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, size, 0, Math.PI * 2);
        ctx.fill();
        // Soft glow for nearer points
        if (depth < 0.3) {
          ctx.fillStyle = `hsla(${p.hue}, 95%, 65%, ${alpha * 0.12})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, size * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Central glow halo
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.4);
      halo.addColorStop(0, "rgba(34,211,238,0.10)");
      halo.addColorStop(0.5, "rgba(99,102,241,0.05)");
      halo.addColorStop(1, "rgba(99,102,241,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      if (!reduced) {
        rotY += 0.0016;
      }
      frame++;
      raf = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className={className}>
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        aria-hidden="true"
        role="img"
        aria-label="Animated 3D wireframe globe with connected data particles"
      />
    </div>
  );
}
