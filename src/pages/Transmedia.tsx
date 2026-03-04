import React, { useState, useRef, useEffect } from 'react';
import { Headphones, PlayCircle, BookOpen, Monitor, Smartphone, Mic, Play, Pause, ArrowRight } from 'lucide-react';

export default function Transmedia() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const onLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const time = parseFloat(e.target.value);
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  return (
    <div className="font-body text-ocean-dark pb-20">
      <audio
        ref={audioRef}
        src="/assets/lo_que_realmente_leemos.m4a"
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-3d mb-6">
                <span className="w-3 h-3 rounded-full bg-coral animate-pulse"></span>
                <span className="text-sm font-bold text-white">Nueva Experiencia Sonora</span>
              </div>
              <h1 className="font-display text-5xl lg:text-7xl font-bold leading-tight mb-6 text-white text-3d text-stroke">
                El conocimiento <br />
                <span className="text-sand">
                  cobra vida
                </span>
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto lg:mx-0 font-bold text-shadow-sm">
                Explora la investigación a través de múltiples formatos. Escucha, mira, lee e interactúa con los últimos descubrimientos en estudios sobre lectura.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="btn-3d px-8 py-4 text-ocean-dark flex items-center justify-center gap-2">
                  <PlayCircle size={20} />
                  Explorar Contenido
                </button>
                <button className="btn-3d px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white/20">
                  Ver Manifiesto
                </button>
              </div>
            </div>

            {/* Interactive Player Visual */}
            <div className="relative mt-12 lg:mt-0 animate-float">
              <div className="card-3d p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-ocean-light/50 to-ocean-dark/50 -z-10"></div>
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-ocean-dark mb-1">Lo que realmente leemos</h3>
                    <p className="text-ocean-dark/70 font-bold text-sm">Ecosistemas de Lectura • Episodio Especial</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-coral flex items-center justify-center shadow-md border-2 border-white/50">
                    <Headphones className="text-white" size={24} />
                  </div>
                </div>

                {/* Audio Visualizer (Animated while playing) */}
                <div className="flex items-end justify-between h-24 mb-8 gap-1">
                  {[...Array(24)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-full bg-ocean-dark/20 rounded-t-full ${isPlaying ? 'animate-bob' : ''}`}
                      style={{
                        height: `${isPlaying ? Math.random() * 80 + 20 : 10}%`,
                        animationDelay: `${i * 0.1}s`,
                        transition: 'height 0.3s ease'
                      }}
                    ></div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-ocean-dark font-bold">{formatTime(currentTime)}</span>
                  <div className="flex-1 mx-4 relative group">
                    <input
                      type="range"
                      min="0"
                      max={duration || 0}
                      value={currentTime}
                      onChange={handleSeek}
                      className="w-full h-2 bg-ocean-dark/10 rounded-full appearance-none cursor-pointer accent-coral"
                    />
                  </div>
                  <span className="text-xs text-ocean-dark font-bold">{formatTime(duration)}</span>
                </div>

                <div className="flex justify-center gap-6 mt-8">
                  <button className="text-ocean-dark/50 hover:text-ocean-dark transition-colors hover:scale-110">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="19 20 9 12 19 4 19 20"></polygon><line x1="5" y1="19" x2="5" y2="5"></line></svg>
                  </button>
                  <button
                    onClick={togglePlay}
                    className="w-14 h-14 rounded-full bg-coral text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg border-2 border-white/50"
                  >
                    {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" fill="currentColor" />}
                  </button>
                  <button className="text-ocean-dark/50 hover:text-ocean-dark transition-colors hover:scale-110">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 4 15 12 5 20 5 4"></polygon><line x1="19" y1="5" x2="19" y2="19"></line></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Content Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Interactive Video Player */}
            <div className="relative order-2 lg:order-1 animate-float-delayed">
              <div className="card-3d p-6 relative overflow-hidden bg-ocean-dark/10">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-reef/20 to-ocean-dark/40 -z-10"></div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-ocean-dark mb-1">Lo que leemos</h3>
                    <p className="text-ocean-dark/70 font-bold text-sm">Videocast • Especial Madrid 2024</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-purple-reef flex items-center justify-center shadow-md border-2 border-white/50">
                    <Monitor className="text-white" size={24} />
                  </div>
                </div>

                {/* Video Player Container */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 bg-black aspect-video group">
                  <video
                    className="w-full h-full object-cover"
                    controls
                    poster="https://picsum.photos/seed/reading-video/800/450"
                  >
                    <source src="/assets/lo_que_leemos.mp4" type="video/mp4" />
                    Tu navegador no soporta el formato de video.
                  </video>
                </div>

                <div className="mt-6 flex items-center justify-between text-ocean-dark font-bold text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-reef animate-pulse"></span>
                    Alta definición disponible
                  </div>
                  <button className="flex items-center gap-2 hover:text-purple-reef transition-colors">
                    <Smartphone size={16} /> Ver en móvil
                  </button>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-3d mb-6 bg-purple-reef/20 border-purple-reef/30 border">
                <span className="w-3 h-3 rounded-full bg-purple-reef animate-pulse"></span>
                <span className="text-sm font-bold text-white uppercase tracking-wider">Nuevo Videocast</span>
              </div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-6 text-3d text-stroke">
                Visualiza la <br />
                <span className="text-purple-reef">
                  Investigación
                </span>
              </h2>
              <p className="text-lg text-white/90 mb-8 font-bold text-shadow-sm max-w-xl">
                Un recorrido visual por los hallazgos más relevantes del estudio sobre hábitos de lectura en Madrid. Los datos cobran forma a través de narrativas multimedia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="btn-3d px-6 py-3 bg-purple-reef text-white flex items-center justify-center gap-2 border-none">
                  <PlayCircle size={20} />
                  Ver ahora
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formats Grid */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-white text-3d text-stroke">Múltiples Dimensiones</h2>
            <p className="text-white/90 font-bold max-w-2xl mx-auto text-lg">Sumérgete en la investigación a través del formato que mejor se adapte a tu estilo de aprendizaje.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card-3d p-6 group cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-coral flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-md border-2 border-white/50">
                <Mic className="text-white" size={32} />
              </div>
              <h3 className="font-display text-2xl font-bold mb-2 text-ocean-dark">Podcasts</h3>
              <p className="text-sm text-ocean-dark/70 mb-4 font-bold">Entrevistas profundas con autores e investigadores.</p>
              <div className="flex items-center text-coral text-sm font-bold group-hover:translate-x-2 transition-transform">
                Escuchar <ArrowRight size={16} className="ml-1" />
              </div>
            </div>

            <div className="card-3d p-6 group cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-purple-reef flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-md border-2 border-white/50">
                <Monitor className="text-white" size={32} />
              </div>
              <h3 className="font-display text-2xl font-bold mb-2 text-ocean-dark">Videocasts</h3>
              <p className="text-sm text-ocean-dark/70 mb-4 font-bold">Análisis visuales y debates en formato video.</p>
              <div className="flex items-center text-purple-reef text-sm font-bold group-hover:translate-x-2 transition-transform">
                Ver ahora <ArrowRight size={16} className="ml-1" />
              </div>
            </div>

            <div className="card-3d p-6 group cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-sand flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-md border-2 border-white/50">
                <Smartphone className="text-white" size={32} />
              </div>
              <h3 className="font-display text-2xl font-bold mb-2 text-ocean-dark">Hilos & Shorts</h3>
              <p className="text-sm text-ocean-dark/70 mb-4 font-bold">Resúmenes rápidos y contenido para redes sociales.</p>
              <div className="flex items-center text-sand text-sm font-bold group-hover:translate-x-2 transition-transform">
                Explorar <ArrowRight size={16} className="ml-1" />
              </div>
            </div>

            <div className="card-3d p-6 group cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-seaweed flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-md border-2 border-white/50">
                <BookOpen className="text-white" size={32} />
              </div>
              <h3 className="font-display text-2xl font-bold mb-2 text-ocean-dark">Artículos</h3>
              <p className="text-sm text-ocean-dark/70 mb-4 font-bold">Lectura enriquecida con elementos multimedia.</p>
              <div className="flex items-center text-seaweed text-sm font-bold group-hover:translate-x-2 transition-transform">
                Leer <ArrowRight size={16} className="ml-1" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
