import { Phone, Mail, MapPin } from 'lucide-react';

const footerLinks = {
  services: {
    title: 'Dienstleistungen',
    links: [
      { name: 'Gebäudereinigung', href: '#services' },
      { name: 'Wäscheservice', href: '#services' },
      { name: 'Schneiderei', href: '#services' },
      { name: 'Express-Service', href: '#services' },
    ],
  },
  company: {
    title: 'Unternehmen',
    links: [
      { name: 'Über uns', href: '#about' },
      { name: 'Einblicke', href: '#gallery' },
      { name: 'Kundenstimmen', href: '#testimonials' },
      { name: 'Kontakt', href: '#contact' },
    ],
  },
  legal: {
    title: 'Rechtliches',
    links: [
      { name: 'Impressum', href: '#impressum' },
      { name: 'Datenschutz', href: '#datenschutz' },
      { name: 'AGB', href: '#agb' },
    ],
  },
};

export default function Footer() {
  return (
    <footer className="bg-[#0A1F40] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Company info */}
          <div className="sm:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="DV Premium Clean"
                className="h-8 w-auto"
              />
              <span className="text-xl font-bold">DV Premium Clean</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Ihr Rundum-Service für Sauberkeit, Wäsche und Schneiderei in Wien. 
              Professionell, gründlich, zuverlässig – seit 2018.
            </p>

            <div className="space-y-3">
              <a
                href="tel:+4368110785349"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-[#2E9BF0] transition-colors duration-200"
              >
                <Phone size={16} />
                <span>+43 681 10785349</span>
              </a>
              <a
                href="mailto:dukiboss97@gmail.com"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-[#2E9BF0] transition-colors duration-200"
              >
                <Mail size={16} />
                <span>dukiboss97@gmail.com</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-white/60">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>
                  Dragonerweg 23-2, 1220 Wien
                  <br />
                  Paletzgasse 32/21-22, 1160 Wien
                </span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-white/60 hover:text-[#2E9BF0] transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <p>© {new Date().getFullYear()} DV Premium Clean. Alle Rechte vorbehalten.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
              <span>Inhaber: Dusan Jovanovic</span>
              <span className="hidden sm:inline">·</span>
              <span>FirmenABC-Nr: 7511316</span>
              <span className="hidden sm:inline">·</span>
              <span>Gegründet: 20. März 2018</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}