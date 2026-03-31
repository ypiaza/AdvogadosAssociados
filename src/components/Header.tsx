import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
            <span className="text-xl tracking-tight text-gray-900">
              <span className="font-serif">Advogados</span>
              <span className="text-gray-600"> & Associados</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#inicio" className="text-gray-700 hover:text-amber-700 transition-colors duration-300">
              Início
            </a>
            <a href="#sobre" className="text-gray-700 hover:text-amber-700 transition-colors duration-300">
              Sobre
            </a>
            <a href="#areas" className="text-gray-700 hover:text-amber-700 transition-colors duration-300">
              Áreas
            </a>
            <a href="#equipe" className="text-gray-700 hover:text-amber-700 transition-colors duration-300">
              Equipe
            </a>
            <a href="#contato" className="text-gray-700 hover:text-amber-700 transition-colors duration-300">
              Contato
            </a>
            <a
              href="#contato"
              className="px-6 py-2.5 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-lg hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Fale Conosco
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu com transição suave */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="pt-4 pb-2 space-y-3 border-t border-gray-100">
            <a href="#inicio" className="block text-gray-700 hover:text-amber-700 transition-colors duration-300">
              Início
            </a>
            <a href="#sobre" className="block text-gray-700 hover:text-amber-700 transition-colors duration-300">
              Sobre
            </a>
            <a href="#areas" className="block text-gray-700 hover:text-amber-700 transition-colors duration-300">
              Áreas
            </a>
            <a href="#equipe" className="block text-gray-700 hover:text-amber-700 transition-colors duration-300">
              Equipe
            </a>
            <a href="#contato" className="block text-gray-700 hover:text-amber-700 transition-colors duration-300">
              Contato
            </a>
            <a
              href="#contato"
              className="block w-full text-center px-6 py-2.5 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-lg hover:shadow-lg transition-all duration-300"
            >
              Fale Conosco
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}