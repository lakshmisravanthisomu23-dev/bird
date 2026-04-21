import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'AI Neon Drive', artist: 'Syntho', url: 'https://upload.wikimedia.org/wikipedia/commons/b/be/A_Night_of_Dizzy_Spells.ogg' },
  { id: 2, title: 'Cybernetic Flow', artist: 'Neural Network', url: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/A_Thought_of_Life.ogg' },
  { id: 3, title: 'Digital Horizons', artist: 'Generative Tunes', url: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Big_Eyes.ogg' }
];

export default function MusicPlayer() {
  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIdx];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((err) => {
          console.error("Playback prevented:", err);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIdx]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextTrack = () => {
    setCurrentTrackIdx((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const prevTrack = () => {
    setCurrentTrackIdx((prev) => (prev === 0 ? TRACKS.length - 1 : prev - 1));
    setIsPlaying(true);
  };

  return (
    <div className="w-full flex flex-col gap-4 font-mono">
      <div className="flex items-center gap-4 bg-black border border-[#f0f] p-3 text-white">
        <div className="w-16 h-16 flex items-center justify-center bg-black border border-[#0ff] relative overflow-hidden group">
          <div className="absolute inset-0 bg-[#0ff]/10 group-hover:bg-[#0ff]/30 transition-colors"></div>
          <Music className="w-8 h-8 text-[#0ff] z-10" />
          <div className="absolute top-0 right-0 w-full h-[2px] bg-[#0ff] animate-[scanline_2s_linear_infinite] opacity-50"></div>
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-bold text-[#f0f] truncate glitch-container uppercase" data-text={currentTrack.title.replace(' ', '_')}>
            {currentTrack.title.replace(' ', '_')}
          </h2>
          <p className="text-sm text-[#0ff] truncate mt-1 tracking-widest">
            {'>'} {currentTrack.artist.toUpperCase()}
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-between border-y border-[#0ff] py-2">
        <button 
          onClick={prevTrack}
          className="px-4 py-2 text-[#f0f] hover:bg-[#f0f] hover:text-black transition-colors border-r border-[#0ff]"
        >
          <SkipBack className="w-5 h-5" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="flex-1 py-2 flex items-center justify-center text-[#0ff] hover:bg-[#0ff] hover:text-black transition-colors uppercase tracking-widest font-bold"
        >
          {isPlaying ? (
             <span className="flex items-center gap-2"><Pause className="w-5 h-5" /> PAUSE_SEQ</span>
          ) : (
             <span className="flex items-center gap-2"><Play className="w-5 h-5" /> EXECUTE</span>
          )}
        </button>

        <button 
          onClick={nextTrack}
          className="px-4 py-2 text-[#f0f] hover:bg-[#f0f] hover:text-black transition-colors border-l border-[#0ff]"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      <div className="w-full h-4 bg-black border border-[#333] relative overflow-hidden">
         {isPlaying ? (
           <div className="h-full bg-[#f0f] animate-pulse w-full origin-left shrink-0"></div>
         ) : (
           <div className="h-full bg-[#333] w-full"></div>
         )}
         <div className="absolute inset-0 flex items-center justify-between px-2 text-[9px] text-white my-auto mix-blend-difference">
           <span>00:00</span>
           <span>LIVE</span>
         </div>
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={nextTrack}
        className="hidden"
      />
    </div>
  );
}
