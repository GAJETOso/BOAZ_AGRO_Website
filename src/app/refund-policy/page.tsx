import type { Metadata } from "next";
import PolicyPage from "../../components/PolicyPage";
import { COMPANY, CONTACT_EMAIL } from "../../data/legal";

export const metadata: Metadata = {
  title: "Refund & Disclaimer Policy — BOAZ AGRO LIMITED",
  description:
    "BOAZ AGRO LIMITED's refund terms for equipment leasing, input orders and logistics, and the limits of the information on boazagro.com and BoazConnect.",
};

export default function RefundPolicyPage() {
  return (
    <PolicyPage
      current="/refund-policy"
      effective="26 December 2026"
      title={<>Refund &amp; <em>Disclaimer</em> Policy</>}
      desc="When and how we refund deposits and prepaid orders, and what you should know about the information we publish."
    >
      <h2>Part A: Refunds</h2>

      <h3>1. Scope</h3>
      <p>
        This part covers security deposits
        under our Equipment Leasing division, prepaid input orders (seed, feed, fertilizer) supplied
        under outgrower and distributor agreements, logistics services we provide through
        BoazConnect, BoazConnect paid membership, and money we hold for BoazConnect shop orders. It does not apply to commodity export contracts, which are governed by their
        own trade terms. Your rights under the Federal Competition and Consumer Protection Act 2018
        are not affected.
      </p>

      <h3>2. Equipment leasing deposits</h3>
      <ul>
        <li>Security deposits are 20–30% of the lease value, held for the lease duration.</li>
        <li>Deposits are refunded in full within 5 working days of return, less any damage assessed at joint inspection beyond normal wear.</li>
        <li>Lease cancellations before equipment handover are refunded in full.</li>
      </ul>

      <h3>3. Prepaid input orders</h3>
      <ul>
        <li>Orders cancelled before dispatch are refunded in full within 10 working days.</li>
        <li>Orders found not to conform to specification on receipt (e.g. failed germination testing) are replaced or refunded at the customer&apos;s choice.</li>
      </ul>

      <h3>4. Logistics services</h3>
      <ul>
        <li>Booking a pickup on BoazConnect is free. Where we quote a charge for a booking, you can cancel without charge any time before our dispatch team schedules it.</li>
        <li>If you cancel after a truck has been scheduled, we may keep a reasonable amount to cover costs already incurred, and refund the rest.</li>
        <li>If we fail to collect on the agreed date for reasons within our control, you may cancel for a full refund.</li>
        <li>Loss or damage to goods in transit is handled under the terms of the specific logistics agreement.</li>
      </ul>

      <h3>5. Marketplace and shop trades</h3>
      <ul>
        <li><strong>Accepted marketplace offers and anchor agreements</strong> are paid directly between the parties. BOAZ AGRO does not take that money, so refunds are a matter between them. If asked, we will help mediate, and we may suspend members who do not honour their trades.</li>
        <li><strong>Shop and group-buy orders paid online</strong> are held by BOAZ AGRO until the buyer confirms delivery. A paid order that is cancelled is refunded. If something is wrong, report it from your order before the money is released; we hold it while we decide whether to refund you or pay the seller.</li>
        <li><strong>Orders paid on delivery</strong> are settled between buyer and seller.</li>
      </ul>

      <h3>6. Paid membership</h3>
      <ul>
        <li>Membership is paid once for a month or a year. It does not renew by itself.</li>
        <li>You can ask for a full refund within 7 days of paying, if you have not used a paid benefit in that time (reduced commission, free promotion days, export document help, price downloads or price alerts).</li>
        <li>After 7 days, or once a benefit has been used, we do not refund time you have not used. Your membership stays active until the date paid for.</li>
        <li>If you were charged twice or charged the wrong amount, we refund the extra in full.</li>
        <li>If we withdraw paid membership or a main benefit of it, or close your account when you have not broken our terms, we refund the unused part.</li>
        <li>When we give a full refund, the membership it paid for ends.</li>
      </ul>

      <h3>7. How refunds are paid</h3>
      <ul>
        <li>Refunds are made only to the account or party that made the original payment, by the same method where possible.</li>
        <li>We do not refund in cash.</li>
      </ul>

      <h3>8. How to request a refund</h3>
      <div className="prose-note">
        Contact your account representative, or email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> quoting your lease, order, booking or payment
        reference. We acknowledge requests within 3 working days.
      </div>

      <h2>Part B: Disclaimer</h2>

      <h3>9. Information on this website</h3>
      <p>
        The content on boazagro.com is general information about {COMPANY} and our work. It is not
        an offer, and it is not legal, financial, investment, tax or agronomic advice. We take care to
        keep it accurate and current, but some of it may be out of date, and figures such as targets,
        capacities and export volumes describe plans or estimates.
      </p>

      <h3>10. Forward-looking statements</h3>
      <p>
        Statements about future plans, growth, investment returns or market conditions are based on our
        current expectations and involve risks and uncertainties, including weather, disease, prices,
        exchange rates and regulation. Actual results may differ. Any investment is made only on the
        basis of formal offer documents, not this website.
      </p>

      <h3>11. Market prices and platform information</h3>
      <p>
        Prices on BoazConnect are collected from markets we track and are for information only. They
        may differ from the price available to you on a given day, and we are not responsible for
        trading decisions made on them. Listings and offers are posted by members, and we do not
        verify every detail.
      </p>

      <h3>12. The chat assistant</h3>
      <p>
        Answers from the &ldquo;Ask AI&rdquo; chat assistant are generated automatically and may be
        wrong or incomplete. Please confirm anything important with our team before you rely on it.
      </p>

      <h3>13. Links to other websites</h3>
      <p>
        Where we link to other websites, we do so for convenience. We do not control them and are not
        responsible for their content or how they handle your data.
      </p>

      <h3>14. Liability</h3>
      <p>
        To the extent the law allows, we are not liable for loss arising from reliance on information
        published on this website or BoazConnect. Our liability for services we provide is set out in
        our <a href="/terms">Terms of Service</a> and the agreement for that service. Nothing here
        limits liability that cannot be limited by law.
      </p>
    </PolicyPage>
  );
}
