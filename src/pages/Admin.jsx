import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Calculator, Home, Users, BarChart3, Settings, LogOut } from 'lucide-react';

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [activeSection, setActiveSection] = useState('dashboard');

  // Calculadora de Taxa de Ocupação
  const [lotData, setLotData] = useState({
    width: '',
    length: '',
    isCornerLot: false,
    usePercentage: false,
    percentage: '',
    frontSetback: 5,
    backSetback: 1.5,
    sideSetback: 1.5
  });

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    
    // Validar campos obrigatórios
    if (!loginData.username.trim() || !loginData.password.trim()) {
      setLoginError('Por favor, preencha todos os campos');
      return;
    }
    
    // Credenciais para acesso admin
    if (loginData.username === 'admin' && loginData.password === 'joao2024') {
      setIsLoggedIn(true);
      localStorage.setItem('adminLoggedIn', 'true');
    } else {
      setLoginError('Usuário ou senha incorretos');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ username: '', password: '' });
    setActiveSection('dashboard');
    localStorage.removeItem('adminLoggedIn');
  };

  // Verificar se já está logado ao carregar a página
  React.useEffect(() => {
    const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    if (isLoggedIn) {
      setIsLoggedIn(true);
    }
  }, []);

  const calculateOccupancyRate = () => {
    const width = parseFloat(lotData.width);
    const length = parseFloat(lotData.length);
    
    if (!width || !length) return null;
    
    const totalArea = width * length;
    
    if (lotData.usePercentage && lotData.percentage) {
      const percentage = parseFloat(lotData.percentage);
      const buildableArea = (totalArea * percentage) / 100;
      return {
        totalArea,
        buildableArea,
        occupancyRate: percentage
      };
    } else {
      // Cálculo automático com recuos de Goiás
      let frontSetback = lotData.frontSetback;
      let backSetback = lotData.backSetback;
      let sideSetback = lotData.sideSetback;
      
      // Se for lote de esquina, duas frentes
      if (lotData.isCornerLot) {
        const buildableWidth = width - (frontSetback * 2) - (sideSetback * 2);
        const buildableLength = length - (sideSetback * 2);
        const buildableArea = Math.max(0, buildableWidth * buildableLength);
        const occupancyRate = (buildableArea / totalArea) * 100;
        
        return {
          totalArea,
          buildableArea,
          occupancyRate
        };
      } else {
        const buildableWidth = width - (sideSetback * 2);
        const buildableLength = length - frontSetback - backSetback;
        const buildableArea = Math.max(0, buildableWidth * buildableLength);
        const occupancyRate = (buildableArea / totalArea) * 100;
        
        return {
          totalArea,
          buildableArea,
          occupancyRate
        };
      }
    }
  };

  const result = calculateOccupancyRate();

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center pt-24">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Acesso Administrativo</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Usuário</label>
                <input
                  type="text"
                  value={loginData.username}
                  onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Digite seu usuário"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Senha</label>
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Digite sua senha"
                  required
                />
              </div>
              {loginError && (
                <div className="text-red-600 text-sm text-center">{loginError}</div>
              )}
              <Button type="submit" className="w-full">
                Entrar
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 pt-24">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Painel Administrativo</h1>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Button
            onClick={() => setActiveSection('dashboard')}
            variant={activeSection === 'dashboard' ? 'default' : 'outline'}
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Dashboard
          </Button>
          <Button
            onClick={() => setActiveSection('occupancy')}
            variant={activeSection === 'occupancy' ? 'default' : 'outline'}
          >
            <Calculator className="w-4 h-4 mr-2" />
            Taxa de Ocupação
          </Button>
        </div>

        {/* Dashboard */}
        {activeSection === 'dashboard' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Orçamentos Hoje</CardTitle>
                <Calculator className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">+2 desde ontem</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Plantas Criadas</CardTitle>
                <Home className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground">+5 desde ontem</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Visitantes</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156</div>
                <p className="text-xs text-muted-foreground">+12% desde ontem</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Contatos</CardTitle>
                <Settings className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">Novos hoje</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Calculadora de Taxa de Ocupação */}
        {activeSection === 'occupancy' && (
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Calculadora de Taxa de Ocupação</CardTitle>
                <p className="text-gray-600">
                  Calcule a área construída permitida com base nas dimensões do lote e recuos obrigatórios.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Dimensões do Lote */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Dimensões do Lote</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Largura (metros)</label>
                      <input
                        type="number"
                        value={lotData.width}
                        onChange={(e) => setLotData({...lotData, width: e.target.value})}
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Ex: 12"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Comprimento (metros)</label>
                      <input
                        type="number"
                        value={lotData.length}
                        onChange={(e) => setLotData({...lotData, length: e.target.value})}
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Ex: 30"
                      />
                    </div>
                  </div>
                </div>

                {/* Tipo de Lote */}
                <div>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={lotData.isCornerLot}
                      onChange={(e) => setLotData({...lotData, isCornerLot: e.target.checked})}
                      className="rounded"
                    />
                    <span className="font-medium">Lote de Esquina</span>
                  </label>
                  <p className="text-sm text-gray-600 mt-1">
                    Lotes de esquina têm duas frentes (dois lados com recuo de 5 metros)
                  </p>
                </div>

                {/* Método de Cálculo */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Método de Cálculo</h3>
                  <div className="space-y-4">
                    <label className="flex items-center space-x-2">
                      <input
                        type="radio"
                        checked={!lotData.usePercentage}
                        onChange={() => setLotData({...lotData, usePercentage: false})}
                        name="calculationMethod"
                      />
                      <span>Automático (Recuos de Goiás)</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="radio"
                        checked={lotData.usePercentage}
                        onChange={() => setLotData({...lotData, usePercentage: true})}
                        name="calculationMethod"
                      />
                      <span>Manual (Por porcentagem)</span>
                    </label>
                  </div>
                </div>

                {/* Porcentagem Manual */}
                {lotData.usePercentage && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Porcentagem de Ocupação (%)</label>
                    <input
                      type="number"
                      value={lotData.percentage}
                      onChange={(e) => setLotData({...lotData, percentage: e.target.value})}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="Ex: 50"
                      max="100"
                      min="0"
                    />
                  </div>
                )}

                {/* Recuos Automáticos (Goiás) */}
                {!lotData.usePercentage && (
                  <div>
                    <h4 className="font-medium mb-2">Recuos Aplicados (Goiás)</h4>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <ul className="text-sm space-y-1">
                        <li>• Recuo frontal: 5,00m</li>
                        <li>• Recuo de fundo: 1,50m</li>
                        <li>• Recuos laterais: 1,50m cada</li>
                        {lotData.isCornerLot && <li>• <strong>Lote de esquina:</strong> Duas frentes com 5,00m cada</li>}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Resultado */}
                {result && (
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4 text-blue-800">Resultado</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {result.totalArea.toFixed(2)} m²
                        </div>
                        <div className="text-sm text-gray-600">Área Total do Lote</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {result.buildableArea.toFixed(2)} m²
                        </div>
                        <div className="text-sm text-gray-600">Área Construída Permitida</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          {result.occupancyRate.toFixed(1)}%
                        </div>
                        <div className="text-sm text-gray-600">Taxa de Ocupação</div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
