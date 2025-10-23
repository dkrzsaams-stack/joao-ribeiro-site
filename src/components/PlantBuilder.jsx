import React, { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { 
  Home, 
  Building, 
  Ruler, 
  Sparkles, 
  CheckCircle,
  AlertCircle,
  Loader2
} from 'lucide-react';

const PlantBuilder = () => {
  const [selectedFloors, setSelectedFloors] = useState(1);
  const [terrainWidth, setTerrainWidth] = useState('');
  const [terrainLength, setTerrainLength] = useState('');
  const [selectedRooms, setSelectedRooms] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationResult, setGenerationResult] = useState(null);

  const rooms = [
    { id: 'quarto', name: 'Quarto', icon: '🛏️' },
    { id: 'sala', name: 'Sala', icon: '🛋️' },
    { id: 'cozinha', name: 'Cozinha', icon: '👩‍🍳' },
    { id: 'banheiro', name: 'Banheiro', icon: '🚿' },
    { id: 'lavabo', name: 'Lavabo', icon: '🚽' },
    { id: 'servico', name: 'Serviço', icon: '🧹' },
    { id: 'varanda', name: 'Varanda', icon: '🌿' },
    { id: 'escritorio', name: 'Escritório', icon: '💻' },
    { id: 'closet', name: 'Closet', icon: '👔' },
    { id: 'garagem1', name: 'Garagem (1)', icon: '🚗' },
    { id: 'garagem2', name: 'Garagem (2)', icon: '🚙' },
    { id: 'garagem3', name: 'Garagem (3)', icon: '🏎️' },
    { id: 'escaninho', name: 'Escaninho', icon: '📦' },
    { id: 'gourmet_churras', name: 'Gourmet (c/ churras.)', icon: '🍖' },
    { id: 'gourmet_sem_churras', name: 'Gourmet (s/ churras.)', icon: '🍽️' },
    { id: 'piscina', name: 'Piscina', icon: '🏊‍♂️' }
  ];

  const toggleRoom = (roomId) => {
    setSelectedRooms(prev => 
      prev.includes(roomId) 
        ? prev.filter(id => id !== roomId)
        : [...prev, roomId]
    );
  };

  const handleGenerate = async () => {
    // Validações básicas
    if (!terrainWidth || !terrainLength) {
      alert('Por favor, preencha as dimensões do terreno.');
      return;
    }

    if (selectedRooms.length === 0) {
      alert('Por favor, selecione pelo menos um ambiente.');
      return;
    }

    setIsGenerating(true);
    
    // Simular processo de geração (futuramente será substituído pela API de IA)
    try {
      // Preparar dados para envio
      const projectData = {
        floors: selectedFloors,
        terrain: {
          width: parseFloat(terrainWidth),
          length: parseFloat(terrainLength),
          area: parseFloat(terrainWidth) * parseFloat(terrainLength)
        },
        rooms: selectedRooms.map(roomId => {
          const room = rooms.find(r => r.id === roomId);
          return {
            id: roomId,
            name: room.name,
            icon: room.icon
          };
        }),
        timestamp: new Date().toISOString()
      };

      // Simular delay da API
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Simular resposta da API
      setGenerationResult({
        success: true,
        message: 'Projeto configurado com sucesso!',
        data: projectData,
        nextSteps: [
          'Análise de viabilidade do terreno',
          'Geração da planta baixa com IA',
          'Criação do modelo 3D',
          'Envio por email'
        ]
      });

    } catch (error) {
      setGenerationResult({
        success: false,
        message: 'Erro ao processar o projeto. Tente novamente.',
        error: error.message
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const resetForm = () => {
    setSelectedFloors(1);
    setTerrainWidth('');
    setTerrainLength('');
    setSelectedRooms([]);
    setGenerationResult(null);
  };

  if (generationResult) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card className={`shadow-2xl border-0 ${generationResult.success ? 'bg-green-50' : 'bg-red-50'}`}>
          <CardHeader className="text-center pb-6">
            <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
              generationResult.success ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {generationResult.success ? (
                <CheckCircle className="w-8 h-8 text-green-600" />
              ) : (
                <AlertCircle className="w-8 h-8 text-red-600" />
              )}
            </div>
            <CardTitle className={`text-2xl ${generationResult.success ? 'text-green-800' : 'text-red-800'}`}>
              {generationResult.success ? 'Projeto Configurado!' : 'Ops! Algo deu errado'}
            </CardTitle>
            <CardDescription className={generationResult.success ? 'text-green-700' : 'text-red-700'}>
              {generationResult.message}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {generationResult.success && (
              <>
                {/* Resumo do Projeto */}
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Resumo do Projeto</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <Building className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <div className="font-semibold text-blue-800">{generationResult.data.floors} Andar{generationResult.data.floors > 1 ? 'es' : ''}</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <Ruler className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <div className="font-semibold text-green-800">{generationResult.data.terrain.area}m²</div>
                      <div className="text-sm text-green-600">{generationResult.data.terrain.width}m × {generationResult.data.terrain.length}m</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <Home className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <div className="font-semibold text-purple-800">{generationResult.data.rooms.length} Ambientes</div>
                    </div>
                  </div>
                  
                  {/* Ambientes Selecionados */}
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-700 mb-2">Ambientes Incluídos:</h4>
                    <div className="flex flex-wrap gap-2">
                      {generationResult.data.rooms.map((room) => (
                        <Badge key={room.id} variant="secondary" className="text-sm">
                          {room.icon} {room.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Próximos Passos */}
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Sparkles className="w-5 h-5 text-yellow-500 mr-2" />
                    Próximos Passos
                  </h3>
                  <div className="space-y-2">
                    {generationResult.nextSteps.map((step, index) => (
                      <div key={index} className="flex items-center text-gray-700">
                        <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                          {index + 1}
                        </div>
                        {step}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Aviso sobre Funcionalidade */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
                    <div className="text-yellow-800">
                      <p className="font-medium mb-1">Funcionalidade em Desenvolvimento</p>
                      <p className="text-sm">
                        A geração automática de plantas com IA está sendo desenvolvida. 
                        Por enquanto, entre em contato conosco para receber seu projeto personalizado.
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Botões de Ação */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button 
                onClick={resetForm}
                variant="outline"
                size="lg"
                className="px-6"
              >
                🔄 Novo Projeto
              </Button>
              <Button 
                onClick={() => window.open('https://wa.me/5562994571427', '_blank')}
                size="lg"
                className="bg-green-600 hover:bg-green-700 px-6"
              >
                💬 Falar com Arquiteto
              </Button>
            </div>

          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl text-gray-800">Configure Seu Projeto</CardTitle>
          <CardDescription className="text-gray-600">
            Personalize cada detalhe do seu futuro lar
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          
          {/* Número de Andares */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center">
              🏢 Número de Andares
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((floors) => (
                <button 
                  key={floors}
                  onClick={() => setSelectedFloors(floors)}
                  className={`p-4 border-2 rounded-lg transition-all duration-200 text-center ${
                    selectedFloors === floors 
                      ? 'border-blue-500 bg-blue-50 text-blue-700' 
                      : 'border-gray-200 hover:border-blue-500 hover:bg-blue-50'
                  }`}
                >
                  <div className="text-2xl mb-2">
                    {floors === 1 ? '1️⃣' : floors === 2 ? '2️⃣' : '3️⃣'}
                  </div>
                  <div className="font-medium">
                    {floors === 1 ? 'Térreo' : `${floors} Andares`}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Dimensões do Terreno */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center">
              📐 Dimensões do Terreno
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Largura (metros)
                </label>
                <input 
                  type="number" 
                  value={terrainWidth}
                  onChange={(e) => setTerrainWidth(e.target.value)}
                  placeholder="Ex: 12"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Comprimento (metros)
                </label>
                <input 
                  type="number" 
                  value={terrainLength}
                  onChange={(e) => setTerrainLength(e.target.value)}
                  placeholder="Ex: 30"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            {terrainWidth && terrainLength && (
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <span className="text-blue-800 font-medium">
                  Área Total: {(parseFloat(terrainWidth) * parseFloat(terrainLength)).toFixed(1)}m²
                </span>
              </div>
            )}
          </div>

          {/* Seleção de Ambientes */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center">
              🏠 Selecione os Ambientes
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {rooms.map((room) => (
                <button 
                  key={room.id}
                  onClick={() => toggleRoom(room.id)}
                  className={`p-3 border-2 rounded-lg transition-all duration-200 text-center group ${
                    selectedRooms.includes(room.id)
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-blue-500 hover:bg-blue-50'
                  }`}
                >
                  <div className={`text-xl mb-1 transition-transform duration-200 ${
                    selectedRooms.includes(room.id) ? 'scale-110' : 'group-hover:scale-110'
                  }`}>
                    {room.icon}
                  </div>
                  <div className="text-sm font-medium">
                    {room.name}
                  </div>
                  {selectedRooms.includes(room.id) && (
                    <CheckCircle className="w-4 h-4 text-blue-600 mx-auto mt-1" />
                  )}
                </button>
              ))}
            </div>
            {selectedRooms.length > 0 && (
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <span className="text-green-800 font-medium">
                  {selectedRooms.length} ambiente{selectedRooms.length > 1 ? 's' : ''} selecionado{selectedRooms.length > 1 ? 's' : ''}
                </span>
              </div>
            )}
          </div>

          {/* Botão de Ação */}
          <div className="text-center pt-6">
            <Button 
              onClick={handleGenerate}
              disabled={isGenerating}
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold shadow-lg transform hover:scale-105 transition-all duration-200 disabled:transform-none disabled:opacity-70"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Processando...
                </>
              ) : (
                <>
                  🚀 Gerar Planta com IA
                </>
              )}
            </Button>
            <p className="text-sm text-gray-500 mt-3">
              {isGenerating ? 'Configurando seu projeto...' : 'Em breve: Visualização 3D e plantas personalizadas'}
            </p>
          </div>

        </CardContent>
      </Card>
    </div>
  );
};

export default PlantBuilder;
