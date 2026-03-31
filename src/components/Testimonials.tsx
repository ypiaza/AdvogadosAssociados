export function Testimonials() {
  const testimonials = [
    {
      content: "O escritório Piaza & Associados foi fundamental para a reestruturação da nossa empresa. Profissionalismo e expertise incomparáveis.",
      author: "João Silva",
      role: "CEO, TechCorp",
      rating: 5
    },
    {
      content: "Atendimento excepcional e resultados que superaram nossas expectativas. Recomendo fortemente para questões empresariais complexas.",
      author: "Maria Oliveira",
      role: "Diretora Jurídica, Innovate SA",
      rating: 5
    },
    {
      content: "A dedicação e atenção personalizada fizeram toda diferença no meu caso. Profissionais de altíssima qualidade e comprometimento.",
      author: "Carlos Santos",
      role: "Empresário",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-sm">
            Depoimentos
          </div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            <span className="font-serif">O que dizem nossos clientes</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A confiança e satisfação de quem já trabalhou conosco
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-2xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-amber-800">
                  {testimonial.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-gray-900">{testimonial.author}</div>
                  <div className="text-gray-600 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
