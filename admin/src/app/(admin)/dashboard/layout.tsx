"use client";

import { usePathname } from "next/navigation";
import { AuthGate } from "@/components/AuthGate";
import { Sidebar } from "@/components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <AuthGate>
      {(user) => (
        // En desktop : sidebar fixée + main scrollable.
        // En mobile : top bar sticky (gérée dans <Sidebar>) + main pleine largeur scrollable.
        <div className="console flex h-dvh flex-col overflow-hidden md:flex-row">
          <Sidebar user={user} />
          <main className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-6 md:px-8 md:py-10">
            <div key={pathname} className="fade-in mx-auto max-w-7xl">{children}</div>
          </main>
        </div>
      )}
    </AuthGate>
  );
}
