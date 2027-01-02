import type { Metadata } from "next";
import PolicyPage from "../../components/PolicyPage";
import { COMPANY, CONTACT_EMAIL, PLATFORM_URL, RC_NUMBER } from "../../data/legal";

export const metadata: Metadata = {
  title: "Terms of Service — BOAZ AGRO LIMITED",
  description:
    "The terms that govern use of boazagro.com and BoazConnect, BOAZ AGRO's farm-to-market platform for farmers, buyers and suppliers.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      current="/terms"
      effective="2 January 2027"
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
        <li>Anyone aged 18 or over may create a free account as a farmer, buyer or supplier, after accepting these terms and our other agreements. We may also set up accounts ourselves, including for logistics partners and staff.</li>
        <li>We review new accounts before they can be used in full, and may ask for details or documents to check who you are. We may refuse or withdraw approval.</li>
        <li>Once approved, you may hold more than one role and switch between them. What you can do depends on the role you are using.</li>
        <li>You must give us accurate information and keep it up to date.</li>
        <li>Keep your password secret and do not let anyone else use your account. You are responsible for what happens under it. Tell us at once if you think someone else has used it.</li>
        <li>We may suspend or close an account that breaks these terms, puts other members at risk, or has been inactive for a long time. Where we can, we will tell you why first.</li>
      </ul>
      <h3>Paid membership</h3>
      <p>An account is free. Where we offer paid membership, the price and the benefits are shown before you pay. You pay once for a month or a year; it does not renew by itself, and paying again adds time to what you have left. Refunds are covered by our <a href="/refund-policy">Refund &amp; Disclaimer Policy</a>.</p>

      <h2>3. Buying and selling</h2>
      <p><strong>Unless we say otherwise for a particular product or service, BOAZ AGRO is not the seller or the buyer.</strong> The agreement to sell is between the members concerned.</p>
      <ul>
        <li><strong>Listings must be honest.</strong> Sellers must own, or be entitled to sell, what they list, and describe it, its quantity, grade, condition and location accurately.</li>
        <li><strong>Marketplace.</strong> Farmers list produce and buyers make offers. A buyer may withdraw an offer until the farmer accepts it. Payment and delivery for an accepted offer are agreed between the two of them.</li>
        <li><strong>Shop and group buys.</strong> Sellers offer goods and services at stated prices. Where online payment is offered, we hold the money until the buyer confirms delivery and then pay the seller, less our commission. A paid order that is cancelled is refunded. Some orders are paid on delivery.</li>
        <li><strong>Delivery.</strong> At checkout the buyer chooses delivery by BOAZ AGRO, for the fee shown, or arranges it with the seller. A delivery code should be given to the driver only when the goods have arrived.</li>
        <li><strong>Problems.</strong> Report a problem with an order before the money is released. We hold the payment while we look into it, and decide whether it is paid to the seller or refunded to the buyer. This does not limit your legal rights.</li>
        <li><strong>Anchor agreements and backing.</strong> An anchor agreement records what a buyer and a farmer have agreed; the buyer pays the farmer directly. Registering interest in backing a farmer is not an investment: no money is taken online and no return is promised.</li>
        <li>We may remove listings or offers that are inaccurate, unlawful or that break these terms.</li>
      </ul>

      <h3>Outgrower programmes</h3>
      <p>In an outgrower programme, BOAZ AGRO or an approved buyer (the &ldquo;operator&rdquo;) gives a farmer inputs on credit and the farmer sells the harvest to the operator. Where BOAZ AGRO is the operator, it is the buyer. Otherwise the agreement is between the operator and the farmer, and BOAZ AGRO is not a party to it.</p>
      <ul>
        <li><strong>The offer.</strong> Each programme shows the produce, the price per unit, the inputs offered, the closing and harvest dates and any other terms. Read them before you ask to join. The price cannot be changed on BoazConnect once the programme is posted.</li>
        <li><strong>Joining.</strong> By asking to join, a farmer agrees to sell the harvest to the operator at that price and to repay the cost of the inputs. The agreement begins when the operator accepts. Until then the farmer may withdraw.</li>
        <li><strong>Inputs.</strong> The operator records each input and its value. Only inputs the farmer confirms receiving are counted as owed or taken from a payment. If a record is wrong, do not confirm it; say what is wrong.</li>
        <li><strong>Payment.</strong> When the harvest is delivered, what the farmer owes for inputs is taken from its value and the operator pays the farmer the rest directly. BoazConnect does not hold or move this money. The farmer should confirm on the platform only money that has arrived.</li>
        <li><strong>What is still owed.</strong> If the harvest does not cover the inputs, the balance stays owed to the operator. BoazConnect adds no interest or charge to it.</li>
        <li><strong>Ending early.</strong> Either side may cancel a running agreement on the platform, giving a reason. Cancelling does not cancel what is already owed for inputs, and it does not limit any claim either side has under the law.</li>
        <li><strong>The record.</strong> BoazConnect keeps what each side enters. It does not check the quantity or quality of inputs or harvests. A written agreement signed between the operator and the farmer takes priority over this part of these terms.</li>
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
        <li>We are not responsible for the conduct of other members, or for trades between members, including quality, quantity, payment or delivery disputes, except as section 3 says about money we hold. We may help mediate if asked.</li>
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
