import Link from "next/link";
import { LegalLayout } from "@/components/public/LegalLayout";
import { path } from "@/i18n/routes";
import { TranslationNotice } from "./translation-notice";

export function TermsEn() {
  return (
    <LegalLayout locale="en" title="Trimya Terms of Use (Client)" updatedAt="25 November 2026">
      <TranslationNotice page="terms" />
      <p>
        These Terms of Use (“Terms”) govern the use of the{" "}
        <strong>Trimya</strong> application, a consumer digital loyalty card
        service for hair salons, available in the browser at app.trimya.app and
        installable on the home screen, published by Trimya, based in Yaoundé,
        Cameroon.
      </p>
      <p>
        By opening, installing or using the Application, you (the “Client”)
        accept these Terms without reservation.
      </p>

      <h2>1. Purpose</h2>
      <p>
        Trimya is a <strong>free</strong> service that lets you:
      </p>
      <ul>
        <li>Collect haircuts to earn a free one</li>
        <li>Show a digital loyalty card as a QR code</li>
        <li>Rate your barber after each haircut</li>
        <li>Book appointments online</li>
        <li>Announce your arrival at the salon with the “On my way” queue</li>
        <li>Communicate with the salon through the built-in messaging</li>
        <li>Order an at-home barber</li>
      </ul>

      <h2>2. Account creation</h2>
      <p>
        Sign-up uses an email address, verified by a one-time 6-digit code
        received by email. Creating the account requires you to tick the box
        accepting these terms and the privacy policy; the date and accepted
        version are recorded.<strong> One email address = one account.</strong>{" "}
        You warrant:
      </p>
      <ul>
        <li>That your first name and email address are accurate</li>
        <li>That you use only one personal account</li>
        <li>
          That you will not create an account with an email address that does not
          belong to you
        </li>
      </ul>

      <h2>3. Free of charge</h2>
      <p>
        Using Trimya is <strong>entirely free</strong> for the Client. Trimya
        will never charge you any fee directly.
      </p>

      <h2>4. Loyalty system</h2>
      <p>
        Each haircut recorded by the salon increases your counter. At the
        threshold set by the salon (4 by default, configurable from 1 to 20), your
        next haircut is free.
      </p>
      <ul>
        <li>A free haircut has no monetary value and cannot be exchanged for money</li>
        <li>
          Haircuts collected at a salon are valid only at that salon, unless a
          chain owner has enabled shared loyalty
        </li>
        <li>In case of dispute, the digital records of the Application prevail</li>
      </ul>

      <h2>5. Reviews and ratings</h2>
      <p>
        You may give the barber a rating of 1 to 5 stars and a comment (280
        characters max).
      </p>
      <ul>
        <li>Editable for 24 hours, then fixed</li>
        <li>Visible to the salon, the owner and other clients</li>
        <li>Abusive, racist or defamatory content will be removed</li>
      </ul>

      <h2>6. Bookings</h2>
      <p>
        Trimya <strong>is not a party</strong> to the service contract between you
        and the salon. In case of a dispute about the service, contact the salon
        directly.
      </p>

      <h2>7. At-home haircuts</h2>
      <p>
        The at-home service lets you order a specific barber to come to your
        place. Payment is made directly to the barber on site. Trimya takes no
        commission on these services.
      </p>

      <h2>8. Acceptable use</h2>
      <p>The following in particular are prohibited:</p>
      <ul>
        <li>Creating several accounts with fictitious email addresses</li>
        <li>Attempting to falsify the haircut counter</li>
        <li>Decompiling or bypassing the security of the application</li>
        <li>Using the application for unauthorised commercial purposes</li>
      </ul>

      <h2>9. Personal data</h2>
      <p>
        The processing of your data is described in our{" "}
        <Link href={path("privacy", "en")}>Privacy Policy</Link>.
      </p>

      <h2>10. Liability</h2>
      <p>Trimya cannot be held liable for:</p>
      <ul>
        <li>
          Technical interruptions or external outages of our providers (in
          particular Google Firebase, Vercel, Brevo and Cloudflare)
        </li>
        <li>The quality of the services provided by partner salons</li>
        <li>Disputes between you and a salon about the services rendered</li>
      </ul>

      <h2>11. Suspension and termination</h2>
      <p>
        You may delete your account at any time from the application or by email
        to <a href="mailto:contact@trimya.app">contact@trimya.app</a>.
      </p>
      <p>
        Trimya may suspend an account in case of breach of these Terms, inactivity
        of more than 24 months or at the request of a competent authority.
      </p>

      <h2>12. Governing law</h2>
      <p>
        Cameroonian law. The courts of Yaoundé have jurisdiction. An amicable
        solution is sought before any legal action.
      </p>

      <h2>13. Changes</h2>
      <p>
        Any substantial change will be notified to you in the application with
        reasonable notice.
      </p>

      <h2>14. Contact</h2>
      <p>
        📧 <a href="mailto:contact@trimya.app">contact@trimya.app</a>
        <br />
        💬{" "}
        <a href="https://wa.me/237692979345" target="_blank" rel="noopener noreferrer">
          +237 692 979 345
        </a>
      </p>
    </LegalLayout>
  );
}
