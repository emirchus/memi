import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminNav } from "@/components/admin/nav";

export const metadata: Metadata = { title: "Admin · Memi", robots: { index: false, follow: false } };

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense>
        <AdminNav />
      </Suspense>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-28 pt-5 md:pb-10">{children}</main>
    </>
  );
}
