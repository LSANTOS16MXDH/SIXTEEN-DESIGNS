import { useState, useEffect } from 'react'
import { WHATSAPP_URL } from '../constants'

const links = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b-2 border-black">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center gap-3">
        <a href="#" onClick={close} className="hover:opacity-80 transition-opacity">
          <img
            src="/img/logo.webp"
            alt="Sixteen Designs"
            width="800"
            height="106"
            className="h-auto max-h-[40px] md:max-h-[50px] w-auto object-contain"
          />
        </a>

        <nav className="hidden md:flex gap-8" aria-label="Navegação principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body font-semibold text-sm uppercase tracking-widest hover:text-sixteen-orange transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-sixteen-orange px-3 py-1 md:px-6 md:py-2 font-body font-bold text-xs md:text-sm uppercase tracking-widest border-2 border-black neo-border-sm hover:bg-black hover:text-white transition-all"
          >
            Orçamento
          </a>

          {/* Botão do menu mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            className="md:hidden w-9 h-9 border-2 border-black flex flex-col items-center justify-center gap-[5px] bg-white"
          >
            <span className={`block w-5 h-0.5 bg-black transition-transform ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-black transition-opacity ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-black transition-transform ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`}></span>
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <nav
        id="menu-mobile"
        aria-label="Navegação mobile"
        className={`md:hidden overflow-hidden border-t-2 border-black bg-white transition-[max-height] duration-300 ${
          menuOpen ? 'max-h-64' : 'max-h-0 border-t-0'
        }`}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={close}
            className="block px-4 py-4 font-body font-bold text-sm uppercase tracking-widest border-b border-gray-200 last:border-b-0 hover:bg-sixteen-orange hover:text-white transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Header
