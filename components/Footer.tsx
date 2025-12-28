import React from 'react';
import { Twitter, Facebook, Twitch, Instagram, Youtube, Rss, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const links = {
    "游戏": ["《Fortnite》", "《糖豆人》", "《Rocket League》", "《Unreal Tournament》", "《Infinity Blade》", "《Shadow Complex》", "《Robo Recall》"],
    "商城": ["Epic游戏商城", "Fab", "Sketchfab", "ArtStation", "商城退款政策", "商城最终用户授权协议"],
    "工具": ["虚幻引擎", "UEFN", "MetaHuman", "Twinmotion", "Megascans", "RealityScan", "RAD Game Tools"],
    "在线服务": ["Epic在线服务", "Kids Web Services", "服务协议", "可接受使用政策", "信任声明", "子服务商清单"],
    "公司": ["简介", "新闻室", "招贤纳士", "学生", "用户研究"],
    "资源": ["开发者社区", "MegaGrants", "创作者支持", "创作者协议", "在 Epic Games 上分发", "虚幻引擎品牌指南", "粉丝内容政策", "社区守则", "欧盟数字服务法案咨询", "Epic专业支持"]
  };

  const socialIcons = [
    { Icon: Twitter, href: "#" },
    { Icon: Facebook, href: "#" },
    { Icon: Twitch, href: "#" },
    { Icon: Instagram, href: "#" },
    { Icon: Youtube, href: "#" },
    { Icon: Rss, href: "#" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#101010] text-white pt-16 pb-8 border-t border-[#222]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        
        {/* Top Section: Logo & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8">
          <img 
             src="https://cms-assets.unrealengine.com/AVzjeqAbLRKi3W5jq0CAvz/cmb81xhrx3tsh07mzz3amnbyl" 
             alt="Unreal Engine Logo" 
             className="w-8 h-8 opacity-80"
          />
          <div className="flex gap-6">
            {socialIcons.map(({ Icon, href }, i) => (
              <a key={i} href={href} className="text-[#888] hover:text-ue-blue transition-colors">
                <Icon size={24} />
              </a>
            ))}
          </div>
        </div>

        <hr className="border-[#222] mb-12" />

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-[#666] uppercase text-xs font-bold tracking-wider mb-4">{category}</h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[13px] text-[#ccc] hover:text-ue-blue transition-colors block py-0.5">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="border-[#222] mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="flex flex-col gap-4">
             <p className="text-[11px] text-[#666] max-w-2xl leading-relaxed">
               © 2025，Epic Games, Inc. 版权所有。虚幻及其徽标均为Epic在美国及其他地区的商标或注册商标。
             </p>
             <div className="flex flex-wrap gap-6">
                {['服务条款', '隐私政策', '安全与保障'].map((link) => (
                  <a key={link} href="#" className="text-[11px] text-[#ccc] hover:text-ue-blue transition-colors">
                    {link}
                  </a>
                ))}
             </div>
          </div>

          <button 
            onClick={scrollToTop} 
            className="group flex items-center gap-2 px-4 py-2 border border-[#333] hover:border-[#666] transition-colors"
          >
            <span className="text-[11px] font-medium uppercase tracking-wide text-[#ccc] group-hover:text-white">返回顶端</span>
            <ArrowUp size={16} className="text-[#888] group-hover:text-white" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;