import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Activity, MessageSquare, Map as MapIcon, Trophy } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? "text-indigo-600 bg-indigo-50" : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50";

  const navItems = [
    { path: "/", label: "Inicio", icon: <BookOpen size={18} /> },
    { path: "/actividades", label: "Actividades", icon: <Activity size={18} /> },
    { path: "/mapa", label: "Mapa", icon: <MapIcon size={18} /> },
    { path: "/chat", label: "Pregúntale al autor", icon: <MessageSquare size={18} /> },
    { path: "/doi", label: "Datos", icon: <Trophy size={18} /> },
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-white border-t border-slate-200 z-50 md:top-0 md:bottom-auto md:border-b md:border-t-0">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between md:justify-start md:space-x-8 h-16 items-center">
          <div className="hidden md:flex items-center font-bold text-xl text-slate-900 tracking-tight mr-4 border-2 border-indigo-400 px-3 py-1 bg-white">
            <span className="text-indigo-600">#</span>LeeralosqueLeen
          </div>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col md:flex-row items-center justify-center px-3 py-2 rounded-lg transition-colors ${isActive(item.path)}`}
            >
              {item.icon}
              <span className="text-xs md:text-sm font-medium md:ml-2">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;