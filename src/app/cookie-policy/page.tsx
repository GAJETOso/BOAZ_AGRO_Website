import type { Metadata } from "next";
import PolicyPage from "../../components/PolicyPage";
import { CONTACT_EMAIL } from "../../data/legal";

export const metadata: Metadata = {
  title: "Cookie Policy — BOAZ AGRO LIMITED",
  description:
    "The cookies and browser storage used by boazagro.com and BoazConnect. We use no advertising or tracking cookies.",
};

export default function CookiePolicyPage() {
  return (
    <PolicyPage
      current="/cookie-policy"
      title={<>Cookie <em>Policy</em></>}
      desc="We use no advertising or tracking cookies. This page lists the small amount of browser storage our website and BoazConnect rely on, and why."
    >
      <h2>1. What cookies and browser storage are</h2>
      <p>
        Cookies are small text files a website stores in your browser. Websites can also keep data
        in your browser&apos;s &ldquo;local storage&rdquo;. Both can be used to make a site work, to
        remember choices, or to track people across sites. We use them only to make our services work
        and keep them secure.
      </p>

      <h2>2. What we use</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr><th>Where</th><th>Name or type</th><th>Set by</th><th>Purpose</th><th>Kept for</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>boazagro.com</td>
              <td>Security cookies such as <code>__cf_bm</code></td>
              <td>Cloudflare, our hosting provider</td>
              <td>Tells real visitors apart from malicious bots, to protect the site. Strictly necessary.</td>
              <td>Up to 30 minutes</td>
            </tr>
            <tr>
              <td>BoazConnect</td>
              <td>Local storage: <code>sb-…-auth-token</code></td>
              <td>BOAZ AGRO (via Supabase sign-in)</td>
              <td>Keeps you signed in between pages and visits. Strictly necessary.</td>
              <td>Until you sign out</td>
            </tr>
            <tr>
              <td>BoazConnect</td>
              <td>Page-load timings (no cookie)</td>
              <td>Vercel Speed Insights</td>
              <td>Measures how fast pages load for real visitors, without identifying you or using cookies.</td>
              <td>Not stored on your device</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        We do not use advertising, social-media or cross-site tracking cookies, and we do not sell data
        collected through cookies.
      </p>

      <h2>3. The chat assistant</h2>
      <p>
        The &ldquo;Ask AI&rdquo; button on our website is provided by Komvia. Its button sets no
        cookies. When you open the chat, a window from Komvia loads, and Komvia may use its own storage
        to keep your conversation going. Messages you send are processed as described in our{" "}
        <a href="/privacy-policy">Privacy Policy</a>.
      </p>

      <h2>4. Your choices</h2>
      <p>
        Because everything above is strictly necessary for the service you ask for, or does not use
        cookies at all, we do not ask for cookie consent. You can still block or delete cookies and
        local storage in your browser settings. If you do, the website will still work, but you will
        need to sign in to BoazConnect each time.
      </p>
      <p>
        If we ever add cookies that are not strictly necessary, such as analytics cookies, we will
        update this policy and ask for your consent before setting them.
      </p>

      <h2>5. Contact</h2>
      <div className="prose-note">
        Questions about cookies: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </div>
    </PolicyPage>
  );
}
