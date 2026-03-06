import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, BookOpen, Layers, Palette, Zap, Calculator, HelpCircle, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { name: 'Home', path: '/', icon: Cpu },
  { name: 'Basics', path: '/basics', icon: BookOpen },
  { name: 'Ohm\'s Law', path: '/ohms-law', icon: Zap },
  { name: 'Types', path: '/types', icon: Layers },
  { name: 'Color Code', path: '/color-code', icon: Palette },
  { name: 'Calculators', path: '/calculators', icon: Calculator },
  { name: 'Quiz', path: '/quiz', icon: HelpCircle },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
      <div className="glass rounded-2xl px-6 py-3 flex items-center justify-between relative z-50">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setIsOpen(false)}>
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Cpu className="text-black w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">
            Resistor<span className="text-emerald-400">Lab</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-all relative",
                  isActive ? "text-emerald-400" : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                {item.name}
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 bg-emerald-500/10 border border-emerald-500/20 rounded-xl -z-10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 glass rounded-lg text-emerald-400"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 mt-2 md:hidden"
          >
            <div className="glass rounded-2xl p-4 space-y-2">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                      isActive ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-white/60 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
