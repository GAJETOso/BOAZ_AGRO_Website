import type { Metadata } from "next";
import PolicyPage from "../../components/PolicyPage";
import { COMPANY, CONTACT_EMAIL, PLATFORM_URL, RC_NUMBER } from "../../data/legal";

export const metadata: Metadata = {
  title: "End User Licence Agreement — BOAZ AGRO LIMITED",
  description: "The licence under which members may use the BoazConnect platform software.",
};

export default function EulaPage() {
  return (
    <PolicyPage
      current="/eula"
      title={<>End User <em>Licence</em> Agreement</>}
      desc="The licence that lets you use the BoazConnect software, and what you may and may not do with it."
    >
      <h2>1. Parties and scope</h2>
      <p>
        This End User Licence Agreement (&ldquo;Licence&rdquo;) is between you and {COMPANY} ({RC_NUMBER}).
        It covers the BoazConnect software: the web application at{" "}
        <a href={PLATFORM_URL}>platform.boazagro.com</a>, any mobile or desktop app we release for it,
        and updates to them (the &ldquo;Software&rdquo;). It works alongside our{" "}
        <a href="/terms">Terms of Service</a>; if they conflict on the use of the Software, this Licence applies.
      </p>
      <p>By signing in to or using the Software, you accept this Licence.</p>

      <h2>2. Your licence</h2>
      <p>
        While you hold an active BoazConnect account, we grant you a personal, non-exclusive,
        non-transferable, revocable licence to use the Software for your own farming, trading or
        logistics business with BOAZ AGRO and other members, in line with this Licence and our Terms
        of Service.
      </p>
      <p>
        The Software is licensed, not sold. {COMPANY} and its licensors keep all rights, title and
        interest in it, including all intellectual property, except for the limited licence above.
      </p>

      <h2>3. Restrictions</h2>
      <p>You must not, and must not help anyone else to:</p>
      <ol>
        <li>copy, modify, translate or create derivative works of the Software;</li>
        <li>reverse engineer, decompile or disassemble it, except where the law allows this despite this restriction;</li>
        <li>rent, lease, lend, sell, sublicense or otherwise give access to it, or share your account;</li>
        <li>bypass or test its security or access controls, or reach data your role does not allow;</li>
        <li>use bots, scrapers or other automated tools to access it or extract data, unless we agree in writing;</li>
        <li>use it to build a competing product or service;</li>
        <li>remove or change any copyright, trademark or other notices in it.</li>
      </ol>

      <h2>4. Third-party components</h2>
      <p>
        The Software includes open-source components, each provided under its own licence. Nothing in
        this Licence limits your rights under those licences.
      </p>

      <h2>5. Updates</h2>
      <p>
        We update the Software from time to time to fix problems, improve security and add or change
        features. Updates for the web application apply automatically. This Licence covers each
        update unless it comes with different terms.
      </p>

      <h2>6. Your data</h2>
      <p>
        The data you enter remains yours, and we handle it as our{" "}
        <a href="/privacy-policy">Privacy Policy</a> describes. You allow us to use it to run the
        Software and, once anonymised and aggregated, to improve our services.
      </p>

      <h2>7. Ending the licence</h2>
      <p>
        This Licence lasts until your account is closed. It ends automatically if you break it in a
        serious way, and we may end it on notice for other breaches you do not fix within 14 days.
        When it ends, you must stop using the Software. Sections 2 (ownership), 3, 8, 9 and 10
        continue after it ends.
      </p>

      <h2>8. Disclaimer</h2>
      <p>
        We provide the Software with reasonable care and skill. Beyond that, and to the extent the law
        allows, it is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without other promises
        that it will meet every need, run without interruption or be free of errors.
      </p>

      <h2>9. Liability</h2>
      <p>
        Our liability under this Licence is limited as set out in section 9 of our{" "}
        <a href="/terms">Terms of Service</a>. Nothing limits liability that cannot be limited by law.
      </p>

      <h2>10. General</h2>
      <ul>
        <li>This Licence is governed by the laws of the Federal Republic of Nigeria, and disputes are handled as set out in our Terms of Service.</li>
        <li>You must comply with any export or sanctions laws that apply to your use of the Software.</li>
        <li>If any part of this Licence cannot be enforced, the rest remains in effect.</li>
        <li>We may transfer this Licence to a successor of our business. You may not transfer it.</li>
      </ul>

      <h2>11. Contact</h2>
      <div className="prose-note">
        Questions about this Licence: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </div>
    </PolicyPage>
  );
}
