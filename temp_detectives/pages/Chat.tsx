import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';
import { chatWithDetective } from '../services/geminiService';

const Chat: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: '¡Hola! Me encanta que te pases por aquí. Tengo los datos sobre lo que leen los madrileños y, sinceramente, hay algunas cosas fascinantes que me gustaría compartir contigo. ¿Qué te apetece saber?', timestamp: Date.now() }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Transform history for API (using current messages state which doesn't include the new userMsg yet, which is correct for history)
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      
      const responseText = await chatWithDetective(history, userMsg.text);
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText || "Hubo un error al procesar los datos.",
        timestamp: Date.now()
      }]);
    } catch (error) {
        console.error(error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Uy, perdona, parece que he perdido la conexión un momento. ¿Podrías repetirmelo? (Verifica tu API Key).",
        timestamp: Date.now()
      }]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = ["¿Por qué solo leemos Thriller?", "Explícame el rollo del Gini", "¿Qué pasa con las autoras?"];

  return (
    <div className="flex flex-col h-screen bg-slate-100 pt-0 md:pt-16 pb-16">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl shadow-sm ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-br-none' 
                : 'bg-white text-slate-800 rounded-bl-none'
            }`}>
                <div className="flex items-center gap-2 mb-1 opacity-70 text-xs font-bold uppercase">
                    {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                    {msg.role === 'user' ? 'Tú' : 'Autor'}
                </div>
              <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {loading && (
            <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-2">
                    <Sparkles className="animate-spin text-indigo-500" size={16} />
                    <span className="text-slate-500 text-sm">Pensando respuesta...</span>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
            {messages.length < 3 && (
                <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                    {suggestions.map((s, i) => (
                        <button key={i} onClick={() => setInput(s)} className="whitespace-nowrap px-4 py-2 bg-slate-100 hover:bg-indigo-50 text-indigo-700 text-xs rounded-full transition-colors border border-slate-200">
                            {s}
                        </button>
                    ))}
                </div>
            )}
            <div className="flex gap-2">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Pregúntale al autor..."
                className="flex-1 bg-slate-100 border-0 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
            />
            <button 
                onClick={handleSend}
                disabled={loading || !input.trim()}
                className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                <Send size={20} />
            </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;