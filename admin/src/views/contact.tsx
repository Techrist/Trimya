"use client";

import { useState } from "react";
import { JsonLd, breadcrumbList } from "@/lib/jsonld";
import { ArrowUpRight, Mail, MessageCircle, MapPin, Send, Check } from "lucide-react";
import { CONTAINER, PageHero } from "@/components/public/primitives";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { cn } from "@/lib/cn";
import { path, type Locale } from "@/i18n/routes";

type FormState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const FR = {
  title: { before: "Parlons de ", marked: "ton salon" },
  intro: "Réponse sous 24h ouvrées. WhatsApp ou email selon ta préférence.",
  direct: "En direct",
  fastest: "Réponse la plus rapide",
  within: "Sous 24h ouvrées",
  address: "Adresse",
  city: "Yaoundé, Cameroun",
  onSite: "Présence terrain sur demande",
  who: "Tu es ?",
  roles: { client: "Un client", salon: "Un salon", owner: "Une chaîne" },
  name: "Nom complet *",
  phone: "Téléphone *",
  salonName: "Nom du salon",
  chainName: "Nom de la chaîne",
  salonExample: "Salon Kevin",
  cityLabel: "Ville",
  message: "Ton message *",
  messageHint: "Parle-nous de ton activité, tes besoins, tes questions…",
  consent: "J'accepte que Trimya utilise les informations saisies pour répondre à ma demande, comme décrit dans la",
  policy: "politique de confidentialité",
  consentError: "Coche la case de consentement pour que nous puissions traiter ta demande.",
  send: "Envoyer",
  sending: "Envoi en cours…",
  withdraw: "Tu peux retirer ton consentement et demander la suppression de ta demande à tout moment en écrivant à",
  sentTitle: "Message bien reçu !",
  sentText: "On revient vers toi sous 24h ouvrées. Si c'est urgent, tu peux nous envoyer un WhatsApp directement.",
  whatsapp: "Envoyer un WhatsApp",
  again: "Envoyer un autre message",
  network: "Erreur réseau. Vérifie ta connexion et réessaie.",
  errors: {
    rate_limited: "Trop de demandes. Réessaie dans une minute.",
    invalid_payload: "Vérifie les champs : le message doit faire au moins 10 caractères.",
    fallback: "Échec de l'envoi. Réessaie ou écris-nous sur WhatsApp.",
  },
};

type Copy = typeof FR;

const EN: Copy = {
  title: { before: "Let's talk about ", marked: "your salon" },
  intro: "Reply within 24 business hours. WhatsApp or email, whichever you prefer.",
  direct: "Reach us directly",
  fastest: "Fastest reply",
  within: "Within 24 business hours",
  address: "Address",
  city: "Yaoundé, Cameroon",
  onSite: "On-site visits on request",
  who: "You are",
  roles: { client: "A client", salon: "A salon", owner: "A chain" },
  name: "Full name *",
  phone: "Phone *",
  salonName: "Salon name",
  chainName: "Chain name",
  salonExample: "Salon Kevin",
  cityLabel: "City",
  message: "Your message *",
  messageHint: "Tell us about your business, your needs, your questions…",
  consent: "I agree that Trimya may use the information I enter to answer my request, as described in the",
  policy: "privacy policy",
  consentError: "Please tick the consent box so we can process your request.",
  send: "Send",
  sending: "Sending…",
  withdraw: "You can withdraw your consent and ask for your request to be deleted at any time by writing to",
  sentTitle: "Message received!",
  sentText: "We will get back to you within 24 business hours. If it is urgent, send us a WhatsApp directly.",
  whatsapp: "Send a WhatsApp",
  again: "Send another message",
  network: "Network error. Check your connection and try again.",
  errors: {
    rate_limited: "Too many requests. Try again in a minute.",
    invalid_payload: "Check the fields: the message must be at least 10 characters long.",
    fallback: "Sending failed. Try again or message us on WhatsApp.",
  },
};

const COPY: Record<Locale, Copy> = { fr: FR, en: EN };


