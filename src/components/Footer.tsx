import { Link } from "react-router-dom";
import {
  NAV,
  PHONE,
  PHONE_TEL,
  PHONE_OPERATIONS,
  PHONE_OPERATIONS_TEL,
  PHONE_SHLOK,
  PHONE_SHLOK_TEL,
  EMAIL,
  ADDRESS,
  INSTAGRAM,
  FACEBOOK,
  THREADS,
  LINKEDIN,
  TELEGRAM,
  WHATSAPP,
} from "@/lib/constants";
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin, Send } from "lucide-react";
import { Analytics } from "@/lib/analytics";

const SEO_LINKS = [
  { label: "Event Manpower Jaipur", path: "/event-manpower-jaipur" },
  { label: "Manpower Agency Jaipur", path: "/manpower-agency-jaipur" },
  { label: "Hospitality Team Jaipur", path: "/hospitality-team-jaipur" },
  { label: "Wedding Staff Jaipur", path: "/wedding-staff-jaipur" },
  { label: "Corporate Event Staffing", path: "/corporate-event-staffing-jaipur" },
  { label: "Event Staff Pricing Jaipur", path: "/event-staff-pricing-jaipur" },
  { label: "Event Manpower Rajasthan", path: "/event-manpower-rajasthan" },
  { label: "Exhibition Staff Jaipur", path: "/exhibition-staff-jaipur" },
  { label: "Event Manpower India", path: "/event-manpower-india" },
  { label: "Event Portfolio", path: "/portfolio" },
  { label: "Case Studies", path: "/case-studies" },
];

const VOLUNTEER_LINKS = [
  { label: "Join Our Team (Register)", path: "/join-our-team" },
  { label: "Volunteer with Evenza", path: "/volunteers" },
  { label: "Volunteering in Jaipur", path: "/volunteering-jaipur" },
  { label: "Volunteering in Rajasthan", path: "/volunteering-rajasthan" },
  { label: "Volunteering in Delhi", path: "/volunteering-delhi" },
  { label: "Volunteering in Mumbai", path: "/volunteering-mumbai" },
  { label: "Volunteering in Bengaluru", path: "/volunteering-bengaluru" },
  { label: "Volunteering in Hyderabad", path: "/volunteering-hyderabad" },
  { label: "Event Jobs for Students", path: "/event-jobs-students" },
  { label: "Part-Time Event Work", path: "/part-time-event-work" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-12 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10 items-start">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link to="/" className="inline-flex items-baseline gap-2 group py-1">
            <span className="font-display text-2xl text-primary tracking-wide group-hover:opacity-80 transition-opacity">
              Evenza
            </span>
          </Link>
          <div className="text-muted-foreground text-sm mt-1">
            Hospitality Services
          </div>
          <p className="text-muted-foreground text-sm mt-4 leading-relaxed max-w-xs">
            A brand of Shree Ji Company Pvt. Ltd. — Jaipur&apos;s trusted event manpower and hospitality staffing partner.
          </p>

          {/* Social Icons (>= 48x48px accessible tap targets) */}
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Evenza on Instagram"
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground/80 hover:text-gold hover:border-gold transition-colors duration-200"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={FACEBOOK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Evenza on Facebook"
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground/80 hover:text-gold hover:border-gold transition-colors duration-200"
            >
              <Facebook className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Evenza on LinkedIn"
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground/80 hover:text-gold hover:border-gold transition-colors duration-200"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={THREADS}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Evenza on Threads"
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground/80 hover:text-gold hover:border-gold transition-colors duration-200 font-bold text-sm"
            >
              T
            </a>
            <a
              href={TELEGRAM}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Evenza on Telegram"
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground/80 hover:text-gold hover:border-gold transition-colors duration-200"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-gold mb-4">
            Quick Links
          </div>
          <ul className="space-y-1 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  to={n.href}
                  className="text-muted-foreground hover:text-gold transition-colors duration-200 py-2.5 inline-flex items-center min-h-[44px]"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SEO Service Pages */}
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-gold mb-4">
            Our Services
          </div>
          <ul className="space-y-1 text-sm">
            {SEO_LINKS.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-muted-foreground hover:text-gold transition-colors duration-200 py-2.5 inline-flex items-center min-h-[44px]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Volunteer Links */}
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-gold mb-4">
            Volunteer With Us
          </div>
          <ul className="space-y-1 text-sm">
            {VOLUNTEER_LINKS.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-muted-foreground hover:text-gold transition-colors duration-200 py-2.5 inline-flex items-center min-h-[44px]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-gold mb-4">
            Reach Us
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a
                href={`tel:${PHONE_TEL}`}
                onClick={() => Analytics.clickCall("footer_desk", PHONE)}
                className="flex items-center gap-2 hover:text-gold transition-colors duration-200 py-2 min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span>{PHONE} (Desk)</span>
              </a>
            </li>
            <li>
              <a
                href={`tel:${PHONE_OPERATIONS_TEL}`}
                onClick={() => Analytics.clickCall("footer_operations", PHONE_OPERATIONS)}
                className="flex items-center gap-2 hover:text-gold transition-colors duration-200 py-2 min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span>{PHONE_OPERATIONS} (Ops)</span>
              </a>
            </li>
            <li>
              <a
                href={`tel:${PHONE_SHLOK_TEL}`}
                onClick={() => Analytics.clickCall("footer_shlok", PHONE_SHLOK)}
                className="flex items-center gap-2 hover:text-gold transition-colors duration-200 py-2 min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span>{PHONE_SHLOK}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${EMAIL}`}
                onClick={() => Analytics.clickEmail("footer")}
                className="flex items-center gap-2 hover:text-gold transition-colors duration-200 py-2 min-h-[44px]"
              >
                <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span>{EMAIL}</span>
              </a>
            </li>
            <li className="flex items-start gap-2 py-2">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
              <span>{ADDRESS}</span>
            </li>
            <li>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => Analytics.clickWhatsApp("footer")}
                className="flex items-center gap-2 hover:text-gold transition-colors duration-200 py-2 min-h-[44px]"
              >
                <svg className="w-4 h-4 text-gold shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span>WhatsApp · @evenzaevent</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="gold-divider my-8 max-w-7xl mx-auto" />

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-muted-foreground text-xs">
        <span>© {new Date().getFullYear()} Shree Ji Company Pvt. Ltd. All rights reserved.</span>
        <div className="flex flex-wrap items-center gap-2">
          <Link to="/about" className="hover:text-gold transition-colors duration-200 px-2 py-2.5">About Us</Link>
          <Link to="/contact" className="hover:text-gold transition-colors duration-200 px-2 py-2.5">Contact</Link>
          <Link to="/blog" className="hover:text-gold transition-colors duration-200 px-2 py-2.5">Blog</Link>
          <Link to="/join-our-team" className="hover:text-gold transition-colors duration-200 px-2 py-2.5">Join Crew</Link>
          <Link to="/faq" className="hover:text-gold transition-colors duration-200 px-2 py-2.5">FAQ</Link>
          <Link to="/privacy-policy" className="hover:text-gold transition-colors duration-200 px-2 py-2.5">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-gold transition-colors duration-200 px-2 py-2.5">Terms of Service</Link>
        </div>
        <span>Jaipur · Rajasthan · India</span>
      </div>
    </footer>
  );
}
