import { Suspense } from "react";
import Link from "next/link";
import { Camera } from "lucide-react";
import { Cargando } from "@/components/admin/cargando";
import { requireAdmin } from "@/lib/admin-auth";
import { fechaCorta } from "@/lib/dates";
import {
  ESTADOS, cuando, listTurnos, servicioNombre, signedUrls, type Estado,
} from "@/lib/turnos";
import { EstadoBadge } from "@/components/admin/estado-badge";

const FILTROS: { id: Estado | "todos"; label: string }[] = [
  { id: "pendiente", label: "pendientes" },
  { id: "confirmado", label: "confirmados" },
  { id: "realizado", label: "realizados" },
  { id: "cancelado", label: "cancelados" },
  { id: "todos", label: "todos" },
];

async function Solicitudes({
  searchParams,
}: {
  searchParams: Promise<{ estado?: string }>;
}) {
  await requireAdmin();
  const { estado: q } = await searchParams;
  const estado = (ESTADOS as string[]).includes(q ?? "") ? (q as Estado) : q === "todos" ? "todos" : "pendiente";

  const turnos = await listTurnos(estado);
  const thumbs = await signedUrls(turnos.map((t) => t.foto_actual_path).filter((p): p is string => !!p));

  return (
    <>
      <h1 className="mb-4 font-heading text-3xl">solicitudes ✿</h1>

      <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1">
        {FILTROS.map((f) => (
          <Link
            key={f.id}
            href={f.id === "pendiente" ? "/admin" : `/admin?estado=${f.id}`}
            className={`shrink-0 rounded-full border-2 border-foreground px-4 py-1.5 text-sm font-bold ${estado === f.id ? "bg-primary" : "bg-card"}`}
          >
            {f.label}
          </Link>
        ))}
      </div>

      {turnos.length === 0 ? (
        <p className="rounded-2xl border-2 border-dashed border-foreground/40 p-10 text-center text-muted-foreground">
          no hay turnos acá todavía ♡
        </p>
      ) : (
        <ul className="space-y-3">
          {turnos.map((t) => {
            const c = cuando(t);
            const thumb = t.foto_actual_path ? thumbs[t.foto_actual_path] : undefined;
            return (
              <li key={t.id}>
                <Link href={`/admin/turnos/${t.id}`} className="sticker flex gap-3 rounded-2xl bg-card p-3 active:translate-x-px active:translate-y-px">
                  <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-muted">
                    {thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={thumb} alt="" loading="lazy" className="size-full object-cover" />
                    ) : (
                      <div className="flex size-full items-center justify-center text-muted-foreground"><Camera className="size-6" /></div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="truncate font-heading text-lg">{t.nombre}</h2>
                      <EstadoBadge estado={t.estado} />
                    </div>
                    <p className="text-sm font-semibold">{servicioNombre(t.servicio)}{t.zona ? ` · ${t.zona}` : ""}</p>
                    <p className="text-sm text-muted-foreground">
                      {fechaCorta(c.fecha)}{c.hora ? ` · ${c.hora} hs` : ""}
                      {t.estado === "pendiente" && " (pedido)"}
                    </p>
                    {t.referencias_paths.length > 0 && (
                      <p className="text-xs text-muted-foreground">{t.referencias_paths.length} foto(s) de referencia</p>
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

export default function Page(props: { searchParams: Promise<{ estado?: string }> }) {
  return (
    <Suspense fallback={<Cargando />}>
      <Solicitudes {...props} />
    </Suspense>
  );
}
