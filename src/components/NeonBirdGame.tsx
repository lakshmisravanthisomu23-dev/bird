import React, { useEffect, useRef, useState } from 'react';

export default function NeonBirdGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // Game vars ref to avoid dependency cycles in requestAnimationFrame
  const gameState = useRef({
    bird: { x: 50, y: 200, velocity: 0, radius: 10 },
    pipes: [] as { x: number, topHeight: number, passed: boolean }[],
    frameCount: 0,
    score: 0,
    isStarted: false,
    isOver: false
  });

  const GRAVITY = 0.6;
  const JUMP = -8;
  const PIPE_WIDTH = 50;
  const GAP_SIZE = 150;
  const SPEED = 5;

  const resetGame = () => {
    gameState.current = {
      bird: { x: 50, y: 200, velocity: 0, radius: 10 },
      pipes: [],
      frameCount: 0,
      score: 0,
      isStarted: true,
      isOver: false
    };
    setScore(0);
    setGameOver(false);
    setGameStarted(true);
  };

  const jump = () => {
    if (gameState.current.isOver) {
      resetGame();
      return;
    }
    if (!gameState.current.isStarted) {
      resetGame();
    }
    gameState.current.bird.velocity = JUMP;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const gameLoop = () => {
      const state = gameState.current;
      
      // Clear canvas with slight trailing effect for glitch vibe
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (state.isStarted && !state.isOver) {
        // Physics
        state.bird.velocity += GRAVITY;
        state.bird.y += state.bird.velocity;

        // Pipe generation
        if (state.frameCount % parseInt((100).toString()) === 0) {
          const minHeight = 50;
          const maxHeight = canvas.height - GAP_SIZE - minHeight;
          const topHeight = Math.floor(Math.random() * (maxHeight - minHeight + 1) + minHeight);
          state.pipes.push({ x: canvas.width, topHeight, passed: false });
        }

        // Pipe movement and collision
        for (let i = state.pipes.length - 1; i >= 0; i--) {
          const pipe = state.pipes[i];
          pipe.x -= SPEED;

          // Check collision 
          // (boxy physics fits the retro theme better)
          const birdLeft = state.bird.x - state.bird.radius;
          const birdRight = state.bird.x + state.bird.radius;
          const birdTop = state.bird.y - state.bird.radius;
          const birdBottom = state.bird.y + state.bird.radius;

          const pipeLeft = pipe.x;
          const pipeRight = pipe.x + PIPE_WIDTH;
          const topPipeBottom = pipe.topHeight;
          const bottomPipeTop = pipe.topHeight + GAP_SIZE;

          if (
            birdRight > pipeLeft &&
            birdLeft < pipeRight &&
            (birdTop < topPipeBottom || birdBottom > bottomPipeTop)
          ) {
            state.isOver = true;
          }

          // Score update
          if (pipe.x + PIPE_WIDTH < state.bird.x && !pipe.passed) {
            pipe.passed = true;
            state.score += 1;
            setScore(state.score);
          }

          // Remove off-screen pipes
          if (pipe.x + PIPE_WIDTH < 0) {
            state.pipes.splice(i, 1);
          }
        }

        // Floor/Ceiling collision
        if (state.bird.y + state.bird.radius > canvas.height || state.bird.y - state.bird.radius < 0) {
          state.isOver = true;
        }

        if (state.isOver) {
          setGameOver(true);
          setGameStarted(false);
        }

        state.frameCount++;
      }

      // Draw Bird - Square block for pixel/glitch feel
      ctx.fillStyle = '#0ff';
      // Occasionally glitch color
      if (Math.random() > 0.95 && !state.isOver) {
         ctx.fillStyle = '#fff';
         ctx.fillRect(state.bird.x - state.bird.radius - 2, state.bird.y - state.bird.radius - 2, state.bird.radius * 2 + 4, state.bird.radius * 2 + 4);
      }
      ctx.fillRect(state.bird.x - state.bird.radius, state.bird.y - state.bird.radius, state.bird.radius * 2, state.bird.radius * 2);
      
      // Eye
      ctx.fillStyle = '#f0f';
      ctx.fillRect(state.bird.x + 2, state.bird.y - 4, 4, 4);
      
      // Draw Pipes
      ctx.fillStyle = 'rgba(255, 0, 255, 0.2)';
      ctx.strokeStyle = '#f0f';
      ctx.lineWidth = 2;
      
      state.pipes.forEach(pipe => {
        // Occasional horizontal glitch lines inside pipes
        if (Math.random() > 0.9) {
          ctx.fillRect(pipe.x - 5, pipe.topHeight - 10, PIPE_WIDTH + 10, 4);
        }
        
        ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.topHeight);
        ctx.strokeRect(pipe.x, 0, PIPE_WIDTH, pipe.topHeight);
        
        ctx.fillRect(pipe.x, pipe.topHeight + GAP_SIZE, PIPE_WIDTH, canvas.height - pipe.topHeight - GAP_SIZE);
        ctx.strokeRect(pipe.x, pipe.topHeight + GAP_SIZE, PIPE_WIDTH, canvas.height - pipe.topHeight - GAP_SIZE);
      });

      // Overlay static lines randomly
      if (Math.random() > 0.8) {
         ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
         ctx.fillRect(0, Math.random() * canvas.height, canvas.width, 2 + Math.random() * 5);
      }

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    gameLoop();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        jump();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full h-[500px] text-center bg-[#0a0a0a]">
      <div className="absolute top-4 left-4 z-10 text-[#0ff] font-bold text-2xl tracking-widest bg-black p-2 border border-[#0ff] glitch-container" data-text={`SCORE:${score}`}>
        SCORE:{score}
      </div>
      
      {(!gameStarted && !gameOver) && (
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="bg-black border-2 border-[#f0f] px-6 py-4 animate-pulse">
            <p className="text-[#f0f] text-3xl font-bold text-shadow-glitch">
              INITIALIZE_SEQ
            </p>
            <p className="text-[#0ff] mt-2">[{'>'}SPACE TO RUN]</p>
          </div>
        </div>
      )}

      {gameOver && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black/80 pointer-events-none p-4">
          <div className="border border-red-500 bg-black p-6 w-full max-w-[350px]">
            <p className="text-red-500 text-5xl font-bold mb-4 glitch-container" data-text="FATAL_ERR">FATAL_ERR</p>
            <p className="text-white text-xl mb-4 text-left border-l-2 border-red-500 pl-4">
              {'>'} PKT_DROPPED: {score} <br/>
              {'>'} SIGNAL: LOST
            </p>
            <p className="text-[#0ff] text-lg mt-6 animate-pulse bg-red-900/20 px-2 py-1 inline-block">[ REBOOT : SPACE ]</p>
          </div>
        </div>
      )}

      <canvas 
        ref={canvasRef} 
        width={400} 
        height={500} 
        className="cursor-pointer bg-transparent max-w-full w-[#400px] h-[500px]"
        onClick={jump}
      />
    </div>
  );
}
