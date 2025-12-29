
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, ICON_MAP } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 container mx-auto px-6 bg-background">
      {/* Simple Centered Header */}
      <div className="text-center mb-24">
        <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase leading-none">
          SERVICES
        </h1>
        <div className="h-1.5 w-20 bg-primary mx-auto mb-8" />
        <p className="text-gray-400 max-w-xl mx-auto text-base md:text-lg font-light leading-relaxed opacity-80">
          영상, 디자인, 그리고 AI 솔루션까지.<br />
          비즈니스의 성장을 돕는 최적의 크리에이티브 파트너가 되어드립니다.
        </p>
      </div>

      {/* Simplified Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 items-stretch">
        {SERVICES.map((service) => (
          <div 
            key={service.id} 
            className="group relative bg-surface/30 border border-white/5 p-12 flex flex-col transition-all duration-500 hover:bg-surface/50 hover:border-primary/30 h-full"
          >
            {/* Minimalist Icon Indicator */}
            <div className="mb-12 inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 group-hover:border-primary/50 group-hover:bg-primary/5 transition-all duration-500">
              <div className="transform group-hover:scale-110 transition-transform duration-500">
                {ICON_MAP[service.icon]}
              </div>
            </div>
            
            <h3 className="text-2xl font-black text-white mb-4 tracking-tight uppercase">
              {service.title}
            </h3>
            
            <p className="text-gray-500 mb-12 leading-relaxed font-light text-sm group-hover:text-gray-300 transition-colors">
              {service.description}
            </p>

            <div className="mb-12 flex-grow">
              <p className="text-primary text-[10px] font-black tracking-[0.3em] uppercase flex items-center mb-6">
                <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                Includes
              </p>
              <ul className="space-y-4">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-xs text-gray-400 font-medium tracking-wide">
                    <span className="w-1 h-1 bg-gray-700 rounded-full mr-4 group-hover:bg-primary/50 transition-colors" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <Link 
              to="/contact"
              className="mt-auto relative w-full py-5 border border-white/10 text-white font-black text-xs transition-all duration-300 uppercase tracking-[0.2em] overflow-hidden group/btn text-center block"
            >
              <div className="absolute inset-0 bg-primary translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 group-hover/btn:text-white">상담 요청하기</span>
            </Link>
          </div>
        ))}
      </div>

      {/* Minimalist Footer Note */}
      <div className="mt-32 text-center border-t border-white/5 pt-12">
        <p className="text-[10px] text-gray-600 uppercase tracking-[0.4em] font-bold">
          Studio DG / Creative Excellence via AI Workflow
        </p>
      </div>
    </div>
  );
};

export default Services;
