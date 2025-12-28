import React from 'react';
import { SectionContainer, ContentContainer } from './Container';

const Hero: React.FC = () => {
  const tags = [
    "访谈",
    "Clair Obscur: Expedition 33",
    "Nanite",
    "Sandfall Interactive",
    "Unreal Insights",
    "世界分区",
    "游戏",
    "蓝图"
  ];

  return (
    <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden mb-12 flex flex-col justify-center">
      {/* Background Image Layer */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="https://cms-assets.unrealengine.com/AiKUh5PQCTaOFnmJDZJBfz/cmieu1b404qy107myuaz6ty7t" 
          alt="Hero Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101014]/0 via-[#101014]/40 to-[#0e0e0e]" />
      </div>

      {/* 
        Structure matched to screenshot:
        - Parent section centers vertically.
        - SectionContainer (1440px) wraps content (auto height, ~391px). 
        - Padding top 80px (pt-20) matches tooltip.
      */}
      <SectionContainer className="relative z-10 pt-20 pointer-events-none">
        <ContentContainer className="pointer-events-auto h-full flex flex-col justify-center">
          <div className="flex flex-col items-start text-left">
            
            {/* Top Tag Row */}
            <div className="flex items-center gap-3 mb-8">
              <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-sm font-medium hover:bg-white/20 transition-colors cursor-pointer tracking-wide">
                访谈
              </span>
              <span className="text-[#ccc] text-sm tracking-wide font-medium">2025年12月2日</span>
            </div>

            {/* Title */}
            <h1 className="text-[32px] md:text-[40px] font-bold font-tight text-white mb-8 leading-[1.2] tracking-tight text-shadow-sm">
              《光与影：33号远征队》：自主性、创造力和社区是Sandfall Interactive成功的秘诀
            </h1>

            {/* Tags Row */}
            <div className="flex flex-wrap justify-start gap-3">
              {tags.slice(1).map((tag) => (
                <span key={tag} className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-sm font-medium hover:bg-white/20 transition-colors cursor-pointer border border-transparent tracking-wide">
                  {tag}
                </span>
              ))}
            </div>

          </div>
        </ContentContainer>
      </SectionContainer>
    </section>
  );
};

export default Hero;