import { useState } from 'react';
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

function ServiceCard({ icon: Icon, title, description, featured, badge }) {
  return (
    <div
      className={`relative group rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:shadow-lg ${
        featured
          ? 'bg-[#0E2A57] text-white'
          : 'bg-white text-[#0E2A57] border border-gray-100 hover:border-[#2E9BF0]/30'
      }`}
    >
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 ${
          featured
            ? 'bg-[#2E9BF0]/20 text-[#2E9BF0]'
            : 'bg-[#2E9BF0]/10 text-[#1565C0] group-hover:bg-[#2E9BF0]/20'
        }`}
      >
        <Icon size={24} />
      </div>

      {badge && (
        <span className="absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-medium bg-[#2E9BF0]/20 text-[#2E9BF0]">
          {badge}
        </span>
      )}

      <h3 className={`text-lg font-semibold mb-2 ${featured ? 'text-white' : 'text-[#0E2A57]'}`}>
        {title}
      </h3>

      <p className={`text-sm leading-relaxed ${featured ? 'text-white/70' : 'text-[#6B7280]'}`}>
        {description}
      </p>
    </div>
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
        <div className="text-center max-w-2xl mx-auto mb-14">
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
        </div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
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
        </div>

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
          {servicesMap[activeTab].map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}