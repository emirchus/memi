import type { CSSProperties } from "react";

type P = { className?: string; style?: CSSProperties };

/** Estrellita de 4 puntas tipo brillito */
export function Sparkle({ className, style }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden>
      <path d="M12 1.5c.9 5.6 4.9 9.6 10.5 10.5-5.6.9-9.6 4.9-10.5 10.5C11.1 16.9 7.1 12.9 1.5 12 7.1 11.1 11.1 7.1 12 1.5z"
        fill="currentColor" stroke="var(--foreground)" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

/** Huesito */
export function BoneDoodle({ className, style }: P) {
  return (
    <svg viewBox="0 0 40 20" className={className} style={style} aria-hidden>
      <path d="M9 3a4 4 0 0 0-4 4 4 4 0 0 0 1 7 4 4 0 0 0 7 1 4 4 0 0 0 3-3h8a4 4 0 0 0 3 3 4 4 0 0 0 7-1 4 4 0 0 0 1-7 4 4 0 0 0-4-4 4 4 0 0 0-5 2h-8a4 4 0 0 0-5-2z"
        fill="currentColor" stroke="var(--foreground)" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/** Corazón con borde */
export function HeartDoodle({ className, style }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden>
      <path d="M12 21S3 15 3 8.5C3 5.5 5.2 3.5 7.7 3.5c1.9 0 3.4 1 4.3 2.7.9-1.7 2.4-2.7 4.3-2.7C18.8 3.5 21 5.5 21 8.5 21 15 12 21 12 21z"
        fill="currentColor" stroke="var(--foreground)" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/** Hilo de perlitas */
export function Pearls({ n = 7, className }: { n?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 ${className ?? ""}`} aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <i key={i} className="size-2.5 rounded-full border border-foreground bg-card shadow-[inset_-1px_-1px_0_oklch(0.8_0.03_160)]" />
      ))}
    </span>
  );
}
