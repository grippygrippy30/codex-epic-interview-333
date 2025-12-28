import React from 'react';
import { SectionContainer, ContentContainer } from './Container';

const ProfileCard: React.FC = () => {
  return (
    <SectionContainer className="py-6 mb-12">
      <ContentContainer>
        <div className="rounded-3xl p-8 bg-[#425870] flex flex-col sm:flex-row gap-8 items-start relative shadow-lg">
          {/* Logo */}
          <div className="flex-shrink-0 mx-auto sm:mx-0 pt-2">
            <img 
              src="https://cms-assets.unrealengine.com/AiKUh5PQCTaOFnmJDZJBfz/cmietqtt64szv07oe0o868rhr" 
              alt="Sandfall Interactive" 
              className="w-full max-w-[220px] h-auto object-contain"
            />
          </div>

          {/* Text */}
          <div className="flex-1">
            <div className="text-white/90 text-[16px] leading-relaxed">
              <p>
                <em className="text-white not-italic font-bold">Sandfall Interactive</em>于2020年在法国成立，是一家为PC和游戏主机开发高品质游戏的独立工作室。Sandfall Interactive专注于打造恢弘壮阔的叙事体验，致力于在受法国文化启发的华丽奇幻世界中，通过迷人的角色讲述震撼人心的故事。该团队还通过运用虚幻引擎5等最新的顶尖技术，不断出色地突破技术的极限。
              </p>
            </div>
          </div>
        </div>
      </ContentContainer>
    </SectionContainer>
  );
};

export default ProfileCard;