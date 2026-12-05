import type { Metadata } from "next";
import { Nunito, DynaPuff } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });
const dynapuff = DynaPuff({ variable: "--font-dynapuff", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Memi · Color, decoloración y corte",
  description:
    "Mirá mis trabajos y agendá tu turno: decoloraciones, rubios, cobrizos, color fantasía, mechas y más. Mandame fotos de referencia y de tu pelo actual.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${nunito.variable} ${dynapuff.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
