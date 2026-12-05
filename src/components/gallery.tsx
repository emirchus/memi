"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { HeartDoodle } from "@/components/doodles";

type Item = { titulo: string; src?: string; tono: string };

const TILTS = ["-rotate-2", "rotate-1", "rotate-2", "-rotate-1", "rotate-1", "-rotate-2"];
const DEG = ["-2deg", "1deg", "2deg", "-1deg", "1deg", "-2deg"];
const TAPES = ["-5deg", "4deg", "-2deg", "6deg"];

export function Gallery({ items }: { items: Item[] }) {
  const [idx, setIdx] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const n = items.length;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (idx !== null && !d.open) d.showModal();
    if (idx === null && d.open) d.close();
  }, [idx]);

  const go = (dir: 1 | -1) => setIdx((i) => (i === null ? i : (i + dir + n) % n));
  const cur = idx !== null ? items[idx] : null;

  return (
    <>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6">
        {items.map((t, i) => (
          <button
            key={t.titulo}
            type="button"
            onClick={() => setIdx(i)}
            aria-label={`Ver ${t.titulo}`}
            className="reveal text-left"
          >
            <figure
              className={`polaroid sticker relative rounded-2xl bg-card p-2 pb-1 active:scale-95 ${TILTS[i % TILTS.length]}`}
              style={{ "--r": DEG[i % DEG.length] } as CSSProperties}
            >
              <span className="tape" style={{ "--tape-r": TAPES[i % TAPES.length] } as CSSProperties} />
              <div className={`relative aspect-[3/4] overflow-hidden rounded-xl bg-gradient-to-br ${t.tono}`}>
                {t.src && <Image src={t.src} alt={t.titulo} fill className="object-cover" sizes="(min-width:640px) 33vw, 50vw" />}
              </div>
              <figcaption className="flex items-center justify-center gap-1.5 py-2.5 font-heading text-sm">
                {t.titulo}
                {i % 3 === 0 && <HeartDoodle className="size-3.5 text-accent" />}
              </figcaption>
            </figure>
          </button>
        ))}
      </div>

      <dialog
        ref={ref}
        className="lightbox m-auto w-[min(92vw,26rem)] bg-transparent p-0 text-foreground backdrop:bg-transparent"
        onClose={() => setIdx(null)}
        onClick={(e) => e.target === ref.current && setIdx(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {cur && (
          <figure className="sticker relative rounded-3xl bg-card p-3 pb-4">
            <span className="tape" />
            <div className={`relative aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-br ${cur.tono}`}>
              {cur.src && <Image src={cur.src} alt={cur.titulo} fill className="object-cover" sizes="26rem" />}
            </div>
            <figcaption className="mt-3 text-center font-heading text-lg">
              {cur.titulo} <span className="text-sm text-muted-foreground">· {idx! + 1}/{n}</span>
            </figcaption>
            <button type="button" aria-label="Cerrar" onClick={() => setIdx(null)} className="sticker absolute -right-3 -top-3 flex size-10 items-center justify-center rounded-full bg-accent">
              <X className="size-5" />
            </button>
            <button type="button" aria-label="Anterior" onClick={() => go(-1)} className="sticker absolute -left-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-primary">
              <ChevronLeft />
            </button>
            <button type="button" aria-label="Siguiente" onClick={() => go(1)} className="sticker absolute -right-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-primary">
              <ChevronRight />
            </button>
          </figure>
        )}
      </dialog>
    </>
  );
}
