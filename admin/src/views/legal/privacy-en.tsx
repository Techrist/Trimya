import { LegalLayout } from "@/components/public/LegalLayout";
import { TranslationNotice } from "./translation-notice";

export function PrivacyEn() {
  return (
    <LegalLayout locale="en" title="Privacy Policy" updatedAt="25 November 2026">
      <TranslationNotice page="privacy" />
      <p>
        This policy explains how Trimya (“we”, “our”, “us”) collects, uses and
        protects your personal data when you use the web applications{" "}
        <strong>Trimya</strong> (B2C, loyalty card, available at app.trimya.app)
        and <strong>Trimya Pro</strong> (B2B, salon kiosk and owner dashboard,
        available at pro.trimya.app), as well as the website{" "}
        <strong>www.trimya.app</strong>.
      </p>

      <h2>1. Data controller</h2>
      <p>The publisher of the applications and data controller is:</p>
      <p>
        <strong>Trimya</strong>
        <br />
        Yaoundé, Cameroon
        <br />
        Email: <a href="mailto:contact@trimya.app">contact@trimya.app</a>
        <br />
        WhatsApp:{" "}
        <a href="https://wa.me/237692979345" target="_blank" rel="noopener noreferrer">
          +237 692 979 345
        </a>
      </p>

      <h2>2. Data we collect</h2>

      <h3>In the Client App (Trimya)</h3>
      <ul>
        <li>
          <strong>Email address</strong> (required): to create your account, sign
          you in with a one-time code and identify you at partner salons
        </li>
        <li>
          <strong>First name</strong> (required): to personalise your experience
        </li>
        <li>
          <strong>Last name, date of birth, profile photo</strong> (optional)
        </li>
        <li>
          <strong>Phone number</strong>: only for accounts created when sign-up
          was done by SMS. It is no longer requested for new accounts.
        </li>
        <li>
          <strong>Haircut history</strong>: date, salon, barber, status (paid or
          free)
        </li>
        <li>
          <strong>Reviews and ratings</strong>: stars and comments left on your
          haircuts
        </li>
        <li>
          <strong>Push notification token</strong>: to send you alerts, if you
          allow them
        </li>
        <li>
          <strong>Messages</strong>: exchanges with your salon through the
          built-in messaging
        </li>
      </ul>

      <h3>In the Pro App (Trimya Pro)</h3>
      <ul>
        <li>
          <strong>Business email</strong> (owners): for sign-in with a one-time
          code. A password may also be attached to the account.
        </li>
        <li>
          <strong>Technical kiosk identifier</strong> (salons): an anonymous
          identifier created when activating with a unique code, with no name or
          email
        </li>
        <li>
          <strong>Salon name, city, phone number, logo</strong>
        </li>
        <li>
          <strong>Subscription plan and payment history</strong>
        </li>
        <li>
          <strong>Operational data</strong>: barbers, registered clients,
          statistics
        </li>
      </ul>

      <h3>On the website www.trimya.app (contact form)</h3>
      <ul>
        <li>
          <strong>Name, phone number, message</strong> (required) and{" "}
          <strong>email</strong> (optional) that you enter to contact us
        </li>
        <li>
          An <strong>irreversible fingerprint</strong> (hash) of your IP address,
          used only to limit spam. Your IP address itself is not stored.
        </li>
      </ul>

      <h3>Data collected automatically</h3>
      <ul>
        <li>Technical device identifier (for push notifications)</li>
        <li>
          One-time sign-in code: stored only as a non-reversible fingerprint,
          valid for 5 minutes and deleted as soon as it is used
        </li>
        <li>
          Browser local storage: your sign-in session and preferences, with no
          advertising cookie or tracker
        </li>
        <li>
          Technical logs (including IP address) processed by our hosting
          providers for the security and stability of the service
        </li>
      </ul>

      <p>
        <strong>We do not collect</strong>: your precise location, your address
        book, your contacts, or any advertising data.
      </p>

      <h2>3. Why we collect this data</h2>
      <ul>
        <li>
          <strong>Running the service</strong>: identifying your account,
          emailing you your sign-in code, counting your haircuts, triggering the
          reward, synchronising your visits
        </li>
        <li>
          <strong>Notifying you</strong>: alerts when a reward is available,
          messages received, appointment reminders
        </li>
        <li>
          <strong>Improving the service</strong>: aggregated and anonymised usage
          statistics
        </li>
        <li>
          <strong>Meeting our legal obligations</strong>: keeping proof of
          transactions where applicable
        </li>
      </ul>
      <p>
        We <strong>never use</strong> your data for advertising and do not resell
        it to any third party.
      </p>

      <h2>4. Legal basis and consent</h2>
      <ul>
        <li>
          <strong>Performance of the service</strong>: creating and managing your
          account, sending you your sign-in code, counting your visits. This
          processing is necessary to provide Trimya to you.
        </li>
        <li>
          <strong>Your consent</strong>: acceptance of the terms of use and of
          this policy when the account is created (checkbox, date and version
          recorded), push notifications (the browser or phone asks for your
          permission only when you choose to turn them on), optional data (name,
          date of birth, photo) and the contact form (checkbox, date and version
          recorded).
        </li>
        <li>
          <strong>Legitimate interest</strong>: security of the service and the
          fight against abuse and spam.
        </li>
      </ul>
      <p>
        <strong>Withdrawing your consent</strong>: at any time, without giving a
        reason. Notifications can be turned off from your profile or your browser
        settings; for everything else, write to{" "}
        <a href="mailto:contact@trimya.app">contact@trimya.app</a> or delete your
        account from the application. Withdrawal does not affect the lawfulness
        of past processing.
      </p>
      <p>
        <strong>Cookies</strong>: Trimya uses no advertising cookie, audience
        measurement tool or third-party tracker. No cookie consent banner is
        therefore needed.
      </p>

      <h2>5. Who can access your data</h2>
      <p>Your data is accessible only:</p>
      <ul>
        <li>
          <strong>To you</strong> in your personal space
        </li>
        <li>
          <strong>To the salon</strong> where you are registered (only the data
          concerning you)
        </li>
        <li>
          <strong>To the chain owner</strong> if your salon belongs to an
          Enterprise account and shared loyalty is enabled
        </li>
        <li>
          <strong>To our Trimya technical team</strong> only to solve a problem,
          under a duty of confidentiality
        </li>
      </ul>

      <h2>6. Processors and hosting</h2>
      <table>
        <thead>
          <tr>
            <th>Service</th>
            <th>Role</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Google Firebase</td>
            <td>
              Authentication, database, storage, hosting of the web applications,
              web push notifications
            </td>
            <td>Europe (Belgium, europe-west1)</td>
          </tr>
          <tr>
            <td>Expo Push</td>
            <td>Delivery of push notifications for the mobile applications</td>
            <td>United States</td>
          </tr>
          <tr>
            <td>Vercel</td>
            <td>
              Hosting of the website, the administration dashboard and server
              services (sending sign-in codes, activating salons)
            </td>
            <td>Europe</td>
          </tr>
          <tr>
            <td>Brevo</td>
            <td>
              Sending sign-in code emails (your email address is transmitted for
              sending)
            </td>
            <td>European Union</td>
          </tr>
          <tr>
            <td>Cloudflare</td>
            <td>
              Management of the trimya.app domain name and reception of emails
              sent to contact@trimya.app
            </td>
            <td>Global network</td>
          </tr>
        </tbody>
      </table>

      <h2>7. Retention period</h2>
      <ul>
        <li>
          <strong>While your account is active</strong>: your data remains
          available in the application
        </li>
        <li>
          <strong>When your account is deleted</strong>: your identifying
          personal data is deleted within 30 days
        </li>
        <li>
          <strong>Anonymised data</strong>: kept indefinitely for statistical
          purposes
        </li>
      </ul>

      <h2>8. Your rights</h2>
      <p>
        In accordance with Cameroonian Law No. 2010/012 and the principles of the
        GDPR:
      </p>
      <ul>
        <li>Right of access, rectification and erasure</li>
        <li>Right to object and to data portability</li>
        <li>Right to withdraw your consent at any time</li>
      </ul>
      <p>
        To exercise these rights, contact us at{" "}
        <a href="mailto:contact@trimya.app">contact@trimya.app</a>. We reply
        within 30 days at most.
      </p>

      <h2>9. Security</h2>
      <ul>
        <li>
          Sign-in with a one-time code sent by email, valid for 5 minutes, with a
          limited number of attempts (Client App and Pro App owners); unique
          activation code for salon kiosks
        </li>
        <li>TLS encryption in transit for all communications</li>
        <li>Strict server security rules (complete separation between accounts)</li>
        <li>Automated daily backups</li>
      </ul>

      <h2>10. Minors</h2>
      <p>
        The Client App is available from age 13. The Pro App is strictly reserved
        for adult professionals (18 and over).
      </p>

      <h2>11. Changes</h2>
      <p>
        Any substantial change will be notified to you in the relevant
        application with reasonable notice.
      </p>

      <h2>12. Contact</h2>
      <p>
        📧 <a href="mailto:contact@trimya.app">contact@trimya.app</a>
        <br />
        💬{" "}
        <a href="https://wa.me/237692979345" target="_blank" rel="noopener noreferrer">
          WhatsApp: +237 692 979 345
        </a>
        <br />
        📍 Yaoundé, Cameroon
      </p>
    </LegalLayout>
  );
}
