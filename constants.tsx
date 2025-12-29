
import { Project, Service, Experience, Skill } from './types';
import { Video, Palette, Bot } from 'lucide-react';
import React from 'react';

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Won Hee-ryong TV Live Direction',
    category: 'Live Streaming',
    thumbnail: 'https://iijgyftoaaupopgenkfk.supabase.co/storage/v1/object/public/image/live.jpg',
    description: '대한민국 제22대 국회의원 선거 및 전당대회 라이브 방송 총괄 디렉션.',
    fullDescription: 'Served as the Live Team Lead (General Manager) for "Won Hee-ryong TV" during the critical periods of the 22nd General Election and Party Convention. Oversaw the entire live streaming pipeline, from technical setup to real-time visual direction.',
    processResult: '지난 총선과 전당대회라는 국가적 중요 이벤트에서 라이브 팀장(Live Team Lead)을 맡아 전체 방송 송출 및 비주얼 디렉팅을 총괄했습니다. 촌각을 다투는 현장에서 안정적인 라이브 시스템을 구축하여 100만 회 이상의 조회수를 달성, 팀의 목표를 성공적으로 완수했습니다. 단순한 중계를 넘어 시청자 데이터를 기반으로 한 즉각적인 콘텐츠 대응과 효율적인 팀 운영을 통해 캠페인의 성공적인 확산을 이끌었습니다.',
    tools: ['OBS Studio', 'vMix', 'YouTube Live', 'Premiere Pro'],
    year: '2024',
    link: 'https://www.youtube.com/@wonhr/streams'
  },
  {
    id: 'p2',
    title: 'NEO-TRADITIONAL SEOUL',
    category: 'AI Concept Art',
    thumbnail: 'https://iijgyftoaaupopgenkfk.supabase.co/storage/v1/object/public/image/Gemini_Generated_Image_c0utlec0utlec0ut.png',
    description: '전통적인 서울 골목길의 정취를 AI 하이퍼 리얼리즘으로 재해석한 컨셉 아트.',
    fullDescription: 'Hyper-realistic environment concept art created using advanced AI generation tools. This project explores the intersection of traditional architecture and digital lighting, focusing on the intricate details of a classic Seoul back-alley storefront.',
    processResult: '전통적인 3D 환경 구축 방식 대신 Midjourney의 고도화된 프롬프트 엔지니어링과 Magnific AI의 업스케일링 기술을 결합하여 실제 사진과 구분하기 어려운 수준의 텍스처와 라이팅을 구현했습니다. 서울 특유의 옛 감성이 묻어나는 간판의 타이포그래피와 목재의 세밀한 질감을 살리기 위해 다단계의 후보정 과정을 거쳤으며, 이를 통해 컨셉 아트의 시각적 완성도와 상업적 가치를 극대화했습니다.',
    tools: ['Midjourney', 'Photoshop', 'Magnific AI'],
    year: '2024'
  },
  {
    id: 'p3',
    title: 'AI Fashion Week: Digital Silk',
    category: 'AI Art & Concept',
    thumbnail: 'https://iijgyftoaaupopgenkfk.supabase.co/storage/v1/object/public/image/AI%20Fashion%20Week%20Editorial%20(AI%20Art).jpg',
    description: '생성형 AI를 활용한 초현실적 패션 에디토리얼 및 텍스처 연구.',
    fullDescription: '실제 존재하지 않는 패브릭의 질감과 조명을 생성형 AI 기술로 정교하게 구현한 디지털 패션 화보 프로젝트입니다. 하이패션의 예술적 감성과 최신 AI 렌더링 기법을 결합하여 가상의 런웨이를 창조했습니다.',
    processResult: 'Stable Diffusion과 커스텀 학습 모델을 활용하여 기존의 CG 작업으로는 수주가 소요될 복잡한 의상 텍스처를 단 몇 시간 만에 고해상도로 추출해냈습니다. 이를 통해 컨셉 기획 단계에서부터 최종 결과물까지의 리드타임을 혁신적으로 단축했습니다.',
    tools: ['Stable Diffusion', 'Midjourney', 'Photoshop'],
    year: '2023'
  },
  {
    id: 'p4',
    title: 'Eco-Tech Dashboard UI',
    category: 'UI/UX',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    description: 'Data visualization dashboard for renewable energy.',
    fullDescription: 'Designed a complex dashboard for monitoring solar panel efficiency. AI was used to generate mock data patterns for user testing.',
    tools: ['Figma', 'ChatGPT'],
    year: '2024'
  },
  {
    id: 'p5',
    title: 'Holographic Music Video',
    category: 'Motion Graphics',
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
    description: 'Lyric video with kinetic typography and holographic effects.',
    fullDescription: 'Produced a lyric video for an indie electronic artist. The holographic effects were achieved using custom shaders.',
    tools: ['Cinema 4D', 'After Effects'],
    year: '2023'
  },
  {
    id: 'p6',
    title: 'AI Real Estate Channel (부동산 도팀장)',
    category: 'AI Content Marketing',
    thumbnail: 'https://iijgyftoaaupopgenkfk.supabase.co/storage/v1/object/public/image/masuk.jpg',
    description: 'AI 휴먼 기술을 활용한 부동산 전문 유튜브 채널 기획 및 운영.',
    fullDescription: 'Launched and managed "Real Estate Team Leader" (부동산 도팀장), a YouTube channel dedicated to real estate market insights. By utilizing AI avatars and TTS technology, we established a daily upload schedule without the need for physical filming.',
    processResult: '부동산 시장의 방대한 데이터를 ChatGPT로 분석하여 스크립트를 구조화하고, HeyGen과 같은 AI 휴먼 솔루션을 활용해 촬영 과정 없이 전문적인 브리핑 영상을 제작했습니다. 이를 통해 콘텐츠 제작 시간을 획기적으로 단축시켜 매일 변하는 시장 이슈에 즉각 대응하는 데일리 업로드 시스템을 구축했습니다. 결과적으로 정보의 정확성과 시의성을 모두 잡으며 채널의 신뢰도를 높였습니다.',
    tools: ['HeyGen', 'ChatGPT', 'Premiere Pro', 'Midjourney'],
    year: '2024',
    link: 'https://www.youtube.com/@%EB%B6%80%EB%8F%99%EC%82%B0%EB%8F%84%ED%8C%80%EC%9E%A5/videos'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Video Editing & Motion',
    description: 'High-impact video editing with dynamic motion graphics.',
    priceRange: '₩1,500,000 ~',
    features: ['Cut Editing', 'Color Grading', '2D/3D Motion Graphics', 'Sound Design'],
    icon: 'video'
  },
  {
    id: 's2',
    title: 'Brand & Graphic Design',
    description: 'Visual identity design that speaks your brand\'s language.',
    priceRange: '₩2,000,000 ~',
    features: ['Logo Design', 'Brand Guidelines', 'Marketing Assets', 'UI/UX Design'],
    icon: 'design'
  },
  {
    id: 's3',
    title: 'AI Content Generation',
    description: 'Leveraging AI for rapid concepting and asset creation.',
    priceRange: '₩1,000,000 ~',
    features: ['AI Image Generation', 'Video Upscaling', 'Custom Model Training', 'Prompt Engineering'],
    icon: 'ai'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Adobe Illustrator', level: 95, category: 'Design' },
  { name: 'Adobe Photoshop', level: 90, category: 'Design' },
  { name: 'Ai Studio/Sora2/Flow', level: 92, category: 'AI' },
  { name: 'Figma', level: 95, category: 'Design' },
  { name: 'Midjourney/Stable Diffusion', level: 80, category: 'AI' },
  { name: 'Premiere Pro', level: 95, category: 'Video' },
  { name: 'After Effects', level: 85, category: 'Video' },
  { name: 'Python (Basic)', level: 60, category: 'AI' },
];

export const EXPERIENCE: Experience[] = [
  {
    id: 'e1',
    year: '2023 - Present',
    role: 'Freelance Creative Director',
    company: 'Studio DG',
    description: 'Leading creative projects for fintech and fashion startups using AI-integrated workflows.'
  },
  {
    id: 'e2',
    year: '2020 - 2023',
    role: 'Senior Motion Designer',
    company: 'Pixel Wave Media',
    description: 'Directed motion graphic projects for broadcast television and digital advertising.'
  },
  {
    id: 'e3',
    year: '2018 - 2020',
    role: 'Visual Designer',
    company: 'Future Tech Inc.',
    description: 'Responsible for internal branding and UI assets for mobile applications.'
  }
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  video: <Video className="w-10 h-10 text-primary" />,
  design: <Palette className="w-10 h-10 text-secondary" />,
  ai: <Bot className="w-10 h-10 text-white" />,
};