export function ContactView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "salon" as "client" | "salon" | "owner",
    message: "",
    salonName: "",
    city: "",
  });
  // Consentement explicite (case non cochée par défaut).
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<FormState>({ kind: "idle" });

  const update = (field: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setState({
        kind: "error",
        message: t.consentError,
      });
      return;
    }
    setState({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, consent }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        // L'API renvoie un code ; on affiche la phrase correspondante.
        throw new Error(t.errors[data.error as keyof typeof t.errors] ?? t.errors.fallback);
      }
      setState({ kind: "sent" });
    } catch (err: unknown) {
      const msg =
        err instanceof Error && !(err instanceof TypeError) ? err.message : t.network;
      setState({ kind: "error", message: msg });
    }
  };

  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "Contact", path: path("contact", locale) }], locale)} />
      <PageHero
        title={
          <>
            {t.title.before}
            <span className="marker">{t.title.marked}</span>
          </>
        }
        description={t.intro}
      />

      <section className={cn(CONTAINER, "py-12 sm:py-20")}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
          {/* Coordonnées (après le formulaire sur mobile) */}
          <div className="order-last lg:order-first lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-2xl font-bold tracking-tight">{t.direct}</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              <ContactLine
                icon={MessageCircle}
                label="WhatsApp"
                value="+237 692 979 345"
                href="https://wa.me/237692979345"
                hint={t.fastest}
              />
              <ContactLine
                icon={Mail}
                label="Email"
                value="contact@trimya.app"
                href="mailto:contact@trimya.app"
                hint={t.within}
              />
              <ContactLine
                icon={MapPin}
                label={t.address}
                value={t.city}
                hint={t.onSite}
              />
            </ul>
          </div>

          {/* Formulaire */}
          <div className="rounded-[2rem] border border-border bg-surface p-5 shadow-soft sm:p-10">
            {state.kind === "sent" ? (
              <SuccessMessage
                t={t}
                onReset={() => {
                  setForm({
                    name: "",
                    email: "",
                    phone: "",
                    role: "salon",
                    message: "",
                    salonName: "",
                    city: "",
                  });
                  setState({ kind: "idle" });
                }}
              />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Sélecteur de rôle */}
                <fieldset>
                  <legend className="mb-2 text-sm font-medium">{t.who}</legend>
                  <div className="grid grid-cols-3 gap-1 rounded-full bg-surface-elevated p-1">
                    {(["client", "salon", "owner"] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        aria-pressed={form.role === r}
                        onClick={() => update("role", r)}
                        className={cn(
                          "rounded-full px-2 py-2.5 text-sm font-semibold transition-colors",
                          form.role === r
                            ? "bg-ink text-on-ink shadow-soft"
                            : "text-text-muted hover:text-text",
                        )}
                      >
                        {t.roles[r]}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Identité */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <Input
                    id="name"
                    name="name"
                    label={t.name}
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    required
                    placeholder="Kevin Nguimatsia"
                  />
                  <Input
                    id="phone"
                    name="phone"
                    label={t.phone}
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    required
                    placeholder="+237 6 12 34 56 78"
                  />
                </div>

                <Input
                  id="email"
                  name="email"
                  label="Email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="kevin@example.com"
                />

                {/* Champs pro */}
                {form.role !== "client" && (
                  <div className="fade-in grid gap-5 sm:grid-cols-2">
                    <Input
                      id="salonName"
                      name="salonName"
                      label={form.role === "owner" ? t.chainName : t.salonName}
                      value={form.salonName}
                      onChange={(e) => update("salonName", e.target.value)}
                      placeholder={t.salonExample}
                    />
                    <Input
                      id="city"
                      name="city"
                      label={t.cityLabel}
                      value={form.city}
                      onChange={(e) => update("city", e.target.value)}
                      placeholder="Yaoundé"
                    />
                  </div>
                )}

                {/* Message */}
                <Textarea
                  id="message"
                  name="message"
                  label={t.message}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  required
                  rows={5}
                  placeholder={t.messageHint}
                />

                <label className="flex cursor-pointer items-start gap-3 text-sm text-text-muted">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer"
                  />
                  <span>
                    {t.consent}{" "}
                    <a
                      href={path("privacy", locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-ink underline underline-offset-2"
                    >
                      {t.policy}
                    </a>
                    .
                  </span>
                </label>

                {state.kind === "error" ? (
                  <div
                    role="alert"
                    className="fade-in rounded-xl border border-danger/30 bg-danger/5 p-4 text-sm text-danger"
                  >
                    {state.message}
                  </div>
                ) : null}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto"
                  loading={state.kind === "submitting"}
                >
                  {state.kind === "submitting" ? (
                    t.sending
                  ) : (
                    <>
                      <Send className="h-4 w-4" strokeWidth={2.4} />
                      {t.send}
                    </>
                  )}
                </Button>

                <p className="text-xs text-text-dim">
                  {t.withdraw}{" "}
                  <a
                    href="mailto:contact@trimya.app"
                    className="text-primary-ink underline underline-offset-2"
                  >
                    contact@trimya.app
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

// ─── Composants locaux ────────────────────────────────────────

function ContactLine({
  icon: Icon,
  label,
  value,
  href,
  hint,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
  hint?: string;
}) {
  const body = (
    <>
      <Icon aria-hidden className="mt-1 h-5 w-5 shrink-0 text-primary-ink" />
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-text-dim">{label}</span>
        <span className="font-display block break-words text-xl font-bold">{value}</span>
        {hint ? <span className="mt-0.5 block text-sm text-text-muted">{hint}</span> : null}
      </span>
      {href ? (
        <ArrowUpRight
          aria-hidden
          className="h-5 w-5 shrink-0 text-text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  );
  return (
    <li>
      {href ? (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="group flex items-start gap-4 py-5"
        >
          {body}
        </a>
      ) : (
        <div className="flex items-start gap-4 py-5">{body}</div>
      )}
    </li>
  );
}

function SuccessMessage({ t, onReset }: { t: Copy; onReset: () => void }) {
  return (
    <div role="status" className="py-10 text-center">
      <div className="pop mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-ink text-sun">
        <Check className="h-10 w-10" strokeWidth={3} />
      </div>
      <h2 className="mt-6 text-3xl font-bold tracking-tight">{t.sentTitle}</h2>
      <p className="mx-auto mt-3 max-w-md text-text-muted">
        {t.sentText}
      </p>
      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <a
          href="https://wa.me/237692979345"
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles()}
        >
          <MessageCircle className="h-4 w-4" />
          {t.whatsapp}
        </a>
        <Button variant="secondary" onClick={onReset}>
          {t.again}
        </Button>
      </div>
    </div>
  );
}
