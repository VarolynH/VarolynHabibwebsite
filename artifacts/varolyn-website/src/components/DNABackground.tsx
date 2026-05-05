import { useEffect, useRef } from "react";

interface DNABackgroundProps {
  className?: string;
  opacity?: number;
  color1?: string;
  color2?: string;
}

export function DNABackground({
  className = "",
  opacity = 0.07,
  color1 = "#0d9488",
  color2 = "#6366f1",
}: DNABackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let offset = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const amplitude = w * 0.06;
      const frequency = 0.006;
      const strandSpacing = 28;
      const rungSpacing = 38;
      const numStrands = Math.ceil(w / 180) + 1;

      for (let s = 0; s < numStrands; s++) {
        const xBase = s * 180 + (offset * 0.18 % 180) - 90;

        ctx.globalAlpha = opacity;
        ctx.lineWidth = 1.5;

        // Strand A
        ctx.beginPath();
        ctx.strokeStyle = color1;
        for (let y = 0; y <= h + 20; y += 2) {
          const x = xBase + Math.sin(y * frequency + offset * 0.012 + s) * amplitude;
          if (y === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Strand B (offset 180°)
        ctx.beginPath();
        ctx.strokeStyle = color2;
        for (let y = 0; y <= h + 20; y += 2) {
          const x = xBase + Math.sin(y * frequency + offset * 0.012 + s + Math.PI) * amplitude;
          if (y === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Rungs (connecting the two strands)
        ctx.lineWidth = 1;
        ctx.globalAlpha = opacity * 0.55;
        for (let y = rungSpacing; y < h; y += rungSpacing) {
          const xA = xBase + Math.sin(y * frequency + offset * 0.012 + s) * amplitude;
          const xB = xBase + Math.sin(y * frequency + offset * 0.012 + s + Math.PI) * amplitude;

          const grad = ctx.createLinearGradient(xA, y, xB, y);
          grad.addColorStop(0, color1);
          grad.addColorStop(1, color2);

          ctx.beginPath();
          ctx.strokeStyle = grad;
          ctx.moveTo(xA, y);
          ctx.lineTo(xB, y);
          ctx.stroke();

          // Rung endpoints (small dots)
          ctx.globalAlpha = opacity * 0.7;
          ctx.fillStyle = color1;
          ctx.beginPath();
          ctx.arc(xA, y, 2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = color2;
          ctx.beginPath();
          ctx.arc(xB, y, 2, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = opacity * 0.55;
        }
      }

      offset += 0.6;
      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [opacity, color1, color2]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
