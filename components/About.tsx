
import React from 'react';
import { User, Code2, Globe, Rocket } from 'lucide-react';

const About: React.FC = () => {
  const cards = [
    {
      icon: <Code2 className="text-indigo-600" size={32} />,
      title: "Clean Architecture",
      desc: "확장 가능하고 유지보수가 용이한 코드 작성을 원칙으로 합니다."
    },
    {
      icon: <Globe className="text-blue-600" size={32} />,
      title: "Full-Stack Capability",
      desc: "React부터 Node.js, Cloud 인프라까지 전 과정을 아우릅니다."
    },
    {
      icon: <Rocket className="text-purple-600" size={32} />,
      title: "Fast Implementation",
      desc: "아이디어를 실제 동작하는 프로토타입으로 빠르게 구현합니다."
    },
    {
      icon: <User className="text-pink-600" size={32} />,
      title: "User-Centric UI/UX",
      desc: "사용자가 직관적으로 이해할 수 있는 아름다운 인터페이스를 만듭니다."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <img 
              src="https://picsum.photos/600/600" 
              alt="Neo Profile" 
              className="relative rounded-2xl shadow-2xl w-full object-cover aspect-square"
            />
          </div>
        </div>

        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            창의적인 솔루션으로 <br />
            비즈니스 문제를 해결합니다
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            안녕하세요! 8년 차 개발자 Neo입니다. 복잡한 시스템을 단순화하고, 
            사용자에게 즐거움을 주는 기술을 연구합니다. 단순히 코드를 짜는 것에 그치지 않고, 
            도메인 문제의 본질을 파악하여 최적의 기술 스택을 제안합니다.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cards.map((card, idx) => (
              <div key={idx} className="p-6 bg-slate-50 rounded-xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-slate-100">
                <div className="mb-4">{card.icon}</div>
                <h3 className="font-bold text-slate-900 mb-2">{card.title}</h3>
                <p className="text-sm text-slate-500">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
