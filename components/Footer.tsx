// components/Footer.tsx
import { navLinks, site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/60">
      <div className="container-x py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <p className="font-serif text-xl text-white">{site.agentName}</p>
            <p className="mt-2 text-sm">{site.brokerage}</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              {site.tagline}
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={site.phoneHref}
                  className="transition-colors hover:text-gold"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-gold"
                >
                  {site.email}
                </a>
              </li>
              <li className="leading-relaxed">{site.office}</li>
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.brokerage}. All rights reserved.
          </p>
          <p className="text-white/35">
            {site.license} · Eras Maurel Franquo P. Mancera
          </p>
        </div>
      </div>
    </footer>
  );
}