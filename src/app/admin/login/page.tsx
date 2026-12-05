import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = { title: "Admin · Memi", robots: { index: false } };

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-4">
      <div className="sticker rounded-3xl bg-card p-6">
        <h1 className="font-heading text-3xl">hola memi ♡</h1>
        <p className="mb-6 mt-1 text-sm text-muted-foreground">Entrá para ver tus turnos.</p>
        <LoginForm />
      </div>
    </main>
  );
}
