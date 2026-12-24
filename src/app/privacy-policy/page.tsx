import type { Metadata } from "next";
import PolicyPage from "../../components/PolicyPage";
import { COMPANY, CONTACT_EMAIL, PLATFORM_URL, RC_NUMBER } from "../../data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy — BOAZ AGRO LIMITED",
  description:
    "How BOAZ AGRO LIMITED collects, uses, shares and protects personal data on boazagro.com and the BoazConnect platform, and your rights under the Nigeria Data Protection Act 2023.",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      current="/privacy-policy"
      title={<>Privacy <em>Policy</em></>}
      desc="How we collect, use, share and protect your personal data on boazagro.com and the BoazConnect platform, and the rights you have over it."
    >
      <h2>1. Who we are</h2>
      <p>
        {COMPANY} ({RC_NUMBER}, Corporate Affairs Commission, Nigeria) is the data controller for
        personal data collected through this website, boazagro.com, and through BoazConnect, our
        farm-to-market platform at <a href={PLATFORM_URL}>platform.boazagro.com</a>. In this policy,
        &ldquo;we&rdquo;, &ldquo;us&rdquo; and &ldquo;our&rdquo; mean {COMPANY}.
      </p>
      <p>
        We process personal data in line with the Nigeria Data Protection Act 2023 (NDPA) and the
        regulations and guidance of the Nigeria Data Protection Commission (NDPC).
      </p>

      <h2>2. What we collect</h2>
      <h3>When you visit the website</h3>
      <ul>
        <li><strong>Enquiries you send us:</strong> your name, organisation, email address, phone number, area of interest and message.</li>
        <li><strong>Messages to our chat assistant:</strong> anything you type into the &ldquo;Ask AI&rdquo; chat window. Please do not enter sensitive personal data there.</li>
        <li><strong>Technical data:</strong> IP address, browser and device type, pages requested and time of request, recorded by our hosting provider for security and to keep the site running.</li>
      </ul>
      <h3>When you use BoazConnect</h3>
      <ul>
        <li><strong>Account details:</strong> full name, username, role (farmer, buyer, logistics partner or administrator), state, phone number and a sign-in email address.</li>
        <li><strong>Marketplace activity:</strong> produce you list (commodity, quantity, price, location, availability and notes) and offers you make or receive.</li>
        <li><strong>Logistics bookings:</strong> cargo, weight, pickup and drop-off locations, pickup dates and dispatch notes.</li>
        <li><strong>AgroFinance applications:</strong> the product applied for, amount, purpose and our decision. We may ask for further information to assess an application, and will tell you why when we do.</li>
        <li><strong>Sign-in and security data:</strong> session tokens, password reset requests and records of changes to your account.</li>
        <li><strong>Performance data:</strong> anonymous page-load timings, which do not identify you.</li>
      </ul>
      <p>
        We do not knowingly collect sensitive personal data (such as health, religious or biometric
        data) through the website or BoazConnect.
      </p>

      <h2>3. Why we use it, and our lawful basis</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr><th>Purpose</th><th>Lawful basis (NDPA section 25)</th></tr>
          </thead>
          <tbody>
            <tr><td>Answering enquiries and chat messages</td><td>Your consent, and our legitimate interest in responding to people who contact us</td></tr>
            <tr><td>Creating and running your BoazConnect account</td><td>Performance of our agreement with you</td></tr>
            <tr><td>Showing your listings and offers to other members so trades can happen</td><td>Performance of our agreement with you</td></tr>
            <tr><td>Arranging logistics you book</td><td>Performance of our agreement with you</td></tr>
            <tr><td>Assessing AgroFinance applications</td><td>Steps you ask us to take before entering a contract, and your consent where we share your application with a finance partner</td></tr>
            <tr><td>Publishing market price information</td><td>Legitimate interest (it contains no personal data)</td></tr>
            <tr><td>Keeping the website and platform secure, preventing fraud and misuse</td><td>Legitimate interest, and legal obligation</td></tr>
            <tr><td>Keeping records required by tax, company, anti-money-laundering and other laws</td><td>Legal obligation</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        We do not sell your personal data, and we do not use it for third-party advertising. Where we
        rely on consent, you can withdraw it at any time; this does not affect processing already done.
      </p>

      <h2>4. Who we share it with</h2>
      <ul>
        <li><strong>Other BoazConnect members, as the platform needs:</strong> buyers see a farmer&apos;s name, state and listing details; a farmer sees the name of a buyer who makes an offer; the logistics team sees the bookings it handles. Members never see your password, phone number or finance applications.</li>
        <li><strong>Service providers who process data for us under contract:</strong> Supabase (database and sign-in), Vercel (hosting of BoazConnect, including anonymous performance measurement), Cloudflare (hosting and security of this website) and Komvia (the website chat assistant). They may use the data only to provide their service to us.</li>
        <li><strong>Finance partners:</strong> only when you apply for AgroFinance and we need a partner to provide the product, and only with your consent.</li>
        <li><strong>Authorities:</strong> regulators, courts and law-enforcement agencies where the law requires it.</li>
        <li><strong>A buyer of our business:</strong> if all or part of {COMPANY} is sold or merged, subject to this policy.</li>
      </ul>

      <h2>5. Transfers outside Nigeria</h2>
      <p>
        Some of our service providers store or process data on servers outside Nigeria. Where that
        happens we rely on the grounds in Part VIII of the NDPA, such as an adequacy decision,
        appropriate contractual safeguards, or your consent, and we choose providers that encrypt
        data in transit and at rest.
      </p>

      <h2>6. How long we keep it</h2>
      <ul>
        <li>Enquiries and chat messages: up to 24 months after our last contact with you.</li>
        <li>BoazConnect account data: while your account is active, then up to 6 years after it is closed, because listings, offers, bookings and finance records form part of our business and tax records.</li>
        <li>Security logs: up to 12 months, unless needed to investigate an incident.</li>
      </ul>
      <p>When we no longer need data, we delete or anonymise it.</p>

      <h2>7. How we protect it</h2>
      <p>
        Access to BoazConnect data is controlled in the database itself, so each member can only
        read and change what their role allows. Data travels over encrypted connections, passwords
        are stored only as secure hashes, and staff access is limited to those who need it. If a
        personal data breach is likely to put your rights at risk, we will notify the NDPC within 72
        hours and tell you without undue delay, as the NDPA requires.
      </p>

      <h2>8. Your rights</h2>
      <p>Under the NDPA you have the right to:</p>
      <ul>
        <li>be told how we use your personal data (this policy);</li>
        <li>get a copy of the personal data we hold about you;</li>
        <li>have inaccurate or incomplete data corrected;</li>
        <li>have data deleted where we no longer have a lawful reason to keep it;</li>
        <li>restrict or object to our processing, including processing based on legitimate interest;</li>
        <li>receive your data in a commonly used, machine-readable format, or have it sent to another controller;</li>
        <li>withdraw consent at any time, where we rely on it;</li>
        <li>not be subject to a decision based solely on automated processing that significantly affects you. We do not make such decisions; AgroFinance applications are decided by people.</li>
      </ul>
      <p>
        To use any of these rights, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with
        the subject &ldquo;Data protection request&rdquo;. We may ask you to confirm your identity, and
        we will respond within 30 days. It is free unless a request is clearly unfounded or excessive.
      </p>
      <p>
        If you are unhappy with how we handle your data, please tell us first so we can put it right.
        You can also complain to the Nigeria Data Protection Commission (ndpc.gov.ng).
      </p>

      <h2>9. Children</h2>
      <p>
        The website and BoazConnect are for businesses and adults. BoazConnect accounts are only
        created for people aged 18 or over, and we do not knowingly collect data from children.
      </p>

      <h2>10. Cookies</h2>
      <p>
        See our <a href="/cookie-policy">Cookie Policy</a> for the small amount of browser storage the
        website and BoazConnect use.
      </p>

      <h2>11. Changes to this policy</h2>
      <p>
        We will update this page when our practices change and show the new effective date at the
        top. If a change materially affects BoazConnect members, we will tell them on the platform
        before it takes effect.
      </p>

      <h2>12. Contact</h2>
      <div className="prose-note">
        {COMPANY}, {RC_NUMBER}. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, or use
        the <a href="/#contact">Contact</a> section of our homepage, marking your message for the
        attention of our Data Protection Officer.
      </div>
    </PolicyPage>
  );
}
