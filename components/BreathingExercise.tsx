
import React, { useState, useEffect } from 'react';
import KainCharacter from './KainCharacter';

const BreathingExercise: React.FC = () => {
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [counter, setCounter] = useState(4);

  useEffect(() => {
    const timer = setInterval(() => {
      setCounter((prev) => {
        if (prev === 1) {
          if (phase === 'Inhale') { setPhase('Hold'); return 4; }
          if (phase === 'Hold') { setPhase('Exhale'); return 4; }
          if (phase === 'Exhale') { setPhase('Inhale'); return 4; }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase]);

  return (
    <div className="flex flex-col items-center justify-center p-6 glass-panel rounded-3xl shadow-sm border border-white/50">
      <div className="relative w-44 h-44 flex items-center justify-center">
        {/* Dynamic Bloom that scales with breath */}
        <div 
          className="transition-all duration-1000 ease-in-out"
          style={{ transform: `scale(${phase === 'Inhale' ? 1.2 : phase === 'Hold' ? 1.2 : 0.8})` }}
        >
          <KainCharacter size={140} mood={phase === 'Hold' ? 'happy' : 'calm'} />
        </div>
        
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{phase}</p>
          <p className="text-4xl font-black text-slate-800 tracking-tighter">{counter}</p>
        </div>
      </div>
      <div className="mt-4 flex gap-1">
        {[1, 2, 3].map(i => (
          <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
            (phase === 'Inhale' && i === 1) || (phase === 'Hold' && i === 2) || (phase === 'Exhale' && i === 3)
            ? 'bg-indigo-400 shadow-sm' : 'bg-slate-200'
          }`} />
        ))}
      </div>
      <p className="mt-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">4-4-4 Technique</p>
    </div>
  );
};

export default BreathingExercise;
