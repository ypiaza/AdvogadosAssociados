export function About() {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div>
            <div className="inline-block mb-4 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-sm">
              Sobre Nós
            </div>
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              <span className="font-serif block">Tradição e Inovação</span>
              <span className="text-gray-600">em Advocacia</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              O escritório <span className="text-gray-900 font-serif">Advogados & Associados</span> foi
              fundado com a missão de oferecer serviços jurídicos de excelência, combinando
              tradição, expertise e uma abordagem inovadora na resolução de conflitos.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Com mais de duas décadas de atuação, construímos uma reputação sólida baseada
              em resultados concretos, atendimento personalizado e comprometimento absoluto
              com os interesses de nossos clientes.
            </p>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl mb-2 text-gray-900">Missão</h3>
              <p className="text-gray-600">
                Defender os direitos de nossos clientes com excelência técnica, ética
                e compromisso inabalável com a justiça.
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl mb-2 text-gray-900">Visão</h3>
              <p className="text-gray-600">
                Ser referência nacional em soluções jurídicas estratégicas, reconhecida
                pela excelência e inovação no atendimento.
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl mb-2 text-gray-900">Valores</h3>
              <p className="text-gray-600">
                Ética, transparência, comprometimento e excelência em cada caso que
                assumimos junto aos nossos clientes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
