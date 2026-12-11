import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import type { ResolvedSiteSettings } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { ContactLink, TrackedWhatsAppLink } from "./contact-link";
import { phoneHref } from "./contact-utils";
import type { HeaderService } from "./site-header";

export function SiteFooterReference({
  settings,
  services,
}: {
  settings: ResolvedSiteSettings;
  services: HeaderService[];
}) {
  return (
    <footer className="section-light border-t">
      <div className="mx-auto max-w-wide px-4 py-6 sm:px-6 md:hidden">
        <details className="border-b border-line py-1">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between font-heading text-sm font-bold uppercase tracking-wide text-ink">Browse <span aria-hidden="true">+</span></summary>
          <ul className="grid gap-1 pb-3 text-sm text-ink-muted">
            {([["About", "/about"], ["Projects", "/projects"], ["Track Record", "/track-record"], ["Gallery", "/gallery"], ["Testimonials", "/testimonials"]] as const).map(([label, href]) => <li key={href}><Link href={href} className="flex min-h-10 items-center">{label}</Link></li>)}
          </ul>
        </details>
        <details className="border-b border-line py-1">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between font-heading text-sm font-bold uppercase tracking-wide text-ink">Services <span aria-hidden="true">+</span></summary>
          <ul className="grid gap-1 pb-3 text-sm text-ink-muted">
            {services.slice(0, 6).map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`} className="flex min-h-10 items-center">{service.title}</Link></li>)}
          </ul>
        </details>
        <details className="border-b border-line py-1">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between font-heading text-sm font-bold uppercase tracking-wide text-ink">Contact <span aria-hidden="true">+</span></summary>
          <div className="space-y-4 pb-4 pt-1 text-sm leading-6 text-ink-muted">
            <p className="flex gap-3"><MapPin className="mt-1 shrink-0 text-accent-ink" size={17} aria-hidden="true" /><span>{settings.address}</span></p>
            <ul className="space-y-2">{settings.phones.map((phone) => <li key={phone}><ContactLink href={phoneHref(phone)} eventType="CALL" context="footer-phone-mobile" className="inline-flex min-h-10 items-center gap-3"><Phone className="shrink-0 text-accent-ink" size={17} aria-hidden="true" />{phone}</ContactLink></li>)}{settings.email ? <li><a href={`mailto:${settings.email}`} className="inline-flex min-h-10 items-center gap-3 break-all"><Mail className="shrink-0 text-accent-ink" size={17} aria-hidden="true" />{settings.email}</a></li> : null}</ul>
          </div>
        </details>
        <details className="border-b border-line py-1">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between font-heading text-sm font-bold uppercase tracking-wide text-ink">Credentials &amp; addresses <span aria-hidden="true">+</span></summary>
          <div className="space-y-4 pb-4 pt-1 text-sm leading-6 text-ink-muted">
            <p className="font-semibold text-ink">{settings.businessName}</p>
            <p><span className="font-semibold text-ink">Registered address</span><br />B/303, Ganraj Hts., B Bldg. CHSL., Opp. Aadrsh Nagar, Kolbad, Thane (W), Maharashtra, India - 400601</p>
            <p><span className="font-semibold text-ink">Office address</span><br />402, Shree Shankar Villa CHSL, Opposite Mahajan Wadi Hall, Kharkar Ali, Thane (W) - 400601</p>
            <div className="flex gap-2">{settings.socials.map((social) => <a key={social.url} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="inline-flex size-11 items-center justify-center rounded-full border border-line"><ExternalLink size={17} aria-hidden="true" /></a>)}</div>
          </div>
        </details>
      </div>
      <div className="mx-auto hidden max-w-wide gap-12 px-4 py-16 sm:px-6 md:grid md:grid-cols-2 lg:grid-cols-4 lg:px-8 lg:py-24">
        <section aria-labelledby="footer-about-heading" className="text-left">
          <h2
            id="footer-about-heading"
            className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-accent-ink"
          >
            {settings.businessName}
          </h2>
          <div className="mt-5 space-y-4 text-xs text-ink-muted">
            <div>
              <p className="font-bold text-ink text-xs uppercase tracking-wider">
                Registered Address
              </p>
              <p className="mt-1.5 leading-relaxed">
                B/303, Ganraj Hts., B Bldg. CHSL.,<br />
                Opp. Aadrsh Nagar, Kolbad, Thane (W),<br />
                Maharashtra, India - 400601
              </p>
            </div>
            <div>
              <p className="font-bold text-ink text-xs uppercase tracking-wider">
                Office Address
              </p>
              <p className="mt-1.5 leading-relaxed">
                402, Shree Shankar Villa CHSL,<br />
                Opposite Mahajan Wadi Hall, Kharkar Ali,<br />
                Thane (W) - 400601
              </p>
            </div>
          </div>
        </section>
        <nav aria-labelledby="footer-browse-heading">
          <h2
            id="footer-browse-heading"
            className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-accent-ink"
          >
            Browse
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-ink-muted">
            <li>
              <Link href="/about" className="hover:text-ink">
                About
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-ink">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/track-record" className="hover:text-ink">
                Track Record
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-ink">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/testimonials" className="hover:text-ink">
                Testimonials 
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-labelledby="footer-services-heading">
          <h2
            id="footer-services-heading"
            className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-accent-ink"
          >
            Services
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-ink-muted">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="hover:text-ink"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <section aria-labelledby="footer-contact-heading">
          <h2
            id="footer-contact-heading"
            className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-accent-ink"
          >
            Contact
          </h2>
          <ul className="mt-5 space-y-4 text-sm text-ink-muted">
            <li className="flex gap-3">
              <MapPin
                className="mt-1 shrink-0 text-accent-ink"
                size={17}
                aria-hidden="true"
              />
              <span>{settings.address}</span>
            </li>
            {settings.phones.map((phone) => (
              <li key={phone}>
                <ContactLink
                  href={phoneHref(phone)}
                  eventType="CALL"
                  context="footer-phone"
                  className="inline-flex items-center gap-3 hover:text-ink"
                >
                  <Phone
                    className="shrink-0 text-accent-ink"
                    size={17}
                    aria-hidden="true"
                  />
                  {phone}
                </ContactLink>
              </li>
            ))}
            {settings.email ? (
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-3 break-all hover:text-ink"
                >
                  <Mail
                    className="shrink-0 text-accent-ink"
                    size={17}
                    aria-hidden="true"
                  />
                  {settings.email}
                </a>
              </li>
            ) : null}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {settings.socials.map((social) => (
              <a
                key={social.url}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink-muted hover:border-accent hover:text-ink"
              >
                <ExternalLink size={17} aria-hidden="true" />
              </a>
            ))}
            <TrackedWhatsAppLink
              settings={settings}
              whatsappContext={{ pageTitle: "Footer contact" }}
              context="footer-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex size-10 items-center justify-center rounded-full bg-whatsapp text-white hover:-translate-y-0.5"
            >
              <WhatsAppIcon size={17} />
            </TrackedWhatsAppLink>
          </div>
        </section>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-wide flex-col gap-3 px-4 py-5 text-xs text-ink-muted sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            © {new Date().getFullYear()} {settings.businessName}. All rights
            reserved.
          </p>
          <p>{settings.address}</p>
        </div>
      </div>
    </footer>
  );
}
