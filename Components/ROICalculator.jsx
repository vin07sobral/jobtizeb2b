import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

// Funções Helper para formatação
const formatCurrency = (value) => 
  new Intl.NumberFormat('pt-BR', { 
    style: 'currency', 
    currency: 'BRL' 
  }).format(value);

const formatPercent = (value) => 
  new Intl.NumberFormat('pt-BR', { 
    style: 'percent', 
    minimumFractionDigits: 2 
  }).format(value);

function ROICalculator({ isOpen, onClose }) {
  // Estado para os Inputs (valores vazios para o usuário preencher)
  const [custoSoftware, setCustoSoftware] = useState('');
  const [custoTempoTotal, setCustoTempoTotal] = useState('');
  const [mesesVaga, setMesesVaga] = useState('');
  const [salarioVaga, setSalarioVaga] = useState('');
  const [multiplicador, setMultiplicador] = useState('');
  const [eficiencia, setEficiencia] = useState('');

  // Converter strings para números
  const custoSoftwareNum = parseFloat(custoSoftware) || 0;
  const custoTempoTotalNum = parseFloat(custoTempoTotal) || 0;
  const mesesVagaNum = parseFloat(mesesVaga) || 0;
  const salarioVagaNum = parseFloat(salarioVaga) || 0;
  const multiplicadorNum = parseFloat(multiplicador) || 0;
  const eficienciaNum = parseFloat(eficiencia) || 0;

  // Cálculos Derivados
  const custoMensalTempoGasto = mesesVagaNum > 0 ? custoTempoTotalNum / mesesVagaNum : 0;
  const custoMensalOportunidade = salarioVagaNum * multiplicadorNum;
  const custoTotalMensalProblema = custoMensalTempoGasto + custoMensalOportunidade;

  const ganhoEmEficiencia = custoMensalTempoGasto * (eficienciaNum / 100);
  const ganhoEmOportunidade = custoMensalOportunidade;
  const ganhosTotaisMensais = ganhoEmEficiencia + ganhoEmOportunidade;

  const lucroLiquidoMensal = ganhosTotaisMensais - custoSoftwareNum;
  const roiPercentual = custoSoftwareNum > 0 ? (lucroLiquidoMensal / custoSoftwareNum) : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-5xl bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#4A90E2] to-[#FF6B35] p-6 text-white relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <h2 className="text-2xl md:text-3xl font-bold">Calculadora de ROI</h2>
              <p className="text-white/90 mt-2">Jobtize vs. Processo Manual</p>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 max-h-[calc(100vh-200px)] overflow-y-auto">
              <div className="grid md:grid-cols-2 gap-8">
                
                {/* Coluna de Inputs */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-[#2C3E50] mb-4">1. Custos Atuais (Processo Manual)</h4>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Custo total do tempo da equipe Mensal (R$)
                        </label>
                        <input
                          type="number"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#4A90E2] focus:outline-none transition-colors"
                          value={custoTempoTotal}
                          onChange={(e) => setCustoTempoTotal(e.target.value)}
                          placeholder="Ex: 44880"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Meses com a vaga aberta
                        </label>
                        <input
                          type="number"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#4A90E2] focus:outline-none transition-colors"
                          value={mesesVaga}
                          onChange={(e) => setMesesVaga(e.target.value)}
                          placeholder="Ex: 4"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Salário mensal da vaga (R$)
                        </label>
                        <input
                          type="number"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#4A90E2] focus:outline-none transition-colors"
                          value={salarioVaga}
                          onChange={(e) => setSalarioVaga(e.target.value)}
                          placeholder="Ex: 12000"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Multiplicador de custo de oportunidade
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#4A90E2] focus:outline-none transition-colors"
                          value={multiplicador}
                          onChange={(e) => setMultiplicador(e.target.value)}
                          placeholder="Ex: 2.5"
                        />
                        <p className="text-xs text-gray-500 mt-1">Geralmente entre 2 e 3</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-[#2C3E50] mb-4">2. Premissas da Solução (Software)</h4>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Custo Mensal do Software (R$)
                        </label>
                        <input
                          type="number"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#4A90E2] focus:outline-none transition-colors"
                          value={custoSoftware}
                          onChange={(e) => setCustoSoftware(e.target.value)}
                          placeholder="Ex: 15000"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Eficiência ganha (%)
                        </label>
                        <input
                          type="number"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#4A90E2] focus:outline-none transition-colors"
                          value={eficiencia}
                          onChange={(e) => setEficiencia(e.target.value)}
                          placeholder="Ex: 80"
                        />
                        <p className="text-xs text-gray-500 mt-1">Redução de tempo manual</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Coluna de Resultados */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-blue-200">
                  <h3 className="text-xl font-bold text-center text-[#2C3E50] mb-6">Resultados da Simulação</h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-blue-200">
                      <span className="text-gray-700 font-medium">Custo Mensal do Problema:</span>
                      <span className="text-lg font-bold text-[#4A90E2]">
                        {formatCurrency(custoTotalMensalProblema)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-3 border-b border-blue-200">
                      <span className="text-gray-700 font-medium">Investimento (Software):</span>
                      <span className="text-lg font-bold text-[#4A90E2]">
                        {formatCurrency(custoSoftwareNum)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-3 border-b border-blue-200">
                      <span className="text-gray-700 font-medium">Ganhos Totais:</span>
                      <span className="text-lg font-bold text-green-600">
                        {formatCurrency(ganhosTotaisMensais)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center py-3 border-b border-blue-200">
                      <span className="text-gray-700 font-medium">Lucro Líquido Mensal:</span>
                      <span className={`text-lg font-bold ${lucroLiquidoMensal > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatCurrency(lucroLiquidoMensal)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t-2 border-blue-300">
                    <h3 className="text-center text-lg font-semibold text-[#2C3E50] mb-2">
                      ROI MENSAL
                    </h3>
                    <p className="text-center text-5xl font-bold text-green-600">
                      {formatPercent(roiPercentual)}
                    </p>
                  </div>

                  {lucroLiquidoMensal > 0 && (
                    <div className="mt-6 p-4 bg-green-100 border-2 border-green-300 rounded-lg">
                      <p className="text-sm text-green-800 text-center font-medium">
                        💰 Você economiza {formatCurrency(lucroLiquidoMensal)} por mês!
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default ROICalculator;
