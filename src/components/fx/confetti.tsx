const COLORS = ["#8fe3b5", "#d9b8f5", "#ffb8d6", "#bdf0d2", "#fff"];
const PIECES = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2 + (i % 3) * 0.2;
  const d = 90 + ((i * 37) % 80);
  return {
    dx: Math.round(Math.cos(a) * d),
    dy: Math.round(Math.sin(a) * d - 40 + ((i * 13) % 60)),
    rot: ((i * 53) % 360) - 180,
    c: COLORS[i % COLORS.length],
    round: i % 2 === 0,
    delay: (i % 5) * 0.04,
  };
});

export function Confetti() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {PIECES.map((p, i) => (
        <i
          key={i}
          className={`confetti size-2.5 border border-foreground ${p.round ? "rounded-full" : "rounded-[2px]"}`}
          style={{
            background: p.c,
            animationDelay: `${p.delay}s`,
            ["--dx" as string]: `${p.dx}px`,
            ["--dy" as string]: `${p.dy}px`,
            ["--rot" as string]: `${p.rot}deg`,
          }}
        />
      ))}
    </div>
  );
}
