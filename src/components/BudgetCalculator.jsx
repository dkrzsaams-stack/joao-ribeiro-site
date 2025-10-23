import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { Calculator, Plus, Minus, Info, Trash2, Send } from 'lucide-react';

// --- Constantes e Configurações ---
const CUB_DATA_URL = '/assets/cub_brasil_2024.csv';

const ROOM_SIZES = {
  'quarto': 9, 'sala': 12, 'cozinha': 4, 'banheiro': 2.5, 'lavabo': 1.5,
  'area_servico': 3, 'varanda': 4, 'escritorio': 6, 'closet': 2, 'garagem_1': 12,
  'garagem_2': 24, 'garagem_3': 36, 'escaninho': 1, 'area_gourmet_sem': 15,
  'area_gourmet_com': 20, 'piscina': 25
};

const ROOM_LABELS = {
  'quarto': 'Quarto', 'sala': 'Sala', 'cozinha': 'Cozinha', 'banheiro': 'Banheiro',
  'lavabo': 'Lavabo', 'area_servico': 'Serviço', 'varanda': 'Varanda', 'escritorio': 'Escritório',
  'closet': 'Closet', 'garagem_1': 'Garagem (1)', 'garagem_2': 'Garagem (2)', 'garagem_3': 'Garagem (3)',
  'escaninho': 'Escaninho', 'area_gourmet_sem': 'Gourmet (s/ churras.)', 'area_gourmet_com': 'Gourmet (c/ churras.)',
  'piscina': 'Piscina'
};

const PATTERN_LABELS = {
  'baixo': 'Baixo', 'medio': 'Médio', 'medio_alto': 'Médio-Alto', 'altissimo': 'Altíssimo'
};

// --- Funções de Cálculo ---
const getPatternByArea = (area) => {
  if (area <= 70) return 'baixo';
  if (area <= 150) return 'medio';
  if (area <= 300) return 'medio_alto';
  return 'altissimo';
};

const getCirculationFactor = (pattern) => {
  const factors = { baixo: 0.15, medio: 0.20, medio_alto: 0.20, altissimo: 0.25 };
  return factors[pattern] || 0.20;
};

const getProjectPercentage = (pattern) => {
  return pattern === 'altissimo' ? 0.02 : 0.01;
};

const getCubValue = (stateData, pattern) => {
  if (!stateData) return 0;
  const values = {
    baixo: stateData.padraoBaixo,
    medio: stateData.padraoMedio,
    medio_alto: stateData.padraoAlto,
    altissimo: stateData.padraoAlto * 1.2, // 20% acima do alto
  };
  return values[pattern] || stateData.padraoBaixo;
};

