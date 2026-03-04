import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TOP_AUTHORS_ADULT } from '../constants';
import { User, X, BookOpen, MapPin, MousePointer2 } from 'lucide-react';

const Map: React.FC = () => {
  const [selectedAuthor, setSelectedAuthor] = useState<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initial spread positions
  const positions = [
    { x: '50%', y: '50%' }, { x: '20%', y: '30%' }, { x: '80%', y: '20%' },
    { x: '15%', y: '60%' }, { x: '70%', y: '75%' }, { x: '40%', y: '15%' },
    { x: '85%', y: '50%' }, { x: '35%', y: '80%' }, { x: '60%', y: '55%' },
    { x: '10%', y: '35%' },
  ];

  return (
    <div className="h-screen w-full bg-slate-900 relative overflow-hidden flex flex-col pt-16 md:pt-20">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      <div className="relative z-10 px-4 mb-2 flex justify-between items-end max-w-6xl mx-auto w-full">
        <div>
            <h1 className="text-white text-2xl font-bold flex items-center gap-2">
                <MapPin className="text-emerald-400" /> Mapa Literario
            </h1>
            <p className="text-slate-400 text-sm">Nodos de influencia (Madrid 2024)</p>
        </div>
        <div className="text-slate-500 text-xs flex items-center gap-1 animate-pulse bg-slate-800/50 px-2 py-1 rounded-full border border-slate-700">
            <MousePointer2 size={12} />
            Arrastra los círculos
        </div>
      </div>

      <div ref={containerRef} className="flex-1 relative w-full h-full max-w-6xl mx-auto overflow-hidden touch-none">
        {TOP_AUTHORS_ADULT.map((author, index) => {
            // Increase size for readability: Min 100px, Max around 160px based on loans
            const size = Math.max(100, author.loans / 45); 
            
            // Split name for better fitting
            const names = author.name.split(' ');
            const firstName = names[0];
            const restName = names.slice(1).join(' ');

            return (
                <motion.button
                    key={author.name}
                    drag
                    dragConstraints={containerRef}
                    dragElastic={0.1}
                    dragMomentum={false}
                    layoutId={author.name}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                    whileHover={{ scale: 1.05, zIndex: 50, cursor: 'grab' }}
                    whileDrag={{ scale: 1.1, zIndex: 50, cursor: 'grabbing' }}
                    onClick={() => setSelectedAuthor(author)}
                    style={{ 
                        width: size, 
                        height: size,
                        left: positions[index % positions.length].x,
                        top: positions[index % positions.length].y,
                        position: 'absolute',
                        marginLeft: -size / 2, // Center the circle on the coordinate
                        marginTop: -size / 2,
                    }}
                    className={`rounded-full shadow-2xl flex flex-col items-center justify-center text-center p-1 transition-colors border-4 backdrop-blur-sm
                        ${author.gender === 'M' 
                            ? 'bg-blue-600/90 text-blue-50 border-blue-400/50 hover:bg-blue-600' 
                            : 'bg-pink-600/90 text-pink-50 border-pink-400/50 hover:bg-pink-600'}
                    `}
                >
                    <div className="pointer-events-none flex flex-col items-center justify-center w-full h-full px-2">
                        <span className="font-bold text-sm md:text-lg leading-none mb-1 drop-shadow-md">
                            {firstName}
                        </span>
                        {restName && (
                            <span className="text-xs md:text-sm font-medium leading-tight opacity-90 break-words w-full">
                                {restName}
                            </span>
                        )}
                        <span className="text-[10px] mt-1 opacity-75 font-mono bg-black/20 px-1.5 rounded-full">
                            {(author.loans / 1000).toFixed(1)}k
                        </span>
                    </div>
                </motion.button>
            );
        })}
      </div>

      <AnimatePresence>
        {selectedAuthor && (
            <motion.div 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.2 }}
                onDragEnd={(_, info) => {
                    if (info.offset.y > 100) setSelectedAuthor(null);
                }}
                className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] z-50 md:max-w-md md:left-auto md:right-4 md:bottom-4 md:rounded-3xl md:mb-0"
            >
                <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-6 md:hidden"></div>
                
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900 leading-tight">{selectedAuthor.name}</h3>
                        <span className="text-sm font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-md mt-1 inline-block">{selectedAuthor.origin}</span>
                    </div>
                    <button onClick={() => setSelectedAuthor(null)} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
                        <X size={20} className="text-slate-600" />
                    </button>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
                        <div className="flex items-center gap-2 text-indigo-700 mb-2">
                            <BookOpen size={18} />
                            <span className="text-xs font-bold uppercase tracking-wider">Préstamos</span>
                        </div>
                        <p className="text-3xl font-extrabold text-indigo-900">{selectedAuthor.loans.toLocaleString()}</p>
                    </div>
                    <div className={`p-4 rounded-2xl border ${selectedAuthor.gender === 'M' ? 'bg-blue-50 border-blue-100' : 'bg-pink-50 border-pink-100'}`}>
                        <div className={`flex items-center gap-2 mb-2 ${selectedAuthor.gender === 'M' ? 'text-blue-700' : 'text-pink-700'}`}>
                            <User size={18} />
                            <span className="text-xs font-bold uppercase tracking-wider">Género</span>
                        </div>
                        <p className={`text-xl font-bold ${selectedAuthor.gender === 'M' ? 'text-blue-900' : 'text-pink-900'}`}>
                            {selectedAuthor.gender === 'M' ? 'Masculino' : 'Femenino'}
                        </p>
                    </div>
                </div>
                
                <div className="mt-6 p-4 bg-slate-50 text-sm text-slate-600 rounded-2xl border border-slate-100 italic">
                    "Parte del top de autores que definen el patrón de lectura de Madrid (Gini {0.84})."
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Map;