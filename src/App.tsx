import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { CircuitBackground } from './components/CircuitBackground';
import { Home } from './pages/Home';
import { Basics } from './pages/Basics';
import { Types } from './pages/Types';
import { ColorCode } from './pages/ColorCode';
import { OhmsLaw } from './pages/OhmsLaw';
import { Calculators } from './pages/Calculators';
import { Quiz } from './pages/Quiz';
import { Zap } from 'lucide-react';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <CircuitBackground />
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/basics" element={<Basics />} />
            <Route path="/types" element={<Types />} />
            <Route path="/color-code" element={<ColorCode />} />
            <Route path="/ohms-law" element={<OhmsLaw />} />
            <Route path="/calculators" element={<Calculators />} />
            <Route path="/quiz" element={<Quiz />} />
          </Routes>
        </main>

        <footer className="py-20 px-6 border-t border-white/5 bg-black/20 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                <Zap className="text-black w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight">
                Resistor<span className="text-emerald-400">Lab</span>
              </span>
            </div>
            <div className="text-white/40 text-sm">
              © 2026 ResistorLab. Educational platform for electronics enthusiasts.
            </div>
            <div className="flex gap-6 text-white/40 text-sm">
              <a href="#" className="hover:text-emerald-400 transition-colors">Privacy</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Terms</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Github</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
