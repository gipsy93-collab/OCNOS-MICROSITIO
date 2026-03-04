import React from 'react';
import { Waves, Search, Filter, Play, BookOpen, BarChart2, ArrowRight, Menu, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Interactivos() {
  return (
    <div className="font-body text-ocean-dark pb-20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-white/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-coral/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>

        {/* Bubbles */}
        <div className="absolute bottom-0 left-1/4 w-4 h-4 bg-white/40 rounded-full animate-bubble" style={{ animationDelay: '0s' }}></div>
        <div className="absolute bottom-0 left-1/2 w-6 h-6 bg-white/30 rounded-full animate-bubble" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-0 right-1/3 w-3 h-3 bg-white/50 rounded-full animate-bubble" style={{ animationDelay: '4s' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg mb-8 animate-pop-up">
              <span className="w-3 h-3 rounded-full bg-coral animate-pulse"></span>
              <span className="text-sm font-bold text-white tracking-wider">Ciencia interactiva</span>
            </div>
            
            <h1 className="font-display text-5xl lg:text-7xl font-bold leading-tight mb-6 text-white text-3d text-stroke">
              Bienvenidos a una nue
                                          <span className="relative inline-block w-[0.7em] text-left mx-1">
                <motion.span
                  animate={{ 
                    y: [0, 0, 0, 0, 40], 
                    scaleY: [1, 1, 1, 1, 0],
                    scaleX: [1, 1, 1, 1, 1.6],
                    opacity: [1, 1, 1, 1, 0] 
                  }}
                  transition={{ duration: 1.5, times: [0, 0.5, 0.7, 0.8, 1], ease: "easeOut" }}
                  className="inline-block text-coral absolute left-0 origin-bottom"
                >
                  b
                </motion.span>
                <motion.span
                  animate={{ 
                    y: [-150, -150, 0, -40, 0],
                    scaleY: [1, 1, 0.6, 1, 1],
                    opacity: [0, 0, 1, 1, 1]
                  }}
                  transition={{ duration: 1.5, times: [0, 0.5, 0.8, 0.9, 1], ease: "easeOut" }}
                  className="inline-block absolute left-0 text-white origin-bottom"
                >
                  v
                </motion.span>
                <span className="invisible">v</span>
              </span>
              a forma de <br />
              <span className="text-coral">
                leer la ciencia
              </span>
            </h1>
            
            <p className="text-xl text-white/90 mb-10 font-bold leading-relaxed max-w-2xl mx-auto">
              Visualizaciones de datos, gráficos interactivos y mapas conceptuales que dan vida a los estudios sobre lectura.
            </p>

            <div className="flex justify-center">
              <button onClick={() => document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' })} className="btn-3d px-8 py-4 bg-white text-ocean-dark hover:bg-coral hover:text-white transition-colors flex items-center justify-center gap-3 font-bold rounded-full group">
                Explora
                <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Gallery */}
      <section id="galeria" className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-white text-3d text-stroke">Visualizaciones Destacadas</h2>
              <p className="text-white/90 font-bold text-lg max-w-2xl">Explora los datos detrás de los artículos más leídos.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <input
                  type="text"
                  placeholder="Buscar..."
                  className="w-full pl-10 pr-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 focus:border-white focus:bg-white/40 shadow-sm outline-none transition-all text-white font-bold placeholder-white/70 text-sm"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70" size={16} />
              </div>
              <button className="px-4 py-2 bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border border-white/30 transition-colors flex items-center justify-center gap-2 font-bold rounded-full text-sm">
                <Filter size={16} />
                Filtros
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Interactive Card 0 - Qué leemos en Madrid */}
            <div className="card-3d p-6 bg-white/80 backdrop-blur-md border-t-8 border-t-seaweed group cursor-pointer relative">
              <a href="/detectives/index.html" target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-20">
                <span className="sr-only">Ir a la App Interactiva</span>
              </a>
              <div className="relative h-48 rounded-2xl overflow-hidden mb-6 bg-ocean-light">
                <img src="https://picsum.photos/seed/detectives/400/300" alt="Qué leemos en Madrid" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-seaweed/90 backdrop-blur-sm text-white text-xs font-bold rounded-full flex items-center gap-1 shadow-sm border border-white/20">
                    <Play size={14} /> App Interactiva
                  </span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity gap-4 z-30">
                  <a href="/detectives/index.html" target="_blank" className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border-2 border-white/50 shadow-lg hover:bg-white/50 transition-colors" title="Abrir App Interactiva">
                    <Play className="text-white ml-1" size={28} />
                  </a>
                  <a href="/assets/que_leemos.pdf" target="_blank" className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border-2 border-white/50 shadow-lg hover:bg-white/50 transition-colors relative z-40" title="Ver PDF" onClick={(e) => e.stopPropagation()}>
                    <BookOpen className="text-white" size={28} />
                  </a>
                </div>
              </div>
              <h3 className="font-display text-2xl font-bold text-ocean-dark mb-3 group-hover:text-seaweed transition-colors">Qué leemos en Madrid</h3>
              <p className="text-sm text-ocean-dark/80 mb-6 line-clamp-2 font-bold">Primer PDF interactivo: "¿Qué leemos?". Una experiencia inmersiva para explorar los hábitos lectores.</p>
              <div className="flex justify-between items-center border-t-2 border-ocean-dark/10 pt-4 relative z-30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-seaweed flex items-center justify-center border-2 border-white/50 text-white font-bold text-xs">AB</div>
                  <span className="text-sm font-bold text-ocean-dark">Ángel Borrego</span>
                </div>
                <div className="flex gap-2">
                  <a href="/assets/que_leemos.pdf" target="_blank" className="text-ocean-dark/50 hover:text-seaweed transition-colors p-2" title="Descargar PDF" onClick={(e) => e.stopPropagation()}>
                    <BookOpen size={20} />
                  </a>
                  <a href="/detectives/index.html" target="_blank" className="text-seaweed hover:text-ocean-dark transition-colors bg-seaweed/10 p-2 rounded-full" title="Jugar App">
                    <ArrowRight size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Card 1 */}
            <div className="card-3d p-6 bg-white/80 backdrop-blur-md border-t-8 border-t-coral group cursor-pointer">
              <div className="relative h-48 rounded-2xl overflow-hidden mb-6 bg-ocean-light">
                <img src="https://picsum.photos/seed/data1/400/300" alt="Gráfico interactivo" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-coral/90 backdrop-blur-sm text-white text-xs font-bold rounded-full flex items-center gap-1 shadow-sm border border-white/20">
                    <BarChart2 size={14} /> Datos
                  </span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border-2 border-white/50 shadow-lg">
                    <Play className="text-white ml-1" size={32} />
                  </div>
                </div>
              </div>
              <h3 className="font-display text-2xl font-bold text-ocean-dark mb-3 group-hover:text-coral transition-colors">Evolución de la Lectura Digital</h3>
              <p className="text-sm text-ocean-dark/80 mb-6 line-clamp-2 font-bold">Gráfico interactivo que muestra el crecimiento del consumo de e-books (2010-2023).</p>
              <div className="flex justify-between items-center border-t-2 border-ocean-dark/10 pt-4">
                <div className="flex items-center gap-3">
                  <img src="https://picsum.photos/seed/author4/32/32" alt="Autor" className="w-10 h-10 rounded-full border-2 border-coral shadow-sm" referrerPolicy="no-referrer" />
                  <span className="text-sm font-bold text-ocean-dark">Dr. A. García</span>
                </div>
                <button className="text-coral hover:text-ocean-dark transition-colors bg-coral/10 p-2 rounded-full">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>

            {/* Interactive Card 2 */}
            <div className="card-3d p-6 bg-white/80 backdrop-blur-md border-t-8 border-t-sand group cursor-pointer">
              <div className="relative h-48 rounded-2xl overflow-hidden mb-6 bg-ocean-light">
                <img src="https://picsum.photos/seed/data2/400/300" alt="Mapa conceptual" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-sand/90 backdrop-blur-sm text-ocean-dark text-xs font-bold rounded-full flex items-center gap-1 shadow-sm border border-white/20">
                    <BookOpen size={14} /> Mapa
                  </span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border-2 border-white/50 shadow-lg">
                    <Play className="text-white ml-1" size={32} />
                  </div>
                </div>
              </div>
              <h3 className="font-display text-2xl font-bold text-ocean-dark mb-3 group-hover:text-sand transition-colors">Redes de Co-autoría</h3>
              <p className="text-sm text-ocean-dark/80 mb-6 line-clamp-2 font-bold">Explora las conexiones entre investigadores y universidades en alfabetización.</p>
              <div className="flex justify-between items-center border-t-2 border-ocean-dark/10 pt-4">
                <div className="flex items-center gap-3">
                  <img src="https://picsum.photos/seed/author5/32/32" alt="Autor" className="w-10 h-10 rounded-full border-2 border-sand shadow-sm" referrerPolicy="no-referrer" />
                  <span className="text-sm font-bold text-ocean-dark">Equipo Ocnos</span>
                </div>
                <button className="text-sand hover:text-ocean-dark transition-colors bg-sand/10 p-2 rounded-full">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>

            {/* Interactive Card 3 */}
            <div className="card-3d p-6 bg-white/80 backdrop-blur-md border-t-8 border-t-seaweed group cursor-pointer">
              <div className="relative h-48 rounded-2xl overflow-hidden mb-6 bg-ocean-light">
                <img src="https://picsum.photos/seed/data3/400/300" alt="Simulador" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-seaweed/90 backdrop-blur-sm text-white text-xs font-bold rounded-full flex items-center gap-1 shadow-sm border border-white/20">
                    <Play size={14} /> Simulador
                  </span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border-2 border-white/50 shadow-lg">
                    <Play className="text-white ml-1" size={32} />
                  </div>
                </div>
              </div>
              <h3 className="font-display text-2xl font-bold text-ocean-dark mb-3 group-hover:text-seaweed transition-colors">Eye-tracking en la lectura</h3>
              <p className="text-sm text-ocean-dark/80 mb-6 line-clamp-2 font-bold">Simulador interactivo de movimientos sacádicos y fijaciones oculares.</p>
              <div className="flex justify-between items-center border-t-2 border-ocean-dark/10 pt-4">
                <div className="flex items-center gap-3">
                  <img src="https://picsum.photos/seed/author6/32/32" alt="Autor" className="w-10 h-10 rounded-full border-2 border-seaweed shadow-sm" referrerPolicy="no-referrer" />
                  <span className="text-sm font-bold text-ocean-dark">Lab. Neurociencia</span>
                </div>
                <button className="text-seaweed hover:text-ocean-dark transition-colors bg-seaweed/10 p-2 rounded-full">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


