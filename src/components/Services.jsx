import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Sparkles,
  Briefcase,
  Sun,
  Brush,
  Shirt,
  Droplets,
  Timer,
  Scissors,
  Ruler,
  HeartHandshake,
  UserCheck,
} from 'lucide-react';

const categoryImages = {
  cleaning:
    'url(https://images.pexels.com/photos/6197108/pexels-photo-6197108.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)',
  laundry:
    'url(https://images.pexels.com/photos/8774650/pexels-photo-8774650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)',
  tailoring:
    'url(https://images.pexels.com/photos/18181977/pexels-photo-18181977.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)',
};

const cleaningServices = [
  {
    icon: Building2,
    title: 'Allgemeine Gebäudereinigung',
    description: 'Ganzheitliche Betreuung und Pflege Ihrer Immobilien.',
    featured: true,
  },
  {
    icon: Briefcase,
    title: 'Unterhaltsreinigung',
    description: 'Regelmäßige, verlässliche Reinigung von Büro- und Geschäftsräumen.',
    badge: 'Empfohlen für Gewerbe',
  },
  {
    icon: Sparkles,
    title: 'Büroreinigung',
    description: 'Für ein gesundes und produktives Arbeitsklima in Ihren Büros.',
  },
  {
    icon: Sun,
    title: 'Fenster- & Fassadenreinigung',
    description: 'Streifenfreier Glanz und professioneller Eindruck von außen.',
  },
  {
    icon: Brush,
    title: 'Sonderreinigung',
    description: 'Tiefenreinigung nach Renovierungen, Umzügen oder für hartnäckige Verschmutzungen.',
  },
];

const laundryServices = [
  {
    icon: Shirt,
    title: 'Wäsche waschen & falten',
    description: 'Alltagswäsche für Privathaushalte und Geschäftskunden, abgeholt und geliefert.',
    featured: true,
  },
  {
    icon: Droplets,
    title: 'Chemische Reinigung',
    description: 'Schonende Reinigung für empfindliche Stoffe, Anzüge und Kleider.',
  },
  {
    icon: Shirt,
    title: 'Bügelservice',
    description: 'Professionell gebügelte Wäsche, versandfertig.',
  },
  {
    icon: Timer,
    title: 'Express-Reinigung',
    description: 'Reinigung innerhalb von 24 Stunden für dringende Fälle.',
  },
];

const tailoringServices = [
  {
    icon: Ruler,
    title: 'Maßschneiderei',
    description: 'Individuell angefertigte Kleidungsstücke nach Maß.',
    featured: true,
  },
  {
    icon: Scissors,
    title: 'Änderungsschneiderei',
    description: 'Kürzen, Enger machen, Anpassen – für perfekte Passform.',
  },
  {
    icon: HeartHandshake,
    title: 'Kleiderreparatur',
    description: 'Reißverschluss-, Naht- und Stoffreparaturen.',
  },
  {
    icon: UserCheck,
    title: 'Anzug- & Kleideranpassung',
    description: 'Professionelle Anpassung für besondere Anlässe.',
  },
];

const tabs = [
  { id: 'cleaning', label: 'Gebäudereinigung', icon: Sparkles },
  { id: 'laundry', label: 'Wäscheservice', icon: Shirt },
  { id: 'tailoring', label: 'Schneiderei', icon: Scissors },
];

function ServiceCard({ icon: Icon, title, description, badge, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="relative group rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg bg-white text-[#0E2A57] border border-gray-100 hover:border-[#2E9BF0]/30"
    >
      <div className="p-6 sm:p-8">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-[#2E9BF0]/10 text-[#1565C0] group-hover:bg-[#2E9BF0]/20 transition-colors duration-300">
          <Icon size={24} />
        </div>

        {badge && (
          <span className="absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-medium bg-[#2E9BF0]/20 text-[#2E9BF0]">
            {badge}
          </span>
        )}

        <h3 className="text-lg font-semibold mb-2 text-[#0E2A57]">
          {title}
        </h3>

        <p className="text-sm leading-relaxed text-[#6B7280]">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

function FeaturedServiceCard({ icon: Icon, title, description, badge, index, category }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="relative group rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-[#0E2A57]/30 sm:col-span-2 sm:row-span-2"
    >
      {/* Background image with hover zoom */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: categoryImages[category] }}
      />

      {/* Gradient overlay: transparent at top, navy at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0E2A57] via-[#0E2A57]/60 to-transparent" />

      {/* Content pinned to bottom */}
      <div className="relative z-10 flex flex-col justify-end h-full min-h-[320px] p-6 sm:p-8">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-white/20 backdrop-blur-sm text-white">
          <Icon size={24} />
        </div>

        {badge && (
          <span className="absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-medium bg-white/20 backdrop-blur-sm text-white">
            {badge}
          </span>
        )}

        <h3 className="text-xl sm:text-2xl font-bold mb-3 text-white">
          {title}
        </h3>

        <p className="text-sm sm:text-base leading-relaxed text-white/90 max-w-md">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const [activeTab, setActiveTab] = useState('cleaning');

  const servicesMap = {
    cleaning: cleaningServices,
    laundry: laundryServices,
    tailoring: tailoringServices,
  };

  const accentColors = {
    cleaning: 'bg-[#2E9BF0]',
    laundry: 'bg-[#1565C0]',
    tailoring: 'bg-[#0E2A57]',
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-sm font-semibold text-[#1565C0] uppercase tracking-wider">
            Unsere Dienstleistungen
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0E2A57] mt-3 mb-4">
            Drei Services. Ein Ansprechpartner.
          </h2>
          <p className="text-[#6B7280] leading-relaxed">
            Von der Gebäudereinigung über Wäschepflege bis zur Maßschneiderei – 
            wir bieten alles aus einer Hand, in Wien und Umgebung.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12"
        >
          {tabs.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-[#0E2A57] text-white shadow-lg shadow-[#0E2A57]/20'
                    : 'bg-white text-[#0E2A57] hover:bg-gray-50 border border-gray-100'
                }`}
              >
                <TabIcon size={18} />
                {tab.label}
              </button>
            );
          })}
        </motion.div>

        <div className="flex justify-center mb-10">
          <div className="flex gap-2 bg-white rounded-full p-1.5 shadow-sm">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  activeTab === tab.id
                    ? `${accentColors[tab.id]} w-16`
                    : 'bg-gray-200 w-6'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <AnimatePresence mode="wait">
            {servicesMap[activeTab].map((service, index) => {
              if (service.featured) {
                return (
                  <FeaturedServiceCard
                    key={`${activeTab}-${index}`}
                    {...service}
                    index={index}
                    category={activeTab}
                  />
                );
              }
              return (
                <ServiceCard
                  key={`${activeTab}-${index}`}
                  {...service}
                  index={index}
                />
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}