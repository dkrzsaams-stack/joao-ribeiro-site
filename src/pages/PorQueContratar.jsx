import React from 'react';
import { CheckCircle, Star, Home, DollarSign, Shield, Lightbulb, TrendingUp, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';

const PorQueContratar = () => {
  const benefits = [
    {
      icon: CheckCircle,
      title: "Prevenção de Erros",
      description: "Evite retrabalhos e gastos desnecessários com um planejamento profissional detalhado.",
      color: "text-green-600"
    },
    {
      icon: Star,
      title: "Exclusividade",
      description: "Projetos únicos e personalizados que refletem sua personalidade e necessidades.",
      color: "text-yellow-600"
    },
    {
      icon: TrendingUp,
      title: "Valorização",
      description: "Aumente o valor do seu imóvel com soluções arquitetônicas inteligentes e modernas.",
      color: "text-blue-600"
    },
    {
      icon: Home,
      title: "Otimização",
      description: "Maximize a funcionalidade e o conforto dos seus espaços com design inteligente.",
      color: "text-purple-600"
    },
    {
      icon: DollarSign,
      title: "Economia a Longo Prazo",
      description: "Investimento inicial que resulta em economia de energia, manutenção e reformas futuras.",
      color: "text-green-600"
    },
    {
      icon: Shield,
      title: "Segurança e Conformidade",
      description: "Projetos que atendem todas as normas técnicas e regulamentações municipais.",
      color: "text-red-600"
    },
    {
      icon: Lightbulb,
      title: "Soluções Criativas",
      description: "Ideias inovadoras para aproveitar cada metro quadrado do seu espaço.",
      color: "text-orange-600"
    },
    {
      icon: Users,
      title: "Acompanhamento Profissional",
      description: "Suporte técnico durante toda a execução da obra, garantindo qualidade e prazos.",
      color: "text-indigo-600"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Por Que Contratar um Arquiteto?</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Invista no seu futuro. Um projeto arquitetônico é a base para economizar, inovar e viver com exclusividade.
              Descubra como um arquiteto pode transformar seus sonhos em realidade de forma inteligente e econômica.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <IconComponent className={`w-12 h-12 ${benefit.color} mx-auto mb-4`} />
                    <CardTitle>{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Detailed Benefits Section */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-100 rounded-2xl p-8 mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">O Que Você Ganha com um Projeto Profissional</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-blue-800">Economia Financeira</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Evita erros custosos durante a construção</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Otimiza o uso de materiais, reduzindo desperdícios</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Projetos eficientes energeticamente reduzem contas</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Valorização do imóvel de 15% a 30%</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 text-blue-800">Qualidade de Vida</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Ambientes mais funcionais e confortáveis</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Melhor aproveitamento da luz natural</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Ventilação adequada e conforto térmico</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Espaços que se adaptam ao seu estilo de vida</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Pronto para Investir no Seu Futuro?</h3>
              <p className="text-gray-600 mb-6">
                Não deixe seu sonho na gaveta. Um projeto arquitetônico é o primeiro passo para transformar sua vida.
                Calcule seu orçamento ou entre em contato para uma conversa sem compromisso.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/orcamento"
                  className="cta-primary inline-flex items-center justify-center"
                >
                  Calcular Meu Orçamento
                </a>
                <a 
                  href="/contato"
                  className="cta-secondary inline-flex items-center justify-center"
                >
                  Falar com o Arquiteto
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PorQueContratar;
