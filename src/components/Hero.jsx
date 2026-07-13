import { Phone, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 lg:pt-20 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0E2A57 0%, #1565C0 50%, #2E9BF0 100%)',
      }}
    >
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-[#2E9BF0] animate-pulse" />
            <span>Wien · Donaustadt & 16. Bezirk</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Professionell.
            <br />
            Gründlich.
            <br />
            <span className="text-[#2E9BF0]">Sauberkeit.</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/80 max-w-xl mb-10 leading-relaxed">
            Ihr Rundum-Service für Sauberkeit, Wäsche und Schneiderei in Wien.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-[#0E2A57] bg-white hover:bg-[#2E9BF0] hover:text-white rounded-lg transition-all duration-300 shadow-lg shadow-black/20"
            >
              <Phone size={20} />
              Gratis Erstberatung & Angebot
            </a>
            <a
              href="https://wa.me/4368110785349"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white border-2 border-white/40 hover:border-[#2E9BF0] hover:bg-[#2E9BF0]/10 rounded-lg transition-all duration-300"
            >
              <MessageCircle size={20} />
              WhatsApp Chat starten
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-white/20">
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <span className="w-8 h-8 rounded-full bg-[#2E9BF0]/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-[#2E9BF0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span>Seit 2018 in Wien</span>
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <span className="w-8 h-8 rounded-full bg-[#2E9BF0]/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-[#2E9BF0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </span>
              <span>Vollversichert & zuverlässig</span>
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <span className="w-8 h-8 rounded-full bg-[#2E9BF0]/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-[#2E9BF0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </span>
              <span>4.9/5 ★ Kundenbewertung</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F5F7FA] to-transparent" />
    </section>
  );
}