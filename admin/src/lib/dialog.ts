"use client";

/**
 * Boîtes de dialogue de la console, à la place de window.confirm / alert.
 * Basées sur l'élément natif <dialog> : piège de focus, touche Échap et rendu
 * au-dessus de la page sont gérés par le navigateur.
 */

const BTN =
  "inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors";

function open(message: string, withCancel: boolean): Promise<boolean> {
  return new Promise((resolve) => {
    const dialog = document.createElement("dialog");
    dialog.className =
      "menu-in m-auto w-[min(28rem,calc(100vw-2rem))] rounded-3xl border border-border bg-surface p-6 text-text shadow-lift backdrop:bg-ink/50";
    dialog.setAttribute("aria-labelledby", "dialog-message");

    const text = document.createElement("p");
    text.id = "dialog-message";
    text.className = "whitespace-pre-line text-base leading-relaxed";
    text.textContent = message;

    const form = document.createElement("form");
    form.method = "dialog";
    form.className = "mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end";

    const button = (label: string, value: string, className: string) => {
      const b = document.createElement("button");
      b.value = value;
      b.textContent = label;
      b.className = `${BTN} ${className}`;
      form.append(b);
      return b;
    };
    // « Annuler » reçoit le focus en premier : Entrée ne confirme pas par erreur.
    if (withCancel) {
      button("Annuler", "cancel", "border border-border hover:border-text-dim").autofocus = true;
    }
    button(withCancel ? "Confirmer" : "OK", "ok", "bg-ink text-on-ink hover:bg-ink-soft");

    dialog.append(text, form);
    dialog.addEventListener("close", () => {
      resolve(dialog.returnValue === "ok");
      dialog.remove();
    });
    document.body.append(dialog);
    dialog.showModal();
  });
}

export const confirmDialog = (message: string) => open(message, true);
export const notifyDialog = (message: string) => open(message, false);
