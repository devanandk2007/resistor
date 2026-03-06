import React from 'react';
import { motion } from 'motion/react';
import { Layers, Zap, Thermometer, Sun, Settings, Box, Cpu } from 'lucide-react';

const types = [
  {
    title: "Carbon Film Resistor",
    icon: Layers,
    desc: "The most common type of resistor used in general-purpose circuits. Made by depositing a carbon film on an insulating substrate.",
    pros: ["Inexpensive", "Wide range of values", "Low noise"],
    cons: ["High negative temperature coefficient", "Lower precision"],
    apps: ["Consumer electronics", "Power supplies", "General circuits"]
  },
  {
    title: "Metal Film Resistor",
    icon: Cpu,
    desc: "Constructed by depositing a thin metal layer onto a ceramic core. Offers better stability and precision than carbon film.",
    pros: ["High precision", "Low temperature coefficient", "Very low noise"],
    cons: ["More expensive than carbon film"],
    apps: ["Audio equipment", "Instrumentation", "Medical devices"]
  },
  {
    title: "Wirewound Resistor",
    icon: Zap,
    desc: "Made by winding a metal wire around an insulating core. Designed to handle high power and high temperatures.",
    pros: ["High power rating", "High precision", "Stable at high temps"],
    cons: ["Bulky", "Inductive properties (not for high freq)"],
    apps: ["Power amplifiers", "Heaters", "Industrial controls"]
  },
  {
    title: "SMD Resistor",
    icon: Box,
    desc: "Surface Mount Device resistors are tiny components designed to be soldered directly onto the surface of PCBs.",
    pros: ["Extremely small", "Low inductance", "Automated assembly"],
    cons: ["Difficult to handle manually", "Low power rating"],
    apps: ["Smartphones", "Laptops", "Modern compact electronics"]
  },
  {
    title: "Variable Resistor (Potentiometer)",
    icon: Settings,
    desc: "A resistor whose value can be adjusted manually, usually by turning a knob or sliding a lever.",
    pros: ["Adjustable", "Versatile"],
    cons: ["Mechanical wear", "Lower reliability over time"],
    apps: ["Volume controls", "Light dimmers", "Sensor calibration"]
  },
  {
    title: "Thermistor",
    icon: Thermometer,
    desc: "A type of resistor whose resistance changes significantly with temperature.",
    pros: ["High sensitivity to temp", "Fast response"],
    cons: ["Non-linear response", "Limited temp range"],
    apps: ["Digital thermometers", "Overheat protection", "HVAC systems"]
  },
  {
    title: "Photoresistor (LDR)",
    icon: Sun,
    desc: "A Light Dependent Resistor whose resistance decreases as light intensity increases.",
    pros: ["Simple to use", "Inexpensive"],
    cons: ["Slow response time", "Spectral dependency"],
    apps: ["Street lights", "Camera light meters", "Alarm systems"]
  }
];

export const Types: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-bold mb-4">Types of <span className="neon-text">Resistors</span></h1>
        <p className="text-white/50">From general-purpose to specialized sensors.</p>
      </div>

      <div className="space-y-12">
        {types.map((type, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-[40px] grid md:grid-cols-2 gap-12 items-center"
          >
            <div className={i % 2 === 1 ? 'md:order-2' : ''}>
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-8">
                <type.icon className="text-emerald-400 w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold mb-4">{type.title}</h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">{type.desc}</p>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-emerald-400 font-bold mb-3 text-sm uppercase tracking-widest">Advantages</h4>
                  <ul className="space-y-2">
                    {type.pros.map((pro, j) => (
                      <li key={j} className="text-sm text-white/50 flex items-start gap-2">
                        <span className="text-emerald-500 mt-1">•</span> {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-red-400 font-bold mb-3 text-sm uppercase tracking-widest">Disadvantages</h4>
                  <ul className="space-y-2">
                    {type.cons.map((con, j) => (
                      <li key={j} className="text-sm text-white/50 flex items-start gap-2">
                        <span className="text-red-500 mt-1">•</span> {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className={`glass bg-white/5 rounded-3xl h-[300px] flex items-center justify-center relative overflow-hidden ${i % 2 === 1 ? 'md:order-1' : ''}`}>
               <div className="absolute inset-0 bg-emerald-500/5" />
               <div className="relative z-10 flex flex-col items-center">
                  {/* Simple CSS Resistor Shape */}
                  <div className="flex items-center">
                    <div className="w-12 h-1 bg-white/20" />
                    <div className="w-32 h-12 bg-[#d4a373] rounded-lg flex justify-around items-center px-4 relative">
                      <div className="w-2 h-full bg-emerald-500/50" />
                      <div className="w-2 h-full bg-cyan-500/50" />
                      <div className="w-2 h-full bg-orange-500/50" />
                    </div>
                    <div className="w-12 h-1 bg-white/20" />
                  </div>
                  <div className="mt-6 text-xs text-white/20 uppercase tracking-[0.3em]">{type.title} Visual</div>
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
