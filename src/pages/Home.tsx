import React from 'react';
import { motion } from 'motion/react';
import { Resistor3D } from '../components/Resistor3D';
import { ArrowRight, Zap, Shield, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            <span>The Future of Electronics Education</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-8">
            Learn Resistors <br />
            <span className="neon-text">Visually.</span>
          </h1>
          
          <p className="text-lg text-white/60 max-w-lg mb-10 leading-relaxed">
            Master the fundamental component of every circuit. Explore 3D models, 
            interactive simulators, and real-time calculators in a futuristic learning environment.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/basics">
              <button className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-2xl transition-all flex items-center gap-2 group">
                Start Learning
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link to="/color-code">
              <button className="px-8 py-4 glass glass-hover font-bold rounded-2xl transition-all">
                Interactive Tools
              </button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold mb-1">3D</div>
              <div className="text-sm text-white/40">Interactive Models</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">10+</div>
              <div className="text-sm text-white/40">Resistor Types</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">Live</div>
              <div className="text-sm text-white/40">Simulators</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-emerald-500/20 blur-[120px] rounded-full -z-10" />
          <Resistor3D />
        </motion.div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto mt-32 grid md:grid-cols-3 gap-8">
        {[
          {
            icon: Zap,
            title: "Ohm's Law",
            desc: "Understand the relationship between voltage, current, and resistance with live simulations."
          },
          {
            icon: Shield,
            title: "Color Coding",
            desc: "Never struggle with color bands again. Use our interactive tool to decode any resistor."
          },
          {
            icon: Target,
            title: "Interactive Quiz",
            desc: "Test your knowledge and track your progress with our gamified assessment system."
          }
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              duration: 0.8, 
              delay: i * 0.1,
              ease: [0.21, 0.47, 0.32, 0.98]
            }}
            viewport={{ once: true, margin: "-100px" }}
            className="glass p-8 rounded-3xl glass-hover"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
              <feature.icon className="text-emerald-400 w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-white/50 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
