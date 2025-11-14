import React, { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, Trash2 } from "lucide-react";
import { supabase } from "@/supabaseClient"; // Assumindo que o cliente Supabase está em src/supabaseClient.js ou .ts

// --- Tipos de Dados ---
const TIPOS_PROJETO = [
  { value: "Por Ambiente", label: "Por Ambiente" },
  { value: "Residencial Completo", label: "Residencial Completo" },
  { value: "Comercial Completo", label: "Comercial Completo" },
];

// --- Componente Principal ---
export default function BudgetCalculator() {
  const [loading, setLoading] = useState(true);
  const [precosAmbiente, setPrecosAmbiente] = useState([]);
  const [tipoProjeto, setTipoProjeto] = useState(TIPOS_PROJETO[0].value);
  const [ambientesSelecionados, setAmbientesSelecionados] = useState([]);
  const [descontoPercentual, setDescontoPercentual] = useState(0);

  // 1. Busca de Preços no Supabase
  useEffect(() => {
    async function fetchPrecos() {
      setLoading(true);
      const { data, error } = await supabase
        .from("precos_ambiente")
        .select("nome_ambiente, valor_m2");

      if (error) {
        console.error("Erro ao buscar preços:", error);
        // Em caso de erro, definimos um array vazio para não travar a aplicação
        setPrecosAmbiente([]);
      } else {
        setPrecosAmbiente(data);
      }
      setLoading(false);
    }
    fetchPrecos();
  }, []);

  // Mapeamento de ambientes para o Select
  const ambientesDisponiveis = useMemo(() => {
    return precosAmbiente
      .filter(p => p.nome_ambiente !== "Residencial Completo" && p.nome_ambiente !== "Comercial Completo")
      .map(p => ({
        label: p.nome_ambiente,
        value: p.nome_ambiente,
        valorBase: p.valor_m2,
      }));
  }, [precosAmbiente]);

  // 2. Funções de Gerenciamento de Ambientes
  const handleAddAmbiente = () => {
    if (ambientesDisponiveis.length > 0) {
      const novoAmbiente = {
        id: Date.now(), // ID temporário para o React
        nome: ambientesDisponiveis[0].value,
        area: 0,
        valorBase: ambientesDisponiveis[0].valorBase,
        valorAjustado: null, // Valor opcional para ajuste manual
      };
      setAmbientesSelecionados([...ambientesSelecionados, novoAmbiente]);
    }
  };

  const handleRemoveAmbiente = (id) => {
    setAmbientesSelecionados(ambientesSelecionados.filter(a => a.id !== id));
  };

  const handleAmbienteChange = (id, field, value) => {
    setAmbientesSelecionados(ambientesSelecionados.map(ambiente => {
      if (ambiente.id === id) {
        if (field === "nome") {
          const novoValorBase = ambientesDisponiveis.find(a => a.value === value)?.valorBase || 0;
          return { ...ambiente, nome: value, valorBase: novoValorBase, valorAjustado: null };
        }
        if (field === "area") {
          return { ...ambiente, area: parseFloat(value) || 0 };
        }
        if (field === "valorAjustado") {
          // Implementa a lógica da planilha: SE(D7>0; D7; C7)
          // Se o valor ajustado for > 0, ele será usado. Caso contrário, usa o valor base.
          const valor = parseFloat(value);
          return { ...ambiente, valorAjustado: valor > 0 ? valor : null };
        }
      }
      return ambiente;
    }));
  };

  // 3. Lógica de Cálculo (useMemo para otimização)
  const { subtotalBruto, valorDesconto, valorFinal } = useMemo(() => {
    let subtotal = 0;

    if (tipoProjeto === "Por Ambiente") {
      // Cálculo para "Por Ambiente"
      subtotal = ambientesSelecionados.reduce((acc, ambiente) => {
        // Lógica: B7 * SE(D7>0; D7; C7)
        const valorM2 = ambiente.valorAjustado !== null ? ambiente.valorAjustado : ambiente.valorBase;
        return acc + (ambiente.area * valorM2);
      }, 0);
    } else {
      // Cálculo para "Residencial Completo" ou "Comercial Completo"
      // Lógica: B10 * PROCV("Tipo de Projeto"; 'Base de Preços'!A:B; 2; FALSO)
      const precoCompleto = precosAmbiente.find(p => p.nome_ambiente === tipoProjeto)?.valor_m2 || 0;
      const areaTotal = ambientesSelecionados.reduce((acc, ambiente) => acc + ambiente.area, 0);
      subtotal = areaTotal * precoCompleto;
    }

    const desconto = subtotal * (descontoPercentual / 100);
    const final = subtotal - desconto;

    return {
      subtotalBruto: subtotal,
      valorDesconto: desconto,
      valorFinal: final,
    };
  }, [tipoProjeto, ambientesSelecionados, descontoPercentual, precosAmbiente]);

  // --- Renderização ---
  if (loading) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Calculadora de Orçamento</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center items-center h-40">
          <Loader2 className="mr-2 h-8 w-8 animate-spin" />
          <p>Carregando dados de preços...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">
          Calculadora de Orçamento de Interiores
        </CardTitle>
        <Badge variant="secondary">Beta</Badge>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6">
          {/* Seleção do Tipo de Projeto */}
          <div className="space-y-2">
            <Label htmlFor="tipoProjeto">Tipo de Cálculo</Label>
            <Select value={tipoProjeto} onValueChange={setTipoProjeto}>
              <SelectTrigger id="tipoProjeto">
                <SelectValue placeholder="Selecione o tipo de cálculo" />
              </SelectTrigger>
              <SelectContent>
                {TIPOS_PROJETO.map(tipo => (
                  <SelectItem key={tipo.value} value={tipo.value}>
                    {tipo.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Tabela de Ambientes (Visível apenas para "Por Ambiente") */}
          {tipoProjeto === "Por Ambiente" && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Ambientes</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ambiente</TableHead>
                    <TableHead className="w-[150px]">Área (m²)</TableHead>
                    <TableHead className="w-[150px]">Valor Base (R$/m²)</TableHead>
                    <TableHead className="w-[150px]">Valor Ajustado (R$/m²)</TableHead>
                    <TableHead className="w-[150px] text-right">Subtotal (R$)</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ambientesSelecionados.map(ambiente => {
                    const valorM2 = ambiente.valorAjustado !== null ? ambiente.valorAjustado : ambiente.valorBase;
                    const subtotal = ambiente.area * valorM2;

                    return (
                      <TableRow key={ambiente.id}>
                        <TableCell>
                          <Select
                            value={ambiente.nome}
                            onValueChange={(value) => handleAmbienteChange(ambiente.id, "nome", value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {ambientesDisponiveis.map(disp => (
                                <SelectItem key={disp.value} value={disp.value}>
                                  {disp.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            value={ambiente.area}
                            onChange={(e) => handleAmbienteChange(ambiente.id, "area", e.target.value)}
                            min="0"
                          />
                        </TableCell>
                        <TableCell className="text-center">
                          {ambiente.valorBase.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            value={ambiente.valorAjustado || ""}
                            onChange={(e) => handleAmbienteChange(ambiente.id, "valorAjustado", e.target.value)}
                            placeholder={ambiente.valorBase.toFixed(2)}
                            min="0"
                          />
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          R$ {subtotal.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" onClick={() => handleRemoveAmbiente(ambiente.id)}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
              <Button onClick={handleAddAmbiente} variant="outline">
                Adicionar Ambiente
              </Button>
            </div>
          )}

          {/* Área Total (Visível para "Completo") */}
          {(tipoProjeto === "Residencial Completo" || tipoProjeto === "Comercial Completo") && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Área Total do Projeto</h3>
              <div className="flex items-end gap-4">
                <div className="flex-1">
                  <Label htmlFor="areaTotal">Área Total (m²)</Label>
                  <Input
                    id="areaTotal"
                    type="number"
                    value={ambientesSelecionados[0]?.area || 0}
                    onChange={(e) => {
                      const area = parseFloat(e.target.value) || 0;
                      if (ambientesSelecionados.length === 0) {
                        setAmbientesSelecionados([{ id: 1, nome: "Total", area: area, valorBase: 0, valorAjustado: null }]);
                      } else {
                        handleAmbienteChange(ambientesSelecionados[0].id, "area", area);
                      }
                    }}
                    min="0"
                  />
                </div>
                <div className="flex-1">
                  <Label>Valor Base (R$/m²)</Label>
                  <p className="text-2xl font-bold">
                    R$ {precosAmbiente.find(p => p.nome_ambiente === tipoProjeto)?.valor_m2.toFixed(2) || "0.00"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Resumo do Orçamento */}
          <div className="space-y-4 pt-4 border-t">
            <h3 className="text-lg font-semibold">Resumo</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex justify-between">
                <Label>Subtotal Bruto:</Label>
                <span className="font-bold">R$ {subtotalBruto.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <Label htmlFor="desconto">Desconto (%)</Label>
                <Input
                  id="desconto"
                  type="number"
                  className="w-20 text-right"
                  value={descontoPercentual}
                  onChange={(e) => setDescontoPercentual(parseFloat(e.target.value) || 0)}
                  min="0"
                  max="100"
                />
              </div>
              <div className="flex justify-between">
                <Label>Valor do Desconto:</Label>
                <span className="font-bold text-red-500">- R$ {valorDesconto.toFixed(2)}</span>
              </div>
              <div className="flex justify-between col-span-2 border-t pt-2">
                <Label className="text-xl">VALOR FINAL DO PROJETO:</Label>
                <span className="text-xl font-extrabold text-green-500">R$ {valorFinal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Botão para Salvar Orçamento (Futura Implementação) */}
          <Button disabled className="w-full">
            Salvar Orçamento (Em Breve)
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
