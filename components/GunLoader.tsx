import React, { useEffect, useState } from 'react';

interface GunLoaderProps {
  onFinished: () => void;
}

export const GunLoader: React.FC<GunLoaderProps> = ({ onFinished }) => {
  const [fired, setFired] = useState(false);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // Delay the shot slightly for dramatic effect
    const shotTimer = setTimeout(() => {
      setFired(true);
      
      // Play sound effect logic would go here (browsers block auto-audio usually, so we rely on visuals)
    }, 800);

    // Fade out after the shot settles
    const finishTimer = setTimeout(() => {
      setFade(true);
    }, 2500);

    // Actually unmount/notify parent
    const unmountTimer = setTimeout(() => {
      onFinished();
    }, 3200);

    return () => {
      clearTimeout(shotTimer);
      clearTimeout(finishTimer);
      clearTimeout(unmountTimer);
    };
  }, [onFinished]);

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 transition-opacity duration-700 ${fade ? 'opacity-0' : 'opacity-100'}`}>
      <div className="relative w-64 h-64 flex items-center justify-center">
        
        {/* Bullet flying out */}
        {fired && (
          <div className="absolute left-1/2 top-[42%] w-4 h-2 bg-yellow-400 rounded-r-full shadow-[0_0_10px_rgba(250,204,21,0.8)] animate-bullet z-0" />
        )}

        {/* Muzzle Flash */}
        {fired && (
           <div className="absolute right-[-20px] top-[30%] w-24 h-24 bg-gradient-to-r from-yellow-200 via-orange-500 to-transparent rounded-full blur-md opacity-0 animate-muzzle z-20 mix-blend-screen" />
        )}

        {/* Gun SVG */}
        <svg 
          viewBox="0 0 200 150" 
          className={`w-full h-full fill-slate-300 drop-shadow-2xl z-10 ${fired ? 'animate-recoil' : ''}`}
        >
          {/* Simple Pistol Silhouette */}
          <path d="M20,60 L120,60 L140,65 L140,85 L110,85 L110,100 L130,130 L100,140 L80,110 L80,85 L20,85 Z" className="fill-slate-800 stroke-slate-600 stroke-2" />
          <rect x="20" y="55" width="100" height="30" className="fill-slate-700" />
          <rect x="110" y="65" width="5" height="20" className="fill-slate-900" /> {/* Trigger guard logic simplified */}
          <path d="M100,85 Q105,95 100,100" className="stroke-slate-900 stroke-[3] fill-none" /> {/* Trigger */}
        </svg>

        {/* Smoke after shot */}
        {fired && (
             <div className="absolute right-[-10px] top-[20%] w-10 h-10 bg-gray-500 rounded-full blur-xl opacity-0 animate-[ping_2s_ease-out_0.2s_forwards]" />
        )}
      </div>

      <div className="mt-8 text-center">
        <h1 className="text-3xl font-typewriter tracking-widest text-red-600 font-bold uppercase">
          Arquivo<span className="text-slate-100">Criminal</span>
        </h1>
        <p className="text-slate-500 text-sm mt-2 font-typewriter animate-pulse">
          {fired ? "Carregando evidências..." : "Preparando..."}
        </p>
      </div>
    </div>
  );
};
