"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Inbox, LogOut } from "lucide-react";
import { logout } from "@/app/admin/actions";

const items = [
  { href: "/admin", label: "solicitudes", icon: Inbox, match: (p: string) => p === "/admin" || p.startsWith("/admin/turnos") },
  { href: "/admin/calendario", label: "calendario", icon: CalendarDays, match: (p: string) => p.startsWith("/admin/calendario") },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <>
      {/* desktop: barra superior */}
      <header className="hidden border-b-2 border-foreground bg-background/90 md:block">
        <div className="mx-auto flex max-w-3xl items-center gap-6 px-4 py-3">
          <span className="font-heading text-2xl">memi ♡ admin</span>
          {items.map(({ href, label, match }) => (
            <Link key={href} href={href} className={`font-semibold ${match(path) ? "underline decoration-primary decoration-4 underline-offset-4" : "text-muted-foreground"}`}>
              {label}
            </Link>
          ))}
          <form action={logout} className="ml-auto">
            <button className="text-sm font-semibold text-muted-foreground hover:underline">salir</button>
          </form>
        </div>
      </header>

      {/* mobile: barra inferior */}
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-foreground bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="mx-auto grid max-w-md grid-cols-3">
          {items.map(({ href, label, icon: Icon, match }) => (
            <li key={href}>
              <Link href={href} className={`flex flex-col items-center gap-0.5 py-2.5 text-xs font-bold ${match(path) ? "bg-primary" : ""}`}>
                <Icon className="size-5" />
                {label}
              </Link>
            </li>
          ))}
          <li>
            <form action={logout}>
              <button className="flex w-full flex-col items-center gap-0.5 py-2.5 text-xs font-bold">
                <LogOut className="size-5" />
                salir
              </button>
            </form>
          </li>
        </ul>
      </nav>
    </>
  );
}
