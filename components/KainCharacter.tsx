
import React from 'react';

interface KainCharacterProps {
  mood?: 'neutral' | 'happy' | 'thinking' | 'worried' | 'calm';
  isThinking?: boolean;
  size?: number;
}

const KainCharacter: React.FC<KainCharacterProps> = ({ 
  mood = 'neutral', 
  isThinking = false, 
  size = 120 
}) => {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Background Glow */}
      <div className={`absolute inset-0 rounded-full blur-2xl transition-all duration-1000 opacity-30 ${
        isThinking ? 'bg-blue-400 animate-pulse' : 
        mood === 'happy' ? 'bg-green-400' :
        mood === 'worried' ? 'bg-orange-400' : 'bg-indigo-400'
      }`} />
      
      <svg
        viewBox="0 0 200 200"
        className={`w-full h-full transition-transform duration-700 ${isThinking ? 'scale-110' : 'scale-100'}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
          </filter>
        </defs>
        
        {/* Living Body */}
        <g filter="url(#goo)">
          <circle className={`fill-current transition-colors duration-1000 ${
            isThinking ? 'text-blue-500' : 
            mood === 'happy' ? 'text-emerald-400' :
            mood === 'worried' ? 'text-amber-400' : 'text-indigo-500'
          }`} cx="100" cy="100" r="60">
            <animate 
              attributeName="r" 
              values="58;62;58" 
              dur="4s" 
              repeatCount="indefinite" 
            />
            <animate 
              attributeName="cx" 
              values="100;102;98;100" 
              dur="6s" 
              repeatCount="indefinite" 
            />
          </circle>
          <circle className={`fill-current opacity-80 transition-colors duration-1000 ${
            isThinking ? 'text-blue-400' : 
            mood === 'happy' ? 'text-emerald-300' :
            mood === 'worried' ? 'text-amber-300' : 'text-indigo-400'
          }`} cx="85" cy="85" r="40">
            <animate 
              attributeName="cx" 
              values="85;95;85" 
              dur="5s" 
              repeatCount="indefinite" 
            />
            <animate 
              attributeName="cy" 
              values="85;75;85" 
              dur="7s" 
              repeatCount="indefinite" 
            />
          </circle>
        </g>

        {/* Eyes */}
        <g className="transition-all duration-500">
          {/* Left Eye */}
          <g transform={`translate(${isThinking ? '5' : '0'}, ${isThinking ? '-2' : '0'})`}>
            <circle fill="white" cx="80" cy="95" r={mood === 'happy' ? '8' : '6'}>
              {mood === 'happy' && <animate attributeName="ry" values="8;2;8" dur="4s" repeatCount="indefinite" />}
            </circle>
            <circle fill="#1e293b" cx="80" cy="95" r="3">
              {isThinking && <animate attributeName="cx" values="78;82;78" dur="2s" repeatCount="indefinite" />}
            </circle>
          </g>
          
          {/* Right Eye */}
          <g transform={`translate(${isThinking ? '5' : '0'}, ${isThinking ? '-2' : '0'})`}>
            <circle fill="white" cx="120" cy="95" r={mood === 'happy' ? '8' : '6'}>
               {mood === 'happy' && <animate attributeName="ry" values="8;2;8" dur="4s" repeatCount="indefinite" />}
            </circle>
            <circle fill="#1e293b" cx="120" cy="95" r="3">
              {isThinking && <animate attributeName="cx" values="118;122;118" dur="2s" repeatCount="indefinite" />}
            </circle>
          </g>
        </g>

        {/* Mouth/Expression */}
        {mood === 'happy' ? (
           <path d="M90 115 Q100 125 110 115" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
        ) : mood === 'worried' ? (
           <path d="M92 120 Q100 115 108 120" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
        ) : (
           <circle cx="100" cy="115" r="2" fill="white" opacity="0.5" />
        )}
      </svg>
    </div>
  );
};

export default KainCharacter;
