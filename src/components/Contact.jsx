import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-[#1565C0] uppercase tracking-wider">
            Kontakt
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0E2A57] mt-3 mb-4">
            Lassen Sie uns sprechen.
          </h2>
          <p className="text-[#6B7280] leading-relaxed">
            Fordern Sie ein unverbindliches Angebot an oder schreiben Sie uns direkt auf WhatsApp.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10 lg:gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-lg font-semibold text-[#0E2A57] mb-6">Kontaktieren Sie uns</h3>

              <div className="space-y-5">
                <a
                  href="tel:+4368110785349"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#2E9BF0]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#2E9BF0]/20 transition-colors duration-300">
                    <Phone size={20} className="text-[#1565C0]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Telefon</p>
                    <p className="text-sm font-semibold text-[#0E2A57] group-hover:text-[#1565C0] transition-colors duration-300">
                      +43 681 10785349
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:dukiboss97@gmail.com"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#2E9BF0]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#2E9BF0]/20 transition-colors duration-300">
                    <Mail size={20} className="text-[#1565C0]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">E-Mail</p>
                    <p className="text-sm font-semibold text-[#0E2A57] group-hover:text-[#1565C0] transition-colors duration-300">
                      dukiboss97@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#2E9BF0]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-[#1565C0]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Adressen</p>
                    <p className="text-sm font-semibold text-[#0E2A57]">
                      Dragonerweg 23-2, 1220 Wien
                    </p>
                    <p className="text-sm text-[#6B7280] mt-1">
                      Paletzgasse 32/21-22, 1160 Wien
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#2E9BF0]/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="text-[#1565C0]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Erreichbarkeit</p>
                    <p className="text-sm font-semibold text-[#0E2A57]">
                      Mo–Fr: 08:00–18:00
                    </p>
                    <p className="text-sm text-[#6B7280]">Sa: nach Vereinbarung</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/4368110785349"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-semibold transition-colors duration-300 shadow-lg shadow-[#25D366]/25"
            >
              <MessageCircle size={22} />
              WhatsApp Chat starten
            </a>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-[#F5F7FA] rounded-2xl p-6 sm:p-10">
              <h3 className="text-lg font-semibold text-[#0E2A57] mb-6">
                Unverbindliches Angebot anfordern
              </h3>

              <form
                action="mailto:dukiboss97@gmail.com"
                method="POST"
                encType="text/plain"
                className="space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#0E2A57] mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[#0E2A57] placeholder:text-[#6B7280] text-sm focus:outline-none focus:border-[#2E9BF0] focus:ring-2 focus:ring-[#2E9BF0]/20 transition-all duration-200"
                      placeholder="Ihr vollständiger Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#0E2A57] mb-1.5">
                      E-Mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[#0E2A57] placeholder:text-[#6B7280] text-sm focus:outline-none focus:border-[#2E9BF0] focus:ring-2 focus:ring-[#2E9BF0]/20 transition-all duration-200"
                      placeholder="ihre@email.at"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#0E2A57] mb-1.5">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[#0E2A57] placeholder:text-[#6B7280] text-sm focus:outline-none focus:border-[#2E9BF0] focus:ring-2 focus:ring-[#2E9BF0]/20 transition-all duration-200"
                      placeholder="+43 681 ..."
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-[#0E2A57] mb-1.5">
                      Gewünschter Service
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[#0E2A57] text-sm focus:outline-none focus:border-[#2E9BF0] focus:ring-2 focus:ring-[#2E9BF0]/20 transition-all duration-200"
                    >
                      <option value="">Bitte wählen</option>
                      <option value="Gebäudereinigung">Gebäudereinigung</option>
                      <option value="Wäscheservice">Wäscheservice</option>
                      <option value="Schneiderei">Schneiderei</option>
                      <option value="Mehrere Services">Mehrere Services</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#0E2A57] mb-1.5">
                    Nachricht *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[#0E2A57] placeholder:text-[#6B7280] text-sm focus:outline-none focus:border-[#2E9BF0] focus:ring-2 focus:ring-[#2E9BF0]/20 transition-all duration-200 resize-none"
                    placeholder="Beschreiben Sie kurz, was Sie benötigen..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#1565C0] hover:bg-[#1253A0] text-white font-semibold rounded-xl transition-colors duration-300 shadow-lg shadow-[#1565C0]/25"
                >
                  <Mail size={20} />
                  Angebot anfordern
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}