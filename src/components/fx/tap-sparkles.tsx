"use client";

import { useEffect } from "react";

const CHARS = ["✦", "♡", "✿", "★", "✧"];

/** Al tocar o hacer click salen brillitos. Respeta "reducir movimiento". */
export function TapSparkles() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onDown = (e: PointerEvent) => {
      for (let i = 0; i < 5; i++) {
        const el = document.createElement("span");
        el.className = "tap-spark";
        el.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
        const a = Math.random() * Math.PI * 2;
        const d = 24 + Math.random() * 34;
        el.style.left = `${e.clientX}px`;
        el.style.top = `${e.clientY}px`;
        el.style.setProperty("--dx", `${Math.cos(a) * d}px`);
        el.style.setProperty("--dy", `${Math.sin(a) * d - 10}px`);
        el.style.setProperty("--rot", `${(Math.random() - 0.5) * 120}deg`);
        el.addEventListener("animationend", () => el.remove());
        document.body.appendChild(el);
      }
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);
  return null;
}
