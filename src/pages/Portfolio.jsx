import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';

// Import images
import interiorImage from '../assets/interior_design_modern_living_room.png';
import commercialImage from '../assets/commercial_design_cafe_interior.png';
import architecturalImage from '../assets/architectural_design_modern_house_exterior.png';

const Portfolio = () => {
  const portfolioItems = [
    {
      id: 1,
      title: "Design de Interiores Moderno",
      category: "Interiores",
      image: interiorImage,
      description: "Ambiente aconchegante e funcional com elementos naturais e design minimalista."
    },
    {
      id: 2,
      title: "Projeto Comercial - Café",
      category: "Comercial",
      image: commercialImage,
      description: "Espaço comercial acolhedor com estilo industrial-chic e atmosfera convidativa."
    },
    {
      id: 3,
      title: "Arquitetura Residencial Contemporânea",
      category: "Arquitetônica",
      image: architecturalImage,
      description: "Casa moderna com linhas limpas, grandes painéis de vidro e integração com a natureza."
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Portfólio</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore a arte de morar e trabalhar. Cada projeto, uma história única, pensada para você.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item) => (
              <Card key={item.id} className="portfolio-card overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary">{item.category}</Badge>
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4">Gostou do que viu?</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Cada projeto é único e personalizado. Entre em contato para discutirmos como podemos transformar seus sonhos em realidade.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/contato"
                  className="cta-primary inline-flex items-center justify-center"
                >
                  Solicitar Orçamento
                </a>
                <a 
                  href="/crie-sua-planta"
                  className="cta-secondary inline-flex items-center justify-center"
                >
                  🏠 Criar Planta com IA
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
