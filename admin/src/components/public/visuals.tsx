import Image from "next/image";
import {
  Bell,
  CalendarDays,
  Check,
  Gift,
  Home,
  MessageCircle,
  QrCode,
  ScanLine,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/routes";

/**
 * Illustrations d'écrans des applications Trimya, dessinées en HTML (nettes à
 * toute taille, aucun fichier image). Les noms et les chiffres sont des
 * exemples. Elles sont décoratives : masquées aux lecteurs d'écran.
 */

const SCREENS = {
  fr: { hello: "Bonjour,", left: "Encore 1 coupe, la suivante est offerte", qr: "Mon QR code", qrHint: "À présenter au salon après la coupe.", book: "Réserver", message: "Message", home: "À domicile", aim: "Vise le QR code du client", last: "Dernier passage", plus: "+1 coupe", queue: "File d'attente", coming: "2 clients en route", chain: "Ma chaîne", cuts30: "Coupes sur 30 jours", shared: "3 salons, fidélité partagée" },
  en: { hello: "Hello,", left: "1 more haircut and the next one is free", qr: "My QR code", qrHint: "Show it at the salon after your cut.", book: "Book", message: "Message", home: "At home", aim: "Point at the client's QR code", last: "Latest visit", plus: "+1 cut", queue: "Queue", coming: "2 clients on the way", chain: "My chain", cuts30: "Haircuts, last 30 days", shared: "3 salons, shared loyalty" },
};

export function Phone({
  children,
  className,
  tone = "light",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={cn(
        "w-[17rem] shrink-0 rounded-[2.75rem] bg-ink p-[7px] shadow-lift",
        className,
      )}
    >
      <div
        className={cn(
          "relative h-[34rem] overflow-hidden rounded-[2.35rem]",
          tone === "dark" ? "bg-ink-soft text-on-ink" : "bg-surface text-text",
        )}
      >
        <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2.5 h-6 w-20 -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-end gap-[2px]">
            {[4, 6, 8, 10].map((h) => (
              <i
                key={h}
                className="block w-[3px] rounded-sm bg-current"
                style={{ height: h }}
              />
            ))}
          </span>
        </div>
        <div className="px-4 pt-5">{children}</div>
      </div>
    </div>
  );
}

function ScreenHeader({ over, title }: { over: string; title: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <Image
        src="/logo-mark.png"
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 rounded-xl bg-ink object-contain"
      />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] opacity-70">{over}</p>
        <p className="truncate text-sm font-bold">{title}</p>
      </div>
      <Bell className="h-4 w-4 opacity-70" />
    </div>
  );
}

/** Application client : la carte de fidélité et son QR code. */
export function ClientScreen({ locale }: { locale: Locale }) {
  const t = SCREENS[locale];
  return (
    <>
      <ScreenHeader over={t.hello} title="Brice" />
      <div className="mt-4 rounded-3xl bg-gradient-to-br from-sun via-[#ff9a1f] to-primary p-4 text-ink">
        <p className="text-[11px] font-semibold">Salon Kevin · Bastos</p>
        <p className="mt-1 font-display text-5xl font-bold leading-none tracking-tight">
          3<span className="text-2xl">/4</span>
        </p>
        <p className="mt-1 text-xs font-medium">
          {t.left}
        </p>
        <div className="mt-4 flex gap-2">
          {[true, true, true, false].map((done, i) => (
            <span
              key={i}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full",
                done ? "bg-ink text-sun" : "border-2 border-dashed border-ink/50",
              )}
            >
              {done ? <Check className="h-4 w-4" strokeWidth={3.5} /> : null}
            </span>
          ))}
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
            <Gift className="h-4 w-4" />
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-4 rounded-3xl border border-border p-4">
        <QrCode className="h-20 w-20 shrink-0" strokeWidth={1.2} />
        <p className="text-xs leading-relaxed text-text-muted">
          <span className="block text-sm font-bold text-text">{t.qr}</span>
          {t.qrHint}
        </p>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
        {[
          [CalendarDays, t.book],
          [MessageCircle, t.message],
          [Home, t.home],
        ].map(([Icon, label]) => {
          const I = Icon as typeof Home;
          return (
            <span key={label as string} className="rounded-2xl bg-surface-elevated py-3">
              <I className="mx-auto mb-1.5 h-4 w-4" />
              {label as string}
            </span>
          );
        })}
      </div>
    </>
  );
}

