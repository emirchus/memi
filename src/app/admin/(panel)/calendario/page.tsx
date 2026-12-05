import { Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Cargando } from "@/components/admin/cargando";
import { requireAdmin } from "@/lib/admin-auth";
import { MESES, fechaLarga, hoyAR } from "@/lib/dates";
import { cuando, servicioNombre, turnosEntre } from "@/lib/turnos";
import { EstadoBadge } from "@/components/admin/estado-badge";
import { CopyButton } from "@/components/admin/copy-button";

const pad = (n: number) => String(n).padStart(2, "0");

async function Calendario({
  searchParams,
}: {
  searchParams: Promise<{ m?: string; d?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const hoy = hoyAR();

  const mes = /^\d{4}-\d{2}$/.test(sp.m ?? "") ? sp.m! : hoy.slice(0, 7);
  const [y, m] = mes.split("-").map(Number);
  const sel = /^\d{4}-\d{2}-\d{2}$/.test(sp.d ?? "") ? sp.d! : mes === hoy.slice(0, 7) ? hoy : `${mes}-01`;

  const primero = new Date(Date.UTC(y, m - 1, 1));
  const diasMes = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const offset = (primero.getUTCDay() + 6) % 7; // lunes primero
  const desde = `${mes}-01`;
  const hasta = `${mes}-${pad(diasMes)}`;

  const turnos = await turnosEntre(desde, hasta);
  const porDia = new Map<string, typeof turnos>();
  for (const t of turnos) {
    const f = cuando(t).fecha;
    porDia.set(f, [...(porDia.get(f) ?? []), t]);
  }

  const prev = m === 1 ? `${y - 1}-12` : `${y}-${pad(m - 1)}`;
  const next = m === 12 ? `${y + 1}-01` : `${y}-${pad(m + 1)}`;
  const delDia = porDia.get(sel) ?? [];

  const token = process.env.CALENDAR_TOKEN;
  const host = (await headers()).get("host");
  const proto = host?.startsWith("localhost") ? "http" : "https";
  const feed = token && host ? `${proto}://${host}/api/calendar/${token}` : null;

  return (
    <>
      <h1 className="mb-4 font-heading text-3xl">calendario ✦</h1>

      <section className="sticker rounded-2xl bg-card p-3">
        <div className="mb-2 flex items-center justify-between">
          <Link href={`/admin/calendario?m=${prev}`} aria-label="Mes anterior" className="rounded-full p-2 active:bg-muted"><ChevronLeft /></Link>
          <h2 className="font-heading text-xl">{MESES[m - 1]} {y}</h2>
          <Link href={`/admin/calendario?m=${next}`} aria-label="Mes siguiente" className="rounded-full p-2 active:bg-muted"><ChevronRight /></Link>
        </div>

        <div className="grid grid-cols-7 text-center text-xs font-bold text-muted-foreground">
          {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => <span key={i} className="py-1">{d}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: offset }).map((_, i) => <span key={`b${i}`} />)}
          {Array.from({ length: diasMes }, (_, i) => {
            const fecha = `${mes}-${pad(i + 1)}`;
            const ts = porDia.get(fecha) ?? [];
            const conf = ts.filter((t) => t.estado !== "pendiente").length;
            const pend = ts.length - conf;
            const esSel = fecha === sel;
            return (
              <Link
                key={fecha}
                href={`/admin/calendario?m=${mes}&d=${fecha}`}
                className={`flex aspect-square flex-col items-center justify-center rounded-xl text-sm font-bold ${esSel ? "border-2 border-foreground bg-primary" : fecha === hoy ? "border-2 border-dashed border-foreground" : ""}`}
              >
                {i + 1}
                <span className="flex h-2 gap-0.5">
                  {conf > 0 && <i className="size-1.5 rounded-full bg-foreground" />}
                  {pend > 0 && <i className="size-1.5 rounded-full border border-foreground bg-accent" />}
                </span>
              </Link>
            );
          })}
        </div>
        <p className="mt-2 flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><i className="size-2 rounded-full bg-foreground" /> confirmado</span>
          <span className="flex items-center gap-1"><i className="size-2 rounded-full border border-foreground bg-accent" /> pendiente</span>
        </p>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 font-heading text-xl">{fechaLarga(sel)}</h2>
        {delDia.length === 0 ? (
          <p className="rounded-2xl border-2 border-dashed border-foreground/40 p-6 text-center text-muted-foreground">día libre ♡</p>
        ) : (
          <ul className="space-y-3">
            {delDia.map((t) => {
              const c = cuando(t);
              return (
                <li key={t.id}>
                  <Link href={`/admin/turnos/${t.id}`} className="sticker flex items-center gap-3 rounded-2xl bg-card p-3">
                    <span className="w-14 shrink-0 text-center font-heading text-lg">{c.hora ?? "—"}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-bold">{t.nombre}</span>
                      <span className="block truncate text-sm text-muted-foreground">{servicioNombre(t.servicio)}{t.zona ? ` · ${t.zona}` : ""}</span>
                    </span>
                    <EstadoBadge estado={t.estado} />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mt-8 rounded-2xl bg-secondary p-4 text-sm">
        <h2 className="font-heading text-lg">llevalo a tu calendario</h2>
        {feed ? (
          <>
            <p className="mt-1">
              Suscribite una sola vez y los turnos confirmados aparecen solos en tu Google Calendar o Calendario del iPhone.
            </p>
            <div className="mt-3 flex gap-2">
              <input readOnly value={feed} aria-label="Link de suscripción" className="min-w-0 flex-1 rounded-lg border border-input bg-background px-3 py-2 text-xs" />
              <CopyButton text={feed} />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Google Calendar → Otros calendarios → “Desde URL”. iPhone → Ajustes → Calendario → Cuentas → Añadir calendario suscrito. Este link es privado: no lo compartas.
            </p>
          </>
        ) : (
          <p className="mt-1">Falta configurar <code>CALENDAR_TOKEN</code> para generar el link de suscripción.</p>
        )}
      </section>
    </>
  );
}

export default function Page(props: { searchParams: Promise<{ m?: string; d?: string }> }) {
  return (
    <Suspense fallback={<Cargando />}>
      <Calendario {...props} />
    </Suspense>
  );
}
