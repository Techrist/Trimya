import { SHOW_PRICES, formatPrice, plansFor } from "./site-plans";
import type { FaqItem } from "./faq";

/** Traduction anglaise de `faq.ts` : mêmes questions, dans le même ordre. */
const plan = (id: string) => plansFor("en").find((p) => p.id === id)!;
const price = (id: string) => formatPrice(plan(id).price, "en");

export const FAQ_EN: FaqItem[] = [
  {
    question: "What is Trimya?",
    answer:
      "Trimya is a digital loyalty card app and management software for barbershops and hair salons in Africa. Clients keep their loyalty card as a QR code on their phone, the salon scans it with a tablet or phone, and the free haircut is triggered automatically. There are two apps: Trimya for clients (free) and Trimya Pro for salons and salon chains.",
  },
  {
    question: "Does Trimya work for men's, women's and kids' hairstyles?",
    answer:
      "Yes. Trimya is for barber shops and hair salons, whether they serve men, women or children. Each salon sets its own loyalty threshold, from 1 to 20 haircuts. For online booking (Pro plan), the services offered are haircut, beard, haircut with beard, colouring and “other”, for example for braids.",
  },
  {
    question: "How does a salon loyalty card work on Trimya?",
    answer:
      "The client shows their QR code, the salon scans it in under 3 seconds and the haircut counter goes up. By default, 4 haircuts are paid for and the 5th is free. Each salon can set its own threshold, from 1 to 20 haircuts. The client is notified when the free haircut is available.",
  },
  {
    question: "Is the app free for clients?",
    answer:
      "Yes. Trimya is free for clients, with no subscription and no in-app purchase. Trimya never charges clients directly.",
  },
  {
    question: "Do I need to download an app?",
    answer:
      "No. Trimya (app.trimya.app) and Trimya Pro (pro.trimya.app) run directly in the browser of a phone or tablet and can be installed on the home screen. App Store and Google Play versions are planned but not yet available.",
  },
  {
    question: "How does a client create an account?",
    answer:
      "Clients enter their email address, receive a 6-digit code in their inbox, then give their first name. There is no password to remember. Signing up takes about 30 seconds.",
  },
  {
    question: "How much does Trimya cost for a salon?",
    answer: SHOW_PRICES
      ? `A single salon can start for free with the ${plan("free").name} plan (${plan("free").features[1].toLowerCase()}, ${plan("free").features[2]}). The paid plans are ${plan("standard").name} at ${price("standard")} a month and ${plan("pro").name} at ${price("pro")} a month. For chains: ${plan("enterprise_standard").name} (up to 5 salons) at ${price("enterprise_standard")} a month and ${plan("enterprise").name} (unlimited salons) at ${price("enterprise")} a month. No commitment, and renewal is not automatic.`
      : `A single salon can start for free with the ${plan("free").name} plan (${plan("free").features[1].toLowerCase()}, ${plan("free").features[2]}). The ${plan("standard").name} and ${plan("pro").name} plans add features, and the Enterprise plans are for chains. Trimya is in a testing phase: contact the team for the terms.`,
  },
  {
    question: "Is there a free trial for salons?",
    answer:
      "Yes. On activation, a new salon starts directly on the Pro plan for 14 days, with every feature. Without a paid subscription at the end of the trial, the account automatically moves to the free Discovery plan.",
  },
  {
    question: "How do I activate my salon on Trimya Pro?",
    answer:
      "Contact Trimya on WhatsApp, by email or through the contact form. You receive a unique activation code. Then open pro.trimya.app on a tablet or phone, enter the code and scan your first client. Activation takes place within 24 hours.",
  },
  {
    question: "How do I pay for a Trimya Pro subscription?",
    answer:
      "Payment is made outside the app, in FCFA: bank transfer, mobile money (Orange Money, MTN Mobile Money, Wave) or cash with a Trimya representative. The plan is activated within 24 business hours.",
  },
  {
    question: "Can I manage several salons with Trimya?",
    answer:
      "Yes, with the Enterprise plans: up to 5 salons with Enterprise Standard, unlimited with Enterprise Pro, a consolidated dashboard, a loyalty card shared between the salons of the chain (clients collect haircuts across all salons) and barber transfers from one salon to another.",
  },
  {
    question: "What does Trimya offer besides the loyalty card?",
    answer:
      "For clients: online slot booking, the “On my way” queue, messaging with the salon, barber ratings, at-home haircuts and an unlimited haircut subscription, depending on the salon's plan. For salons: client profiles, team management and stats per barber, targeted notifications, opening hours and revenue statistics.",
  },
  {
    question: "In which countries is Trimya available?",
    answer:
      "Trimya is based in Yaoundé, Cameroon, and designed for African salons: pricing in FCFA and WhatsApp support. Contact the team to activate your salon from another country.",
  },
  {
    question: "Is client data protected?",
    answer:
      "Yes. Communications are encrypted (HTTPS), each salon only sees the data of its own clients, and hosting is in Europe. Data is neither resold nor used for advertising. Details are in the privacy policy.",
  },
  {
    question: "How do I delete my Trimya account?",
    answer:
      "Clients can delete their account from their profile in the app, or by writing to contact@trimya.app. Identifying personal data is deleted within 30 days.",
  },
];
