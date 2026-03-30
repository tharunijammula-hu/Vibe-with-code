import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'AI Gen-X',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/400/400'
  },
  {
    id: '2',
    title: 'Cyber Drift',
    artist: 'SynthMind',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/neon2/400/400'
  },
  {
    id: '3',
    title: 'Digital Horizon',
    artist: 'Neural Beats',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/neon3/400/400'
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full max-w-md bg-black/40 rounded-3xl border border-pink-500/30 p-6 backdrop-blur-xl shadow-[0_0_30px_rgba(236,72,153,0.1)]">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      <div className="flex items-center gap-6 mb-8">
        <motion.div 
          key={currentTrack.id}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-24 h-24 flex-shrink-0"
        >
          <div className="absolute inset-0 rounded-2xl bg-pink-500/20 blur-xl animate-pulse" />
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className="w-full h-full object-cover rounded-2xl border border-pink-500/40 relative z-10"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute -bottom-2 -right-2 bg-pink-500 p-1.5 rounded-full shadow-lg z-20">
              <Music2 className="w-3 h-3 text-black animate-bounce" />
            </div>
          )}
        </motion.div>

        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-white truncate tracking-tight glitch" data-text={currentTrack.title}>{currentTrack.title}</h3>
          <p className="text-pink-400/70 text-sm font-mono uppercase tracking-widest glitch" data-text={currentTrack.artist}>{currentTrack.artist}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="h-1.5 w-full bg-pink-950/50 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-pink-500 to-purple-500 shadow-[0_0_10px_rgba(236,72,153,0.5)]"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
          />
        </div>
        <div className="flex justify-between mt-2 text-[10px] font-mono text-pink-500/40 uppercase tracking-tighter">
          <span>0:00</span>
          <span>AI GENERATED</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-8">
        <button 
          onClick={handlePrev}
          className="p-2 text-pink-500/60 hover:text-pink-400 transition-colors"
        >
          <SkipBack className="w-6 h-6 fill-current" />
        </button>

        <button 
          onClick={togglePlay}
          className="w-16 h-16 flex items-center justify-center bg-pink-500 text-black rounded-full hover:bg-pink-400 transition-all hover:scale-110 shadow-[0_0_20px_rgba(236,72,153,0.4)]"
        >
          {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
        </button>

        <button 
          onClick={handleNext}
          className="p-2 text-pink-500/60 hover:text-pink-400 transition-colors"
        >
          <SkipForward className="w-6 h-6 fill-current" />
        </button>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-mono text-pink-500/30 uppercase tracking-[0.3em]">
        <Volume2 className="w-3 h-3" />
        <span>Audio Stream Active</span>
      </div>
    </div>
  );
};
