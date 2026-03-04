
import React from 'react';
import { Link } from 'react-router-dom';
import { Sliders, Map as MapIcon, BrainCircuit, StickyNote } from 'lucide-react';
import { motion } from 'framer-motion';

const ActivityCard = ({ to, title, desc, icon, color, delay }: any) => (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
    >
        <Link to={to} className="block group h-full">
            <div className={`h-full bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden`}>
                <div className={`absolute top-0 right-0 w-32 h-32 ${color} opacity-10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500`}></div>
                <div className={`w-12 h-12 rounded-xl ${color} text-white flex items-center justify-center mb-4 shadow-md`}>
                    {icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
            </div>
        </Link>
    </motion.div>
);

const Activities: React.FC = () => {
  return (
    <div className="pt-8 md:pt-24 pb-24 max-w-4xl mx-auto px-4">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900">Laboratorio de Actividades</h1>
        <p className="text-slate-600 mt-2">Herramientas interactivas para analizar los datos de lectura.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <ActivityCard 
            to="/actividades/simulador"
            title="Simulador de Préstamos"
            desc="Usa Gemini AI para predecir cómo cambiarían los préstamos modificando variables como el género o la nacionalidad."
            icon={<Sliders size={24} />}
            color="bg-indigo-600"
            delay={0.1}
        />
        <ActivityCard 
            to="/actividades/mapa"
            title="Mapa de Influencia"
            desc="Visualiza la red de autores más prestados y explora sus estadísticas individuales en un gráfico interactivo."
            icon={<MapIcon size={24} />}
            color="bg-emerald-500"
            delay={0.2}
        />
        <ActivityCard 
            to="/actividades/flashcards"
            title="Flashcards del Estudio"
            desc="Memoriza los datos clave del artículo de Borrego (2026): autores, brechas y estadísticas en formato Anki."
            icon={<StickyNote size={24} />}
            color="bg-amber-500"
            delay={0.3}
        />
        <ActivityCard 
            to="/actividades/quiz"
            title="Quiz Gamificado"
            desc="Pon a prueba tu conocimiento sobre los hábitos lectores de Madrid. Preguntas generadas por IA."
            icon={<BrainCircuit size={24} />}
            color="bg-pink-500"
            delay={0.4}
        />
      </div>
    </div>
  );
};

export default Activities;
