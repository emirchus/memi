import Image from "next/image";
import { Bone, Heart, Scissors, Sparkles, Star } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Button } from "@/components/ui/button";
import { INSTAGRAM, SERVICIOS, TRABAJOS, WHATSAPP } from "@/lib/content";

const TILTS = ["-rotate-2", "rotate-1", "rotate-2", "-rotate-1", "rotate-1", "-rotate-2"];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b-2 border-foreground bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <a href="#" className="font-heading text-2xl">
            memi<span className="text-primary [-webkit-text-stroke:1px_var(--foreground)]">♡</span>
          </a>
          <nav className="flex items-center gap-4 text-sm font-semibold">
            <a href="#trabajos" className="hidden hover:underline sm:inline">trabajos</a>
            <a href="#servicios" className="hidden hover:underline sm:inline">servicios</a>
            <Button size="sm" nativeButton={false} render={<a href="#turno" />}>sacar turno</Button>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative mx-auto max-w-5xl overflow-hidden px-4 py-20 text-center sm:py-28">
          <Star className="floaty absolute left-4 top-10 size-8 fill-secondary text-foreground sm:left-16" style={{ "--r": "-12deg" } as React.CSSProperties} />
          <Heart className="floaty absolute right-6 top-16 size-9 fill-accent text-foreground sm:right-20" style={{ "--r": "10deg", animationDelay: "-1s" } as React.CSSProperties} />
          <Sparkles className="floaty absolute bottom-10 left-8 size-8 fill-primary text-foreground sm:left-28" style={{ animationDelay: "-2s" } as React.CSSProperties} />
          <Bone className="floaty absolute bottom-14 right-8 size-8 fill-card text-foreground sm:right-28" style={{ "--r": "35deg", animationDelay: "-3s" } as React.CSSProperties} />

          <p className="sticker mx-auto mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold">
            <Scissors className="size-4" /> color · decoloración · corte
          </p>
          <h1 className="font-heading text-5xl leading-[1.1] sm:text-7xl">
            tu pelo,
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">como lo soñás</span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-4 rounded-full bg-primary sm:h-5" />
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Mirá mis trabajos y pedí tu turno en un minuto. Mandame fotos de lo que querés y de
            cómo tenés el pelo hoy, así llego preparada ✿
          </p>
          <Button size="lg" className="mt-8" nativeButton={false} render={<a href="#turno" />}>
            sacar turno
          </Button>
        </section>

        <section id="trabajos" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-12">
          <h2 className="mb-8 font-heading text-3xl">mis trabajos ✦</h2>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {TRABAJOS.map((t, i) => (
              <figure key={t.titulo} className={`sticker bg-card p-2 pb-1 transition-transform hover:rotate-0 ${TILTS[i % TILTS.length]} rounded-2xl`}>
                <div className={`relative aspect-[3/4] overflow-hidden rounded-xl bg-gradient-to-br ${t.tono}`}>
                  {t.src && <Image src={t.src} alt={t.titulo} fill className="object-cover" sizes="(min-width:640px) 33vw, 50vw" />}
                </div>
                <figcaption className="py-2 text-center font-heading text-sm">{t.titulo}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            más en{" "}
            <a href={INSTAGRAM} className="font-semibold text-foreground underline decoration-primary decoration-4 underline-offset-4" target="_blank" rel="noreferrer">instagram</a>
          </p>
        </section>

        <section id="servicios" className="mx-auto max-w-3xl scroll-mt-16 px-4 py-16">
          <div className="relative -rotate-1 rounded-3xl border-2 border-foreground bg-card px-6 pb-8 pt-12 shadow-[6px_6px_0_var(--foreground)] sm:px-10">
            {/* cinta */}
            <span className="absolute -top-4 left-1/2 h-8 w-32 -translate-x-1/2 rotate-2 rounded-sm bg-secondary/90 shadow-sm [background-image:repeating-linear-gradient(90deg,transparent_0_8px,oklch(1_0_0/0.35)_8px_16px)]" />
            <h2 className="text-center font-heading text-4xl">menú de servicios</h2>
            <p className="mt-1 text-center text-sm text-muted-foreground">~ todo a medida de tu pelo ~</p>

            <ul className="mt-8 space-y-6">
              {SERVICIOS.map((s, i) => (
                <li key={s.id}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-heading text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="font-heading text-xl sm:text-2xl">{s.nombre}</h3>
                    <span className="mb-1 flex-1 self-end border-b-2 border-dotted border-foreground/40" />
                    <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold">a cotizar</span>
                  </div>
                  <p className="ml-9 mt-0.5 text-sm text-muted-foreground">{s.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="turno" className="mx-auto max-w-2xl scroll-mt-16 px-4 py-16">
          <h2 className="mb-2 font-heading text-3xl">sacá tu turno ✿</h2>
          <p className="mb-8 text-muted-foreground">
            Completá el formulario y te confirmo por WhatsApp.
          </p>
          <BookingForm />
        </section>
      </main>

      <footer className="border-t-2 border-foreground bg-primary py-8 text-center text-sm font-semibold">
        <p className="font-heading text-lg">memi ♡</p>
        <p className="mt-1 space-x-4">
          <a href={INSTAGRAM} className="underline" target="_blank" rel="noreferrer">instagram</a>
          {WHATSAPP && <a href={`https://wa.me/${WHATSAPP}`} className="underline" target="_blank" rel="noreferrer">whatsapp</a>}
        </p>
      </footer>
    </>
  );
}
