/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Transmedia from './pages/Transmedia';
import Semillero from './pages/Semillero';
import Blog from './pages/Blog';
import Actualidad from './pages/Actualidad';
import Interactivos from './pages/Interactivos';
import Layout from './components/Layout';
import { Play, Pause, Volume2, BookOpen, Microscope, Compass, Waves, Mic, Sparkles } from 'lucide-react';

function Home() {
  return (
    <div className="flex flex-col items-center justify-center p-4 md:p-8">
      <div className="max-w-5xl w-full text-center relative z-10 flex flex-col items-center mt-10">

        {/* Main Player Card */}
                <div className="w-full max-w-4xl glass-3d rounded-[2.5rem] p-6 md:p-10 mb-12 relative overflow-hidden group">
          {/* Background Video */}
          <video 
            src="/videos/carrera-ocnos.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover -z-20 opacity-40 mix-blend-overlay"
          ></video>

          {/* Inner gradient background for the "video" area */}
          <div className="absolute inset-0 bg-gradient-to-b from-ocean-light/70 to-ocean-dark/80 -z-10"></div>

          <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-4 text-3d text-stroke tracking-wide mt-4 relative z-10">
            OCNOS
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 font-bold text-shadow-sm relative z-10">
            Transmedia
          </p>

          {/* 3D Illustration Area */}
          <div className="relative h-64 md:h-80 w-full mb-8 flex items-center justify-center">
            {/* Coral Icon - Reading */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-24 h-24 bg-coral/90 backdrop-blur-md rounded-3xl animate-sway flex items-center justify-center shadow-lg border-2 border-white/30" style={{ animationDelay: '0s' }}>
              <BookOpen className="text-white" size={48} />
            </div>

            {/* Purple Icon - Transmedia/Voice */}
            <div className="absolute top-1/4 right-1/4 -translate-y-1/2 w-20 h-20 bg-purple-reef/90 backdrop-blur-md rounded-3xl animate-float flex items-center justify-center shadow-lg border-2 border-white/30" style={{ animationDelay: '1s' }}>
              <Mic className="text-white" size={40} />
            </div>

            {/* Sand Icon - Discovery */}
            <div className="absolute bottom-10 right-1/3 w-16 h-16 bg-sand/90 backdrop-blur-md rounded-3xl animate-sway flex items-center justify-center shadow-lg border-2 border-white/30" style={{ animationDelay: '0.5s' }}>
              <Sparkles className="text-white" size={32} />
            </div>

            {/* Seaweed Icon - Science (Central piece) */}
            <div className="w-48 h-48 bg-seaweed/90 backdrop-blur-md rounded-full relative animate-float shadow-[inset_-20px_-20px_40px_rgba(0,0,0,0.3),0_20px_40px_rgba(0,0,0,0.2)] border-2 border-white/50 flex items-center justify-center">
              <div className="w-32 h-32 bg-ocean-dark/80 rounded-full shadow-[inset_10px_10px_20px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden border-2 border-white/20">
                <Microscope className="text-white animate-pulse" size={64} />
              </div>
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/50">
                <Waves className="text-white" size={24} />
              </div>
              <div className="absolute -bottom-2 -left-6 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/50">
                <Compass className="text-white" size={20} />
              </div>
            </div>
          </div>

          {/* Player Controls */}
          <div className="flex items-center justify-between bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="flex items-center gap-4 text-white">
              <button className="hover:scale-110 transition-transform"><Pause size={24} fill="currentColor" /></button>
              <div className="w-32 md:w-64 h-2 bg-white/30 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-white rounded-full"></div>
              </div>
              <button className="hover:scale-110 transition-transform"><Volume2 size={24} /></button>
            </div>
            <Link to="/transmedia" className="btn-3d px-6 py-2 text-ocean-dark text-sm flex items-center gap-2">
              APRENDER MÁS
            </Link>
          </div>
        </div>

        
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/transmedia" element={<Transmedia />} />
          <Route path="/semillero" element={<Semillero />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/actualidad" element={<Actualidad />} />
          <Route path="/interactivos" element={<Interactivos />} />
        </Routes>
      </Layout>
    </Router>
  );
}

