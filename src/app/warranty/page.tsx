import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Warranty and customer care",
  description:
    "Reohob warranty policies and customer care support: product and installation warranty, call-up charges, installation procedures, consultations and value-added services.",
  path: "/warranty",
});

/** Reohob's "Warranty policies and customer care support information" document, as supplied by the client (Nov 2026). */
export default function WarrantyPage() {
  return (
    <LegalPage
      title="Warranty and customer care"
      updated="30 November 2026"
      summary={
        <ul>
          <li>The standard warranty on all products is one calendar year, except where the invoice clearly states otherwise.</li>
          <li>Complete installations by Reohob have a 1 year warranty.</li>
          <li>Repairs and replacement are free during the warranty period; a call-up charge applies to site visits.</li>
          <li>Online and phone consultations are free.</li>
        </ul>
      }
    >
      <p>Highly Esteemed Customer,</p>
      <p>
        This is to appreciate you for your patronage. Kindly read the details on our warranty and customer support
        policies.
      </p>

      <h2 id="warranty">Warranty</h2>
      <ol className="policy-list" start={1}>
        <li>
          The standard warranty on all products is one calendar year. For example: January 1st to December 31st, and
          it&apos;s called manufacturer warranty (except clearly stated on the invoice).
        </li>
        <li>
          Complete installations by Reohob have 1 year warranty (this applies to both Inverter System packages and
          Solar–Inverter System packages), and on an occasion of a different warranty based on product, the new
          warranty will be stated at the top right of the invoice.
        </li>
        <li>For installations that include other products from other suppliers or companies, our warranty is flexible.</li>
        <li>
          Uninstallation and repair of inverter or solar systems purchased from us without informing us will have the
          warranty cancelled.
        </li>
      </ol>

      <h2 id="call-out">Call up charge</h2>
      <ol className="policy-list" start={5}>
        <li>
          Call Up Charge Fee is a standard fee to be paid for every single time an engineer is requested to visit site
          one month after installation has been completed and certified satisfactory by the customer.
        </li>
        <li>
          Call Up Charge only covers site visit to troubleshoot and solve problems that do not need major repairs. If the
          inverter is damaged and needs replacement of parts and repairs, a separate fee will be charged for that purpose
          (when the 1-year warranty period expires).
        </li>
        <li>
          Whenever a warranty is invoked in the first year, transportation of products from the client&apos;s base to the
          company office or repair centre is to be covered by the client, and the call up charge is to be paid.
        </li>
        <li>Repairs and replacement are done for free during the warranty period.</li>
        <li>Only one warranty is available during the one calendar year of the warranty period.</li>
      </ol>

      <h2 id="installation">Installation procedures</h2>
      <ol className="policy-list" start={10}>
        <li>
          All installations are done within 24–48 hours after payment is confirmed by the accounting department. In a
          case of any further delay due to the number of pending installations, or customer choice to use our importing
          process, information will be communicated to the customer accordingly.
        </li>
        <li>
          After installation is completed, the batteries are to be charged for a minimum of 12 hours before use (they can
          be charged up to 24 hours).
        </li>
        <li>
          Payments made and confirmed by the accounting team are not refundable; items and products paid for are to be
          supplied and installed accordingly.
        </li>
      </ol>

      <h2 id="consultations">Consultations</h2>
      <ol className="policy-list" start={13}>
        <li>
          Online and phone consultations are free (email: <a href="mailto:info@reohob.com">info@reohob.com</a> or
          mobile: <a href="tel:+2348179435533">08179435533</a> or <a href="tel:+2348038079483">08038079483</a>).
        </li>
        <li>
          Requesting for a physical site inspection before a quotation is given will attract the call up charge, which is
          dependent on location, distance and job required.
        </li>
      </ol>

      <h2 id="value-added">Value added service</h2>
      <ol className="policy-list" start={15}>
        <li>
          A customer can request 1 check-up for their battery system, inverter system or solar panels within the warranty
          period at an extra fee depending on the capacity installed. The first check-up will be slated for the 6th or
          10th month after purchase.
        </li>
        <li>For projects above 20 kVA, the customer should sign an SLA with us for maintenance and servicing when the project is done.</li>
      </ol>

      <h2 id="support">Customer support</h2>
      <p>
        RC: 102216
        <br />
        Customer support: <a href="tel:+2348179435533">08179435533</a>
        <br />
        Email: <a href="mailto:installation@reohobenergy.com">installation@reohobenergy.com</a>
        <br />
        Or <Link href="/contact">use our contact form</Link>.
      </p>
    </LegalPage>
  );
}
