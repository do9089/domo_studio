
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ArrowLeft, ExternalLink, Calendar, PenTool } from 'lucide-react';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Project not found. <Link to="/" className="text-primary ml-2 underline">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 container mx-auto px-6">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft size={20} className="mr-2" />
        Back to Gallery
      </button>

      <div className="mb-12">
        <span className="text-primary font-bold tracking-widest text-sm block mb-4">{project.category}</span>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-tighter">{project.title}</h1>
        <p className="text-xl text-gray-300 max-w-3xl leading-relaxed font-light">
          {project.description}
        </p>
      </div>

      <div className="w-full overflow-hidden mb-12 border border-white/10 shadow-2xl rounded-xl bg-surface flex justify-center">
        <img 
          src={project.thumbnail} 
          alt={project.title} 
          className="w-full h-auto max-h-[80vh] object-cover object-top"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight">Overview</h3>
          <p className="text-gray-400 leading-relaxed mb-12 text-lg font-light">
            {project.fullDescription}
          </p>
          
          <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight">Process & Result</h3>
          <p className="text-gray-400 leading-relaxed mb-8 text-lg font-light">
            {project.processResult || `이 프로젝트의 핵심은 시간 효율성과 고품질 결과물의 양립이었습니다.
            기존 방식으로 2주가 소요될 작업을 AI 툴을 활용하여 4일 만에 컨셉을 확정하고,
            남은 기간 동안 디테일 퀄리티 업에 집중했습니다.`}
          </p>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-surface/50 backdrop-blur-md p-8 rounded-2xl border border-white/5 sticky top-24 shadow-xl">
            <h4 className="text-white font-bold mb-6 border-b border-white/10 pb-4 uppercase tracking-widest text-sm">Project Info</h4>
            
            <div className="mb-8">
              <div className="flex items-center text-gray-500 mb-2">
                <Calendar size={16} className="mr-2" />
                <span className="text-[10px] uppercase tracking-widest font-black">Year</span>
              </div>
              <p className="text-white font-black text-xl">{project.year}</p>
            </div>

            <div className="mb-10">
              <div className="flex items-center text-gray-500 mb-4">
                <PenTool size={16} className="mr-2" />
                <span className="text-[10px] uppercase tracking-widest font-black">Tools Used</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span key={tool} className="px-3 py-1.5 bg-background/50 rounded-lg text-[10px] text-primary border border-primary/20 font-black uppercase tracking-wider">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {project.link ? (
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-4 bg-white text-black font-black text-xs uppercase tracking-[0.2em] rounded-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300"
              >
                <ExternalLink size={18} className="mr-2" />
                Visit Live Site
              </a>
            ) : (
              <button disabled className="w-full py-4 bg-white/10 text-gray-500 font-black text-xs uppercase tracking-[0.2em] rounded-xl flex items-center justify-center cursor-not-allowed">
                <ExternalLink size={18} className="mr-2" />
                Visit Live Site
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
