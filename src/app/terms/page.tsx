import type { Metadata } from "next";
import PolicyPage from "../../components/PolicyPage";
import { COMPANY, CONTACT_EMAIL, PLATFORM_URL, RC_NUMBER } from "../../data/legal";

export const metadata: Metadata = {
  title: "Terms of Service — BOAZ AGRO LIMITED",
  description:
    "The terms that govern use of boazagro.com and BoazConnect, BOAZ AGRO's farm-to-market platform for farmers, buyers and logistics partners.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      current="/terms"
      title={<>Terms of <em>Service</em></>}
      desc="The rules for using boazagro.com and BoazConnect, our farm-to-market platform. Please read them before you use either."
    >
      <h2>1. About these terms</h2>
      <p>
        These terms are an agreement between you and {COMPANY} ({RC_NUMBER}). They apply to this
        website and to BoazConnect at <a href={PLATFORM_URL}>platform.boazagro.com</a> (together,
        the &ldquo;Services&rdquo;). By using the Services you accept these terms. If you use them for
        a business, you confirm you are authorised to accept these terms for it.
      </p>
      <p>
        Your use of the BoazConnect software is also covered by our{" "}
        <a href="/eula">End User Licence Agreement</a>, and our use of your data by our{" "}
        <a href="/privacy-policy">Privacy Policy</a>.
      </p>

      <h2>2. BoazConnect accounts</h2>
      <ul>
        <li>BoazConnect is for farmers, buyers and logistics partners registered with BOAZ AGRO. We create accounts; there is no public sign-up.</li>
        <li>You must be at least 18 and give us accurate information, and keep it up to date.</li>
        <li>Keep your password secret and do not let anyone else use your account. You are responsible for what happens under it. Tell us at once if you think someone else has used it.</li>
        <li>We may suspend or close an account that breaks these terms, puts other members at risk, or has been inactive for a long time. Where we can, we will tell you why first.</li>
      </ul>

      <h2>3. The marketplace</h2>
      <ul>
        <li><strong>BOAZ AGRO is not the seller or the buyer.</strong> The marketplace lets farmers list produce and buyers make offers. When a farmer accepts an offer, the agreement to sell is between that farmer and that buyer.</li>
        <li><strong>Listings must be honest.</strong> Farmers must own, or be entitled to sell, what they list, and describe its quantity, grade, condition and location accurately.</li>
        <li><strong>Offers are made in good faith.</strong> Buyers should only make offers they intend to honour. A buyer may withdraw an offer until the farmer accepts it.</li>
        <li><strong>Payment and delivery</strong> are agreed between farmer and buyer, unless BOAZ AGRO separately agrees in writing to provide a service such as logistics or finance.</li>
        <li>We may remove listings or offers that are inaccurate, unlawful or that break these terms.</li>
      </ul>

      <h2>4. Market prices</h2>
      <p>
        Prices published on BoazConnect are collected from the markets we track and are given for
        information only. Prices move, and the price you agree in a trade is your decision. See our{" "}
        <a href="/refund-policy">Refund &amp; Disclaimer Policy</a>.
      </p>

      <h2>5. Logistics and AgroFinance</h2>
      <p>
        A logistics booking is a request; it becomes a commitment when our dispatch team schedules
        it. AgroFinance applications are assessed case by case, and submitting one does not mean it
        will be approved. Any loan, advance, lease or insurance is governed by its own written
        agreement, which takes priority over these terms for that product.
      </p>

      <h2>6. What you must not do</h2>
      <ul>
        <li>Break any law, including laws on food safety, export, fraud, sanctions and anti-money laundering.</li>
        <li>List produce you cannot supply, inflate prices through fake offers, or impersonate another person or business.</li>
        <li>Use another member&apos;s details for anything other than the trade or booking they relate to.</li>
        <li>Try to access data or accounts you are not allowed to, probe or test our security, or interfere with the Services.</li>
        <li>Copy, scrape or harvest content or member data by automated means.</li>
        <li>Upload anything harmful, such as viruses, or content that is abusive, defamatory or infringes someone else&apos;s rights.</li>
      </ul>

      <h2>7. Content and intellectual property</h2>
      <p>
        The Services, including text, design, logos, software and price data, belong to {COMPANY} or
        its licensors. You may view and use them for their intended purpose only.
      </p>
      <p>
        You keep ownership of the content you add, such as listings. You allow us to store, display
        and process it to run the Services, and to use anonymised, aggregated data (for example,
        volumes traded per commodity) to improve our services and market information.
      </p>

      <h2>8. Availability</h2>
      <p>
        We work to keep the Services running and secure, but cannot promise they will always be
        available or error-free. We may change, suspend or withdraw features, and will give BoazConnect
        members reasonable notice of significant changes where we can.
      </p>

      <h2>9. Liability</h2>
      <p>
        Nothing in these terms limits liability that cannot be limited by law, including under the
        Federal Competition and Consumer Protection Act 2018, or for death or personal injury caused
        by negligence, or for fraud.
      </p>
      <p>Subject to that:</p>
      <ul>
        <li>We are not responsible for the conduct of other members, or for trades between farmers and buyers, including quality, quantity, payment or delivery disputes. We may help mediate if asked.</li>
        <li>We are not liable for indirect or consequential loss, or for loss of profit, revenue or business opportunity.</li>
        <li>Our total liability to you for any claim about the Services is limited to the greater of the fees you paid us for the service concerned in the 12 months before the claim, or ₦100,000.</li>
      </ul>

      <h2>10. Your responsibility to us</h2>
      <p>
        If you break these terms or the law while using the Services, and a third party makes a claim
        against us because of it, you agree to cover our reasonable losses and costs from that claim.
      </p>

      <h2>11. Changes to these terms</h2>
      <p>
        We may update these terms. We will show the new effective date on this page and, for changes
        that materially affect BoazConnect members, notify them on the platform at least 14 days before
        the change takes effect. Continuing to use the Services after that means you accept the new terms.
      </p>

      <h2>12. Law and disputes</h2>
      <p>
        These terms are governed by the laws of the Federal Republic of Nigeria. If a dispute arises,
        we will first try to resolve it with you in good faith within 30 days. If we cannot, either of
        us may refer it to mediation or arbitration under the Arbitration and Mediation Act 2023, or
        to the Nigerian courts, which have jurisdiction.
      </p>

      <h2>13. Contact</h2>
      <div className="prose-note">
        Questions about these terms: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, or the{" "}
        <a href="/#contact">Contact</a> section of our homepage.
      </div>
    </PolicyPage>
  );
}
