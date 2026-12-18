import { site } from "@/lib/site";

const careLinks = [
  { href: "/male-infertility/", label: "Male infertility" },
  { href: "/microsurgery/", label: "Varicocele" },
  { href: "/sexual-health/", label: "Sexual health" },
  { href: "/day-care-surgery/", label: "Circumcision" },
  { href: "/mens-health/", label: "Men's health" },
] as const;

const patientLinks = [
  { href: "/#doctor", label: "Dr. G. Rahul Reddy" },
  { href: "/dr-rahul-reddy/#recognition", label: "Recognition" },
  { href: "/clinic-and-visit/", label: "Your visit" },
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
        <p className="fq2">&ldquo;The first conversation is the hardest part, and it is a short one.&rdquo;</p>
        <div className="fcols">
          <div>
            <div className="flogo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/androcare-logo-white.svg" alt="Androcare" width={172} height={40} />
            </div>
            <p>Androcare Institute of Andrology and Men&apos;s Health</p>
            <p>67-A, Journalist Colony-A, Road No. 70, Jubilee Hills, Hyderabad 500033</p>
            <p>{site.phones[0].display}</p>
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
          <span>&copy; 2026 Androcare. Information on this site is for education and does not replace a consultation.</span>
          <span>Powered by <a href={site.agency.url} target="_blank" rel="noopener">&nbsp;{site.agency.name}</a></span>
        </div>
      </div>
    </footer>
  );
}
