import { Icon } from "@/components/icon";
import { whatsappBookingUrl } from "@/lib/navigation";
import { site } from "@/lib/site";

export function MobileBar() {
  return (
    <nav className="mbar" aria-label="Quick actions">
      <a className="b" href="#book"><Icon name="cal" />Book</a>
      <a href={`tel:${site.phones[0].e164}`}><Icon name="phone" />Call</a>
      <a href={whatsappBookingUrl} target="_blank" rel="noopener"><Icon name="wa" />WhatsApp</a>
    </nav>
  );
}
