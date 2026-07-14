import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Über uns', href: '#about' },
  { name: 'Dienstleistungen', href: '#services' },
  { name: 'Impressum', href: '#impressum' },
  { name: 'Kontakt', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#home" className="flex items-center gap-3 flex-shrink-0">
            <img
              src="/logo.png"
              alt="DV Premium Clean"
              className="h-8 sm:h-10 w-auto"
            />
            <span className="text-base sm:text-lg font-bold text-[#0E2A57] leading-tight">
              DV Premium Clean
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-[#6B7280] hover:text-[#0E2A57] transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+4368110785349"
              className="flex items-center gap-1.5 text-sm font-medium text-[#0E2A57] hover:text-[#1565C0] transition-colors duration-200"
            >
              <Phone size={16} />
              <span>+43 681 10785349</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white rounded-lg bg-[#1565C0] hover:bg-[#1253A0] transition-colors duration-200"
            >
              Jetzt Angebot anfordern
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-[#0E2A57] hover:text-[#1565C0] transition-colors"
            aria-label="Menü öffnen"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-4">
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-2 py-1.5 text-base font-medium text-[#6B7280] hover:text-[#0E2A57] transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3">
              <a
                href="tel:+4368110785349"
                className="flex items-center gap-1.5 text-sm font-medium text-[#0E2A57]"
              >
                <Phone size={16} />
                <span>+43 681 10785349</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white rounded-lg bg-[#1565C0] hover:bg-[#1253A0] transition-colors duration-200"
              >
                Jetzt Angebot anfordern
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}