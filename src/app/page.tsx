import Image from "next/image";
import type { CSSProperties } from "react";
import { Scissors } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Gallery } from "@/components/gallery";
import { TapSparkles } from "@/components/fx/tap-sparkles";
import { BoneDoodle, HeartDoodle, Pearls, Sparkle } from "@/components/doodles";
import { Button } from "@/components/ui/button";
import { INSTAGRAM, SERVICIOS, TRABAJOS, WHATSAPP } from "@/lib/content";

const r = (v: string): CSSProperties => ({ "--r": v }) as CSSProperties;

const PASOS = [
  { n: "1", t: "contame qué querés", d: "Elegí el servicio, el día y subí fotos de referencia y de tu pelo hoy.", bg: "bg-primary" },
  { n: "2", t: "te confirmo", d: "Te escribo por WhatsApp para cerrar día, horario y detalles.", bg: "bg-secondary" },
 
];

const HERO_FOTOS = [
  { src: "/trabajos/10.jpg", alt: "Pelo verde esmeralda", cls: "-rotate-6", deg: "-6deg", tape: "-6deg" },
  { src: "/trabajos/04.jpg", alt: "Pelo violeta y fucsia", cls: "rotate-3", deg: "3deg", tape: "5deg" },
  { src: "/trabajos/12.jpg", alt: "Pelo azul eléctrico", cls: "-rotate-3 hidden sm:block", deg: "-3deg", tape: "-3deg" },
];

