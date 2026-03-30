import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30 overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <div className="scanline" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center gap-8 lg:flex-row lg:items-start lg:justify-center lg:gap-12">
        
        {/* Left Side / Top Info */}
        <div className="flex flex-col gap-8 w-full lg:w-auto lg:max-w-md">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="space-y-2"
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-[0.4em]">System Online</span>
            </div>
            <h1 className="text-6xl font-black tracking-tighter italic uppercase leading-none">
              <span className="glitch block" data-text="NEON">Neon</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 glitch" data-text="PROTOCOL">Protocol</span>
            </h1>
            <p className="text-white/40 text-sm max-w-xs leading-relaxed font-mono">
              [ERROR_LOG]: High-performance arcade interface with integrated neural audio stream. 
              Control the snake, maintain the rhythm.
            </p>
          </motion.div>

          {/* Music Player Section */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <MusicPlayer />
          </motion.div>
        </div>

        {/* Center / Game Section */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          {/* Decorative scanlines or something */}
          <div className="absolute -inset-4 border border-white/5 rounded-[2.5rem] pointer-events-none" />
          <div className="absolute -inset-8 border border-white/5 rounded-[3.5rem] pointer-events-none" />
          
          <SnakeGame />
        </motion.div>

        {/* Right Side / Stats or Extra Info */}
        <div className="hidden xl:flex flex-col gap-6 w-48">
          <div className="p-4 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm">
            <div className="text-[10px] font-mono text-white/30 uppercase mb-2 tracking-widest">Latency</div>
            <div className="text-xl font-mono text-cyan-400">12ms</div>
          </div>
          <div className="p-4 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm">
            <div className="text-[10px] font-mono text-white/30 uppercase mb-2 tracking-widest">Uptime</div>
            <div className="text-xl font-mono text-pink-500">99.9%</div>
          </div>
          <div className="p-4 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm">
            <div className="text-[10px] font-mono text-white/30 uppercase mb-2 tracking-widest">Active Nodes</div>
            <div className="text-xl font-mono text-white">4,092</div>
          </div>
        </div>

      </main>

      {/* Footer Rail */}
      <footer className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-center z-20 pointer-events-none">
        <div className="text-[10px] font-mono text-white/20 uppercase tracking-[0.5em]">
          Terminal ID: 0x8F2A9C
        </div>
        <div className="flex gap-8 text-[10px] font-mono text-white/20 uppercase tracking-[0.5em]">
          <span>Secure Connection</span>
          <span>Encrypted Stream</span>
        </div>
      </footer>
    </div>
  );
}
