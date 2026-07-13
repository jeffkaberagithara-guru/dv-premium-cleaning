import { ClipboardList, Truck, CheckCircle, Package } from 'lucide-react';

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
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-[#1565C0] uppercase tracking-wider">
            So funktioniert's
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0E2A57] mt-3 mb-4">
            Einfach. Schnell. Zuverlässig.
          </h2>
          <p className="text-[#6B7280] leading-relaxed">
            In vier Schritten zu einem sauberen Zuhause, frischer Wäsche und perfekt sitzender Kleidung.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;
            return (
              <div key={step.number} className="relative">
                <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 hover:border-[#2E9BF0]/30 hover:shadow-md transition-all duration-300 h-full">
                  <span className="text-5xl font-extrabold text-[#2E9BF0]/20">
                    {step.number}
                  </span>

                  <div className="w-12 h-12 rounded-xl bg-[#0E2A57] flex items-center justify-center mt-4 mb-5">
                    <Icon size={22} className="text-[#2E9BF0]" />
                  </div>

                  <h3 className="text-lg font-semibold text-[#0E2A57] mb-2">
                    {step.title}
                  </h3>

                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {!isLast && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 z-10">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="text-[#2E9BF0]/30"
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}