/** Application salon : le scanner. */
export function ScannerScreen({ locale }: { locale: Locale }) {
  const t = SCREENS[locale];
  return (
    <>
      <ScreenHeader over="Trimya Pro" title="Salon Kevin" />
      <div className="relative mt-4 flex h-52 items-center justify-center rounded-3xl bg-black/50">
        <QrCode className="h-28 w-28 text-white/80" strokeWidth={1} />
        {["left-4 top-4 border-l-4 border-t-4", "right-4 top-4 border-r-4 border-t-4", "bottom-4 left-4 border-b-4 border-l-4", "bottom-4 right-4 border-b-4 border-r-4"].map(
          (c) => (
            <span key={c} className={cn("absolute h-7 w-7 rounded-md border-primary", c)} />
          ),
        )}
        <span className="absolute inset-x-8 top-1/2 h-0.5 bg-sun" />
      </div>
      <p className="mt-3 flex items-center justify-center gap-2 text-xs opacity-80">
        <ScanLine className="h-4 w-4" /> {t.aim}
      </p>
      <div className="mt-4 rounded-2xl bg-white/10 p-3.5">
        <p className="text-[11px] opacity-70">{t.last}</p>
        <div className="mt-1 flex items-center justify-between text-sm font-bold">
          <span>Brice N.</span>
          <span className="text-sun">{t.plus}</span>
        </div>
      </div>
      <div className="mt-2 rounded-2xl bg-white/10 p-3.5">
        <p className="text-[11px] opacity-70">{t.queue}</p>
        <div className="mt-1 flex items-center justify-between text-sm font-bold">
          <span>{t.coming}</span>
          <span className="h-2 w-2 rounded-full bg-primary" />
        </div>
      </div>
    </>
  );
}

const CHAIN = [
  { name: "Bastos", cuts: 214, width: "100%" },
  { name: "Mvan", cuts: 168, width: "78%" },
  { name: "Essos", cuts: 121, width: "56%" },
];

/** Application propriétaire : la chaîne en un coup d'œil. */
export function ChainScreen({ locale }: { locale: Locale }) {
  const t = SCREENS[locale];
  return (
    <>
      <ScreenHeader over="Trimya Pro" title={t.chain} />
      <div className="mt-4 rounded-3xl bg-ink p-4 text-on-ink">
        <p className="text-[11px] text-on-ink-muted">{t.cuts30}</p>
        <p className="font-display text-4xl font-bold tracking-tight">503</p>
        <p className="text-[11px] text-sun">{t.shared}</p>
      </div>
      <ul className="mt-3 space-y-2">
        {CHAIN.map((s) => (
          <li key={s.name} className="rounded-2xl border border-border p-3">
            <div className="flex justify-between text-xs font-bold">
              <span>{s.name}</span>
              <span>{s.cuts}</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-surface-elevated">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sun to-primary"
                style={{ width: s.width }}
              />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Pastille de notification flottante. */
export function Toast({
  title,
  text,
  className,
}: {
  title: string;
  text: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-2xl border border-white bg-surface/95 p-3 pr-5 shadow-lift",
        className,
      )}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sun">
        <Gift className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-sm font-bold">{title}</span>
        <span className="block text-xs text-text-muted">{text}</span>
      </span>
    </div>
  );
}

/** Cadre à hauteur fixe qui laisse le bas des téléphones se fondre. */
export function PhoneStage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "fade-bottom relative mx-auto flex overflow-hidden h-[25rem] w-full select-none items-start justify-center sm:h-[29rem]",
        className,
      )}
    >
      {children}
    </div>
  );
}
