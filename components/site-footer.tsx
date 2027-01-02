import { site } from "@/lib/site";

const careLinks = [
  { href: "/male-infertility/", label: "Male infertility" },
  { href: "/varicocele-treatment/", label: "Varicocele" },
  { href: "/sexual-health/", label: "Sexual health" },
  { href: "/day-care-surgery/", label: "Circumcision and day-care surgery" },
  { href: "/mens-health/", label: "Men's health" },
] as const;

const patientLinks = [
  { href: "/dr-rahul-reddy/", label: "Dr. G. Rahul Reddy" },
  { href: "/dr-rahul-reddy/#recognition", label: "Recognition" },
  { href: "/clinic-and-visit/", label: "Your visit" },
  { href: "/faq/", label: "Common questions" },
  { href: "https://wa.me/918332850090?text=Hello%20Androcare%2C%20I%20would%20like%20to%20book%20a%20consultation.", label: "Book on WhatsApp" },
] as const;

const policyLinks = [
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms of Use" },
  { href: "/terms/#disclaimer", label: "Medical Disclaimer" },
  { href: "/editorial-policy/", label: "Editorial Policy" },
  { href: "/patient-rights/", label: "Patient Rights" },
  { href: "/terms/#appointments", label: "Appointments and Refunds" },
  { href: "/accessibility/", label: "Accessibility" },
  { href: "/cookie-settings/", label: "Cookie settings" },
] as const;

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <p className="fq2">&quot;The first conversation is the hardest part, and it is a short one.&quot;</p>
        <div className="fcols">
          <div>
            <div className="flogo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/androcare-logo-white.svg" alt="Androcare" width={172} height={40} loading="lazy" />
            </div>
            <p>{site.tradeName}</p>
            <p>{site.addressDisplay}</p>
            <p><a href={`tel:${site.phones[0].e164}`}>{site.phones[0].display}</a></p>
            <p>{site.hoursDisplay}</p>
            <p>{site.person[0].name}, {site.person[0].title}, {site.person[0].registration}</p>
          </div>
          <div>
            <p className="fh">Care</p>
            <ul>
              {careLinks.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="fh">Patients</p>
            <ul>
              {patientLinks.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="fh">Policies</p>
            <ul>
              {policyLinks.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="fbot">
          <span>&copy; {new Date().getFullYear()} Androcare. Information on this site is for education and does not replace a consultation.</span>
          <span>Powered by <a href={site.agency.url} target="_blank" rel="noopener">{site.agency.name}</a></span>
        </div>
      </div>
    </footer>
  );
}
