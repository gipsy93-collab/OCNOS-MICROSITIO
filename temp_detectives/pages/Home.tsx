import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, Book, ArrowRight } from 'lucide-react';
import { GLOBAL_STATS } from '../constants';
import { motion } from 'framer-motion';

const StatCard = ({ label, value, icon, color }: { label: string; value: string; icon: React.ReactNode; color: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={`p-6 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center space-x-4`}
  >
    <div className={`p-3 rounded-full ${color} text-white`}>{icon}</div>
    <div>
      <p className="text-sm text-slate-500 font-medium uppercase tracking-wide">{label}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
    </div>
  </motion.div>
);

const Home: React.FC = () => {
  return (
    <div className="pt-8 pb-24 md:pt-24 max-w-4xl mx-auto px-4 space-y-12">
      {/* Hero */}
      <section className="text-center space-y-6">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold"
        >
          Datos oficiales Madrid 2024
        </motion.div>
        <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight"
        >
          ¿Qué leen realmente<br/><span className="text-indigo-600">los madrileños?</span>
        </motion.h1>
        <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
        >
          Únete al equipo de detectives de datos. Analizamos más de 2.6 millones de préstamos bibliotecarios para descubrir los misterios de la lectura pública.
        </motion.p>
        
        <div className="flex justify-center gap-4 pt-4">
            <Link to="/actividades" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                Empezar Investigación
            </Link>
            <Link to="/doi" className="bg-white text-slate-700 border border-slate-200 px-8 py-3 rounded-xl font-bold hover:bg-slate-50 transition-all">
                Ver Informe
            </Link>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid md:grid-cols-3 gap-6">
        <StatCard 
            label="Préstamos Adultos" 
            value={(GLOBAL_STATS.adultLoans / 1000000).toFixed(2) + "M"} 
            icon={<Book size={24} />} 
            color="bg-blue-500" 
        />
        <StatCard 
            label="Concentración (Gini)" 
            value={GLOBAL_STATS.adultGini.toString()} 
            icon={<TrendingUp size={24} />} 
            color="bg-emerald-500" 
        />
        <StatCard 
            label="Préstamos Infantiles" 
            value={(GLOBAL_STATS.childLoans / 1000).toFixed(0) + "k"} 
            icon={<Users size={24} />} 
            color="bg-amber-500" 
        />
      </section>

      {/* Teaser Section */}
      <section className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold">El Fenómeno Thriller</h2>
                <p className="text-slate-300 max-w-md">El 42% de los libros prestados son thrillers. ¿Por qué nos gusta tanto el misterio? Simula escenarios con nuestra IA.</p>
            </div>
            <Link to="/actividades/simulador" className="flex items-center bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
                Abrir Simulador <ArrowRight className="ml-2" size={20} />
            </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;