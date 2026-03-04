import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../constants';
import { CheckCircle, XCircle, BrainCircuit, RefreshCw } from 'lucide-react';
import { generateQuizQuestion } from '../services/geminiService';

const Quiz: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [questions, setQuestions] = useState(QUIZ_QUESTIONS);
  const [loadingNew, setLoadingNew] = useState(false);

  const currentQ = questions[currentQuestionIndex];

  const handleOptionClick = (index: number) => {
    if (showExplanation) return;
    setSelectedOption(index);
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedOption(null);
        setShowExplanation(false);
    }
  };

  const fetchNewQuestion = async () => {
    setLoadingNew(true);
    try {
        const newQ = await generateQuizQuestion();
        if (newQ) {
            setQuestions(prev => [...prev, { ...newQ, id: prev.length + 1 }]);
            setCurrentQuestionIndex(questions.length); // Jump to new
            setSelectedOption(null);
            setShowExplanation(false);
        }
    } catch (e) {
        console.error(e);
        alert("Error generando pregunta. Intenta más tarde.");
    }
    setLoadingNew(false);
  };

  return (
    <div className="pt-8 md:pt-24 pb-24 max-w-2xl mx-auto px-4">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden min-h-[400px] flex flex-col">
        <div className="p-8 bg-slate-900 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
                <BrainCircuit className="text-pink-400" />
                <h2 className="font-bold text-xl">Quiz Detective</h2>
            </div>
            <span className="text-sm font-mono text-slate-400">
                {currentQuestionIndex + 1} / {questions.length}
            </span>
        </div>

        <div className="p-8 flex-1 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-slate-900 mb-6">{currentQ.question}</h3>
            
            <div className="space-y-3">
                {currentQ.options.map((option, index) => {
                    let style = "bg-slate-50 border-slate-200 hover:bg-slate-100";
                    if (showExplanation) {
                        if (index === currentQ.correctAnswer) style = "bg-green-100 border-green-300 text-green-800";
                        else if (index === selectedOption) style = "bg-red-100 border-red-300 text-red-800";
                        else style = "opacity-50";
                    }

                    return (
                        <button
                            key={index}
                            onClick={() => handleOptionClick(index)}
                            className={`w-full p-4 text-left rounded-xl border-2 transition-all font-medium flex justify-between items-center ${style}`}
                        >
                            <span>{option}</span>
                            {showExplanation && index === currentQ.correctAnswer && <CheckCircle size={20} className="text-green-600" />}
                            {showExplanation && index === selectedOption && index !== currentQ.correctAnswer && <XCircle size={20} className="text-red-600" />}
                        </button>
                    );
                })}
            </div>

            {showExplanation && (
                <div className="mt-6 p-4 bg-blue-50 text-blue-900 rounded-xl text-sm animate-in fade-in slide-in-from-bottom-2">
                    <span className="font-bold">Dato Clave:</span> {currentQ.explanation}
                </div>
            )}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between">
            <button 
                onClick={fetchNewQuestion} 
                disabled={loadingNew}
                className="text-indigo-600 font-bold text-sm flex items-center gap-2 hover:bg-indigo-50 px-3 py-2 rounded-lg transition-colors"
            >
                <RefreshCw size={16} className={loadingNew ? "animate-spin" : ""} />
                Generar con IA
            </button>
            
            {showExplanation && currentQuestionIndex < questions.length - 1 && (
                <button 
                    onClick={nextQuestion}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700 transition-colors"
                >
                    Siguiente
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;