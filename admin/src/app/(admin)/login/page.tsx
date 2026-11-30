"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { Check, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { Brand } from "@/components/Brand";
import { auth } from "@/lib/firebase-client";
import { login } from "@/lib/auth-client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // If already signed in, push to dashboard.
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) router.replace("/dashboard");
    });
    return unsub;
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email.trim(), password);
      router.replace("/dashboard");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erreur de connexion.";
      // Friendlier message for Firebase's default codes
      if (msg.includes("auth/invalid-credential")) {
        setError("Email ou mot de passe incorrect.");
      } else if (msg.includes("auth/invalid-email")) {
        setError("Adresse email invalide. Vérifie qu'elle est bien saisie.");
      } else if (msg.includes("auth/too-many-requests")) {
        setError(
          "Trop de tentatives. Réessaie dans quelques minutes ou réinitialise le mot de passe.",
        );
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen gap-3 p-3 sm:p-5 lg:grid-cols-[1.1fr_1fr]">
      {/* Panneau de marque */}
      <section className="hidden flex-col justify-between rounded-[2.5rem] bg-ink p-12 text-on-ink lg:flex">
        <Brand onDark />
        <div>
          <p className="font-display max-w-lg text-5xl font-bold leading-[1.05] tracking-tight">
            La fidélité, à la vitesse d&apos;une coupe.
          </p>
          <div aria-hidden className="mt-10 flex -rotate-3 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
                <Check className="h-6 w-6 text-sun" strokeWidth={3} />
              </span>
            ))}
            <span className="h-14 w-14 rounded-full bg-gradient-to-br from-sun to-primary" />
          </div>
        </div>
        <p className="text-sm text-on-ink-muted">Console de pilotage · Yaoundé, Cameroun</p>
      </section>

      <section className="stage flex items-center justify-center rounded-[2rem] border border-white px-5 py-12 shadow-soft sm:rounded-[2.5rem]">
        <div className="rise w-full max-w-sm">
          <Brand className="mb-10 lg:hidden" />
          <h1 className="text-4xl font-bold tracking-tight">Trimya Admin</h1>
          <p className="mt-2 text-text-muted">
            Connecte-toi pour piloter tes salons
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="relative">
              <Mail aria-hidden className="pointer-events-none absolute left-3.5 top-[42px] h-4 w-4 text-text-dim" />
              <Input
                id="email"
                type="email"
                label="Email"
                placeholder="toi@trimya.app"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Lock aria-hidden className="pointer-events-none absolute left-3.5 top-[42px] h-4 w-4 text-text-dim" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                label="Mot de passe"
                placeholder="••••••••"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={
                  showPassword
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
                }
                aria-pressed={showPassword}
                className="absolute right-1.5 top-[32px] flex h-9 w-9 items-center justify-center rounded-full text-text-dim transition-colors hover:bg-surface-elevated hover:text-text"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {error ? (
              <div role="alert" className="fade-in rounded-xl border border-danger/30 bg-danger/5 p-4 text-sm text-danger">
                {error}
              </div>
            ) : null}

            <Button type="submit" className="w-full" size="lg" loading={loading}>
              Se connecter
            </Button>

            <p className="pt-2 text-center text-xs text-text-dim">
              L&apos;accès est réservé aux comptes ajoutés dans la collection{" "}
              <code className="rounded bg-surface-elevated px-1">admins</code> de Firestore.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
