import React from 'react';
import PlantBuilder from '../components/PlantBuilder.jsx';

const CrieSuaPlanta = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-24">
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              🏠 Crie sua Planta com IA
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
              Visualize seu projeto em tempo real! Selecione os ambientes desejados, defina as dimensões do terreno e veja sua planta ganhar vida instantaneamente.
            </p>
            <div className="inline-flex items-center bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">
              ✨ Tecnologia de Inteligência Artificial
            </div>
          </div>

          <PlantBuilder />
        </div>
      </section>
    </div>
  );
};

export default CrieSuaPlanta;
