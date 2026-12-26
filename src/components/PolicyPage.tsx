import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHero from "./PageHero";
import { POLICY_EFFECTIVE_DATE, policies } from "../data/legal";

// Shared frame for the customer-facing policies: hero, effective date, the policy
// text, and links to the other policies.
export default function PolicyPage({
  title,
  desc,
  current,
  effective = POLICY_EFFECTIVE_DATE,
  children,
}: {
  title: React.ReactNode;
  desc: string;
  current: string;
  // Set when one policy changes on its own date.
  effective?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <PageHero label="Legal" title={title} desc={desc} meta={[`Effective ${effective}`, "Nigeria Data Protection Act 2023"]} />
      <div className="page-content">
        <article className="prose">
          {children}
          <aside className="policy-links" aria-label="Other policies">
            <h2>Other policies</h2>
            <ul>
              {policies
                .filter((p) => p.href !== current)
                .map((p) => (
                  <li key={p.href}>
                    <a href={p.href}>{p.label}</a>
                  </li>
                ))}
              <li>
                <a href="/legal">Legal &amp; Compliance overview</a>
              </li>
            </ul>
          </aside>
        </article>
      </div>
      <Footer />
    </>
  );
}
