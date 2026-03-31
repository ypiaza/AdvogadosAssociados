export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgb(255, 255, 255) 1px, transparent 0)`,
          backgroundSize: '48px 48px'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-amber-600/20 border border-amber-600/30 rounded-full">
          <span className="text-amber-400 text-sm tracking-wide">Advocacia de Excelência</span>
        </div>

        <h1 className="text-5xl md:text-7xl mb-6 text-white">
          <span className="font-serif block mb-2">Excelência Jurídica</span>
          <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
            com Resultados Reais
          </span>
        </h1>

        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Soluções jurídicas estratégicas para empresas e pessoas que buscam
          representação de alto nível com foco em resultados concretos.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#contato"
            className="px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-lg hover:shadow-2xl hover:shadow-amber-600/40 transition-all duration-300 transform hover:-translate-y-1"
          >
            Agendar Consulta
          </a>
          <a
            href="#sobre"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            Conheça o Escritório
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-24 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-4xl mb-2 text-amber-400">25+</div>
            <div className="text-gray-400 text-sm">Anos de Experiência</div>
          </div>
          <div className="text-center border-x border-gray-700">
            <div className="text-4xl mb-2 text-amber-400">500+</div>
            <div className="text-gray-400 text-sm">Casos de Sucesso</div>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2 text-amber-400">98%</div>
            <div className="text-gray-400 text-sm">Taxa de Satisfação</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