export default function Home() {
  const marquee = [...SERVICIOS.map((s) => s.nombre), "turnos abiertos"];

  return (
    <>
      <TapSparkles />
      <header className="sticky top-0 z-20 border-b-2 border-foreground bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <a href="#" className="heartbeat flex items-center gap-1.5 font-heading text-2xl">
            memi <HeartDoodle className="size-5 text-accent" />
          </a>
          <nav className="flex items-center gap-4 text-sm font-semibold">
            <a href="#trabajos" className="hidden hover:underline sm:inline">trabajos</a>
            <a href="#servicios" className="hidden hover:underline sm:inline">servicios</a>
            <Button size="sm" nativeButton={false} render={<a href="#turno" />}>sacar turno</Button>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="relative mx-auto max-w-5xl overflow-hidden px-4 pb-16 pt-14 text-center sm:pb-24 sm:pt-20">
          <Sparkle className="twinkle absolute left-[6%] top-8 size-7 text-secondary" />
          <Sparkle className="twinkle absolute right-[8%] top-24 size-5 text-primary" style={{ animationDelay: "-1s" }} />
          <Sparkle className="twinkle absolute left-[12%] top-[45%] size-4 text-accent" style={{ animationDelay: "-.5s" }} />
          <HeartDoodle className="floaty absolute right-[5%] top-10 size-9 text-accent" style={r("10deg")} />
          <BoneDoodle className="floaty absolute left-[4%] top-[58%] hidden w-12 text-card sm:block" style={{ ...r("-25deg"), animationDelay: "-2s" }} />

          <p className="pop-in sticker mx-auto mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold">
            <Scissors className="size-4" /> color · decoloración · corte
          </p>
          <h1 className="pop-in font-heading text-5xl leading-[1.1] sm:text-7xl" style={{ animationDelay: ".1s" }}>
            tu pelo,
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">como lo soñás</span>
              <span className="absolute inset-x-0 bottom-1 h-4 rounded-full bg-primary sm:h-5" />
            </span>
          </h1>
          <p className="pop-in mx-auto mt-6 max-w-xl text-lg text-muted-foreground" style={{ animationDelay: ".2s" }}>
            Rubios, cobrizos, color fantasía y más. Pedí tu turno en un minuto y mandame fotos de lo que querés, así llego preparada ✿
          </p>
          <div className="pop-in mt-8 flex flex-col items-center gap-3" style={{ animationDelay: ".3s" }}>
            <Button size="lg" nativeButton={false} render={<a href="#turno" />}>sacar turno</Button>
            <Pearls />
          </div>

          {/* collage de polaroids */}
          <div className="mt-14 flex items-start justify-center gap-4 sm:gap-8">
            {HERO_FOTOS.map((f, i) => (
              <figure key={f.src} style={{ ...r(f.deg), animationDelay: `${0.4 + i * 0.12}s` }} className={`pop-in polaroid sticker relative w-36 rounded-2xl bg-card p-2 pb-6 sm:w-52 ${f.cls}`}>
                <span className="tape" style={{ "--tape-r": f.tape } as CSSProperties} />
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                  <Image src={f.src} alt={f.alt} fill priority={i < 2} className="object-cover" sizes="(min-width:640px) 208px, 144px" />
                </div>
                <HeartDoodle className="absolute bottom-1.5 right-2 size-4 text-accent" />
              </figure>
            ))}
          </div>
        </section>

        {/* CINTA que se mueve */}
        <div className="marquee-wrap overflow-hidden border-y-2 border-foreground bg-primary py-3" aria-hidden>
          <div className="marquee flex w-max whitespace-nowrap font-heading text-lg">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {marquee.map((m) => (
                  <span key={m + k} className="flex items-center">
                    <span className="px-5">{m}</span>
                    <Sparkle className="size-4 text-card" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* TRABAJOS */}
        <section id="trabajos" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-16">
          <h2 className="reveal mb-2 flex items-center gap-2 font-heading text-3xl">
            mis trabajos <Sparkle className="twinkle size-6 text-secondary" />
          </h2>
          <p className="mb-8 text-muted-foreground">algunos de mis colores favoritos</p>
          <Gallery items={TRABAJOS} />
          <p className="mt-10 text-center text-sm text-muted-foreground">
            más en{" "}
            <a href={INSTAGRAM} className="font-semibold text-foreground underline decoration-primary decoration-4 underline-offset-4" target="_blank" rel="noreferrer">instagram</a>
          </p>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="mx-auto max-w-3xl scroll-mt-16 px-4 py-16">
          <div className="reveal relative -rotate-1 rounded-3xl border-2 border-foreground bg-card px-6 pb-8 pt-12 shadow-[6px_6px_0_var(--foreground)] sm:px-10">
            <span className="tape" style={{ "--tape-r": "2deg", width: "8rem", top: "-1rem" } as CSSProperties} />
            <BoneDoodle className="absolute -right-3 -top-5 w-14 rotate-[20deg] text-card" />
            <h2 className="text-center font-heading text-4xl">menú de servicios</h2>
            <p className="mt-1 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Sparkle className="size-3 text-accent" /> todo a medida de tu pelo <Sparkle className="size-3 text-accent" />
            </p>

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

        {/* CÓMO FUNCIONA */}
        <section className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="reveal mb-10 text-center font-heading text-3xl">¿cómo funciona? ♡</h2>
          <ol className="grid gap-8 sm:grid-cols-2">
            {PASOS.map((p, i) => (
              <li key={p.n} className={`reveal sticker relative rounded-2xl p-5 pt-8 text-center ${p.bg} ${i === 1 ? "sm:rotate-1" : i === 0 ? "sm:-rotate-1" : "sm:-rotate-2"}`}>
                <span className="sticker absolute -top-5 left-1/2 flex size-10 -translate-x-1/2 items-center justify-center rounded-full bg-card font-heading text-xl">{p.n}</span>
                <h3 className="font-heading text-lg">{p.t}</h3>
                <p className="mt-1 text-sm">{p.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* TURNO */}
        <section id="turno" className="relative mx-auto max-w-2xl scroll-mt-16 px-4 py-16">
          <Sparkle className="twinkle absolute right-6 top-10 size-6 text-secondary" />
          <HeartDoodle className="floaty absolute -left-1 top-24 hidden size-8 text-accent sm:block" style={r("-12deg")} />
          <h2 className="reveal mb-2 font-heading text-3xl">sacá tu turno ✿</h2>
          <p className="mb-8 text-muted-foreground">Completá el formulario y te confirmo por WhatsApp.</p>
          <BookingForm />
        </section>
      </main>

      <footer className="wavy-top mt-12 border-t-2 border-foreground bg-primary pb-10 pt-8 text-center text-sm font-semibold">
        <Pearls className="mb-3" />
        <p className="flex items-center justify-center gap-2 font-heading text-3xl">
          memi <HeartDoodle className="size-6 text-accent" />
        </p>
        <p className="mt-1 font-normal">gracias por pasar ✿</p>
        <p className="mt-3 space-x-4">
          <a href={INSTAGRAM} className="underline" target="_blank" rel="noreferrer">instagram</a>
          {WHATSAPP && <a href={`https://wa.me/${WHATSAPP}`} className="underline" target="_blank" rel="noreferrer">whatsapp</a>}
        </p>
      </footer>
    </>
  );
}
