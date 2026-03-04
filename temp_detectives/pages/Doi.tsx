import React from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { DOI_LINK, TOP_AUTHORS_ADULT, TOP_AUTHORS_CHILD } from '../constants';

const Doi: React.FC = () => {
  return (
    <div className="pt-8 md:pt-24 pb-24 max-w-4xl mx-auto px-4 space-y-12">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Fuente de los Datos</h1>
        <div className="p-4 bg-blue-50 rounded-xl flex items-start gap-4 mb-6">
            <FileText className="text-blue-600 shrink-0 mt-1" />
            <div>
                <p className="font-serif text-lg text-blue-900 italic mb-2">
                    "¿Qué leemos? Patrones de lectura entre los usuarios de las bibliotecas públicas de Madrid"
                </p>
                <p className="text-sm text-blue-700">Borrego, Á. (2026). Ocnos, 25(1).</p>
            </div>
        </div>
        <a 
            href={DOI_LINK} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center text-indigo-600 font-bold hover:underline"
        >
            Ver Artículo Original (DOI) <ExternalLink size={16} className="ml-1" />
        </a>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
            <h2 className="text-xl font-bold mb-4 text-slate-800">Top Autores Adultos</h2>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-4 py-3">Autor</th>
                            <th className="px-4 py-3 text-right">Préstamos</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {TOP_AUTHORS_ADULT.map((author, i) => (
                            <tr key={i} className="hover:bg-slate-50">
                                <td className="px-4 py-3 font-medium text-slate-900">{i+1}. {author.name}</td>
                                <td className="px-4 py-3 text-right text-slate-600">{author.loans.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        <div>
            <h2 className="text-xl font-bold mb-4 text-slate-800">Top Autores Infantiles</h2>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-4 py-3">Autor</th>
                            <th className="px-4 py-3 text-right">Préstamos</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {TOP_AUTHORS_CHILD.map((author, i) => (
                            <tr key={i} className="hover:bg-slate-50">
                                <td className="px-4 py-3 font-medium text-slate-900">{i+1}. {author.name}</td>
                                <td className="px-4 py-3 text-right text-slate-600">{author.loans.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Doi;