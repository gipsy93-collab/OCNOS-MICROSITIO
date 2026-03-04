import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Waves, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Artículos interactivos', path: '/interactivos' },
        { name: 'Semillero de autores', path: '/semillero' },
        { name: 'Transmedia', path: '/transmedia' },
        { name: 'Actualidad', path: '/actualidad' },
        { name: 'Blog', path: '/blog' },
    ];

    return (
        <nav className="fixed top-0 w-full z-50 glass-3d transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                                        <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-3 group" onClick={() => setIsOpen(false)}>
                            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/30 group-hover:bg-coral transition-colors animate-float">
                                <Waves className="text-white" size={20} />
                            </div>
                            <span className="font-display font-bold text-lg tracking-wider text-white text-3d text-stroke uppercase">
                                Inicio
                            </span>
                        </Link>

                        {/* Badges de Calidad Oficiales */}
                        <div className="hidden md:flex items-center gap-3 border-l-2 border-white/20 pl-5 ml-5">
                            {/* Q1 Badge */}
                            <div className="group relative flex items-center justify-center bg-white/90 shadow-sm rounded-md px-2 py-1 cursor-help hover:scale-105 transition-transform">
                                <span className="bg-[#8cc63f] text-white text-xs font-bold px-2 py-0.5 rounded-sm tracking-wide">Q1</span>
                                <div className="absolute top-10 left-1/2 -translate-x-1/2 w-52 p-3 rounded-lg bg-white shadow-xl border border-ocean-dark/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 pointer-events-none text-center transform translate-y-2 group-hover:translate-y-0">
                                    <p className="text-ocean-dark text-xs font-bold leading-relaxed">¡Ubicada en el Top 25% (Primer cuartil) de las revistas de literatura mundial! 🏆</p>
                                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-[6px] border-transparent border-b-white drop-shadow-sm"></div>
                                </div>
                            </div>

                            {/* FECYT Badge */}
                            <div className="group relative flex items-center justify-center bg-white/90 shadow-sm rounded-md px-2 py-1 cursor-help hover:scale-105 transition-transform">
                                <span className="text-[#00aeb3] font-black text-xs tracking-tighter">FECYT</span>
                                <div className="absolute top-10 left-1/2 -translate-x-1/2 w-52 p-3 rounded-lg bg-white shadow-xl border border-ocean-dark/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 pointer-events-none text-center transform translate-y-2 group-hover:translate-y-0">
                                    <p className="text-ocean-dark text-xs font-bold leading-relaxed">Avalados oficialmente por el Estado de España por su excelencia científica. 🇪🇸✨</p>
                                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-[6px] border-transparent border-b-white drop-shadow-sm"></div>
                                </div>
                            </div>
                            
                            {/* ESCI WOS Badge */}
                            <div className="group relative flex items-center justify-center bg-white/90 shadow-sm rounded-md px-2 py-1 cursor-help hover:scale-105 transition-transform gap-1">
                                <div className="w-4 h-4 rounded-full bg-[#6a3093] flex items-center justify-center shadow-inner">
                                    <span className="text-white font-bold" style={{ fontSize: '0.45rem' }}>wos</span>
                                </div>
                                <span className="text-[#6a3093] text-[10px] font-bold uppercase tracking-wider hidden xl:block">ESCI</span>
                                <div className="absolute top-10 right-0 xl:left-1/2 xl:-translate-x-1/2 w-56 p-3 rounded-lg bg-white shadow-xl border border-ocean-dark/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 pointer-events-none text-center transform translate-y-2 group-hover:translate-y-0">
                                    <p className="text-ocean-dark text-xs font-bold leading-relaxed">Incluida en la Web of Science. ¡El club privado de ciencia más importante del mundo! 🚀📚</p>
                                    <div className="absolute -top-2 right-6 xl:left-1/2 xl:-translate-x-1/2 border-[6px] border-transparent border-b-white drop-shadow-sm"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                                                            {/* Desktop Navigation */}
                    <div className="hidden lg:flex space-x-3">
                        <Link to="/interactivos" className="card-3d px-5 py-2 flex items-center justify-center hover:bg-coral transition-colors group">
                            <span className="font-bold text-ocean-dark group-hover:text-white">Interactivos</span>
                        </Link>
                        <Link to="/semillero" className="card-3d px-5 py-2 flex items-center justify-center hover:bg-seaweed transition-colors group">
                            <span className="font-bold text-ocean-dark group-hover:text-white">Semillero</span>
                        </Link>
                        <Link to="/transmedia" className="card-3d px-5 py-2 flex items-center justify-center hover:bg-ocean-base transition-colors group">
                            <span className="font-bold text-ocean-dark group-hover:text-white">Transmedia</span>
                        </Link>
                        <Link to="/actualidad" className="card-3d px-5 py-2 flex items-center justify-center hover:bg-sand transition-colors group">
                            <span className="font-bold text-ocean-dark group-hover:text-white">Actualidad</span>
                        </Link>
                        <Link to="/blog" className="card-3d px-5 py-2 flex items-center justify-center hover:bg-purple-reef transition-colors group">
                            <span className="font-bold text-ocean-dark group-hover:text-white">Blog</span>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-white hover:text-coral transition-colors p-2"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-ocean-dark/95 backdrop-blur-xl border-t border-white/10 overflow-hidden shadow-2xl"
                    >
                        <div className="px-4 pt-4 pb-8 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-4 py-3 rounded-2xl text-lg font-bold transition-all ${location.pathname === link.path
                                            ? 'bg-coral text-white shadow-lg translate-x-2'
                                            : 'text-white/80 hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}




