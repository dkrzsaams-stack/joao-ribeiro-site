import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation.jsx';
import Home from './pages/Home.jsx';
import Portfolio from './pages/Portfolio.jsx';
import Orcamento from './pages/Orcamento.jsx';
import CrieSuaPlanta from './pages/CrieSuaPlanta.jsx';
import Contato from './pages/Contato.jsx';
import PorQueContratar from './pages/PorQueContratar.jsx';
import QuemSomos from './pages/QuemSomos.jsx';
import Admin from './pages/Admin.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/orcamento" element={<Orcamento />} />
            <Route path="/crie-sua-planta" element={<CrieSuaPlanta />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/por-que-contratar" element={<PorQueContratar />} />
            <Route path="/quem-somos" element={<QuemSomos />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
