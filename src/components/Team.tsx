export function Team() {
  const team = [
    {
      name: "Dr. Roberto Piaza",
      role: "Sócio Fundador",
      specialty: "Direito Empresarial e Tributário",
      image: "RP"
    },
    {
      name: "Dra. Marina Santos",
      role: "Sócia",
      specialty: "Direito Civil e Família",
      image: "MS"
    },
    {
      name: "Dr. Carlos Mendes",
      role: "Advogado Sênior",
      specialty: "Direito Trabalhista",
      image: "CM"
    },
    {
      name: "Dra. Juliana Costa",
      role: "Advogada Sênior",
      specialty: "Direito Imobiliário",
      image: "JC"
    },
    {
      name: "Dr. Felipe Rodrigues",
      role: "Advogado Associado",
      specialty: "Direito do Consumidor",
      image: "FR"
    },
    {
      name: "Dra. Beatriz Almeida",
      role: "Advogada Associada",
      specialty: "Direito Empresarial",
      image: "BA"
    }
  ];

  return (
    <section id="equipe" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-sm">
            Nossa Equipe
          </div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            <span className="font-serif">Profissionais de Excelência</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Advogados altamente qualificados e comprometidos com o seu sucesso
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="group text-center"
            >
              <div className="relative mb-6 inline-block">
                <div className="w-40 h-40 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-4xl text-amber-800 group-hover:scale-105 transition-transform duration-300 mx-auto">
                  {member.image}
                </div>
                <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl mb-1 text-gray-900">
                {member.name}
              </h3>
              <div className="text-amber-700 mb-2">
                {member.role}
              </div>
              <p className="text-gray-600 text-sm">
                {member.specialty}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">
            Quer conhecer melhor nossa equipe?
          </p>
          <a
            href="#contato"
            className="inline-block px-8 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-lg hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
          >
            Agende uma Reunião
          </a>
        </div>
      </div>
    </section>
  );
}