// --- Componente Principal ---
const BudgetCalculator = () => {
  // --- Estados ---
  const [cubData, setCubData] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [totalArea, setTotalArea] = useState('');
  const [email, setEmail] = useState('');
  const [estimatedCost, setEstimatedCost] = useState(null);
  const [calculationMode, setCalculationMode] = useState('total');
  const [rooms, setRooms] = useState([]);
  const [selectedPattern, setSelectedPattern] = useState('');

  // --- Efeitos ---
  useEffect(() => {
    const loadCubData = async () => {
      try {
        const response = await fetch(CUB_DATA_URL);
        const text = await response.text();
        const lines = text.split('\n');
        const data = lines.slice(1).map(line => {
          const [estado, padraoBaixo, padraoMedio, padraoAlto] = line.split(',');
          return {
            estado: estado?.trim(),
            padraoBaixo: parseFloat(padraoBaixo),
            padraoMedio: parseFloat(padraoMedio),
            padraoAlto: parseFloat(padraoAlto),
          };
        }).filter(item => item.estado && !isNaN(item.padraoBaixo));
        setCubData(data);
      } catch (error) {
        console.error('Error loading CUB data:', error);
      }
    };
    loadCubData();
  }, []);

  // --- Manipuladores de Eventos ---
  const handleAddRoom = (roomType) => {
    const newRoom = { id: Date.now(), type: roomType, quantity: 1, customSize: ROOM_SIZES[roomType] };
    setRooms([...rooms, newRoom]);
  };

  const handleRemoveRoom = (roomId) => {
    setRooms(rooms.filter(room => room.id !== roomId));
  };

  const handleUpdateRoom = (roomId, field, value) => {
    setRooms(rooms.map(room => {
      if (room.id === roomId) {
        const parsedValue = field === 'quantity' ? parseInt(value, 10) : parseFloat(value);
        const minSize = ROOM_SIZES[room.type];
        const newValue = field === 'customSize' ? Math.max(parsedValue || minSize, minSize) : parsedValue || 1;
        return { ...room, [field]: newValue };
      }
      return room;
    }));
  };

  const calculateTotalAreaFromRooms = () => rooms.reduce((total, room) => total + (room.customSize * room.quantity), 0);

  const handleCalculate = async () => {
    const isRoomsMode = calculationMode === 'rooms';
    const baseArea = isRoomsMode ? calculateTotalAreaFromRooms() : parseFloat(totalArea);

    // Validações básicas
    if (!selectedState) {
      alert('Por favor, selecione o estado da obra.');
      return;
    }
    
    if (!email || !email.includes('@')) {
      alert('Por favor, insira um e-mail válido.');
      return;
    }

    if (!baseArea || baseArea <= 0) {
      alert('Por favor, insira uma área válida maior que zero.');
      return;
    }

    if (isRoomsMode && rooms.length === 0) {
      alert('No modo "Por Ambientes", por favor, adicione pelo menos um ambiente.');
      return;
    }

    // Validação de área mínima com mensagem informativa
    if (baseArea < 30) {
      const confirmSmallArea = window.confirm(
        `Área informada: ${baseArea}m²\n\n` +
        'Esta é uma área pequena para construção. Projetos muito pequenos podem ter custos proporcionalmente maiores.\n\n' +
        'Deseja continuar com o cálculo mesmo assim?'
      );
      if (!confirmSmallArea) {
        return;
      }
    }

    const pattern = isRoomsMode ? selectedPattern : getPatternByArea(baseArea);
    if (isRoomsMode && !pattern) {
        alert('Por favor, selecione um Padrão Construtivo para o cálculo por ambientes.');
        return;
    }

    const circulationFactor = isRoomsMode ? getCirculationFactor(pattern) : 0;
    const finalArea = baseArea * (1 + circulationFactor);

    const stateData = cubData.find(item => item.estado === selectedState);
    if (!stateData) {
      alert('Dados do CUB não encontrados para o estado selecionado.');
      return;
    }

    const cubValue = getCubValue(stateData, pattern);
    const totalCost = cubValue * finalArea;
    const projectPercentage = getProjectPercentage(pattern);
    const projectCost = totalCost * projectPercentage;

    setEstimatedCost({ total: totalCost, project: projectCost, pattern, area: finalArea });

    // Envio de e-mail via `mailto`
    sendEmail({ selectedState, pattern, finalArea, totalCost, projectCost, email, rooms, calculationMode });
  };

  const sendEmail = (data) => {
    const { selectedState, pattern, finalArea, totalCost, projectCost, email, rooms, calculationMode } = data;

    const roomsDetails = calculationMode === 'rooms' ? 
      `\n📋 DETALHAMENTO DOS AMBIENTES:\n${rooms.map(room => 
        `• ${room.quantity}x ${ROOM_LABELS[room.type]} - ${room.customSize}m² cada (Total: ${(room.quantity * room.customSize).toFixed(1)}m²)`
      ).join('\n')}` : 
      `\n📏 ESPECIFICAÇÃO:\n• Área Total: ${totalArea}m²`;

    const emailBody = `
🏭 FICHA TÉCNICA - ORÇAMENTO ESTIMADO
João Ribeiro Arquitetura

════════════════════════════

📍 LOCALIZAÇÃO: ${selectedState}
🏠 PADRÃO: ${PATTERN_LABELS[pattern]}
📏 ÁREA TOTAL (com circulação): ${finalArea.toFixed(2)}m²
${roomsDetails}

════════════════════════════

💰 ORÇAMENTO DA OBRA:
R$ ${totalCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}

🎨 ORÇAMENTO DO PROJETO ARQUITETÔNICO:
R$ ${projectCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}

════════════════════════════

⚠️ IMPORTANTE:
• Valores estimativos baseados no CUB.
• Sujeitos a alterações após reunião técnica.

════════════════════════════

Cliente: ${email}
Data: ${new Date().toLocaleDateString('pt-BR')}
    `;
    
    const mailtoLink = `mailto:joaob_mx@hotmail.com?subject=📋 Orçamento Estimado - ${selectedState} - ${finalArea.toFixed(0)}m²&body=${encodeURIComponent(emailBody)}`;
    window.open(mailtoLink, '_blank');
  };

  // --- Renderização ---
  return (
    <Card className="max-w-4xl mx-auto my-8 p-4 md:p-6 shadow-lg border-gray-200">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-bold text-gray-800">Calculadora de Orçamento</CardTitle>
        <CardDescription className="text-gray-500">
          Estime o custo da sua obra e projeto com base no CUB (Custo Unitário Básico).
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* --- Seção de Inputs Principais --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
          <div>
            <Label htmlFor="state" className="font-semibold">Estado *</Label>
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger><SelectValue placeholder="Selecione o estado da obra" /></SelectTrigger>
              <SelectContent>{cubData.map(item => <SelectItem key={item.estado} value={item.estado}>{item.estado}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="email" className="font-semibold">Seu Melhor E-mail *</Label>
            <Input id="email" type="email" placeholder="ex: seuemail@dominio.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
        </div>

        {/* --- Seletor de Modo de Cálculo --- */}
        <div className="text-center space-y-2">
            <Label className="font-semibold text-gray-700">Como prefere calcular?</Label>
            <div className="flex justify-center rounded-md p-1 bg-gray-100">
                <Button variant={calculationMode === 'total' ? 'default' : 'outline'} onClick={() => setCalculationMode('total')} className={`flex-1 ${calculationMode === 'total' ? 'bg-black text-white hover:bg-black' : 'hover:bg-gray-200'}`}>Pela Área Total</Button>
                <Button variant={calculationMode === 'rooms' ? 'default' : 'outline'} onClick={() => setCalculationMode('rooms')} className={`flex-1 ${calculationMode === 'rooms' ? 'bg-black text-white hover:bg-black' : 'hover:bg-gray-200'}`}>Por Ambientes</Button>
            </div>
        </div>

        {/* --- Modo Área Total --- */}
        {calculationMode === 'total' && (
          <div className="p-4 border-dashed border-2 border-gray-200 rounded-lg">
            <Label htmlFor="area" className="font-semibold">Qual a Área Total Construída (m²)? *</Label>
            <Input 
              id="area" 
              type="number" 
              placeholder="Ex: 120" 
              value={totalArea} 
              onChange={e => setTotalArea(e.target.value)} 
              className="mt-2"
              step="0.1"
            />
            {totalArea && parseFloat(totalArea) < 30 && (
              <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-md">
                <p className="text-sm text-red-800 flex items-center">
                  <Info className="inline w-4 h-4 mr-2" />
                  <strong>Atenção:</strong> Área abaixo do mínimo legal de 30m² estabelecido pela norma. Não é possível construir uma residência com área inferior a este valor.
                </p>
              </div>
            )}
            <p className="text-xs text-gray-500 mt-2 flex items-center"><Info className="inline w-3 h-3 mr-1.5" /> O padrão construtivo (Baixo, Médio, Alto) será definido automaticamente.</p>
          </div>
        )}

        {/* --- Modo por Ambientes --- */}
        {calculationMode === 'rooms' && (
          <div className="p-4 border-dashed border-2 border-gray-200 rounded-lg space-y-6">
            <div>
                <Label htmlFor="pattern" className="font-semibold">Qual o Padrão Construtivo? *</Label>
                <Select value={selectedPattern} onValueChange={setSelectedPattern}>
                    <SelectTrigger><SelectValue placeholder="Selecione o padrão desejado" /></SelectTrigger>
                    <SelectContent>
                        {Object.entries(PATTERN_LABELS).map(([key, label]) => <SelectItem key={key} value={key}>{label}</SelectItem>)}
                    </SelectContent>
                </Select>
                <p className="text-xs text-gray-500 mt-2 flex items-center"><Info className="inline w-3 h-3 mr-1.5" />Isto afetará a estimativa da área de circulação (corredores, etc).</p>
            </div>
            <div>
                <Label className="font-semibold">Adicione os Ambientes do Projeto</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                    {Object.entries(ROOM_LABELS).map(([type, label]) => (
                        <Button key={type} variant="outline" size="sm" onClick={() => handleAddRoom(type)}><Plus size={14} className="mr-1" />{label}</Button>
                    ))}
                </div>
            </div>
            {rooms.length > 0 && (
              <div className="space-y-3 pt-4 border-t">
                <Label className="font-semibold">Ambientes Adicionados</Label>
                {rooms.map(room => (
                  <div key={room.id} className="flex flex-col md:grid md:grid-cols-[1fr_auto_auto_auto] items-start md:items-center gap-3 p-3 rounded-md bg-gray-50">
                    <Badge variant="secondary" className="mb-2 md:mb-0">{ROOM_LABELS[room.type]}</Badge>
                    
                    {/* Mobile: Stack controls vertically */}
                    <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                      <div className="flex items-center gap-2">
                        <Label htmlFor={`qty-${room.id}`} className="text-sm min-w-[30px]">Qtd:</Label>
                        <div className="flex items-center border rounded-md">
                          <Button 
                            type="button"
                            variant="ghost" 
                            size="sm" 
                            className="h-10 w-10 p-0"
                            onClick={() => handleUpdateRoom(room.id, 'quantity', Math.max(1, room.quantity - 1))}
                          >
                            <Minus size={16} />
                          </Button>
                          <Input 
                            id={`qty-${room.id}`} 
                            type="number" 
                            min="1" 
                            value={room.quantity} 
                            onChange={e => handleUpdateRoom(room.id, 'quantity', e.target.value)} 
                            className="w-16 h-10 text-center border-0 focus:ring-0"
                          />
                          <Button 
                            type="button"
                            variant="ghost" 
                            size="sm" 
                            className="h-10 w-10 p-0"
                            onClick={() => handleUpdateRoom(room.id, 'quantity', room.quantity + 1)}
                          >
                            <Plus size={16} />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Label htmlFor={`area-${room.id}`} className="text-sm min-w-[60px]">Área(m²):</Label>
                        <div className="flex items-center border rounded-md">
                          <Button 
                            type="button"
                            variant="ghost" 
                            size="sm" 
                            className="h-10 w-10 p-0"
                            onClick={() => handleUpdateRoom(room.id, 'customSize', Math.max(ROOM_SIZES[room.type], room.customSize - 0.5))}
                          >
                            <Minus size={16} />
                          </Button>
                          <Input 
                            id={`area-${room.id}`} 
                            type="number" 
                            step="0.5" 
                            min={ROOM_SIZES[room.type]} 
                            value={room.customSize} 
                            onChange={e => handleUpdateRoom(room.id, 'customSize', e.target.value)} 
                            className="w-20 h-10 text-center border-0 focus:ring-0"
                          />
                          <Button 
                            type="button"
                            variant="ghost" 
                            size="sm" 
                            className="h-10 w-10 p-0"
                            onClick={() => handleUpdateRoom(room.id, 'customSize', room.customSize + 0.5)}
                          >
                            <Plus size={16} />
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-10 w-10 self-end md:justify-self-end" 
                      onClick={() => handleRemoveRoom(room.id)}
                    >
                      <Trash2 size={16} className="text-red-500" />
                    </Button>
                  </div>
                ))}
                <div className="text-right font-bold text-gray-700 pt-2"> Área dos Ambientes: {calculateTotalAreaFromRooms().toFixed(2)}m²</div>
              </div>
            )}
          </div>
        )}

        {/* --- Botão de Cálculo --- */}
        <div className="pt-6 border-t">
            <Button onClick={handleCalculate} className="w-full text-lg font-bold" size="lg">
                <Calculator className="mr-2" /> Calcular Orçamento e Enviar
            </Button>
        </div>

        {/* --- Seção de Resultados --- */}
        {estimatedCost && (
          <Card className="bg-gray-50 border-green-200 shadow-md">
            <CardHeader>
              <CardTitle className="text-center text-green-800">Orçamento Estimado</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-center">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Custo Estimado da Obra</p>
                  <p className="text-2xl font-bold text-gray-800">R$ {estimatedCost.total.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Valor do Projeto Arquitetônico ({getProjectPercentage(estimatedCost.pattern) * 100}%)</p>
                  <p className="text-2xl font-bold text-green-600">R$ {estimatedCost.project.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                </div>
              </div>
              <div className="text-xs text-gray-500 pt-4">
                Cálculo para uma área de <strong>{estimatedCost.area.toFixed(2)} m²</strong> com padrão <strong>{PATTERN_LABELS[estimatedCost.pattern]}</strong> no estado de <strong>{selectedState}</strong>.
                O e-mail com o detalhamento foi aberto em uma nova aba para ser enviado.
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
};

export default BudgetCalculator;
