"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { useRouter } from "next/navigation";

// --- Starfield (inline for now; we can extract later) ---
function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const starsRef = useRef<{ x: number; y: number; z: number }[]>([]);
  const [dpr, setDpr] = useState(1);

  useEffect(() => {
    setDpr(Math.min(window.devicePixelRatio || 1, 2));
    const resize = () => {
      const c = canvasRef.current!;
      const { innerWidth: w, innerHeight: h } = window;
      c.width = Math.floor(w * dpr);
      c.height = Math.floor(h * dpr);
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
    };
    window.addEventListener("resize", resize);
    resize();

    // init stars
    const count = 220;
    const { innerWidth: w, innerHeight: h } = window;
    starsRef.current = new Array(count).fill(0).map(() => ({
      x: (Math.random() - 0.5) * w * 2,
      y: (Math.random() - 0.5) * h * 2,
      z: Math.random() * 1 + 0.2, // depth 0.2–1.2
    }));

    const loop = () => {
      const c = canvasRef.current;
      if (!c) return;
      const ctx = c.getContext("2d")!;
      const wpx = c.width;
      const hpx = c.height;

      // clear
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, wpx, hpx);

      // draw/move stars
      const speed = 0.8; // tweak feel
      for (let s of starsRef.current) {
        const parallax = (1.6 - s.z) * 1.4;
        s.x -= speed * parallax;
        if (s.x < -wpx) {
          s.x = wpx + Math.random() * (wpx * 0.2);
          s.y = (Math.random() - 0.5) * hpx * 1.2;
          s.z = Math.random() * 1 + 0.2;
        }
        const size = (2.2 - s.z) * 1.1; // nearer = bigger
        const alpha = 0.5 + (1 - s.z) * 0.5;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(s.x, s.y, size, size);
      }
      ctx.globalAlpha = 1;

      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [dpr]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 block"
      aria-hidden="true"
    />
  );
}

// --- Arcade Menu ---
type MenuItem = { label: string; href: string };
const items: MenuItem[] = [
  { label: "PROJECTS", href: "/projects" },
  { label: "EXPERIENCE", href: "/experience" }, // we’ll add this route later
  { label: "RESUME", href: "/resume.pdf" },
  { label: "CONTACT", href: "/contact" },
];

export default function Home() {
  const router = useRouter();
  const [index, setIndex] = useState(0);

  // Keyboard controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setIndex((i) => (i + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        setIndex((i) => (i - 1 + items.length) % items.length);
      } else if (e.key === "Enter") {
        const target = items[index];
        if (!target) return;
        // open resume in new tab, others same tab
        if (target.href.endsWith(".pdf")) {
          window.open(target.href, "_blank");
        } else {
          router.push(target.href);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, router]);

  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <div className="relative min-h-screen text-zinc-100">
      <Starfield />

      {/* Centered content */}
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6">
        {/* Title */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-widest">
            KANAV PRASHAR
          </h1>
          <p className="mt-3 text-zinc-300 tracking-wide">
            Robotics Engineer · Simulation · SLAM · Embedded Systems
          </p>
        </div>

        {/* Menu */}
        <nav
          aria-label="Arcade menu"
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          {items.map((item, i) => {
            const active = i === index;
            return (
              <button
                key={item.label}
                onClick={() => {
                  if (item.href.endsWith(".pdf")) {
                    window.open(item.href, "_blank");
                  } else {
                    router.push(item.href);
                  }
                }}
                className={[
                  "px-4 sm:px-6 py-2 sm:py-3",
                  "border border-zinc-500/60 rounded",
                  "transition-transform",
                  "hover:scale-105",
                  active ? "bg-zinc-100 text-black font-bold" : "bg-black/40",
                ].join(" ")}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Hint */}
        <p className="mt-8 text-xs sm:text-sm text-zinc-400 tracking-wide">
          Use ◄ ► to select · Press Enter to launch
        </p>
      </main>

      {/* Footer */}
      <footer className="pointer-events-none absolute bottom-3 left-0 right-0 mx-auto max-w-5xl px-6 text-[10px] sm:text-xs text-zinc-500 flex justify-between">
        <span>© {year} KP</span>
        <span>Galaga-style portfolio</span>
      </footer>
    </div>
  );
}
