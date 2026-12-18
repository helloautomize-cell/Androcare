import { Icon } from "@/components/icon";

export function MobileBar() {
  return (
    <nav className="mbar" aria-label="Quick actions">
      <a className="b" href="#book"><Icon name="cal" />Book</a>
      <a href="tel:+918332850090"><Icon name="phone" />Call</a>
      <a href="https://wa.me/918332850090" target="_blank" rel="noopener"><Icon name="wa" />WhatsApp</a>
    </nav>
  );
}
