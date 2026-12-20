/**
 * Plans tarifaires publics de Trimya : source unique pour la page /tarifs,
 * les données structurées schema.org, la FAQ et /llms.txt. Les prix doivent
 * rester alignés avec `lib/plans.ts` (plans réels) et les CGU Pro.
 */

import type { Locale } from "@/i18n/routes";

/**
 * Trimya est en phase de test : aucun tarif n'est affiché sur le site public.
 * Repasser à `true` réaffiche les montants (page Tarifs, chaînes, FAQ,
 * données structurées, llms.txt) et l'article sur le coût d'un logiciel. Les
 * textes rédigés sans montant (métadonnées, accueil, articles) restent à
 * réécrire à la main.
 */
export const SHOW_PRICES: boolean = false;

export interface Plan {
  id: string;
  name: string;
  audience: string;
  price: number;
  description: string;
  features: string[];
  highlight?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Découverte",
    audience: "Salon individuel",
    price: 0,
    description: "Pour démarrer et tester Trimya",
    features: [
      "Carte de fidélité 4/4 avec QR",
      "Jusqu'à 50 clients",
      "1 coiffeur",
      "Profil salon basique",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    audience: "Salon individuel",
    price: 10000,
    description: "Pour faire grandir ton fichier client",
    features: [
      "Clients illimités",
      "Jusqu'à 2 coiffeurs",
      "Messagerie client ↔ salon",
      "Horaires d'ouverture configurables",
      "File d'attente « Je suis en route »",
      "Notes privées + clients VIP",
      "Support par email",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    audience: "Salon individuel",
    price: 15000,
    description: "Toute la puissance Trimya pour un salon ambitieux",
    highlight: true,
    features: [
      "Tout Standard, plus :",
      "Réservations en ligne",
      "Abonnement coupes illimitées",
      "Coupe à domicile (avec contre-proposition)",
      "Coiffeurs illimités + stats par coiffeur",
      "Stats avancées (revenus, périodes)",
      "Templates de messages",
      "Support prioritaire WhatsApp",
    ],
  },
  {
    id: "enterprise_standard",
    name: "Entreprise Standard",
    audience: "Chaîne (jusqu'à 5 salons)",
    price: 25000,
    description: "Plusieurs salons, features essentielles",
    features: [
      "Jusqu'à 5 salons sous un même compte",
      "Tous les salons inclus passent en Standard",
      "Tableau de bord consolidé multi-salons",
      "Fidélité partagée entre salons",
      "Transferts de coiffeurs entre salons",
      "Facturation et support unifiés",
    ],
  },
  {
    id: "enterprise",
    name: "Entreprise Pro",
    audience: "Chaîne (salons illimités)",
    price: 40000,
    description: "Plusieurs salons, toute la puissance Pro",
    features: [
      "Salons illimités sous un même compte",
      "Tous les salons inclus passent en Pro",
      "Réservations + abonnements + stats avancées",
      "Coupe à domicile sur tous les salons",
      "Transferts de coiffeurs + fidélité partagée",
      "Facturation et support prioritaires",
    ],
  },
];


type PlanText = Pick<Plan, "name" | "audience" | "description" | "features">;

/** Traduction anglaise des textes des plans ; les prix restent ceux de PLANS. */
const PLANS_EN: Record<string, PlanText> = {
  free: {
    name: "Discovery",
    audience: "Single salon",
    description: "To get started and try Trimya",
    features: ["4/4 QR loyalty card", "Up to 50 clients", "1 barber", "Basic salon profile"],
  },
  standard: {
    name: "Standard",
    audience: "Single salon",
    description: "To grow your client base",
    features: ["Unlimited clients", "Up to 2 barbers", "Client ↔ salon messaging", "Configurable opening hours", "“On my way” queue", "Private notes + VIP clients", "Email support"],
  },
  pro: {
    name: "Pro",
    audience: "Single salon",
    description: "All of Trimya's power for an ambitious salon",
    features: ["Everything in Standard, plus:", "Online booking", "Unlimited haircut subscription", "At-home haircuts (with counter-offers)", "Unlimited barbers + stats per barber", "Advanced stats (revenue, periods)", "Message templates", "Priority WhatsApp support"],
  },
  enterprise_standard: {
    name: "Enterprise Standard",
    audience: "Chain (up to 5 salons)",
    description: "Several salons, essential features",
    features: ["Up to 5 salons under one account", "All included salons move to Standard", "Consolidated multi-salon dashboard", "Loyalty shared between salons", "Barber transfers between salons", "Unified billing and support"],
  },
  enterprise: {
    name: "Enterprise Pro",
    audience: "Chain (unlimited salons)",
    description: "Several salons, the full power of Pro",
    features: ["Unlimited salons under one account", "All included salons move to Pro", "Booking + subscriptions + advanced stats", "At-home haircuts in every salon", "Barber transfers + shared loyalty", "Priority billing and support"],
  },
};

export function plansFor(locale: Locale): Plan[] {
  return locale === "fr" ? PLANS : PLANS.map((p) => ({ ...p, ...PLANS_EN[p.id] }));
}

/** « 10 000 FCFA » (ou « Gratuit »). */
export function formatPrice(price: number, locale: Locale = "fr"): string {
  if (locale === "en") return price === 0 ? "Free" : `${price.toLocaleString("en-US")} FCFA`;
  if (price === 0) return "Gratuit";
  return `${new Intl.NumberFormat("fr-FR").format(price).replace(/ | /g, " ")} FCFA`;
}
