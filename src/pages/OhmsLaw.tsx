import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Info } from 'lucide-react';

export const OhmsLaw: React.FC = () => {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(220);
  const current = (voltage / resistance).toFixed(3);

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">Ohm's Law <span className="neon-text">Simulator</span></h1>
        <p className="text-white/50">Experiment with Voltage, Current, and Resistance in real-time.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass p-12 rounded-[40px] border-emerald-500/20"
      >
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="flex flex-col items-center justify-center">
            <div className="text-8xl font-bold tracking-tighter mb-8 flex items-center gap-4">
              <span className="text-emerald-400">V</span>
              <span className="text-white/20">=</span>
              <span className="text-cyan-400">I</span>
              <span className="text-white/20">×</span>
              <span className="text-orange-400">R</span>
            </div>
            
            <div className="glass bg-white/5 p-8 rounded-3xl w-full max-w-md text-center">
              <div className="text-sm text-white/40 uppercase tracking-widest mb-2">Calculated Current</div>
              <motion.div 
                key={current}
                initial={{ scale: 0.9, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="text-7xl font-bold text-cyan-400 mb-2"
              >
                {current} A
              </motion.div>
              <div className="text-white/40">({(parseFloat(current) * 1000).toFixed(1)} mA)</div>
            </div>
          </div>

          <div className="space-y-12">
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-emerald-400 font-bold text-xl">Voltage (V)</h3>
                  <p className="text-xs text-white/40">The electrical potential difference.</p>
                </div>
                <span className="text-3xl font-bold text-emerald-400">{voltage}V</span>
              </div>
              <input 
                type="range" min="0" max="50" step="0.5" value={voltage}
                onChange={(e) => setVoltage(parseFloat(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-white/20">
                <span>0V</span>
                <span>25V</span>
                <span>50V</span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-orange-400 font-bold text-xl">Resistance (R)</h3>
                  <p className="text-xs text-white/40">Opposition to the flow of current.</p>
                </div>
                <span className="text-3xl font-bold text-orange-400">{resistance}Ω</span>
              </div>
              <input 
                type="range" min="1" max="2000" step="1" value={resistance}
                onChange={(e) => setResistance(parseFloat(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between text-xs text-white/20">
                <span>1Ω</span>
                <span>1000Ω</span>
                <span>2000Ω</span>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl bg-cyan-500/5 border-cyan-500/20 flex gap-4">
              <Info className="text-cyan-400 shrink-0" />
              <p className="text-sm text-white/60 leading-relaxed">
                As you increase <strong>Voltage</strong>, the current increases. 
                As you increase <strong>Resistance</strong>, the current decreases. 
                This inverse relationship is the core of Ohm's Law.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-20 grid md:grid-cols-3 gap-8">
        {[
          { label: "Voltage", formula: "V = I × R", color: "text-emerald-400" },
          { label: "Current", formula: "I = V / R", color: "text-cyan-400" },
          { label: "Resistance", formula: "R = V / I", color: "text-orange-400" }
        ].map((item, i) => (
          <div key={i} className="glass p-8 rounded-3xl text-center">
            <div className="text-sm text-white/40 uppercase tracking-widest mb-2">{item.label}</div>
            <div className={`text-3xl font-bold ${item.color}`}>{item.formula}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
