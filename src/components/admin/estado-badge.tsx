import type { Estado } from "@/lib/turnos";

const STYLES: Record<Estado, string> = {
  pendiente: "bg-accent",
  confirmado: "bg-primary",
  realizado: "bg-secondary",
  cancelado: "bg-muted text-muted-foreground line-through",
};

export function EstadoBadge({ estado }: { estado: Estado }) {
  return (
    <span className={`rounded-full border-2 border-foreground px-2.5 py-0.5 text-xs font-bold ${STYLES[estado]}`}>
      {estado}
    </span>
  );
}
