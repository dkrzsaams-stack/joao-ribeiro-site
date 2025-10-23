import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { CheckCircle, Download, Users, Lightbulb, Heart, Award } from 'lucide-react';
import joaoRibeiroProfileImage from '../assets/perfil-joao-ribeiro.jpeg';

const QuemSomos = () => {
  return (
    <div className="min-h-screen bg-white pt-24">
      <section className="section-padding">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8">
              <div className="w-48 h-48 rounded-full overflow-hidden shadow-lg">
                <img 
                  src={joaoRibeiroProfileImage} 
                  alt="João Ribeiro - Arquiteto"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">João Ribeiro</h1>
                <p className="text-xl text-gray-600 mb-4">Arquiteto | Projetos Únicos e Acessíveis</p>
                <p className="text-lg text-gray-700 max-w-2xl">
                  Transformando seus sonhos em realidade através da arquitetura personalizada, 
                  com soluções inteligentes para cada perfil e orçamento.
                </p>
              </div>
            </div>
          </div>

          {/* Mission Statement */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-100 rounded-2xl p-8 mb-16">
            <h2 className="text-3xl font-bold text-center mb-6">Minha Missão</h2>
            <p className="text-lg text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
              Sei o quanto pode ser difícil e às vezes caro um projeto de arquitetura. Por isso, desenvolvi 
              soluções para diferentes públicos, garantindo que todos tenham acesso a projetos de qualidade, 
              independente do orçamento disponível.
            </p>
          </div>

          {/* Three Target Audiences */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Soluções Para Cada Necessidade</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Plantas Prontas */}
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Download className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <CardTitle className="text-xl">Plantas Prontas</CardTitle>
                  <p className="text-sm text-gray-500">Para quem busca orientação com orçamento limitado</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Plantas arquitetônicas prontas disponíveis para download por um preço bem abaixo do mercado. 
                    Ideais para auxiliar na construção de pessoas que não podem pagar por um projeto exclusivo.
                  </p>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">Inclui:</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• Plantas baixas detalhadas</li>
                      <li>• Assessoria para ajustes ao terreno</li>
                      <li>• RT para aprovação na prefeitura</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Projetos Exclusivos */}
              <Card className="text-center hover:shadow-lg transition-shadow border-2 border-blue-200">
                <CardHeader>
                  <Heart className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <CardTitle className="text-xl">Projetos Exclusivos</CardTitle>
                  <p className="text-sm text-gray-500">Para quem quer uma casa com identidade própria</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Para pessoas que querem ter uma casa exclusiva com sua identidade única. 
                    Projeto completamente personalizado, do conceito à execução.
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Inclui:</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Projeto arquitetônico completo</li>
                      <li>• Acompanhamento personalizado</li>
                      <li>• Pré-estimativa de custos</li>
                      <li>• Calculadora de orçamento</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Ferramenta IA */}
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Lightbulb className="w-16 h-16 text-orange-600 mx-auto mb-4" />
                  <CardTitle className="text-xl">Ferramenta IA</CardTitle>
                  <p className="text-sm text-gray-500">Para quem tem conhecimento mas não tem ferramentas</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Para pessoas que têm conhecimento mas não possuem as ferramentas próprias ou não sabem como usar. 
                    Desenvolva seu próprio croqui para melhor visualização.
                  </p>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-800 mb-2">Inclui:</h4>
                    <ul className="text-sm text-orange-700 space-y-1">
                      <li>• Criação de plantas com IA</li>
                      <li>• Visualização em tempo real</li>
                      <li>• Interface intuitiva</li>
                      <li>• Croquis personalizados</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* About Me Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">Sobre Mim</h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Sou João Ribeiro, arquiteto formado em Arquitetura e Urbanismo, com uma paixão genuína por 
                criar espaços que transformam vidas. Minha trajetória profissional foi construída com base 
                em uma filosofia simples: <strong>arquitetura de qualidade deve ser acessível a todos</strong>, 
                independentemente do orçamento disponível.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Ao longo dos anos, percebi que muitas pessoas desistem do sonho da casa própria ou de 
                reformas importantes por acreditarem que um projeto arquitetônico está fora de seu alcance. 
                Foi então que desenvolvi uma metodologia inovadora que oferece <strong>soluções personalizadas 
                para diferentes perfis e necessidades</strong>, desde plantas prontas até projetos completamente 
                exclusivos.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Minha abordagem combina <strong>experiência técnica, criatividade e tecnologia moderna</strong> para 
                entregar projetos que não apenas atendem às expectativas, mas as superam. Utilizo 
                ferramentas como inteligência artificial e calculadoras de orçamento para tornar o 
                processo mais transparente e acessível.
              </p>
              <div className="text-center bg-blue-50 p-6 rounded-lg">
                <p className="text-xl font-semibold text-blue-800">
                  <strong>Minha missão:</strong> democratizar a arquitetura de qualidade, provando que 
                  é possível ter um projeto excepcional dentro do seu orçamento.
                </p>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-8">Meus Valores</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <Award className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h4 className="font-semibold mb-2">Excelência</h4>
                <p className="text-gray-600 text-sm">Busca constante pela perfeição em cada detalhe</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h4 className="font-semibold mb-2">Transparência</h4>
                <p className="text-gray-600 text-sm">Comunicação clara e honesta em todas as etapas</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <Lightbulb className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <h4 className="font-semibold mb-2">Inovação</h4>
                <p className="text-gray-600 text-sm">Utilização de tecnologias e métodos modernos</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <Heart className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h4 className="font-semibold mb-2">Personalização</h4>
                <p className="text-gray-600 text-sm">Cada projeto é único e exclusivo</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-12">
            <h3 className="text-3xl font-bold mb-4">Vamos Transformar Seus Sonhos em Realidade?</h3>
            <p className="text-xl mb-8 opacity-90">
              Seja qual for seu perfil ou orçamento, tenho a solução ideal para você. 
              Entre em contato e descubra como posso ajudar no seu projeto.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contato" 
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Falar Comigo
              </a>
              <a 
                href="/orcamento" 
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Calcular Orçamento
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default QuemSomos;
