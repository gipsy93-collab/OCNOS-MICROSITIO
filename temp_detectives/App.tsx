
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Activities from './pages/Activities';
import Simulator from './pages/Simulator';
import Map from './pages/Map';
import Flashcards from './pages/Flashcards';
import Quiz from './pages/Quiz';
import Chat from './pages/Chat';
import Doi from './pages/Doi';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
        <Navbar />
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/actividades" element={<Activities />} />
            <Route path="/actividades/simulador" element={<Simulator />} />
            <Route path="/actividades/mapa" element={<Map />} />
            <Route path="/actividades/flashcards" element={<Flashcards />} />
            <Route path="/actividades/quiz" element={<Quiz />} />
            <Route path="/mapa" element={<Navigate to="/actividades/mapa" replace />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/doi" element={<Doi />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
