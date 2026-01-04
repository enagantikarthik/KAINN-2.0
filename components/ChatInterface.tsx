
import React, { useState, useRef, useEffect } from 'react';
import { Message, EmotionAnalysis } from '../types';
import { geminiService } from '../services/geminiService';
import KainCharacter from './KainCharacter';

interface ChatInterfaceProps {
  initialMood?: string;
  onAnalysisUpdate?: (analysis: EmotionAnalysis | null) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ initialMood, onAnalysisUpdate }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm KAIN. I'm here to listen. Em feel avthunnavu? (How are you feeling?)",
      sender: 'ai',
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [analysis, setAnalysis] = useState<EmotionAnalysis | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    const history = messages.map(m => ({
      role: m.sender === 'user' ? 'user' as const : 'model' as const,
      parts: [{ text: m.text }]
    }));

    try {
      const [chatResponse, emotionAnalysis] = await Promise.all([
        geminiService.getChatResponse(currentInput, history),
        geminiService.analyzeEmotion(currentInput)
      ]);

      if (emotionAnalysis) {
        setAnalysis(emotionAnalysis);
        if (onAnalysisUpdate) onAnalysisUpdate(emotionAnalysis);
      }

      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: chatResponse || "I'm listening...",
        sender: 'ai',
        timestamp: new Date(),
      }]);
    } catch (error) {
      setIsTyping(false);
      console.error(error);
    }
  };

  const getCharacterMood = () => {
    if (!analysis) return 'neutral';
    if (analysis.valence > 0.4) return 'happy';
    if (analysis.valence < -0.3) return 'worried';
    return 'neutral';
  };

  const getValenceColor = (v: number) => {
    if (v < -0.3) return 'bg-red-400';
    if (v > 0.3) return 'bg-green-400';
    return 'bg-yellow-400';
  };

  return (
    <div className="flex flex-col h-[650px] glass-panel rounded-3xl shadow-xl overflow-hidden border border-white/50 relative">
      <div className="bg-white/40 p-5 border-b border-white/40 flex flex-col gap-3 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <KainCharacter 
              size={64} 
              isThinking={isTyping} 
              mood={getCharacterMood()} 
            />
            <div>
              <h3 className="font-bold text-slate-800 text-xl tracking-tight leading-none mb-1">KAIN</h3>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full inline-block ${isTyping ? 'bg-blue-400 animate-pulse' : 'bg-green-400'}`}></span>
                {isTyping ? 'KAIN is thinking...' : 'KAIN is listening'}
              </p>
            </div>
          </div>
          {analysis && (
            <div className="flex gap-2">
              {analysis.main_moods.slice(0, 2).map(m => (
                <span key={m} className="px-3 py-1 bg-white/60 border border-white/60 rounded-full text-[10px] font-bold text-slate-600 uppercase tracking-tight shadow-sm">
                  {m}
                </span>
              ))}
            </div>
          )}
        </div>

        {analysis && (
          <div className="bg-white/50 backdrop-blur-md rounded-2xl p-4 border border-white/50 text-xs animate-in slide-in-from-top-4 duration-700">
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-600 font-bold italic text-sm tracking-tight">"{analysis.summary}"</span>
            </div>
            <div className="flex gap-6 items-center">
              <div className="flex-1">
                <div className="flex justify-between mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <span>Sentiment</span>
                  <span>{analysis.valence > 0 ? 'Light' : 'Heavy'}</span>
                </div>
                <div className="w-full bg-slate-200/50 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${getValenceColor(analysis.valence)}`}
                    style={{ width: `${Math.abs(analysis.valence * 100)}%`, marginLeft: analysis.valence < 0 ? '0' : '50%' }}
                  />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex justify-between mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <span>Intensity</span>
                  <span>{analysis.energy}/10</span>
                </div>
                <div className="w-full bg-slate-200/50 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-400 transition-all duration-1000"
                    style={{ width: `${analysis.energy * 10}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-gradient-to-b from-white/10 to-transparent">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-3xl shadow-sm text-sm leading-relaxed ${
              m.sender === 'user' ? 'chat-bubble-user font-medium' : 'chat-bubble-ai border border-white/60'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
             <div className="bg-white/60 px-4 py-3 rounded-2xl border border-white/40 shadow-sm flex gap-2">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-150"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-300"></div>
             </div>
          </div>
        )}
      </div>

      <div className="p-5 bg-white/40 border-t border-white/40 backdrop-blur-sm">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Share what's on your mind with KAIN..."
            className="flex-1 p-4 rounded-2xl border-none focus:ring-4 focus:ring-indigo-100 bg-white shadow-inner text-sm outline-none transition-all placeholder:text-slate-400"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-300 text-white p-4 rounded-2xl transition-all shadow-lg active:scale-90 flex items-center justify-center min-w-[56px]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
