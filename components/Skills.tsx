
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { Skill } from '../types';

// Updated to use 'name' and 'level' to match Skill interface from types.ts
const data: Skill[] = [
  { name: 'React', level: 95, category: 'Design' },
  { name: 'TypeScript', level: 90, category: 'Design' },
  { name: 'Node.js', level: 85, category: 'Video' },
  { name: 'Cloud (AWS)', level: 75, category: 'AI' },
  { name: 'UI/UX Design', level: 88, category: 'Design' },
  { name: 'Python (AI)', level: 80, category: 'AI' },
];

const COLORS = ['#4f46e5', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

const Skills: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Expertise & Skills</h2>
        <p className="text-slate-500">데이터를 기반으로 증명된 기술적 역량</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Radar Chart */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-[400px]">
          <h3 className="font-bold text-lg mb-6 text-slate-800">Skill Balance</h3>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                name="Skill Level"
                dataKey="level"
                stroke="#4f46e5"
                fill="#4f46e5"
                fillOpacity={0.5}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-[400px]">
          <h3 className="font-bold text-lg mb-6 text-slate-800">Proficiency Breakdown</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: 40, right: 40 }}>
              <XAxis type="number" hide domain={[0, 100]} />
              <YAxis dataKey="name" type="category" width={100} tick={{ fill: '#64748b', fontSize: 13 }} />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="level" radius={[0, 4, 4, 0]} barSize={20}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Skills;
