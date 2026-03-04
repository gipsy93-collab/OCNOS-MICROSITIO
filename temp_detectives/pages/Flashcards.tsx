
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shuffle, ArrowRight, ArrowLeft, RotateCw, StickyNote } from 'lucide-react';
import { STUDY_FLASHCARDS } from '../constants';
import { Flashcard } from '../types';

const Flashcards: React.FC = () => {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Fisher-Yates shuffle
  const shuffleDeck = () => {
    const shuffled = [...STUDY_FLASHCARDS].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  useEffect(() => {
    shuffleDeck();
  }, []);

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsFlipped(false);
    setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 200);
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsFlipped(false);
    setTimeout(() => {
        setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
    }, 200);
  };

  const currentCard = cards[currentIndex];

  if (!currentCard) return <div className="p-10 text-center">Cargando cartas...</div>;

  return (
    <div className="pt-8 md:pt-24 pb-24 max-w-2xl mx-auto px-4 flex flex-col items-center min-h-[80vh]">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-bold mb-2">
            <StickyNote size={14} />
            Estudio Borrego (2026)
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Flashcards de Datos</h1>
        <p className="text-slate-500 mt-2">Toca la tarjeta para ver la respuesta</p>
      </div>

      <div className="w-full relative perspective-1000 mb-8 flex-1 flex flex-col justify-center">
        <div 
            className="relative w-full aspect-[4/3] md:aspect-[16/9] cursor-pointer group"
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <motion.div
                className="w-full h-full relative preserve-3d transition-all duration-500"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* FRONT */}
                <div className="absolute inset-0 backface-hidden bg-white border-2 border-slate-200 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center hover:border-indigo-300 transition-colors">
                    <span className="absolute top-6 left-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Pregunta #{currentIndex + 1}</span>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight">
                        {currentCard.question}
                    </h2>
                    <div className="absolute bottom-6 text-slate-400 text-sm flex items-center gap-1 animate-pulse">
                        <RotateCw size={14} />
                        Girar
                    </div>
                </div>

                {/* BACK */}
                <div 
                    className="absolute inset-0 backface-hidden bg-indigo-600 text-white rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center"
                    style={{ transform: 'rotateY(180deg)' }}
                >
                    <span className="absolute top-6 left-6 text-xs font-bold text-indigo-300 uppercase tracking-widest">Respuesta</span>
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">{currentCard.answer}</h2>
                    <div className="bg-indigo-700/50 p-4 rounded-xl mb-4 w-full">
                        <p className="text-indigo-100 text-sm md:text-base leading-relaxed">
                            {currentCard.detail}
                        </p>
                    </div>
                    <span className="text-xs font-mono text-indigo-300 bg-indigo-800 px-2 py-1 rounded">
                        Fuente: {currentCard.citation}
                    </span>
                </div>
            </motion.div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 md:gap-8 w-full justify-center">
        <button 
            onClick={handlePrev}
            className="p-4 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-indigo-600 shadow-sm transition-all"
        >
            <ArrowLeft size={24} />
        </button>

        <div className="flex flex-col items-center">
            <span className="font-mono font-bold text-slate-900 text-lg">
                {currentIndex + 1} <span className="text-slate-400">/</span> {cards.length}
            </span>
            <button onClick={shuffleDeck} className="text-xs text-slate-500 flex items-center gap-1 hover:text-indigo-600 mt-1">
                <Shuffle size={12} /> Barajar
            </button>
        </div>

        <button 
            onClick={handleNext}
            className="p-4 rounded-full bg-indigo-600 text-white shadow-lg hover:bg-indigo-700 hover:shadow-indigo-200 hover:-translate-y-1 transition-all"
        >
            <ArrowRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default Flashcards;
