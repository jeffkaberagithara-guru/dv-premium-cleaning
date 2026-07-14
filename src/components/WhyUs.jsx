import { motion } from 'framer-motion';
import { Building2, Shield, Star, Clock } from 'lucide-react';

const stats = [
  {
    icon: Building2,
    value: '2018',
    label: 'Seit diesem Jahr in Wien tätig',
  },
  {
    icon: Shield,
    value: '100%',
    label: 'Zuverlässig & vollversichert',
  },
  {
    icon: Star,
    value: '4.9/5',
    label: 'Kundenzufriedenheit',
  },
  {
    icon: Clock,
    value: '24h',
    label: 'Express-Service verfügbar',
  },
];

export default function WhyUs() {
  return (
    <section id="about" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/7640435/pexels-photo-7640435.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)',
        }}
      />
      {/* Light white overlay to keep text readable */}
      <div className="absolute inset-0 bg-white/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-[#1565C0] uppercase tracking-wider">
            Warum DV Premium Clean?
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0E2A57] mt-3 mb-4">
            Vertrauen, das sauber macht.
          </h2>
          <p className="text-[#6B7280] leading-relaxed">
            Seit Jahren sind wir der zuverlässige Partner für Gebäudereinigung, Wäscheservice und Schneiderei in Wien.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/50 hover:border-[#2E9BF0]/30 hover:shadow-md hover:bg-white/90 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-[#2E9BF0]/10 flex items-center justify-center mx-auto mb-5">
                  <Icon size={26} className="text-[#1565C0]" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-[#0E2A57] mb-2">
                  {stat.value}
                </div>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}