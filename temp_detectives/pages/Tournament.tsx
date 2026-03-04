import React, { useState, useEffect } from 'react';
import { Trophy, Users, Clock } from 'lucide-react';
import { LeaderboardEntry } from '../types';

const Tournament: React.FC = () => {
  // Mock Realtime Data for the "KV" request
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([
    { id: '1', username: 'AnaLector', score: 1250, prediction: 'Roberto Santiago' },
    { id: '2', username: 'LibroWorm', score: 980, prediction: 'Geronimo Stilton' },
    { id: '3', username: 'DataNerd', score: 850, prediction: 'J.K. Rowling' },
  ]);

  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    const timer = setInterval(() => {
        setTimeLeft(t => t > 0 ? t - 1 : 30);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pt-8 md:pt-24 pb-24 max-w-2xl mx-auto px-4">
      <div className="bg-slate-900 text-white rounded-3xl p-8 mb-8 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-amber-600"></div>
        <Trophy className="mx-auto text-amber-400 mb-4" size={48} />
        <h1 className="text-3xl font-bold mb-2">Copa de Predicción 2024</h1>
        <p className="text-slate-400 mb-6">¿Quién será el #1 en Infantil este mes?</p>
        
        <div className="flex justify-center gap-8 text-sm font-mono">
            <div className="flex items-center gap-2">
                <Clock size={16} className="text-amber-400" />
                <span>00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</span>
            </div>
            <div className="flex items-center gap-2">
                <Users size={16} className="text-emerald-400" />
                <span>124 Online</span>
            </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-700">Clasificación en Vivo</h3>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full animate-pulse">● Live</span>
        </div>
        <ul>
            {leaderboard.map((entry, i) => (
                <li key={entry.id} className="flex items-center justify-between p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${i === 0 ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>
                            {i + 1}
                        </span>
                        <div>
                            <p className="font-bold text-slate-900">{entry.username}</p>
                            <p className="text-xs text-slate-500">Predicción: {entry.prediction}</p>
                        </div>
                    </div>
                    <span className="font-mono font-bold text-indigo-600">{entry.score} pts</span>
                </li>
            ))}
        </ul>
      </div>
      
      <div className="mt-8 text-center">
        <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all transform hover:scale-105">
            Unirse a la Sala
        </button>
        <p className="text-xs text-slate-400 mt-4">Powered by Vercel KV (Mock Mode)</p>
      </div>
    </div>
  );
};

export default Tournament;