import React, { useState } from 'react';
import { motion } from 'motion/react';

const COLORS = [
  { name: 'Black', color: '#000000', value: 0, multiplier: 1, tolerance: null },
  { name: 'Brown', color: '#8B4513', value: 1, multiplier: 10, tolerance: 1 },
  { name: 'Red', color: '#FF0000', value: 2, multiplier: 100, tolerance: 2 },
  { name: 'Orange', color: '#FFA500', value: 3, multiplier: 1000, tolerance: null },
  { name: 'Yellow', color: '#FFFF00', value: 4, multiplier: 10000, tolerance: null },
  { name: 'Green', color: '#008000', value: 5, multiplier: 100000, tolerance: 0.5 },
  { name: 'Blue', color: '#0000FF', value: 6, multiplier: 1000000, tolerance: 0.25 },
  { name: 'Violet', color: '#EE82EE', value: 7, multiplier: 10000000, tolerance: 0.1 },
  { name: 'Grey', color: '#808080', value: 8, multiplier: 100000000, tolerance: 0.05 },
  { name: 'White', color: '#FFFFFF', value: 9, multiplier: 1000000000, tolerance: null },
  { name: 'Gold', color: '#D4AF37', value: null, multiplier: 0.1, tolerance: 5 },
  { name: 'Silver', color: '#C0C0C0', value: null, multiplier: 0.01, tolerance: 10 },
];

export const ColorCode: React.FC = () => {
  const [bands, setBands] = useState([1, 0, 2, 10]); // Brown, Black, Red, Gold

  const calculateResistance = () => {
    const digit1 = COLORS[bands[0]].value ?? 0;
    const digit2 = COLORS[bands[1]].value ?? 0;
    const multiplier = COLORS[bands[2]].multiplier ?? 1;
    const tolerance = COLORS[bands[3]].tolerance ?? 5;

    const value = (digit1 * 10 + digit2) * multiplier;
    
    let displayValue = value.toString();
    if (value >= 1000000) displayValue = (value / 1000000).toFixed(1) + ' M';
    else if (value >= 1000) displayValue = (value / 1000).toFixed(1) + ' k';

    return { value: displayValue + ' Ω', tolerance: '±' + tolerance + '%' };
  };

  const { value, tolerance } = calculateResistance();

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">Resistor <span className="neon-text">Color Code</span></h1>
        <p className="text-white/50">Decode resistance values by selecting band colors.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="glass p-12 rounded-[40px] flex flex-col items-center justify-center min-h-[400px]">
          {/* Visual Resistor */}
          <div className="relative w-full max-w-md h-24 flex items-center">
            <div className="absolute left-0 w-full h-1 bg-white/20" />
            <div className="relative w-full h-16 bg-[#d4a373] rounded-xl flex justify-around items-center px-8">
              {bands.map((bandIdx, i) => (
                <motion.div
                  key={i}
                  initial={false}
                  animate={{ backgroundColor: COLORS[bandIdx].color }}
                  className="w-4 h-full shadow-lg"
                />
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="text-sm text-white/40 uppercase tracking-widest mb-2">Total Resistance</div>
            <div className="text-6xl font-bold text-emerald-400 mb-2">{value}</div>
            <div className="text-xl text-white/60">Tolerance: {tolerance}</div>
          </div>
        </div>

        <div className="space-y-6">
          {['1st Digit', '2nd Digit', 'Multiplier', 'Tolerance'].map((label, bandIdx) => (
            <div key={bandIdx} className="glass p-6 rounded-2xl">
              <label className="text-sm text-white/40 mb-4 block">{label}</label>
              <div className="flex flex-wrap gap-2">
                {COLORS.filter(c => {
                  if (bandIdx < 2) return c.value !== null;
                  if (bandIdx === 2) return c.multiplier !== null;
                  return c.tolerance !== null;
                }).map((color) => {
                  const colorIdx = COLORS.findIndex(c => c.name === color.name);
                  const isActive = bands[bandIdx] === colorIdx;
                  return (
                    <button
                      key={color.name}
                      onClick={() => {
                        const newBands = [...bands];
                        newBands[bandIdx] = colorIdx;
                        setBands(newBands);
                      }}
                      className={`w-10 h-10 rounded-lg transition-all border-2 ${isActive ? 'border-emerald-500 scale-110 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'border-transparent opacity-60 hover:opacity-100'}`}
                      style={{ backgroundColor: color.color }}
                      title={color.name}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
