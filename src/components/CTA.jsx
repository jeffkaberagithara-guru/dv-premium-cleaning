import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#0E2A57] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 sm:mb-6"
        >
          Bereit für ein sauberes Erlebnis?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed"
        >
          Ob Gebäudereinigung, Wäscheservice oder Schneiderei – wir sind für Sie da. 
          Kontaktieren Sie uns noch heute für ein unverbindliches Angebot.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-[#0E2A57] bg-white hover:bg-[#2E9BF0] hover:text-white rounded-lg transition-all duration-300 shadow-lg shadow-black/20"
          >
            <Phone size={18} className="sm:w-5 sm:h-5" />
            Gratis Erstberatung & Angebot
          </a>
          <a
            href="https://wa.me/4368110785349"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white border-2 border-white/40 hover:border-[#2E9BF0] hover:bg-[#2E9BF0]/10 rounded-lg transition-all duration-300"
          >
            <MessageCircle size={18} className="sm:w-5 sm:h-5" />
            WhatsApp Chat starten
          </a>
        </motion.div>
      </div>
    </section>
  );
}