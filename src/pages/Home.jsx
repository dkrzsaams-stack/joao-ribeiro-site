import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, CheckCircle, Star, Home as HomeIcon, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="hero-gradient section-padding pt-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Transforme seu <span className="text-gradient">sonho</span> em realidade
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Projetos arquitetônicos que inspiram e valorizam seu espaço. 
            Cada projeto, uma história única, pensada especialmente para você.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/portfolio"
              className="cta-primary inline-flex items-center justify-center"
            >
              Ver Portfólio <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link 
              to="/orcamento"
              className="cta-secondary flex flex-col items-center justify-center"
            >
              <Calculator className="mb-2" size={20} />
              <span className="uppercase">Calcular Orçamento</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Hire an Architect Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Por Que Contratar um Arquiteto?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Invista no seu futuro. Um projeto arquitetônico é a base para economizar, inovar e viver com exclusividade.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardHeader>
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Prevenção de Erros</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Evite retrabalhos e gastos desnecessários com um planejamento profissional detalhado.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Star className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
                <CardTitle>Exclusividade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Projetos únicos e personalizados que refletem sua personalidade e necessidades.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>Valorização</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Aumente o valor do seu imóvel com soluções arquitetônicas inteligentes e modernas.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <HomeIcon className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Otimização</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Maximize a funcionalidade e o conforto dos seus espaços com design inteligente.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nosso Portfólio</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore a arte de morar e trabalhar. Cada projeto, uma história única, pensada para você.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="portfolio-card overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img 
                  src="/src/assets/interior_design_modern_living_room.png"
                  alt="Design de Interiores Moderno"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">Design de Interiores Moderno</CardTitle>
                </div>
                <CardDescription>
                  Ambiente aconchegante e funcional com elementos naturais e design minimalista.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="portfolio-card overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img 
                  src="/src/assets/commercial_design_cafe_interior.png"
                  alt="Projeto Comercial - Café"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">Projeto Comercial - Café</CardTitle>
                </div>
                <CardDescription>
                  Espaço comercial acolhedor com estilo industrial-chic e atmosfera convidativa.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="portfolio-card overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img 
                  src="/src/assets/architectural_design_modern_house_exterior.png"
                  alt="Arquitetura Residencial Contemporânea"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">Arquitetura Residencial Contemporânea</CardTitle>
                </div>
                <CardDescription>
                  Casa moderna com linhas limpas, grandes painéis de vidro e integração com a natureza.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/portfolio"
              className="cta-primary inline-flex items-center justify-center"
            >
              Ver Portfólio Completo <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Comece Agora</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Escolha a melhor opção para o seu projeto
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Calculator className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                <CardTitle>Calcular Orçamento</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Descubra quanto custará seu projeto arquitetônico
                </p>
                <Link 
                  to="/orcamento"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold"
                >
                  Calcular agora <ArrowRight className="ml-2" size={16} />
                </Link>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-4xl mb-4">🏠</div>
                <CardTitle>Crie sua Planta (IA)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Visualize seu projeto com inteligência artificial
                </p>
                <Link 
                  to="/crie-sua-planta"
                  className="inline-flex items-center text-orange-600 hover:text-orange-800 font-semibold"
                >
                  Criar planta <ArrowRight className="ml-2" size={16} />
                </Link>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Star className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                <CardTitle>Ver Portfólio</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Conheça nossos projetos e inspirações
                </p>
                <Link 
                  to="/portfolio"
                  className="inline-flex items-center text-purple-600 hover:text-purple-800 font-semibold"
                >
                  Ver projetos <ArrowRight className="ml-2" size={16} />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
