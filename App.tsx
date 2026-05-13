/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Layout, 
  Wrench, 
  Settings, 
  ChevronRight, 
  ArrowLeft, 
  ExternalLink, 
  AlertTriangle, 
  CheckCircle2,
  Cpu,
  Fan,
  Wind,
  Terminal,
  MousePointer2,
  BookOpen
} from 'lucide-react';
import { GUIDE_DATA, Module } from './constants';
import { InstructionStepper } from './components/InstructionStepper';

const ICON_MAP: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-6 h-6" />,
  Layout: <Layout className="w-6 h-6" />,
  Wrench: <Wrench className="w-6 h-6" />,
  Settings: <Settings className="w-6 h-6" />,
};

export default function App() {
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const getAccentColor = (id: string) => {
    switch(id) {
      case 'module-1': return 'blue';
      case 'module-2': return 'red';
      case 'module-3': return 'orange';
      case 'module-4': return 'purple';
      default: return 'cyan';
    }
  };

  const accentClasses: Record<string, any> = {
    blue: { border: 'bg-blue-500', text: 'text-blue-500', bg: 'bg-blue-950/20', borderLight: 'border-blue-500/30' },
    red: { border: 'bg-red-500', text: 'text-red-500', bg: 'bg-red-950/20', borderLight: 'border-red-500/30' },
    orange: { border: 'bg-orange-500', text: 'text-orange-500', bg: 'bg-orange-950/20', borderLight: 'border-orange-500/30' },
    purple: { border: 'bg-purple-500', text: 'text-purple-500', bg: 'bg-purple-950/20', borderLight: 'border-purple-500/30' }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-slate-200 font-sans selection:bg-red-500/30 relative flex flex-col">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-red-900/10 pointer-events-none" />
      
      {/* Header */}
      <header className="h-20 border-b border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-between px-10 relative z-20 shrink-0">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => setSelectedModule(null)}>
          <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-blue-600 rounded flex items-center justify-center font-bold text-xl italic text-white shadow-lg shadow-red-500/20">T</div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter italic uppercase text-white leading-none">THROTTLE<span className="text-red-500">SNIPER</span></h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Hardware Optimization Protocol</p>
          </div>
        </div>
        <div className="hidden md:flex gap-6 items-center text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400">
          <span className="px-3 py-1 border border-red-500/50 text-red-400 rounded-sm">ROG READY</span>
          <span className="px-3 py-1 border border-blue-500/50 text-blue-400 rounded-sm">LEGION OPTIMIZED</span>
          <div className="h-8 w-[1px] bg-white/10 mx-2"></div>
          <span className="text-white">v2.04</span>
        </div>
      </header>

      <div className="relative z-10 flex-1 overflow-y-auto w-full">
        <div className="max-w-7xl mx-auto px-10 py-12">
          <AnimatePresence mode="wait">
            {!selectedModule ? (
              <motion.div
                key="landing"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.98 }}
              >
                {/* Hero Section */}
                <div className="mb-16">
                  <motion.h2 
                    variants={itemVariants}
                    className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter text-white mb-6"
                  >
                    SELECT <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-blue-500">MODULE</span>
                  </motion.h2>
                  <motion.p variants={itemVariants} className="text-slate-400 max-w-2xl text-lg leading-relaxed">
                    Access high-tier technician workflows to eliminate thermal bottlenecks and stabilize frametimes on premium gaming hardware.
                  </motion.p>
                </div>

                {/* Module Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
                  {GUIDE_DATA.map((module, idx) => {
                    const color = getAccentColor(module.id);
                    const styles = accentClasses[color];
                    return (
                      <motion.button
                        key={module.id}
                        variants={itemVariants}
                        onClick={() => setSelectedModule(module)}
                        whileHover={{ scale: 1.01, backgroundColor: '#14151e' }}
                        whileTap={{ scale: 0.99 }}
                        className="group relative bg-[#111218] border border-white/5 p-8 flex flex-col gap-6 rounded-lg shadow-2xl text-left overflow-hidden transition-all"
                      >
                        <div className={`absolute top-0 left-0 w-1 h-full ${styles.border}`} />
                        
                        <div className="flex justify-between items-start">
                          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                            <span className={`font-mono ${styles.text}`}>0{idx + 1}</span> 
                            <span className="uppercase italic tracking-tight">{module.title}</span>
                          </h2>
                          <span className={`text-[10px] ${styles.bg} ${styles.text} px-2 py-1 rounded font-bold tracking-widest`}>
                            {idx === 2 ? '45 MINS' : idx === 1 ? '25 MINS' : '15 MINS'}
                          </span>
                        </div>
                        
                        <p className="text-slate-400 leading-relaxed">
                          {module.description}
                        </p>

                        <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500">
                             {ICON_MAP[module.icon]}
                             <span>Detailed Workflow</span>
                          </div>
                          <ChevronRight className={`w-5 h-5 ${styles.text} group-hover:translate-x-1 transition-transform`} />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="module-detail"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-5xl mx-auto"
              >
                {/* Detail View Header */}
                <div className="flex flex-col gap-6 mb-12">
                  <button 
                    onClick={() => setSelectedModule(null)}
                    className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs uppercase tracking-[0.3em] font-bold"
                  >
                    <ArrowLeft className="w-4 h-4" /> Return to Protocol Selection
                  </button>
                  
                  <div className="flex items-center gap-6">
                    <div className={`p-5 rounded-lg ${accentClasses[getAccentColor(selectedModule.id)].bg} ${accentClasses[getAccentColor(selectedModule.id)].text} border ${accentClasses[getAccentColor(selectedModule.id)].borderLight}`}>
                      {ICON_MAP[selectedModule.icon]}
                    </div>
                    <div>
                      <h1 className="text-5xl font-black italic uppercase tracking-tighter text-white">
                        {selectedModule.title}
                      </h1>
                      <p className="text-slate-500 text-sm mt-1 uppercase tracking-widest font-medium">Technician Protocol Layer {selectedModule.id.split('-')[1]}</p>
                    </div>
                  </div>
                </div>

                {/* Content Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    {selectedModule.detailedSteps ? (
                      <InstructionStepper 
                        steps={selectedModule.detailedSteps} 
                        accentColor={getAccentColor(selectedModule.id)} 
                      />
                    ) : (
                      selectedModule.sections.map((section, idx) => (
                        <div key={idx} className="bg-[#111218] border border-white/5 p-8 rounded-lg">
                          <h3 className="text-lg font-bold text-white mb-6 uppercase italic tracking-tight flex items-center gap-3">
                            <span className={`font-mono ${accentClasses[getAccentColor(selectedModule.id)].text}`}>{(idx + 1).toString().padStart(2, '0')}</span>
                            {section.title}
                          </h3>
                          <ul className="space-y-4">
                            {section.items.map((item, itemIdx) => (
                              <li key={itemIdx} className="flex items-start gap-4 text-slate-400 group">
                                <div className={`w-1.5 h-1.5 rounded-full ${accentClasses[getAccentColor(selectedModule.id)].border} mt-2 group-hover:scale-150 transition-transform`} />
                                <span className="text-sm leading-relaxed group-hover:text-slate-200 transition-colors">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Sidebar with Warnings/Links */}
                  <div className="space-y-6">
                    {selectedModule.warnings && (
                      <div className="bg-red-950/10 border border-red-900/20 p-6 rounded-lg">
                        <h4 className="text-[10px] text-red-500 uppercase font-black tracking-[0.2em] mb-4 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" /> Danger Zone
                        </h4>
                        {selectedModule.warnings.map((w, i) => (
                          <p key={i} className="text-xs text-red-200/60 leading-relaxed italic mb-3">
                            [{w}]
                          </p>
                        ))}
                      </div>
                    )}

                    {selectedModule.softwareLinks && (
                      <div className="bg-blue-950/10 border border-blue-900/20 p-6 rounded-lg">
                        <h4 className="text-[10px] text-blue-500 uppercase font-black tracking-[0.2em] mb-4 flex items-center gap-2">
                          <Terminal className="w-4 h-4" /> Assets Required
                        </h4>
                        <div className="space-y-2">
                          {selectedModule.softwareLinks.map((link, i) => (
                            <a key={i} href={link.url} className="block p-3 bg-black/40 border border-white/5 rounded text-[11px] text-slate-400 hover:text-white hover:border-blue-500/50 transition-all font-mono">
                              {link.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="h-20" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <footer className="h-12 border-t border-white/5 bg-black flex items-center justify-between px-10 relative z-20 shrink-0">
        <div className="text-[10px] uppercase tracking-widest font-black text-slate-600">
           © 2024 TechSmith <span className="text-slate-800">|</span> Hardware Maintenance Guide
        </div>
        <div className="flex gap-4">
          <span className="text-red-500 text-[10px] font-black uppercase italic tracking-tighter animate-pulse">Critical: Use Anti-Static Gear</span>
        </div>
        <div className="text-blue-500 text-[10px] font-black uppercase tracking-widest">
          Auth: Whop.com/ThrottleSniper
        </div>
      </footer>
    </div>
  );
}
