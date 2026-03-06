import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Minus, Zap } from 'lucide-react';

export const Calculators: React.FC = () => {
  const [seriesResistors, setSeriesResistors] = useState([100, 220]);
  const [parallelResistors, setParallelResistors] = useState([100, 100]);
  
  const [ledVoltage, setLedVoltage] = useState(12);
  const [ledForwardVoltage, setLedForwardVoltage] = useState(2);
  const [ledCurrent, setLedCurrent] = useState(20);

  const seriesTotal = seriesResistors.reduce((a, b) => a + b, 0);
  const parallelTotal = 1 / parallelResistors.reduce((a, b) => a + (1 / b), 0);

  const ledResistor = (ledVoltage - ledForwardVoltage) / (ledCurrent / 1000);

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-20">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-4">Resistor <span className="neon-text">Calculators</span></h1>
        <p className="text-white/50">Quick tools for circuit design.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Series Calculator */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass p-10 rounded-[40px]">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <Plus className="text-emerald-400" /> Series Resistors
          </h2>
          <div className="space-y-4 mb-8">
            {seriesResistors.map((r, i) => (
              <div key={i} className="flex gap-4">
                <input 
                  type="number" value={r} 
                  onChange={(e) => {
                    const next = [...seriesResistors];
                    next[i] = parseFloat(e.target.value) || 0;
                    setSeriesResistors(next);
                  }}
                  className="flex-1 glass bg-white/5 px-4 py-3 rounded-xl outline-none focus:border-emerald-500/50 transition-colors"
                />
                <button 
                  onClick={() => setSeriesResistors(seriesResistors.filter((_, idx) => idx !== i))}
                  className="px-4 glass hover:bg-red-500/20 text-red-400 rounded-xl"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button 
              onClick={() => setSeriesResistors([...seriesResistors, 100])}
              className="w-full py-3 glass hover:bg-emerald-500/10 text-emerald-400 rounded-xl border-dashed border-emerald-500/30"
            >
              + Add Resistor
            </button>
          </div>
          <div className="pt-8 border-t border-white/10">
            <div className="text-sm text-white/40 uppercase tracking-widest mb-1">Total Resistance</div>
            <div className="text-4xl font-bold text-emerald-400">{seriesTotal.toFixed(2)} Ω</div>
          </div>
        </motion.div>

        {/* Parallel Calculator */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass p-10 rounded-[40px]">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <Zap className="text-cyan-400" /> Parallel Resistors
          </h2>
          <div className="space-y-4 mb-8">
            {parallelResistors.map((r, i) => (
              <div key={i} className="flex gap-4">
                <input 
                  type="number" value={r} 
                  onChange={(e) => {
                    const next = [...parallelResistors];
                    next[i] = parseFloat(e.target.value) || 0;
                    setParallelResistors(next);
                  }}
                  className="flex-1 glass bg-white/5 px-4 py-3 rounded-xl outline-none focus:border-cyan-500/50 transition-colors"
                />
                <button 
                  onClick={() => setParallelResistors(parallelResistors.filter((_, idx) => idx !== i))}
                  className="px-4 glass hover:bg-red-500/20 text-red-400 rounded-xl"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button 
              onClick={() => setParallelResistors([...parallelResistors, 100])}
              className="w-full py-3 glass hover:bg-cyan-500/10 text-cyan-400 rounded-xl border-dashed border-cyan-500/30"
            >
              + Add Resistor
            </button>
          </div>
          <div className="pt-8 border-t border-white/10">
            <div className="text-sm text-white/40 uppercase tracking-widest mb-1">Total Resistance</div>
            <div className="text-4xl font-bold text-cyan-400">{parallelTotal.toFixed(2)} Ω</div>
          </div>
        </motion.div>
      </div>

      {/* LED Calculator */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass p-12 rounded-[40px]">
        <h2 className="text-3xl font-bold mb-12">LED Resistor Calculator</h2>
        <div className="grid md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <label className="text-sm text-white/40">Source Voltage (V)</label>
            <input 
              type="number" value={ledVoltage} onChange={(e) => setLedVoltage(parseFloat(e.target.value))}
              className="w-full glass bg-white/5 px-6 py-4 rounded-2xl outline-none focus:border-emerald-500/50"
            />
          </div>
          <div className="space-y-4">
            <label className="text-sm text-white/40">LED Forward Voltage (V)</label>
            <input 
              type="number" value={ledForwardVoltage} onChange={(e) => setLedForwardVoltage(parseFloat(e.target.value))}
              className="w-full glass bg-white/5 px-6 py-4 rounded-2xl outline-none focus:border-emerald-500/50"
            />
          </div>
          <div className="space-y-4">
            <label className="text-sm text-white/40">LED Current (mA)</label>
            <input 
              type="number" value={ledCurrent} onChange={(e) => setLedCurrent(parseFloat(e.target.value))}
              className="w-full glass bg-white/5 px-6 py-4 rounded-2xl outline-none focus:border-emerald-500/50"
            />
          </div>
        </div>
        <div className="mt-12 pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="text-sm text-white/40 uppercase tracking-widest mb-1">Required Resistance</div>
            <div className="text-6xl font-bold text-emerald-400">{ledResistor.toFixed(1)} Ω</div>
          </div>
          <div className="glass p-8 rounded-3xl text-center max-w-xs">
            <p className="text-sm text-white/50">Tip: Always choose the next standard resistor value higher than the calculated result.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
