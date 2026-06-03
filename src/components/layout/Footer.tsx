import Link from "next/link";
import { Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";

const footerLinks = {
  properties: [
    { label: "For Sale", href: "/properties?status=sale" },
    { label: "For Rent", href: "/properties?status=rent" },
    { label: "Featured", href: "/properties?featured=true" },
    { label: "Grid Layout", href: "/properties" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Agents", href: "/agents" },
    { label: "News & Updates", href: "/news" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="container-rh section-padding !pb-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="mb-5 inline-block text-2xl font-bold">
              Real<span className="text-primary">Homes</span>
            </Link>
            <p className="mb-6 text-sm leading-relaxed text-white/70">
              RealHomes is a handcrafted real estate theme for property websites. Find your dream home with our expert agents across Miami and South Florida.
            </p>
            <div className="flex gap-3">
              {[Globe, Share2, Mail, Phone].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/80 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-base font-semibold text-white">Properties</h4>
            <ul className="space-y-3">
              {footerLinks.properties.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-base font-semibold text-white">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-base font-semibold text-white">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-white/70">
                <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
                33134 Merrick Way, Miami, Florida
              </li>
              <li className="flex gap-3 text-sm text-white/70">
                <Phone size={18} className="shrink-0 text-primary" />
                +1 (305) 555-0100
              </li>
              <li className="flex gap-3 text-sm text-white/70">
                <Mail size={18} className="shrink-0 text-primary" />
                info@realhomes.io
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-rh flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} RealHomes. All rights reserved.
          </p>
          <p className="text-sm text-white/60">
            Designed with RealHomes Modern Demo inspiration
          </p>
        </div>
      </div>
    </footer>
  );
}
