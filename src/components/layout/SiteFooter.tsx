import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FOOTER_POLICY_LINKS,
  FOOTER_SOLUTIONS_LINKS,
} from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";

const FOOTER_QUICK_LINKS = [
  { label: "About Us", href: "/about-us" },
  { label: "Our Approach", href: "/our-approach" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact-us" },
];

const FOOTER_INDUSTRY_LINKS = [
  { label: "Manufacturing", href: "/industries/manufacturing-industrial" },
  { label: "Hospitality", href: "/industries/hospitality" },
  { label: "BFSI", href: "/industries/bfsi" },
  { label: "Logistics", href: "/industries/logistics-supply-chain" },
  { label: "Healthcare", href: "/industries/healthcare" },
  { label: "Construction", href: "/industries/construction-infrastructure" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#132C42] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Quick Links */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#D5B982]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Solutions */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#D5B982]">
              Our Solutions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {FOOTER_SOLUTIONS_LINKS.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#D5B982]">
              Industries
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {FOOTER_INDUSTRY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#D5B982]">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B982]" />
                <a
                  href={`tel:${SITE_CONFIG.contactPlaceholders.phone}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.contactPlaceholders.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B982]" />
                <a
                  href={`mailto:${SITE_CONFIG.contactPlaceholders.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.contactPlaceholders.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B982]" />
                <span className="whitespace-pre-line">
                  {SITE_CONFIG.contactPlaceholders.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>© 2026 {SITE_CONFIG.companyName}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_POLICY_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
