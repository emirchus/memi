"use client";

import { useState } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarIcon, Loader2 } from "lucide-react";
import { HeartDoodle, Sparkle } from "@/components/doodles";
import { Confetti } from "@/components/fx/confetti";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PhotoPicker } from "@/components/photo-picker";
import { createTurno, createUploadSlots } from "@/app/actions";
import { HORARIOS, SERVICIOS } from "@/lib/content";
import { supabaseBrowser } from "@/lib/supabase/client";

const BUCKET = "salon-turnos";
const MAX_MB = 8;

const extOf = (f: File) => {
  const e = f.name.split(".").pop()?.toLowerCase() ?? "jpg";
  return (["jpg", "jpeg", "png", "webp", "heic"].includes(e) ? e : "jpg") as string;
};

export function BookingForm() {
  const [nombre, setNombre] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [zona, setZona] = useState("");
  const [servicio, setServicio] = useState("");
  const [fecha, setFecha] = useState<Date>();
  const [hoy, setHoy] = useState<Date>();
  const [hora, setHora] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [actual, setActual] = useState<File[]>([]);
  const [refs, setRefs] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const checks = [
    nombre.trim().length >= 2, whatsapp.trim().length >= 6, zona.trim().length >= 2, !!servicio,
    !!fecha, !!hora, descripcion.trim().length >= 5, actual.length > 0,
  ];
  const listos = checks.filter(Boolean).length;
  const mensaje =
    listos === 0 ? "empecemos ♡" : listos < 4 ? "vas bien ✿" : listos < 7 ? "casi lista ✦" : "¡lista para enviar! ♡";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!servicio || !fecha || !hora) return toast.error("Elegí servicio, fecha y horario.");
    if (actual.length === 0) return toast.error("Subí una foto de cómo tenés el pelo hoy.");
    if ([...actual, ...refs].some((f) => f.size > MAX_MB * 1024 * 1024))
      return toast.error(`Cada foto puede pesar hasta ${MAX_MB} MB.`);

    setLoading(true);
    try {
      const slots = await createUploadSlots({
        actual: true,
        referencias: refs.map(extOf) as ("jpg" | "jpeg" | "png" | "webp" | "heic")[],
      });
      const uploads: [typeof slots.actual, File][] = [
        [slots.actual, actual[0]],
        ...slots.referencias.map((s, i): [typeof s, File] => [s, refs[i]]),
      ];
      for (const [slot, file] of uploads) {
        const { error } = await supabaseBrowser.storage
          .from(BUCKET)
          .uploadToSignedUrl(slot!.path, slot!.token, file, { contentType: file.type || undefined });
        if (error) throw new Error("No se pudo subir una foto");
      }

      const res = await createTurno({
        batchId: slots.batchId,
        nombre, whatsapp, zona, servicio,
        fecha: format(fecha, "yyyy-MM-dd"),
        hora, descripcion,
        fotoActual: slots.actual!.path,
        referencias: slots.referencias.map((s) => s.path),
        website,
      });
      if (!res.ok) throw new Error(res.error);
      setDone(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Algo salió mal. Probá de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  if (done)
    return (
      <div className="sticker relative flex flex-col items-center gap-3 overflow-hidden rounded-3xl bg-card p-10 text-center">
        <Confetti />
        <div className="relative">
          <HeartDoodle className="floaty size-16 text-accent" />
          <Sparkle className="twinkle absolute -right-5 -top-2 size-6 text-primary" />
          <Sparkle className="twinkle absolute -left-5 top-6 size-4 text-secondary" style={{ animationDelay: "-1s" }} />
        </div>
        <h3 className="font-heading text-2xl">¡listo, recibí tu solicitud! ♡</h3>
        <p className="text-muted-foreground">
          Te escribo por WhatsApp para confirmar el día y el horario.
        </p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="sticker space-y-6 rounded-3xl bg-card p-6 sm:p-8">
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-muted px-4 py-2.5" aria-live="polite">
        <span className="flex gap-1" aria-hidden>
          {checks.map((ok, i) => (
            <HeartDoodle key={i} className={`size-5 transition-colors ${ok ? "bump text-accent" : "text-card"}`} />
          ))}
        </span>
        <span className="font-heading text-sm">{mensaje}</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="nombre">Nombre</Label>
          <Input id="nombre" required minLength={2} value={nombre} onChange={(e) => setNombre(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="wsp">WhatsApp</Label>
          <Input id="wsp" type="tel" required placeholder="11 2345 6789" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="zona">Zona / barrio</Label>
        <Input id="zona" required minLength={2} maxLength={120} autoComplete="address-level2"
          placeholder="Ej: Ramos Mejía, Palermo, Quilmes…" value={zona} onChange={(e) => setZona(e.target.value)} />
        <p className="text-sm text-muted-foreground">Atiendo a domicilio: necesito saber a qué zona ir ♡</p>
      </div>

      <div className="space-y-2">
        <Label>Servicio</Label>
        <Select value={servicio} onValueChange={(v) => setServicio(v ?? "")}>
          <SelectTrigger className="w-full"><SelectValue placeholder="¿Qué te querés hacer?" /></SelectTrigger>
          <SelectContent>
            {SERVICIOS.map((s) => <SelectItem key={s.id} value={s.id}>{s.nombre}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Fecha preferida</Label>
          <Popover onOpenChange={(open) => open && setHoy(new Date())}>
            <PopoverTrigger
              render={<Button type="button" variant="outline" className="w-full justify-start font-normal" />}
            >
              <CalendarIcon className="mr-2 size-4" />
              {fecha ? format(fecha, "PPP", { locale: es }) : "Elegí un día"}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={fecha}
                onSelect={setFecha}
                locale={es}
                disabled={hoy ? { before: hoy } : undefined}
              />
            </PopoverContent>
          </Popover>
        </div>
        <div className="space-y-2">
          <Label>Horario preferido</Label>
          <Select value={hora} onValueChange={(v) => setHora(v ?? "")}>
            <SelectTrigger className="w-full"><SelectValue placeholder="Elegí un horario" /></SelectTrigger>
            <SelectContent>
              {HORARIOS.map((h) => <SelectItem key={h} value={h}>{h} hs</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="desc">Contame qué querés hacerte</Label>
        <Textarea id="desc" required minLength={5} maxLength={2000} rows={4}
          placeholder="Ej: quiero aclarar mi pelo a un rubio miel, tengo tintura negra de hace 6 meses…"
          value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
      </div>

      <PhotoPicker label="Foto de tu pelo hoy *" hint="Con luz natural, de frente o de espaldas." files={actual} onChange={setActual} max={1} />
      <PhotoPicker label="Fotos de referencia" hint="Hasta 6 fotos de lo que te gustaría." files={refs} onChange={setRefs} max={6} />

      {/* honeypot anti-spam */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden
        className="hidden" value={website} onChange={(e) => setWebsite(e.target.value)} />

      <Button type="submit" size="lg" className="w-full" disabled={loading}>
        {loading && <Loader2 className="mr-2 size-4 animate-spin" />}
        {loading ? "Enviando…" : "Solicitar turno"}
      </Button>
    </form>
  );
}
