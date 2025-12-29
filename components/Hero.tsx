
import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { getDailyQuote } from '../services/gemini';

const Hero: React.FC = () => {
  const [quote, setQuote] = useState<string>("Loading inspiration...");

  useEffect(() => {
    const fetchQuote = async () => {
      const q = await getDailyQuote();
      setQuote(q);
    };
    fetchQuote();
  }, []);

  return (
    <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-50">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium mb-6 animate-bounce">
            <Sparkles size={16} />
            <span>AI 기반 퍼스널 포트폴리오</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8">
            미래를 설계하는 <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
              풀스택 개발자 Neo
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
            사용자 경험을 최우선으로 생각하는 프론트엔드 전문성을 바탕으로, <br />
            견고한 백엔드 아키텍처와 최신 AI 기술을 결합하여 가치를 창출합니다.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button 
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 hover:shadow-indigo-200 transition-all flex items-center gap-2 group"
            >
              포트폴리오 보기
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white text-slate-900 border border-slate-200 font-bold rounded-xl hover:bg-slate-50 transition-all"
            >
              문의하기
            </button>
          </div>

          <div className="max-w-3xl mx-auto p-6 glass rounded-2xl border border-slate-200 shadow-sm italic text-slate-500">
            <p className="text-sm uppercase tracking-widest font-bold mb-2 text-indigo-400 not-italic">Daily Insight by Gemini</p>
            "{quote}"
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
