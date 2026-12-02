import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";
import { verifyUnsubscribe } from "@/lib/unsubscribe";
import { logServerError } from "@/lib/api-errors";

/**
 * GET /api/offers/unsubscribe?c=<clientId>&t=<signature> — lien présent dans
 * chaque e-mail d'offre. Retire le consentement aux e-mails promotionnels.
 * Aucune connexion requise (c'est le but d'un lien de désinscription).
 */
export const dynamic = "force-dynamic";

const page = (title: string, text: string, status = 200) =>
  new NextResponse(
    `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head><body style="font-family:system-ui,sans-serif;max-width:480px;margin:15vh auto;padding:0 24px;color:#1a1817"><h1 style="font-size:22px">${title}</h1><p style="color:#55504b;line-height:1.5">${text}</p></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" } },
  );

export async function GET(req: NextRequest) {
  const c = req.nextUrl.searchParams.get("c") ?? "";
  const t = req.nextUrl.searchParams.get("t") ?? "";
  if (!c || c.length > 128 || !verifyUnsubscribe(c, t)) {
    return page("Lien invalide", "Ce lien de désinscription n'est pas valide.", 400);
  }
  try {
    await adminDb
      .collection("customers")
      .doc(c)
      .collection("private")
      .doc("marketing")
      .set({ emailOptIn: false, emailOptOutAt: Date.now(), updatedAt: Date.now() }, { merge: true });
    return page(
      "Tu es désinscrit",
      "Tu ne recevras plus d'offres de salons par e-mail. Tu peux les réactiver à tout moment dans ton profil, dans l'app Trimya.",
    );
  } catch (e) {
    logServerError("offers/unsubscribe", e);
    return page("Une erreur est survenue", "Réessaie dans un instant.", 500);
  }
}
