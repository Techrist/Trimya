"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Store,
  Send,
  LogOut,
  Users,
  Activity,
  CalendarDays,
  MessageCircle,
  ArrowRightLeft,
  Crown,
  Wallet,
  UserCheck,
  Building2,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import { type User } from "firebase/auth";
import { Brand } from "@/components/Brand";
import { logout } from "@/lib/auth-client";
import { cn } from "@/lib/cn";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Pilotage",
    items: [
      { href: "/dashboard", label: "Vue d'ensemble", icon: LayoutDashboard },
      { href: "/dashboard/requests", label: "Demandes", icon: UserCheck },
      { href: "/dashboard/activity", label: "Activité", icon: Activity },
    ],
  },
  {
    title: "Réseau",
    items: [
      { href: "/dashboard/salons", label: "Salons", icon: Store },
      { href: "/dashboard/owners", label: "Propriétaires", icon: Building2 },
      { href: "/dashboard/clients", label: "Clients", icon: Users },
    ],
  },
  {
    title: "Opérations",
    items: [
      { href: "/dashboard/reservations", label: "Réservations", icon: CalendarDays },
      { href: "/dashboard/messaging", label: "Messagerie", icon: MessageCircle },
      { href: "/dashboard/push", label: "Notifications", icon: Send },
      { href: "/dashboard/migrations", label: "Migrations", icon: ArrowRightLeft },
    ],
  },
  {
    title: "Revenus",
    items: [
      { href: "/dashboard/plans", label: "Plans", icon: Crown },
      { href: "/dashboard/payments", label: "Paiements", icon: Wallet },
    ],
  },
];

const NAV = GROUPS.flatMap((g) => g.items);

export function Sidebar({ user }: { user: User }) {
  return (
    <>
      {/* Desktop sidebar : fixée à gauche, visible md+ */}
      <DesktopSidebar user={user} />
      {/* Mobile : top bar avec hamburger + drawer overlay */}
      <MobileNav user={user} />
    </>
  );
}

// ─── Desktop ────────────────────────────────────────────────

function DesktopSidebar({ user }: { user: User }) {
  const pathname = usePathname();
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-surface md:flex">
      <div className="px-5 py-5">
        <Brand href="/dashboard" sub="Console" />
      </div>
      <NavList pathname={pathname} />
      <Footer user={user} />
    </aside>
  );
}

// ─── Mobile ─────────────────────────────────────────────────

function MobileNav({ user }: { user: User }) {
  const pathname = usePathname();
  // Ouvert pour un chemin donné : se referme automatiquement à la navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  // Pas de défilement derrière le tiroir ; Échap le ferme.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Page courante pour l'afficher dans la top bar mobile.
  const currentNav = NAV.find((n) =>
    n.href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname.startsWith(n.href),
  );

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-surface px-4 py-3 md:hidden">
        <Brand href="/dashboard" />
        <span className="ml-auto truncate text-sm text-text-muted">
          {currentNav?.label ?? "Admin"}
        </span>
        <button
          type="button"
          onClick={() => setOpenOn(pathname)}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-on-ink"
        >
          <Menu className="h-5 w-5" strokeWidth={2.2} />
        </button>
      </header>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Fermer le menu"
            tabIndex={-1}
            onClick={() => setOpenOn(null)}
            className="fade-in fixed inset-0 z-40 bg-ink/50 md:hidden"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Menu de la console"
            className="drawer-in fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col rounded-r-3xl bg-surface shadow-lift md:hidden"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <Brand href="/dashboard" sub="Console" />
              <button
                type="button"
                autoFocus
                onClick={() => setOpenOn(null)}
                aria-label="Fermer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-text-muted hover:bg-surface-elevated hover:text-text"
              >
                <X className="h-5 w-5" strokeWidth={2.2} />
              </button>
            </div>
            <NavList pathname={pathname} />
            <Footer user={user} />
          </aside>
        </>
      ) : null}
    </>
  );
}

// ─── Sous-composants partagés ───────────────────────────────

function NavList({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Console" className="flex-1 space-y-5 overflow-y-auto px-3 py-2">
      {GROUPS.map((group) => (
        <div key={group.title}>
          <p className="px-3 pb-1 text-xs font-medium text-text-dim">{group.title}</p>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const active =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-ink text-on-ink"
                        : "text-text-muted hover:bg-surface-elevated hover:text-text",
                    )}
                  >
                    <Icon aria-hidden className={cn("h-4 w-4", active && "text-sun")} strokeWidth={2.2} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Footer({ user }: { user: User }) {
  return (
    <div className="border-t border-border p-3">
      <div className="px-2 pb-2 text-xs text-text-dim truncate">{user.email}</div>
      <button
        onClick={() => logout()}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-surface-elevated hover:text-danger"
      >
        <LogOut className="h-4 w-4" strokeWidth={2.2} />
        Se déconnecter
      </button>
    </div>
  );
}
