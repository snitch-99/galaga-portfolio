"use client";
import { useEffect, useState } from "react";

export function TypeLine({ text, speed = 20 }: { text: string; speed?: number }) {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  return (
    <div className="font-mono text-[11px] text-emerald-400 tracking-wide drop-shadow-[0_0_6px_rgba(16,185,129,0.6)]">
      {out}
      <span className="animate-pulse">▌</span>
    </div>
  );
}
