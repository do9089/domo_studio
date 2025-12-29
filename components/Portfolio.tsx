
import React, { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '../types';

// Updated mock data to match the Project interface properties and types
const projects: Project[] = [
  {
    id: "1",
    title: "AI 스마트 에이전트",
    description: "Gemini API를 활용한 맞춤형 비즈니스 분석 대시보드입니다. 실시간 데이터 시각화와 인사이트를 제공합니다.",
    thumbnail: "https://picsum.photos/seed/ai/800/500",
    tools: ["React", "Gemini", "Tailwind"],
    link: "#",
    category: "AI",
    year: "2024"
  },
  {
    id: "2",
    title: "Eco-Stream 플랫폼",
    description: "친환경 제품 구독 및 공유 경제를 위한 이커머스 솔루션입니다. 20,000명 이상의 활성 사용자를 보유하고 있습니다.",
    thumbnail: "https://picsum.photos/seed/eco/800/500",
    tools: ["Next.js", "Node.js", "PostgreSQL"],
    link: "#",
    category: "Full Stack",
    year: "2023"
  },
  {
    id: "3",
    title: "크립토 자산 추적기",
    description: "다양한 거래소 API를 연동하여 암호화폐 포트폴리오를 한눈에 관리할 수 있는 모바일 앱 웹 버전입니다.",
    thumbnail: "https://picsum.photos/seed/crypto/800/500",
    tools: ["TypeScript", "D3.js", "Firebase"],
    link: "#",
    category: "Finance",
    year: "2024"
  },
  {
    id: "4",
    title: "모던 건축 포트폴리오",
    description: "건축가를 위한 고해상도 갤러리 및 프로젝트 관리 시스템입니다. 인터랙티브한 3D 모델 뷰어를 지원합니다.",
    thumbnail: "https://picsum.photos/seed/arch/800/500",
    tools: ["Three.js", "React", "GSAP"],
    link: "#",
    category: "Design",
    year: "2023"
  }
];

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'React', 'AI', 'Node.js', 'Mobile'];

  // Updated to use 'tools' instead of 'tags' to match the Project interface
  const filteredProjects = projects.filter(p => 
    filter === 'All' || p.tools.some(t => t.toLowerCase().includes(filter.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div className="text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Portfolio</h2>
          <p className="text-slate-500">최근에 진행한 주요 프로젝트들입니다.</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                filter === cat ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div key={project.id} className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:shadow-2xl transition-all duration-500 flex flex-col">
            <div className="relative overflow-hidden aspect-video">
              <img 
                src={project.thumbnail} 
                alt={project.title} 
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <div className="flex gap-4">
                  <a href={project.link} className="p-2 bg-white rounded-full text-slate-900 hover:bg-indigo-600 hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </a>
                  <a href="#" className="p-2 bg-white rounded-full text-slate-900 hover:bg-indigo-600 hover:text-white transition-colors">
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
            <div className="p-8 flex-grow">
              <div className="flex gap-2 mb-4">
                {project.tools.map(tool => (
                  <span key={tool} className="px-2 py-1 bg-white text-xs font-bold text-indigo-500 rounded border border-indigo-100 uppercase tracking-tighter">
                    {tool}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
