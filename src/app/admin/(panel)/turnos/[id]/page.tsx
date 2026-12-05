import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarPlus, Download, MapPin, MessageCircle, Phone } from "lucide-react";
import { Cargando } from "@/components/admin/cargando";
import { requireAdmin } from "@/lib/admin-auth";
import { actualizarTurno } from "@/app/admin/actions";
import { fechaLarga } from "@/lib/dates";
import { HORARIOS } from "@/lib/content";
import { googleCalendarUrl } from "@/lib/ics";
import { cuando, eventoDeTurno, getTurno, servicioNombre, signedUrls, waLink } from "@/lib/turnos";
import { EstadoBadge } from "@/components/admin/estado-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const DURACIONES = [30, 60, 90, 120, 150, 180, 240, 300, 360];

async function TurnoDetalle({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const t = await getTurno(id);
  if (!t) notFound();

  const paths = [t.foto_actual_path, ...t.referencias_paths].filter((p): p is string => !!p);
  const urls = await signedUrls(paths);
  const c = cuando(t);
  const evento = eventoDeTurno(t);
  const horas = c.hora && !HORARIOS.includes(c.hora) ? [c.hora, ...HORARIOS] : HORARIOS;

  const msgConfirmar = evento
    ? `Hola ${t.nombre}! Te confirmo tu turno para ${fechaLarga(evento.fecha)} a las ${evento.hora} hs ♡`
    : `Hola ${t.nombre}! Soy Memi, vi tu solicitud de turno ♡`;

  const foto = (path: string, label: string) =>
    urls[path] ? (
      <a key={path} href={urls[path]} target="_blank" rel="noreferrer" className="block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={urls[path]} alt={label} loading="lazy" className="aspect-[3/4] w-full rounded-xl border-2 border-foreground object-cover" />
        <span className="mt-1 block text-center text-xs font-semibold">{label}</span>
      </a>
    ) : null;

  return (
    <div className="space-y-5">
      <Link href="/admin" className="inline-flex items-center gap-1 text-sm font-bold">
        <ArrowLeft className="size-4" /> volver
      </Link>

      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-heading text-3xl">{t.nombre}</h1>
          <p className="font-semibold">{servicioNombre(t.servicio)}</p>
        </div>
        <EstadoBadge estado={t.estado} />
      </div>

      {/* Contacto */}
      <div className="grid grid-cols-2 gap-3">
        <Button size="lg" nativeButton={false} render={<a href={waLink(t, msgConfirmar)} target="_blank" rel="noreferrer" />}>
          <MessageCircle /> whatsapp
        </Button>
        <Button size="lg" variant="outline" nativeButton={false} render={<a href={`tel:${t.whatsapp.replace(/[^\d+]/g, "")}`} />}>
          <Phone /> llamar
        </Button>
      </div>
      <p className="-mt-2 text-center text-sm text-muted-foreground">{t.whatsapp}</p>

      {t.zona && (
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.zona)}`}
          target="_blank" rel="noreferrer"
          className="sticker flex items-center gap-3 rounded-2xl bg-accent p-4 font-semibold"
        >
          <MapPin className="size-5 shrink-0" />
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-bold uppercase tracking-wide">zona</span>
            {t.zona}
          </span>
          <span className="text-xs underline">ver mapa</span>
        </a>
      )}

      {/* Cuándo */}
      <section className="sticker rounded-2xl bg-card p-4">
        <h2 className="font-heading text-lg">pidió</h2>
        <p>{fechaLarga(t.fecha_preferida)}{t.hora_preferida ? ` · ${t.hora_preferida} hs` : ""}</p>
        {evento && (
          <>
            <h2 className="mt-3 font-heading text-lg">confirmado</h2>
            <p>{fechaLarga(evento.fecha)} · {evento.hora} hs ({evento.duracionMin} min)</p>
          </>
        )}
      </section>

      {/* Descripción */}
      <section className="space-y-2">
        <h2 className="font-heading text-lg">qué quiere</h2>
        <p className="whitespace-pre-wrap rounded-2xl bg-secondary p-4">{t.descripcion}</p>
      </section>

      {/* Fotos */}
      <section className="space-y-3">
        <h2 className="font-heading text-lg">fotos</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {t.foto_actual_path && foto(t.foto_actual_path, "su pelo hoy")}
          {t.referencias_paths.map((p, i) => <div key={p}>{foto(p, `referencia ${i + 1}`)}</div>)}
        </div>
        {paths.length === 0 && <p className="text-sm text-muted-foreground">sin fotos</p>}
      </section>

      {/* Gestión */}
      <form action={actualizarTurno} className="sticker space-y-4 rounded-2xl bg-card p-4">
        <input type="hidden" name="id" value={t.id} />
        <h2 className="font-heading text-lg">gestionar turno</h2>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="fecha">Día</Label>
            <Input id="fecha" name="fecha" type="date" defaultValue={c.fecha} className="h-11" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="hora">Hora</Label>
            <select id="hora" name="hora" defaultValue={c.hora ?? ""} className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm">
              <option value="">—</option>
              {horas.map((h) => <option key={h} value={h}>{h} hs</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="duracion">Duración</Label>
          <select id="duracion" name="duracion" defaultValue={t.duracion_min} className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm">
            {(DURACIONES.includes(t.duracion_min) ? DURACIONES : [...DURACIONES, t.duracion_min].sort((a, b) => a - b)).map((d) => (
              <option key={d} value={d}>{d >= 60 ? `${Math.floor(d / 60)} h${d % 60 ? ` ${d % 60} min` : ""}` : `${d} min`}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="notas">Notas (solo vos las ves)</Label>
          <Textarea id="notas" name="notas" rows={3} maxLength={2000} defaultValue={t.notas_admin ?? ""} placeholder="Precio acordado, producto, tiempo de decoloración…" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {t.estado !== "confirmado" && (
            <Button type="submit" name="accion" value="confirmar" size="lg" className="col-span-2">
              confirmar turno
            </Button>
          )}
          {t.estado === "confirmado" && (
            <>
              <Button type="submit" name="accion" value="guardar" size="lg">guardar cambios</Button>
              <Button type="submit" name="accion" value="realizado" size="lg" variant="outline">marcar realizado</Button>
            </>
          )}
          {t.estado === "pendiente" && <Button type="submit" name="accion" value="guardar" size="lg" variant="outline">guardar notas</Button>}
          {t.estado !== "pendiente" && <Button type="submit" name="accion" value="pendiente" size="lg" variant="outline">volver a pendiente</Button>}
          {t.estado !== "cancelado" && <Button type="submit" name="accion" value="cancelar" size="lg" variant="outline">cancelar</Button>}
        </div>
      </form>

      {/* Calendario */}
      {evento && t.estado === "confirmado" && (
        <section className="grid grid-cols-2 gap-3">
          <Button size="lg" variant="outline" nativeButton={false} render={<a href={googleCalendarUrl(evento)} target="_blank" rel="noreferrer" />}>
            <CalendarPlus /> google cal
          </Button>
          <Button size="lg" variant="outline" nativeButton={false} render={<a href={`/admin/turnos/${t.id}/ics`} />}>
            <Download /> .ics (apple)
          </Button>
        </section>
      )}
    </div>
  );
}

export default function Page(props: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<Cargando />}>
      <TurnoDetalle {...props} />
    </Suspense>
  );
}
