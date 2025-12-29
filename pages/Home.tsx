
import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ArrowRight, Zap, MessageSquare, Layout } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Immersive 3D Experience */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        
        {/* Spline 3D Background - Interactive Layer */}
        <div className="absolute inset-0 z-10 flex items-center justify-end overflow-hidden">
          {/* 3D Object Container: Interactive and Positioned to the Right */}
          <div className="relative w-full h-full md:w-[120%] lg:w-[140%] transform lg:translate-x-[10%] pointer-events-auto">
            <iframe 
              src='https://my.spline.design/rememberallrobot-kA0xc4SwQPkJoQX9lSPibcxu/' 
              frameBorder='0' 
              width='100%' 
              height='100%'
              className="w-full h-full scale-[1.3] md:scale-[1.5] lg:scale-[1.7] object-contain"
              title="Interactive 3D Robot Background"
            ></iframe>
          </div>

          {/* Depth/Glow Effect behind the robot - Non-interactive */}
          <div className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none z-0" />
        </div>

        {/* Overlays and Visual Effects - Non-interactive to allow mouse pass-through */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-background to-transparent" />
        </div>

        {/* Hero Content - Layered on Top (Left Aligned) */}
        <div className="relative z-30 container mx-auto px-6 flex flex-col items-center lg:items-start text-center lg:text-left pointer-events-none">
          <div className="pointer-events-auto max-w-4xl">
            <h2 className="text-primary font-bold tracking-[0.5em] text-[10px] md:text-xs mb-8 uppercase animate-pulse">
              Design x Video x AI Specialist
            </h2>
            
            <h1 className="text-5xl md:text-7xl lg:text-[6.5rem] font-black text-white mb-6 tracking-tight leading-[0.95] drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              EXPANDING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary inline-block">
                CREATIVITY
              </span>
            </h1>
            
            <div className="h-[2px] w-24 bg-primary mb-10" />

            <p className="text-white/70 text-base md:text-lg max-w-lg mb-12 font-light leading-relaxed tracking-wide drop-shadow-md">
              전통적인 디자인 감각과 생성형 AI의 혁신적인 결합.<br className="hidden md:block" />
              압도적인 속도와 효율로 상상을 넘어서는 현실을 구현합니다.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-6">
              {/* Primary Button: High-Tech Red Glow */}
              <Link
                to="/contact"
                className="group relative px-10 py-5 bg-primary text-white font-black text-xs transition-all duration-300 w-full sm:w-auto overflow-hidden shadow-[0_0_30px_rgba(255,51,51,0.4)] hover:shadow-[0_0_50px_rgba(255,51,51,0.6)] skew-x-[-15deg]"
                style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)' }}
              >
                <div className="absolute inset-0 bg-white translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                <div className="relative z-10 flex items-center justify-center gap-3 skew-x-[15deg] group-hover:text-black transition-colors duration-300">
                  <MessageSquare size={16} />
                  <span className="uppercase tracking-[0.3em]">협업 제안하기</span>
                </div>
                {/* Scanline decoration */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent h-1/2 w-full animate-[scan_3s_linear_infinite] pointer-events-none" />
              </Link>

              {/* Secondary Button: Cyberpunk Outlined */}
              <Link
                to="/services"
                className="group relative px-10 py-5 border border-white/20 bg-white/5 backdrop-blur-md text-white font-black text-xs hover:border-primary/50 transition-all duration-300 w-full sm:w-auto skew-x-[-15deg]"
                style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)' }}
              >
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10 flex items-center justify-center gap-3 skew-x-[15deg] group-hover:text-primary transition-colors duration-300">
                  <Layout size={16} />
                  <span className="uppercase tracking-[0.3em]">서비스 보기</span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating HUD Elements - Interactive Overlay Style */}
        <div className="absolute bottom-12 right-12 z-40 pointer-events-none hidden md:block">
           <div className="bg-black/60 backdrop-blur-xl border-l-2 border-primary p-5 transform hover:scale-105 transition-transform duration-300 pointer-events-auto">
              <div className="flex items-center gap-3 mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <p className="text-[9px] text-primary font-mono tracking-widest uppercase font-black opacity-80">Status: System Active</p>
              </div>
              <p className="text-base font-black text-white tracking-tighter uppercase italic">AI AGENT MODEL v2.5.0</p>
              <div className="w-full bg-white/5 h-[2px] mt-3">
                <div className="bg-primary h-full w-3/4 animate-[shimmer_2s_infinite]"></div>
              </div>
           </div>
        </div>
      </section>

      {/* Portfolio Grid - Unified Style */}
      <section id="portfolio" className="relative py-32 container mx-auto px-6 z-10 bg-background">
        <div className="flex justify-between items-end mb-20">
          <div className="border-l-4 border-primary pl-8">
            <h2 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter uppercase">Selected Works</h2>
            <p className="text-gray-500 tracking-[0.5em] text-xs uppercase font-bold">Blending Imagination with Technology</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              to={`/project/${project.id}`}
              className="group relative rounded-none overflow-hidden bg-surface shadow-2xl transition-all duration-500 border border-white/5"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover transform transition-transform duration-[1.5s] group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500" />
                
                <div className="absolute inset-0 flex flex-col justify-end p-10 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="mb-4 overflow-hidden">
                    <span className="inline-block text-primary text-[10px] font-black tracking-[0.3em] uppercase py-1 px-3 border border-primary/30 bg-primary/5 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-3xl font-black text-white mb-6 leading-tight uppercase tracking-tighter">{project.title}</h3>
                  <div className="flex items-center text-white/0 group-hover:text-white/100 text-xs font-black tracking-widest uppercase transition-all duration-500">
                    <span className="border-b-2 border-primary pb-1">Explore Project</span>
                    <ArrowRight size={20} className="ml-3 group-hover:translate-x-3 transition-transform text-primary" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AI Tech Section - High Contrast Finish */}
      <section className="py-40 bg-background relative overflow-hidden border-t border-white/5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-40" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-24">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center space-x-4 text-primary mb-10">
                <div className="p-3 bg-primary/10 rounded-sm border border-primary/20">
                  <Zap size={32} fill="currentColor" />
                </div>
                <span className="font-black tracking-[0.4em] text-xs uppercase">AI-Integrated Production</span>
              </div>
              <h2 className="text-5xl md:text-8xl font-black text-white mb-10 leading-[0.9] tracking-tighter uppercase">
                THE FUTURE <br />
                IS HYBRID.
              </h2>
              <p className="text-gray-400 text-xl md:text-2xl mb-12 leading-relaxed font-light max-w-xl">
                생성형 AI는 도구일 뿐입니다. 중요한 것은 <span className="text-white font-bold">어떻게 다루느냐</span>입니다. 
                워크플로우 최적화를 통해 품질의 한계를 돌파합니다.
              </p>
              <Link 
                to="/about" 
                className="group inline-flex items-center text-white font-black text-lg tracking-widest uppercase transition-all"
              >
                <span className="border-b-4 border-primary pb-2 group-hover:pr-10 transition-all">Who is Dogyun?</span>
                <ArrowRight size={24} className="ml-4 text-primary group-hover:translate-x-4 transition-transform" />
              </Link>
            </div>
            
            <div className="lg:w-1/2 relative">
               <div className="aspect-video rounded-sm overflow-hidden border border-white/10 relative group shadow-[0_0_80px_rgba(255,51,51,0.2)]">
                  <img 
                    src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop" 
                    alt="AI Tech Concept" 
                    className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-[2s]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    <div className="bg-black/80 backdrop-blur-xl border border-white/20 p-8 md:p-12 text-center transform group-hover:scale-110 transition-transform duration-500">
                       <span className="text-3xl md:text-5xl font-black text-white tracking-[0.3em] uppercase italic">NEXT GEN STUDIO</span>
                       <div className="h-1 bg-primary w-full mt-6" />
                    </div>
                  </div>
               </div>
               
               <div className="absolute -top-12 -right-12 bg-primary p-10 shadow-2xl hidden md:block rotate-3">
                  <p className="text-6xl font-black text-white leading-none mb-2">3X</p>
                  <p className="text-[10px] text-white/80 uppercase tracking-[0.3em] font-black">Efficiency boost</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </div>
  );
};

export default Home;
