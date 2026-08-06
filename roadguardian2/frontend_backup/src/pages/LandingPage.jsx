import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  HiShieldCheck, 
  HiVideoCamera, 
  HiArrowUpTray, 
  HiChevronRight, 
  HiCpuChip,
  HiSignal,
  HiClock
} from 'react-icons/hi2';
import { BiPulse } from 'react-icons/bi';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100 relative overflow-hidden flex flex-col justify-between selection:bg-cyan-500 selection:text-black">
      {/* Background Futuristic HUD Grid & Animated Radial Glow */}
      <div className="absolute inset-0 bg-hud-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyan-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-emerald-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Top Header Bar */}
      <header className="h-20 px-6 lg:px-16 flex items-center justify-between z-20 border-b border-slate-800/60 bg-[#080C14]/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-glow-cyan">
            <HiShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="font-mono font-bold text-xl tracking-wider text-white">
              RoadGuardian<span className="text-cyan-400">.AI</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs">
            <BiPulse className="w-4 h-4 animate-pulse" />
            <span>OPERATIONAL // READY</span>
          </div>
          <Link
            to="/dashboard"
            className="px-5 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500 text-slate-200 font-mono text-xs transition-all duration-300"
          >
            Launch Command Center
          </Link>
        </div>
      </header>

      {/* Main Hero Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 lg:px-12 py-12 z-10 max-w-6xl mx-auto w-full text-center">
        
        {/* Top Tag Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-xs mb-8 shadow-glow-cyan"
        >
          <HiCpuChip className="w-4 h-4" />
          <span>MILITARY-GRADE HIGHWAY INCIDENT INTELLIGENCE</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl font-mono leading-tight"
        >
          RoadGuardian <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">AI</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-2xl font-mono text-cyan-400/90 font-medium mt-3"
        >
          AI-Powered Highway Incident Intelligence System
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-slate-400 text-sm sm:text-base max-w-2xl mt-6 leading-relaxed"
        >
          RoadGuardian AI continuously monitors highway CCTV feeds, verifies incidents using AI, reduces false alarms, and automatically assists emergency response teams.
        </motion.p>

        {/* Two Major Mode Choice Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-12 w-full max-w-4xl text-left"
        >
          {/* Card 1: Live Monitoring */}
          <div className="glass-panel p-8 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-all" />

            <div>
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform shadow-glow-cyan">
                <HiVideoCamera className="w-7 h-7" />
              </div>

              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold font-mono text-white">Live Monitoring</h3>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-6 font-sans">
                Monitor live CCTV streams in real time with continuous telemetry & anomaly detection feeds.
              </p>
            </div>

            <Link
              to="/dashboard/live"
              className="inline-flex items-center justify-between w-full px-5 py-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 font-mono text-xs font-bold transition-all group/btn shadow-glow-cyan"
            >
              <span>START MONITORING</span>
              <HiChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Card 2: Offline Analysis */}
          <div className="glass-panel p-8 rounded-2xl border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all" />

            <div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform shadow-glow-emerald">
                <HiArrowUpTray className="w-7 h-7" />
              </div>

              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold font-mono text-white">Offline Analysis</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  EVALUATION
                </span>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-6 font-sans">
                Upload an image or video for testing, evaluation, and pipeline validation.
              </p>
            </div>

            <Link
              to="/dashboard/offline"
              className="inline-flex items-center justify-between w-full px-5 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold transition-all group/btn shadow-glow-emerald"
            >
              <span>ANALYZE MEDIA</span>
              <HiChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </main>

      {/* Footer Info */}
      <footer className="h-16 border-t border-slate-800/60 px-6 lg:px-16 flex items-center justify-between text-xs font-mono text-slate-500 z-10 bg-[#080C14]/90">
        <div>ROADGUARDIAN AI // COMMAND INFRASTRUCTURE</div>
        <div className="hidden sm:block">FASTAPI • REACT • TAILWINDCSS • SQLALCHEMY</div>
      </footer>
    </div>
  );
};

export default LandingPage;
