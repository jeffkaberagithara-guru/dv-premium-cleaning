import { motion } from 'framer-motion';
import { ClipboardList, Truck, CheckCircle, Package } from 'lucide-react';

const stepImages = {
  '01': 'https://images.pexels.com/photos/6517227/pexels-photo-6517227.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
  '02': 'https://images.pexels.com/photos/7363099/pexels-photo-7363099.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
  '03': 'https://images.pexels.com/photos/9462665/pexels-photo-9462665.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
  '04': 'https://images.pexels.com/photos/8156757/pexels-photo-8156757.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
};

const steps = [
  {
    number: '01',
    icon: ClipboardList,
    title: 'Anfrage stellen',
    description:
      'Kontaktieren Sie uns per Telefon, WhatsApp oder Formular. Wir besprechen Ihre Anforderungen und erstellen ein unverbindliches Angebot.',
  },
  {
    number: '02',
    icon: Truck,
    title: 'Abholung oder Termin',
    description:
      'Wir holen Ihre Wäsche ab oder kommen zum vereinbarten Termin für Reinigung und Schneiderei direkt zu Ihnen.',
  },
  {
    number: '03',
    icon: CheckCircle,
    title: 'Service wird durchgeführt',
    description:
      'Unser Team arbeitet gründlich und professionell – ob Reinigung, Wäschepflege oder Maßanfertigung.',
  },
  {
    number: '04',
    icon: Package,
    title: 'Lieferung & Fertigstellung',
    description:
      'Ihre gereinigte Wäsche wird geliefert, der Raum ist bezugsfertig, oder Ihr Kleidungsstück sitzt perfekt.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-[#1565C0] uppercase tracking-wider">
            So funktioniert's
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0E2A57] mt-3 mb-4">
            Einfach. Schnell. Zuverlässig.
          </h2>
          <p className="text-[#6B7280] leading-relaxed">
            In vier Schritten zu einem sauberen Zuhause, frischer Wäsche und perfekt sitzender Kleidung.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative group"
              >
                <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-[#2E9BF0]/30 hover:shadow-md transition-all duration-300 h-full">
                  {/* Step image */}
                  <div className="h-48 relative overflow-hidden bg-gray-100">
                    <img
                      src={stepImages[step.number]}
                      alt={step.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    {/* Number badge */}
                    <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#0E2A57] text-white flex items-center justify-center text-sm font-bold shadow-lg">
                      {step.number}
                    </div>
                    {/* Gradient fade at bottom of image */}
                    <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-8 pt-4">
                    <div className="w-10 h-10 rounded-xl bg-[#0E2A57] flex items-center justify-center mb-4">
                      <Icon size={20} className="text-[#2E9BF0]" />
                    </div>

                    <h3 className="text-lg font-semibold text-[#0E2A57] mb-2">
                      {step.title}
                    </h3>

                    <p className="text-sm text-[#6B7280] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {!isLast && (
                  <div className="hidden lg:block absolute top-24 -right-4 z-10">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="text-[#2E9BF0]/40"
                    >
                      <path
                        d="M5 12h14M13 5l7 7-7 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}