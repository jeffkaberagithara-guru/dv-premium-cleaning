const images = [
  {
    src: '/src/assets/images/placeholder-1.jpg',
    alt: 'Moderne Büroreinigung',
    category: 'Reinigung',
  },
  {
    src: '/src/assets/images/placeholder-2.jpg',
    alt: 'Frische Wäsche',
    category: 'Wäsche',
  },
  {
    src: '/src/assets/images/placeholder-3.jpg',
    alt: 'Maßschneiderei Detail',
    category: 'Schneiderei',
  },
  {
    src: '/src/assets/images/placeholder-4.jpg',
    alt: 'Fensterreinigung',
    category: 'Reinigung',
  },
  {
    src: '/src/assets/images/placeholder-5.jpg',
    alt: 'Bügelservice',
    category: 'Wäsche',
  },
  {
    src: '/src/assets/images/placeholder-6.jpg',
    alt: 'Anzuganpassung',
    category: 'Schneiderei',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-[#1565C0] uppercase tracking-wider">
            Einblicke
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0E2A57] mt-3 mb-4">
            Unsere Arbeit im Bild.
          </h2>
          <p className="text-[#6B7280] leading-relaxed">
            Qualität, die man sieht – aus Reinigung, Wäscheservice und Schneiderei.
          </p>
        </div>

        {/* Placeholder notice */}
        <div className="mb-10 p-4 bg-[#BEE7FF]/30 border border-[#2E9BF0]/20 rounded-xl text-center">
          <p className="text-sm text-[#1565C0] font-medium">
            📸 Platzhalter-Bilder — echte Fotos werden vor dem Launch eingefügt.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden bg-gray-200 aspect-[4/3]"
            >
              {/* Placeholder gradient instead of image */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0E2A57]/10 via-[#1565C0]/10 to-[#2E9BF0]/10 flex items-center justify-center">
                <div className="text-center px-4">
                  <div className="w-12 h-12 rounded-full bg-white/60 flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-[#1565C0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                    </svg>
                  </div>
                  <p className="text-xs text-[#0E2A57]/50 font-medium">{image.alt}</p>
                  <span className="inline-block mt-2 px-2 py-0.5 rounded-full text-xs bg-white/50 text-[#1565C0]">
                    {image.category}
                  </span>
                </div>
              </div>

              {/* Category badge */}
              <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#0E2A57] text-white">
                  {image.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}