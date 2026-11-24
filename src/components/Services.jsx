import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const img = (name) => `/img/${name}.webp`

const galleries = {
  capacetes: [
    'img_0508', 'img_0510', 'img_0519', 'img_0547', 'img_0725', 'img_0726', 'img_0728',
    'img_0727', 'img_0734', 'img_0735', 'img_0736', 'img_0737', 'img_1646', 'img_1647',
    'img_1648', 'img_1649', 'img_1650', 'img_8488', 'img_8491', 'img_8492', 'img_8495',
    'img_8502', 'img_8318', 'img_8323', 'img_8325', 'img_3548', 'img_3546', 'img_3545',
    'img_3479', 'img_3480', 'img_3481', 'img_3483', 'img_3485',
  ].map(img),
  bikes: [
    'img_6746', 'img_6744', 'img_6741', 'img_6740', 'img_6737', 'img_6734', 'img_6731',
    'img_6725', 'img_6720', 'img_2783', 'img_2784', 'img_2786', 'img_2627',
  ].map(img),
  componentes: [
    'img_2881', 'img_2882', 'img_2883', 'img_2884', 'img_8505', 'img_8520', 'img_8525',
    'img_8528', 'img_8532',
  ].map(img),
}

const services = [
  {
    title: 'Capacetes',
    description: 'Pintura customizada para capacetes de motocross e downhill com acabamento em verniz alto brilho.',
    image: img('img_3479-thumb'),
    galleryKey: 'capacetes',
  },
  {
    title: 'Bikes',
    description: 'Personalização completa de quadros e componentes com designs exclusivos e alta durabilidade.',
    image: img('img_2785-thumb'),
    galleryKey: 'bikes',
  },
  {
    title: 'Componentes',
    description: 'Detalhes que fazem a diferença. Pintura de peças e acessórios com precisão e acabamento premium.',
    image: img('img_2911-thumb'),
    galleryKey: 'componentes',
  },
]

function Services() {
  const [openGallery, setOpenGallery] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const touchStartX = useRef(null)

  const images = openGallery ? galleries[openGallery] : []
  const title = services.find((s) => s.galleryKey === openGallery)?.title

  const openModal = (galleryKey) => {
    setOpenGallery(galleryKey)
    setCurrentImageIndex(0)
  }

  const closeModal = useCallback(() => setOpenGallery(null), [])

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }, [images.length])

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }, [images.length])

  // Teclado (setas / Esc) e trava o scroll da página com a galeria aberta
  useEffect(() => {
    if (!openGallery) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeModal()
      else if (e.key === 'ArrowRight') nextImage()
      else if (e.key === 'ArrowLeft') prevImage()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [openGallery, closeModal, nextImage, prevImage])

  // Pré-carrega a próxima e a anterior para a navegação ficar instantânea
  useEffect(() => {
    if (!openGallery || images.length < 2) return
    ;[1, -1].forEach((offset) => {
      const preload = new Image()
      preload.src = images[(currentImageIndex + offset + images.length) % images.length]
    })
  }, [openGallery, currentImageIndex, images])

  // Swipe no celular
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 50) (delta < 0 ? nextImage : prevImage)()
    touchStartX.current = null
  }

  return (
    <section id="servicos" className="py-24 bg-white relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #FF5500 0px, #FF5500 2px, transparent 2px, transparent 10px)'
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-body text-sixteen-orange font-bold uppercase tracking-[0.3em] mb-4">
            O Que Faço
          </p>
          <h2 className="font-display text-5xl md:text-7xl text-black mb-4">
            SERVIÇOS
          </h2>
          <div className="w-24 h-1 bg-sixteen-orange mx-auto"></div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service) => (
            <button
              type="button"
              key={service.galleryKey}
              onClick={() => openModal(service.galleryKey)}
              aria-label={`Ver galeria de ${service.title}`}
              className="group text-left bg-white border-4 border-black neo-border overflow-hidden cursor-pointer hover:scale-105 hover:-translate-y-2 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-sixteen-orange"
            >
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={`Pintura personalizada — ${service.title}`}
                  width="800"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-3xl text-black mb-4 group-hover:text-sixteen-orange transition-colors">
                  {service.title}
                </h3>
                <p className="font-body text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <p className="font-body text-xs font-bold uppercase tracking-widest text-black group-hover:text-sixteen-orange transition-colors mb-4">
                  Ver galeria ({galleries[service.galleryKey].length} fotos) →
                </p>
                <div className="h-2 bg-carbon-fiber rounded"></div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal Gallery */}
      <AnimatePresence>
        {openGallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label={`Galeria de ${title}`}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full h-full flex flex-col items-center justify-center px-2"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeModal}
                aria-label="Fechar galeria"
                className="absolute top-4 right-4 w-12 h-12 bg-sixteen-orange border-4 border-black flex items-center justify-center font-display text-2xl font-bold text-black hover:bg-black hover:text-sixteen-orange transition-all z-50"
              >
                X
              </button>

              {/* Main Image Container */}
              <div
                onClick={(e) => e.stopPropagation()}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
                className="relative border-4 border-black bg-black/90"
              >
                <img
                  key={images[currentImageIndex]}
                  src={images[currentImageIndex]}
                  alt={`${title} — trabalho ${currentImageIndex + 1} de ${images.length}`}
                  decoding="async"
                  className="max-h-[70vh] max-w-[calc(100vw-1rem)] w-auto object-contain select-none"
                  draggable="false"
                />

                {/* Navigation Arrows */}
                <button
                  type="button"
                  onClick={prevImage}
                  aria-label="Foto anterior"
                  className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-black/50 border-4 border-white flex items-center justify-center font-display text-2xl font-bold text-white hover:bg-sixteen-orange transition-all"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Próxima foto"
                  className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-black/50 border-4 border-white flex items-center justify-center font-display text-2xl font-bold text-white hover:bg-sixteen-orange transition-all"
                >
                  ›
                </button>
              </div>

              {/* Image Counter (Dots) */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex flex-row flex-wrap justify-center items-center mt-4 gap-1 sm:gap-2 w-full px-4"
              >
                {images.map((_, index) => (
                  <button
                    type="button"
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    aria-label={`Ir para a foto ${index + 1}`}
                    aria-current={index === currentImageIndex}
                    className={`w-2 h-2 sm:w-3 sm:h-3 border-2 border-black transition-all ${
                      index === currentImageIndex ? 'bg-sixteen-orange' : 'bg-white hover:bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              {/* Category Title + counter */}
              <p className="text-center font-body text-sixteen-orange font-bold uppercase tracking-[0.2em] mt-2">
                {title} <span className="text-white/70">· {currentImageIndex + 1}/{images.length}</span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Services
