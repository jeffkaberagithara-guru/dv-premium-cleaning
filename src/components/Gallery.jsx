import { motion } from 'framer-motion';

const images = [
  {
    src: 'https://images.pexels.com/photos/34589922/pexels-photo-34589922.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
    alt: 'Büroreinigung — Reinigungskraft mit Bodenpflege',
    category: 'Reinigung',
  },
  {
    src: 'https://images.pexels.com/photos/18885426/pexels-photo-18885426.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
    alt: 'Professionelle Fensterreinigung',
    category: 'Reinigung',
  },
  {
    src: 'https://images.pexels.com/photos/4386143/pexels-photo-4386143.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
    alt: 'Moderne Waschmaschinen im Wäscheservice',
    category: 'Wäsche',
  },
  {
    src: 'https://images.pexels.com/photos/28576619/pexels-photo-28576619.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
    alt: 'Frisch gebügelte Kleidung — Bügelservice',
    category: 'Wäsche',
  },
  {
    src: 'https://images.pexels.com/photos/17731748/pexels-photo-17731748.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
    alt: 'Maßschneiderei — Schneider bei der Anprobe',
    category: 'Schneiderei',
  },
  {
    src: 'https://images.pexels.com/photos/27872045/pexels-photo-27872045.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
    alt: 'Nähmaschine — Detailarbeit in der Schneiderei',
    category: 'Schneiderei',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-[#1565C0] uppercase tracking-wider">
            Einblicke
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0E2A57] mt-3 mb-4">
            Unsere Arbeit im Bild.
          </h2>
          <p className="text-[#6B7280] leading-relaxed">
            Qualität, die man sieht — aus Reinigung, Wäscheservice und Schneiderei.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#0E2A57]/0 group-hover:bg-[#0E2A57]/60 transition-colors duration-300 flex items-end">
                <div className="p-5 w-full translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#2E9BF0] text-white mb-2">
                    {image.category}
                  </span>
                  <p className="text-white text-sm font-medium">
                    {image.alt}
                  </p>
                </div>
              </div>

              {/* Category badge — visible by default, hides on hover */}
              <div className="absolute top-4 left-4 group-hover:opacity-0 transition-opacity duration-300">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#0E2A57]/80 backdrop-blur-sm text-white">
                  {image.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}