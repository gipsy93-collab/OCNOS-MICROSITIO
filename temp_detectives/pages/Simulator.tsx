import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Sliders, Sparkles, Loader2 } from 'lucide-react';
import { GLOBAL_STATS } from '../constants';
import { simulateLoans } from '../services/geminiService';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Simulator: React.FC = () => {
  const [malePercent, setMalePercent] = useState(62);
  const [spainPercent, setSpainPercent] = useState(44);
  const [thrillerPercent, setThrillerPercent] = useState(42);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSimulate = async () => {
    setLoading(true);
    try {
        const data = await simulateLoans(malePercent, spainPercent, thrillerPercent);
        setResult(data);
    } catch (e) {
        console.error(e);
        // Fallback for demo if API fails
        setResult({
            totalLoans: GLOBAL_STATS.adultLoans * (1 + (thrillerPercent - 42)/100),
            topAuthors: ["Juan Gómez-Jurado", "Carmen Mola", "Autor Simulado"],
            topGenres: ["Thriller", "Novela Negra"],
            analysis: "Error de conexión: Se muestran datos locales calculados."
        });
    }
    setLoading(false);
  };

  const chartData = {
    labels: ['Actual (2024)', 'Simulado'],
    datasets: [
      {
        label: 'Préstamos Totales (Estimado)',
        data: [1770833, result?.totalLoans || 0],
        backgroundColor: ['rgba(99, 102, 241, 0.5)', 'rgba(245, 158, 11, 0.5)'],
        borderColor: ['rgb(99, 102, 241)', 'rgb(245, 158, 11)'],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:pt-24 pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-2">
          <Sliders className="text-indigo-600" /> Simulador de Lectura
        </h1>
        <p className="text-slate-600">Ajusta las variables sociodemográficas y deja que Gemini IA prediga el comportamiento lector.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="font-semibold text-lg border-b pb-2">Parámetros de Entrada</h2>
          
          <div className="space-y-2">
            <label className="flex justify-between text-sm font-medium">
              <span>Autores Hombres</span>
              <span className="text-indigo-600">{malePercent}%</span>
            </label>
            <input 
              type="range" min="0" max="100" value={malePercent} 
              onChange={(e) => setMalePercent(parseInt(e.target.value))}
              className="w-full accent-indigo-600 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <label className="flex justify-between text-sm font-medium">
              <span>Autores Españoles</span>
              <span className="text-indigo-600">{spainPercent}%</span>
            </label>
            <input 
              type="range" min="0" max="100" value={spainPercent} 
              onChange={(e) => setSpainPercent(parseInt(e.target.value))}
              className="w-full accent-indigo-600 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <label className="flex justify-between text-sm font-medium">
              <span>Género Thriller</span>
              <span className="text-indigo-600">{thrillerPercent}%</span>
            </label>
            <input 
              type="range" min="0" max="100" value={thrillerPercent} 
              onChange={(e) => setThrillerPercent(parseInt(e.target.value))}
              className="w-full accent-indigo-600 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <button 
            onClick={handleSimulate}
            disabled={loading}
            className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
            {loading ? 'Consultando Gemini...' : 'Simular Escenario'}
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 min-h-[300px] flex flex-col justify-center">
            {!result ? (
                <div className="text-center text-slate-400">
                    <Sliders className="mx-auto mb-2 opacity-50" size={48} />
                    <p>Modifica los valores y pulsa Simular</p>
                </div>
            ) : (
                <div className="space-y-4 animate-in fade-in zoom-in duration-500">
                    <div className="h-48">
                        <Bar options={{ maintainAspectRatio: false }} data={chartData} />
                    </div>
                    <div className="bg-indigo-50 p-4 rounded-lg">
                        <h3 className="font-bold text-indigo-900 text-sm mb-2">Análisis de IA:</h3>
                        <p className="text-indigo-800 text-sm italic">"{result.analysis}"</p>
                    </div>
                    <div>
                        <h4 className="text-xs font-bold text-slate-500 uppercase">Top 3 Autores Predichos:</h4>
                        <ul className="text-sm list-disc list-inside text-slate-700 mt-1">
                            {result.topAuthors?.map((a: string, i: number) => <li key={i}>{a}</li>)}
                        </ul>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Simulator;