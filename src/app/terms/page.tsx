import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { naira, site } from "@/config/site";
import { trainingPackages } from "@/config/training";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms and conditions",
  description:
    "Terms for Reohob installations, payments, call up charges and training: plain-language summary first, full detail below.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and conditions"
      updated="18 November 2026"
      summary={
        <ul>
          <li>Installation starts once full payment is confirmed.</li>
          <li>We install within 24–48 hours after payment is confirmed by our accounting department.</li>
          <li>Payments are not refundable once an order is confirmed, so please check your quotation before paying.</li>
          <li>Site visits carry a call up charge; repairs and replacement are free during the warranty period. Phone and online consultations are free.</li>
        </ul>
      }
    >
      <p>
        These terms apply to products, installations and services supplied by {site.legalName}
        {site.rcNumber.value ? ` (RC ${site.rcNumber.value})` : ""} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). Our{" "}
        <Link href="/warranty">warranty</Link> and <Link href="/privacy">privacy policy</Link> form part of them.
      </p>

      <h2>Quotations and orders</h2>
      <p>
        Recommendations from our website, phone or online consultations are a guide. We confirm the system design and
        price in a written quotation, which may change after we inspect the site. An order is confirmed when you accept
        the quotation and your payment is confirmed.
      </p>

      <h2>Payment</h2>
      <ul>
        <li>Pay into our company account only. We issue a receipt once payment is confirmed. Never pay an engineer in person.</li>
        <li>Installation requires full payment.</li>
        <li>
          Once an order is confirmed and paid, payments are not refundable.
        </li>
      </ul>

      <h2>Installation</h2>
      <ul>
        <li>All installations are done within 24–48 hours after payment is confirmed by the accounting department.</li>
        <li>If there is a further delay because of the number of pending installations, or because you choose to use our importing process, we tell you accordingly.</li>
        <li>After installation, charge the batteries for at least 12 hours (up to 24 hours) before use.</li>
        <li>If you aren&apos;t available for delivery, we reschedule to the earliest date that suits you.</li>
      </ul>

      <h2 id="call-out">Call up charge</h2>
      <p>
        A call up charge applies every time an engineer is requested to visit site one month after installation has been
        completed and certified satisfactory. A physical site inspection before a quotation also attracts the call up charge,
        depending on location, distance and the job required. Full detail is on the{" "}
        <Link href="/warranty#call-out">warranty page</Link>.
      </p>

      <h2 id="training">Training</h2>
      <p>
        Training fees ({trainingPackages.map((p) => `${p.short} ${naira(p.price)}`).join("; ")}) are paid online through
        Paystack. Your place is confirmed once we have verified the payment.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.contact.emails[2].email}`}>{site.contact.emails[2].email}</a> or{" "}
        {site.contact.phones[0].display}.
      </p>
    </LegalPage>
  );
}
