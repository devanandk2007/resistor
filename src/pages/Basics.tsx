import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Zap } from 'lucide-react';

export const Basics: React.FC = () => {
  const voltage = 5; // Used for the animation example

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-20"
      >
        <h1 className="text-5xl font-bold mb-6">What is a <span className="neon-text">Resistor?</span></h1>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-white/70 leading-relaxed">
            <p>
              A resistor is a passive two-terminal electrical component that implements electrical resistance as a circuit element. 
              In electronic circuits, resistors are used to reduce current flow, adjust signal levels, to divide voltages, bias active elements, and terminate transmission lines.
            </p>
            <p>
              Think of it like a <strong>water pipe</strong>. If you narrow the pipe, less water flows through. 
              The resistor "narrows" the path for electrons, controlling how many can pass at a time.
            </p>
            <div className="glass p-6 rounded-2xl border-emerald-500/20">
              <h3 className="text-emerald-400 font-bold mb-2">Key Function</h3>
              <p>To limit the flow of electric current and provide a specific voltage drop in a circuit.</p>
            </div>
          </div>
          
          <div className="glass p-8 rounded-3xl relative overflow-hidden h-[400px] flex flex-col items-center justify-center">
             <div className="absolute inset-0 bg-emerald-500/5" />
             <div className="relative z-10 w-full">
                <div className="flex justify-between items-center mb-12 px-10">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)] flex items-center justify-center font-bold text-black">+</div>
                  <div className="flex-1 h-2 bg-white/10 mx-4 relative">
                    <motion.div 
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-emerald-400"
                      animate={{ 
                        x: [0, 300],
                        opacity: [0, 1, 1, 0]
                      }}
                      transition={{ 
                        duration: 2 / (voltage / 5), 
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />
                    <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-16 h-12 glass border-emerald-500/50 flex items-center justify-center text-xs font-bold">
                      RESISTOR
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold">-</div>
                </div>
                <p className="text-center text-sm text-white/40">Electron Flow Visualization</p>
             </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass p-12 rounded-[40px] text-center"
      >
        <h2 className="text-4xl font-bold mb-6">Master Ohm's Law</h2>
        <p className="text-white/50 text-lg max-w-2xl mx-auto mb-10">
          Ready to see how voltage, current, and resistance interact? 
          Head over to our dedicated simulator to experiment with real-time calculations.
        </p>
        <Link to="/ohms-law">
          <button className="px-10 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-2xl transition-all flex items-center gap-2 mx-auto group">
            Open Simulator
            <Zap className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
        </Link>
      </motion.div>
    </div>
  );
};
