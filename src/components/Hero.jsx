import { useState, useEffect } from 'react'
import { WHATSAPP_URL } from '../constants'

// Imagens do carrossel (public/img)
const carouselImages = [
  'img_0547', 'img_0727', 'img_0734', 'img_1646', 'img_2786', 'img_2884', 'img_6725', 'img_8525',
].map((name) => `/img/${name}.webp`)

const INTERVAL_MS = 5000

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  // Só monta as imagens já exibidas + a próxima, para não baixar todas de uma vez
  const [loadedUpTo, setLoadedUpTo] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length)
    }, INTERVAL_MS)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    setLoadedUpTo((prev) => Math.max(prev, Math.min(currentIndex + 1, carouselImages.length - 1)))
  }, [currentIndex])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Camada 0: Carrossel de imagens full-screen (crossfade) */}
      <div className="absolute inset-0" aria-hidden="true">
        {carouselImages.map((src, index) =>
          index <= loadedUpTo ? (
            <img
              key={src}
              src={src}
              alt=""
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'low'}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                index === currentIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : null
        )}
      </div>

      {/* Camada 1: Overlay Preto 60% (Película de Contraste) */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Camada 2: Conteúdo Sixteen Designs */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <p className="font-body text-sixteen-orange font-bold uppercase tracking-[0.3em] mb-4 text-xs md:text-base">
          Performance • Estilo • Exclusividade
        </p>

        <h1 className="mb-6">
          <img
            src="/img/logo-hero.webp"
            alt="Sixteen Designs"
            width="1000"
            height="906"
            fetchPriority="high"
            className="max-w-[200px] md:max-w-[280px] lg:max-w-[400px] xl:max-w-[500px] w-full h-auto mx-auto"
          />
        </h1>

        <p className="font-body text-lg md:text-2xl lg:text-3xl xl:text-4xl font-extrabold uppercase tracking-wider text-white mb-8">
          PINTURAS PERSONALIZADAS
        </p>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-8" aria-hidden="true">
          <div className="w-12 md:w-24 lg:w-32 h-1 bg-sixteen-orange"></div>
          <div className="w-2 md:w-3 lg:w-4 h-2 md:h-3 lg:h-4 bg-black rotate-45"></div>
          <div className="w-12 md:w-24 lg:w-32 h-1 bg-sixteen-orange"></div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-center px-4">
          <a
            href="#servicos"
            className="bg-white px-6 py-3 md:px-8 md:py-4 font-body font-bold text-sm md:text-base uppercase tracking-widest border-4 border-black neo-border hover:bg-black hover:text-white hover:shadow-[12px_12px_0px_#FF5500] transition-all"
          >
            Ver Trabalhos
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white px-6 py-3 md:px-8 md:py-4 font-body font-bold text-sm md:text-base uppercase tracking-widest border-4 border-black neo-border hover:bg-sixteen-orange hover:border-sixteen-orange hover:text-white transition-all"
          >
            WhatsApp
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <div className="w-6 h-10 border-2 border-sixteen-orange rounded-full flex justify-center p-2">
          <div className="w-1 h-3 bg-sixteen-orange rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
