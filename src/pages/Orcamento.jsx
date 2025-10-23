import React from 'react';
import BudgetCalculator from '../components/BudgetCalculator.jsx';

const Orcamento = () => {
  return (
    <div className="min-h-screen bg-white pt-24">
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Calculadora de Orçamento</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Descubra o valor do seu sonho. Calcule seu orçamento estimado e dê o primeiro passo para um projeto único.
            </p>
          </div>

          <BudgetCalculator />
        </div>
      </section>
    </div>
  );
};

export default Orcamento;
