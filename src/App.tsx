/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import NeonBirdGame from './components/NeonBirdGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden font-mono selection:bg-[#0ff] selection:text-black">
      <div className="static-bg"></div>
      
      <header className="mb-8 text-center z-20 w-full max-w-4xl border-b-[4px] border-[#f0f] pb-4 flex flex-col md:flex-row justify-between items-center bg-black/80">
        <h1 
          className="text-4xl md:text-6xl font-bold uppercase text-shadow-glitch glitch-container text-white tracking-widest"
          data-text="SYSTEM_FAILURE"
        >
          SYSTEM_FAILURE
        </h1>
        <div className="text-[#0ff] mt-4 md:mt-0 text-lg md:text-2xl text-right flex flex-col gap-1 tracking-widest">
          <span>// STATUS: CRITICAL</span>
          <span className="animate-pulse flex items-center justify-end gap-2">
            <span className="w-3 h-3 bg-[#f0f] block"></span>
            MANUAL_OVERRIDE_REQD
          </span>
        </div>
      </header>

      <main className="flex flex-col xl:flex-row items-center xl:items-start justify-center w-full max-w-6xl gap-8 z-20">
        <div className="flex-1 w-full flex flex-col gap-4">
          <div className="border-[2px] border-[#0ff] p-1 bg-black relative">
            <div className="absolute top-0 right-0 bg-[#0ff] text-black px-2 py-1 text-xs sm:text-sm font-bold z-30">
              SEC_FEED://0x4A
            </div>
            <NeonBirdGame />
          </div>
        </div>
        
        <div className="w-full xl:w-96 flex flex-col gap-6">
          <div className="border-[2px] border-[#f0f] bg-black p-4 relative">
             <div className="absolute -top-3 left-4 bg-black px-2 text-[#f0f] font-bold">
               [ AUDIO_SUBSYSTEM ]
             </div>
             <MusicPlayer />
          </div>

          <div className="border-[2px] border-[#0ff] border-dashed bg-black p-4 text-[#0ff] font-mono text-sm leading-relaxed relative">
            <div className="glitch-container block mb-2" data-text="> WARNING">
              {'>'} WARNING
            </div>
            <p className="opacity-80">
              UNAUTHORIZED BIOLOGICAL ENTITY DETECTED. PREPARE FOR ASSIMILATION OR ENGAGE EVASIVE PROTOCOL (SPACEBAR).
            </p>
            <div className="mt-4 flex gap-2">
              <span className="block w-4 h-4 bg-[#f0f] animate-ping"></span>
              <span className="block w-4 h-4 bg-[#0ff] animate-bounce"></span>
            </div>
          </div>
        </div>
      </main>
      
      <div className="absolute top-0 left-0 w-full h-1 bg-[#0ff] animate-[scanline_8s_linear_infinite] z-50 opacity-50 pointer-events-none"></div>
    </div>
  );
}
