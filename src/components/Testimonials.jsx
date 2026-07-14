import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Markus L.',
    role: 'Büroleiter, 1220 Wien',
    text: 'DV Premium Clean reinigt unsere Büroräume seit über zwei Jahren. Immer pünktlich, immer gründlich. Die Fenster haben noch nie so gestrahlt.',
    rating: 5,
    image:
      'https://images.pexels.com/photos/26834972/pexels-photo-26834972.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
  },
  {
    name: 'Familie Berger',
    role: 'Privatkundin, 1160 Wien',
    text: 'Der Wäscheservice ist eine echte Erleichterung. Abholung und Lieferung klappen reibungslos, die Wäsche riecht fantastisch und ist perfekt gefaltet.',
    rating: 5,
    image:
      'https://images.pexels.com/photos/1586335/pexels-photo-1586335.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
  },
  {
    name: 'Herr Dr. Fischer',
    role: 'Anwaltskanzlei, 1010 Wien',
    text: 'Endlich ein Anbieter, der alle drei Services unter einem Dach vereint. Mein Anzug sitzt dank der Änderungsschneiderei perfekt, und das Büro ist makellos.',
    rating: 5,
    image:
      'https://images.pexels.com/photos/15200105/pexels-photo-15200105.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? 'text-[#2E9BF0] fill-[#2E9BF0]' : 'text-gray-300'}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-[#1565C0] uppercase tracking-wider">
            Kundenstimmen
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0E2A57] mt-3 mb-4">
            Was unsere Kunden sagen.
          </h2>
          <p className="text-[#6B7280] leading-relaxed">
            Ehrliches Feedback von Menschen, die uns täglich vertrauen.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 hover:border-[#2E9BF0]/30 hover:shadow-md transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-[#2E9BF0]/10 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-[#1565C0]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.69 11 13.166 11 15c0 1.933-1.567 3.5-3.5 3.5-1.142 0-2.194-.533-2.917-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C19.591 11.69 21 13.166 21 15c0 1.933-1.567 3.5-3.5 3.5-1.142 0-2.194-.533-2.917-1.179z" />
                </svg>
              </div>

              <p className="text-[#6B7280] text-sm leading-relaxed mb-6">
                {item.text}
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div>
                  <p className="text-sm font-semibold text-[#0E2A57]">{item.name}</p>
                  <p className="text-xs text-[#6B7280]">{item.role}</p>
                </div>
                <div className="ml-auto">
                  <StarRating rating={item.rating} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}