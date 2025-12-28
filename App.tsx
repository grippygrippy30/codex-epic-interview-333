import React from 'react';
import { ChevronDown } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ProfileCard from './components/ProfileCard';
import CompareSlider from './components/CompareSlider';
import { SectionContainer, ContentContainer } from './components/Container';

function App() {
  return (
    <div className="min-h-screen bg-[#0e0e0e] text-[#ccc] font-sans antialiased selection:bg-ue-blue selection:text-white">
      <Header />
      
      <main>
        <Hero />

        {/* Intro Text */}
        <SectionContainer className="mb-12">
          <ContentContainer>
             <div className="text-[18px] leading-[1.8] text-[#b3b3b3]">
                <p className="mb-8">
                  岁末年终，正是表彰与反思的时刻。对于 <a href="#" className="text-ue-blue hover:text-ue-blue-hover underline decoration-1 underline-offset-4">Sandfall Interactive</a> 这支小型团队来说，也标志着他们与 <a href="#" className="text-ue-blue hover:text-ue-blue-hover underline decoration-1 underline-offset-4">《光与影：33号远征队》</a> 这款年度游戏杰作一同走过的难忘之旅迎来高潮。
                </p>
                <p className="mb-8">
                   这款引人入胜的回合制RPG游戏一路逆袭，成为了2025年口碑与商业双赢的游戏之一，期间更是揽获无数荣誉，包括在The Game Awards上创纪录地获得了12项提名，涵盖最佳游戏指导、最佳角色扮演游戏以及年度最佳游戏等多个奖项。
                </p>
                <p className="mb-8">
                   虽说这一成功是最近摘得，但Sandfall的开发工作早在多年前就已开始。联合创始人、首席技术官兼首席程序员Tom Guillermin作为一名开发人员的个人成长历程，以及他与虚幻引擎及其社区的深厚渊源，始于微末。
                </p>
                <p>
                   在本次访谈中，我们将采访他是如何开始使用虚幻引擎的，以及虚幻引擎的发展是如何与Sandfall团队的成长相吻合的。我们还将深入了解诸如 <a href="#" className="text-ue-blue hover:text-ue-blue-hover underline decoration-1 underline-offset-4">Nanite</a>、<a href="#" className="text-ue-blue hover:text-ue-blue-hover underline decoration-1 underline-offset-4">Unreal Insights</a>、<a href="#" className="text-ue-blue hover:text-ue-blue-hover underline decoration-1 underline-offset-4">蓝图可视化脚本</a> 等UE5核心功能，是如何在团队不断壮大的过程中影响开发工作的。
                </p>
             </div>
          </ContentContainer>
        </SectionContainer>

        <ProfileCard />

        {/* Divider */}
        <SectionContainer className="mb-12">
           <ContentContainer>
              <div className="h-px bg-[#333] opacity-60"></div>
           </ContentContainer>
        </SectionContainer>

        {/* Section 1 */}
        <SectionContainer className="mb-12">
           <ContentContainer>
             <h2 className="text-[32px] font-bold text-white mb-8 tracking-tight font-tight">热忱之作</h2>
             <div className="text-[18px] leading-[1.8] text-[#b3b3b3]">
                <p className="mb-8">
                   千里之行始于足下，对于Guillermin来说，他的虚幻引擎之旅也是如此。
                </p>
                <p className="mb-8">
                   “第一次接触虚幻引擎是在很久以前，用的还是虚幻引擎1。”他说道，“当时我还在用<em>《杀出重围》</em>这款经典游戏的地图编辑器创建关卡，编辑简单的脚本，放置游戏对象。多年之后，我才真正开始创作自己的游戏。”
                </p>
                <p>
                   学习任何游戏引擎都需要时间，但是没过多久，Guillermin就发现了一个虚幻引擎社区，其中聚集了一帮志趣相投、充满热情的虚幻引擎开发者，他们会在YouTube上分享教程、技巧和窍门。“社区氛围非常开放，非常积极。”他说道，“所有社区成员都对虚幻引擎充满热情。你能明显感受到大家对引擎的热爱。”
                </p>
             </div>
           </ContentContainer>
        </SectionContainer>

        {/* Full Image - Using SectionContainer but max-w-1200 inside for image */}
        <SectionContainer className="mb-16">
            <div className="w-full max-w-[1200px] mx-auto">
              <div className="relative rounded-2xl overflow-hidden border border-[#333]">
                <img 
                   src="https://cms-assets.unrealengine.com/AiKUh5PQCTaOFnmJDZJBfz/cmietv97b4qlo07myld12d08m" 
                   alt="A mystical glowing tree" 
                   className="w-full h-auto"
                />
                <div className="absolute bottom-4 right-4 bg-[#0e0e0e]/80 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded-[4px] border border-white/10">
                   Clair Obscur: Expedition 33 © 2025 Sandfall Interactive.
                </div>
              </div>
            </div>
        </SectionContainer>

        {/* Section 2 */}
        <SectionContainer className="mb-12">
           <ContentContainer>
             <div className="text-[18px] leading-[1.8] text-[#b3b3b3]">
                <p className="mb-8">
                   Guillaume Broche是Sandfall的联合创始人兼首席执行官，也是《光与影：33号远征队》的创意总监，在此之前，他曾用过其他游戏引擎。Guillermin说："但是，当他深入了解虚幻引擎后，就被它深深吸引。"
                </p>
                <p>
                   随着二人对虚幻引擎的持续研究，他们与社区的互动越来越多，知识共享也因此成为了团队发展的核心组成部分。"我觉得，从大家分享技巧、展示项目的方式中，就能真切感受到这一点。”他说道，“我们也在以自己的方式为此做贡献。例如，在MetaHuman的支持下，我们是首批将YouTube视频放到网上的公司之一。”
                </p>
             </div>
           </ContentContainer>
        </SectionContainer>

        {/* Divider */}
        <SectionContainer className="mb-12">
           <ContentContainer>
              <div className="h-px bg-[#333] opacity-60"></div>
           </ContentContainer>
        </SectionContainer>

        {/* Section 3 */}
        <SectionContainer className="mb-12">
           <ContentContainer>
             <h2 className="text-[32px] font-bold text-white mb-8 tracking-tight font-tight">蓝图助力协作</h2>
             <div className="text-[18px] leading-[1.8] text-[#b3b3b3]">
                <p className="mb-8">
                   团队知道虚幻引擎拥有一个支持性的社区，但它是否具备完成项目需要的技术能力呢？答案是肯定的。其中一个功能尤其突出了这一点。
                </p>
                <p>
                   "Guillaume不是程序员，他不懂C++。"Guillermin说道，“但是让他参与项目开发至关重要。”
                </p>
             </div>
           </ContentContainer>
        </SectionContainer>

        {/* Full Image Blueprints */}
        <SectionContainer className="mb-16">
            <div className="w-full max-w-[1200px] mx-auto">
              <div className="relative rounded-2xl overflow-hidden border border-[#333]">
                <img 
                   src="https://cms-assets.unrealengine.com/AiKUh5PQCTaOFnmJDZJBfz/cmieu7xch4ua007oecwg4si79" 
                   alt="UE Blueprints" 
                   className="w-full h-auto"
                />
                <div className="absolute bottom-4 right-4 bg-[#0e0e0e]/80 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded-[4px] border border-white/10">
                   Clair Obscur: Expedition 33 © 2025 Sandfall Interactive.
                </div>
              </div>
            </div>
        </SectionContainer>

        {/* Section 4 */}
        <SectionContainer className="mb-12">
           <ContentContainer>
             <div className="text-[18px] leading-[1.8] text-[#b3b3b3]">
                <p className="mb-8">
                   实践证明，虚幻引擎的蓝图可视化脚本系统能够完美弥合这两个职责之间的鸿沟。Guillermin说："游戏的所有核心逻辑都是通过蓝图实现的，包括完全由程序员开发的功能。对我们来说，这能让我们快速创新游戏玩法，而不是在需要大量人手的技术难题上浪费时间。”
                </p>
                <p className="mb-8">
                   通过这种方式，每位团队成员都能通过蓝图为游戏做出贡献。Guillermin解释道："随着项目的推进和团队的不断壮大，每个人都能熟练运用蓝图，直接参与核心逻辑的设计。这个实用工具让所有人在工作中获得了更多自由。”
                </p>
                <h2 className="text-[32px] font-bold text-white mb-8 mt-16 tracking-tight font-tight">种种机缘巧合</h2>
                <p className="mb-8">
                   蓝图让所有团队成员都能参与开发，但真正将大家的努力凝聚在一起的是 <a href="#" className="text-ue-blue hover:text-ue-blue-hover underline decoration-1 underline-offset-4">Sequencer</a>。
                </p>
                <p>
                   “游戏中的每个动作，尤其是战斗中的动作，都是一个关卡序列。”Guillermin解释道，“一旦关卡序列开始运行，游戏设计师、视效美术、音效设计师就能知晓需要放置发射物、视效或制作动画的位置。一切都可以完全同步。我认为，这个工具极大地激发了每位团队成员的自主性和创造力。”
                </p>
             </div>
           </ContentContainer>
        </SectionContainer>

        {/* Compare Slider 1 */}
        <SectionContainer className="mb-16">
            <CompareSlider 
              leftImage="https://cms-assets.unrealengine.com/AiKUh5PQCTaOFnmJDZJBfz/cmieu9t0g4ujm07oek5fdz0lg"
              rightImage="https://cms-assets.unrealengine.com/AiKUh5PQCTaOFnmJDZJBfz/cmieuad2v4unt07oe76aze3dm"
              attribution="Clair Obscur: Expedition 33 © 2025 Sandfall Interactive."
            />
        </SectionContainer>

        {/* Section 5 */}
        <SectionContainer className="mb-12">
           <ContentContainer>
             <div className="text-[18px] leading-[1.8] text-[#b3b3b3]">
                <p className="mb-8">
                   对Guillermin来说，整个开发过程中最有趣的体验之一，就是他们的项目跟着虚幻引擎一起成长。层出不穷的全新功能和升级改进，为他们带来了新的机会，推动着他们这个小型团队不断前进。“刚开始开发《光与影：33号远征队》的时候，我们用的还是虚幻引擎4，但是引擎每隔几个月就会更新。”
                </p>
                <p className="mb-8">
                   以前在浏览关卡时，每次加载下一个区域，游戏就会卡一下。
                </p>
                <p>
                   <a href="#" className="text-ue-blue hover:text-ue-blue-hover underline decoration-1 underline-offset-4">世界分区</a> 功能为Sandfall带来了翻天覆地的变化。它能自动将一个大型世界划分为一个个流送单元网格，每个单元包含世界中的部分Actor和内容。然后，引擎会根据玩家的位置或其他流送逻辑，动态加载和卸载这些单元，无需开发人员手动设置流送关卡。
                </p>
             </div>
           </ContentContainer>
        </SectionContainer>

        {/* Full Image Lake */}
        <SectionContainer className="mb-16">
            <div className="w-full max-w-[1200px] mx-auto">
              <div className="relative rounded-2xl overflow-hidden border border-[#333]">
                <img 
                   src="https://cms-assets.unrealengine.com/AiKUh5PQCTaOFnmJDZJBfz/cmieuzewx58kw07mymukjbtpt" 
                   alt="Flying over a lake" 
                   className="w-full h-auto"
                />
                <div className="absolute bottom-4 right-4 bg-[#0e0e0e]/80 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded-[4px] border border-white/10">
                   Clair Obscur: Expedition 33 © 2025 Sandfall Interactive.
                </div>
              </div>
            </div>
        </SectionContainer>

        {/* Section 6 */}
        <SectionContainer className="mb-12">
           <ContentContainer>
             <div className="text-[18px] leading-[1.8] text-[#b3b3b3]">
                <p className="mb-8">
                   世界分区使多位美术师能够同时处理世界的不同部分——只加载世界的相关部分，从而保持最佳的内存和CPU/GPU利用率。
                </p>
                <p className="mb-8">
                   Guillermin解释道："尽管我们的环境团队规模不大，根据不同的开发阶段，人数可能在三到五人之间变化，但是为了完成工作而锁定整个关卡，才是真正的痛点。因此，拥有这项技术对我们来说大有裨益，不仅能提升性能，还能优化我们的工作流程。”
                </p>
                <p>
                   虚幻引擎5的旗舰功能也发挥了作用。Guillermin说道："小型团队缺乏足够的资源，难以手动创建所有LOD层级。Nanite的引入让美术师的工作变得更加轻松。”
                </p>
             </div>
           </ContentContainer>
        </SectionContainer>

        {/* Compare Slider 2 (Nanite) */}
        <SectionContainer className="mb-16">
            <CompareSlider 
              leftImage="https://cms-assets.unrealengine.com/AiKUh5PQCTaOFnmJDZJBfz/cmiev0j5c59bv07my5hlv112h"
              rightImage="https://cms-assets.unrealengine.com/AiKUh5PQCTaOFnmJDZJBfz/cmiev118l59q707myila1nuwh"
              attribution="Clair Obscur: Expedition 33 © 2025 Sandfall Interactive."
            />
        </SectionContainer>

        {/* Section 7 */}
        <SectionContainer className="mb-12">
           <ContentContainer>
             <div className="text-[18px] leading-[1.8] text-[#b3b3b3]">
                <p className="mb-8">
                   优化和性能在最终用户体验中起着至关重要的作用，UE自带的工具帮助Sandfall团队实现了他们的愿景。"大家对游戏的性能表现很满意。Guillermin说："我们仍在持续改进这一点，Unreal Insights在其中发挥了关键作用。”
                </p>
                <h2 className="text-[32px] font-bold text-white mb-8 mt-4 tracking-tight font-tight">引擎的选择</h2>
                <p className="mb-8">
                   对于如何为自己的第一个（或下一个）项目挑选游戏引擎，Guillermin分享了一些实用建议。
                   “最重要的是明确你想创建哪种类型的内容。”他说道，“Sequencer对我们来说至关重要，因为我们知道我们的游戏需要大量过场动画，角色也很重要。如果今天让我们选择一款引擎，MetaHuman会是我们选择虚幻引擎的一个重要因素。”
                </p>
             </div>
           </ContentContainer>
        </SectionContainer>

        {/* Full Image Meadow */}
        <SectionContainer className="mb-16">
            <div className="w-full max-w-[1200px] mx-auto">
              <div className="relative rounded-2xl overflow-hidden border border-[#333]">
                <img 
                   src="https://cms-assets.unrealengine.com/AiKUh5PQCTaOFnmJDZJBfz/cmiev1rko1svn07odr3s0b7m5" 
                   alt="Characters in meadow" 
                   className="w-full h-auto"
                />
                <div className="absolute bottom-4 right-4 bg-[#0e0e0e]/80 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded-[4px] border border-white/10">
                   Clair Obscur: Expedition 33 © 2025 Sandfall Interactive.
                </div>
              </div>
            </div>
        </SectionContainer>

        {/* Section 8 */}
        <SectionContainer className="mb-12">
           <ContentContainer>
             <div className="text-[18px] leading-[1.8] text-[#b3b3b3]">
                <p className="mb-8">
                   Guillermin还指出，每个引擎都不一样，自己用着舒服才最重要。他说："对我们来说，虚幻引擎最合适。最令人高兴的是，它让我们的项目从一个人变成两个人、三个人，最终发展成一支真正的团队，并且成功推出了一款游戏。”
                </p>
                <p className="mb-8">
                   不过，就像他说的，引擎只是其一。"除此之外，还要考虑引擎的整个生态系统。”他说道，“除了学习资源，不同引擎关联的各个商城也很重要。虚幻引擎提供的Fab对我们来说就非常有用，我们可以从中获取海量免费和付费资产。”
                </p>
                <h2 className="text-[32px] font-bold text-white mb-8 mt-4 tracking-tight font-tight">认可与反思</h2>
                <p>
                   随着游戏的成功发布，加上业界对项目的积极反响，Sandfall团队怀揣谦卑之心，但也为这份成就感到骄傲。
                </p>
                <p className="mt-8">
                   Guillermin表示："我们非常期待The Game Awards的到来，因为届时将有许多优秀的游戏作品与我们同台竞技，其中有很多作品都是我们的灵感来源。”
                </p>
             </div>
           </ContentContainer>
        </SectionContainer>

        {/* Full Image Menu */}
        <SectionContainer className="mb-16">
            <div className="w-full max-w-[1200px] mx-auto">
              <div className="relative rounded-2xl overflow-hidden border border-[#333]">
                <img 
                   src="https://cms-assets.unrealengine.com/AiKUh5PQCTaOFnmJDZJBfz/cmiev27uv1t9c07odaxdr8n05" 
                   alt="Game Menu" 
                   className="w-full h-auto"
                />
                <div className="absolute bottom-4 right-4 bg-[#0e0e0e]/80 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded-[4px] border border-white/10">
                   Clair Obscur: Expedition 33 © 2025 Sandfall Interactive.
                </div>
              </div>
            </div>
        </SectionContainer>

        {/* Conclusion */}
        <SectionContainer className="mb-24">
           <ContentContainer>
             <div className="text-[18px] leading-[1.8] text-[#b3b3b3]">
                <p className="mb-8">
                   "我们做梦也没想到能够收获如此巨大的成功和全球玩家的厚爱，感谢所有玩家。”他继续说道，“身为创意开发者，看到我们倾情创作的作品能够触动人心，就是最美好的事。”
                </p>
                <p>
                   如想进一步了解《光与影：33号远征队》是如何使用虚幻引擎5开发的，请 <a href="#" className="text-ue-blue hover:text-ue-blue-hover underline decoration-1 underline-offset-4">点击此处</a> 查看我们的深度开发访谈。若想了解有关游戏的更多信息，可访问 <a href="#" className="text-ue-blue hover:text-ue-blue-hover underline decoration-1 underline-offset-4">expedition33.com</a> 了解最新消息。
                </p>
             </div>
           </ContentContainer>
        </SectionContainer>

        {/* CTA Section */}
        <section className="w-full bg-gradient-to-br from-[#f1b8dd] to-[#868afd] py-24 px-4">
           <div className="max-w-[840px] mx-auto text-center">
              <h2 className="text-white text-4xl sm:text-[42px] font-bold mb-8 leading-tight font-tight">
                <a href="#" className="underline decoration-2 underline-offset-8 hover:text-white/80 transition-colors mx-1">立即</a>
                <a href="#" className="underline decoration-2 underline-offset-8 hover:text-white/80 transition-colors mx-1">下载</a>
                虚幻引擎！
              </h2>
              <p className="text-white text-[19px] mb-10 opacity-90 max-w-2xl mx-auto leading-relaxed">
                获取全球最开放、最先进的创作工具。 虚幻引擎包罗万象，并提供完整的源代码访问权限，开箱即用，诚意十足。
              </p>
              <a href="#" className="inline-block bg-[#121212] hover:bg-[#333] text-white font-medium text-lg px-10 py-4 rounded-lg transition-colors">
                 立即开始
              </a>
           </div>
        </section>

        {/* Newsletter Section */}
        <section className="w-full bg-[#0e0e0e] py-24 px-4 border-b border-[#222]">
           <div className="max-w-[860px] mx-auto text-center flex flex-col items-center">
              {/* Icon */}
              <div className="mb-6">
                 <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-white">
                    <defs>
                      <linearGradient id="icon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                         <stop offset="0%" stopColor="#dfbaf8" />
                         <stop offset="100%" stopColor="#33bfff" />
                      </linearGradient>
                    </defs>
                    <path d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zm-6.407 9.001a2.25 2.25 0 0 1-2.186 0L3.75 9.273V17.5c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75V9.273zM4.5 5.75a.75.75 0 0 0-.75.75v1.059l7.886 4.38a.75.75 0 0 0 .728 0l7.886-4.38V6.5a.75.75 0 0 0-.75-.75z" fill="url(#icon-gradient)"></path>
                 </svg>
              </div>
              <h2 className="text-white text-[32px] font-bold mb-8 flex flex-wrap items-center justify-center gap-2 leading-tight font-tight">
                 获取有关行业创新和免费资产的最新消息！
                 <button className="flex items-center text-ue-blue hover:text-ue-blue-hover underline decoration-2 underline-offset-4 text-[32px] font-bold ml-1 font-tight">
                    所属行业
                    <ChevronDown size={32} className="ml-1 mt-1" />
                 </button>
              </h2>
              <button disabled className="bg-ue-blue/50 text-white/50 cursor-not-allowed font-medium text-lg px-10 py-4 rounded-lg mb-6">
                 登录订阅
              </button>
              <p className="text-sm text-[#777]">
                 通过提交您的信息，即表示您同意接收来自 Epic Games 的新闻、问卷调查和特惠推送。 <a href="#" className="text-ue-blue hover:text-ue-blue-hover underline decoration-1 underline-offset-2">隐私政策</a>
              </p>
           </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default App;