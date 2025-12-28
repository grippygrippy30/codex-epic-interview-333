import React, { useState } from 'react';
import { Search, Globe, User, Menu, X, ChevronDown } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: '概览', hasDropdown: true },
    { label: '应用', hasDropdown: true },
    { label: '新闻', hasDropdown: false },
    { label: '论坛', hasDropdown: false },
    { label: '文档', hasDropdown: false },
    { label: '学习', hasDropdown: true },
    { label: '交流', hasDropdown: true },
    { label: 'Fab', hasDropdown: false },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Background Filter Div - Matches screenshot structure */}
      <div className="absolute inset-0 bg-[#101014]/70 backdrop-blur-md border-b border-white/5"></div>

      <div className="relative max-w-[1920px] mx-auto px-4 lg:px-6 h-[72px] flex items-center justify-between">
        
        {/* Left: Logo & Nav */}
        <div className="flex items-center h-full">
          {/* Epic Games Logo */}
          <a href="#" className="flex items-center opacity-80 hover:opacity-100 transition-opacity">
            <svg role="img" viewBox="0 0 24 24" className="h-8 w-8 fill-current text-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 24C5.373 24 0 18.627 0 12S5.373 0 12 0s12 5.373 12 12-5.373 12-12 12zm10.742-15.657l-.597-.336-1.558 2.7.597.336c.216.121.368.328.409.563l.015.176v7.352a.66.66 0 0 1-.36.586l-.16.064-9.088 2.955-9.086-2.954a.66.66 0 0 1-.453-.522l-.02-.13V11.782c0-.256.12-.497.324-.65l.138-.088.597-.336-1.558-2.7-.597.336C1.523 8.636.5 9.77.5 11.085v6.524c0 1.905 1.34 3.593 3.197 4.027l.278.056 7.625 2.48c.257.083.543.083.8 0l7.625-2.48c1.94-.632 3.254-2.38 3.447-4.288l.028-.27V11.085c0-1.314-1.023-2.449-2.6-2.738zM12 3.5c-.326 0-.64.08-.925.228l-.16.096L4.088 7.42l1.556 2.697 5.757-3.036c.38-.2.838-.2 1.218 0l5.736 3.036 1.556-2.697-6.827-3.596A2.25 2.25 0 0 0 12 3.5z"/>
            </svg>
          </a>
          
          {/* Dropdown Arrow */}
          <div className="mx-2 opacity-50">
            <ChevronDown size={14} className="text-white" />
          </div>

          {/* Separator */}
          <div className="h-6 w-px bg-white/20 mx-2"></div>

          {/* Unreal Engine Logo */}
          <a href="#" className="flex items-center mr-8 opacity-90 hover:opacity-100 transition-opacity">
            <img 
              src="https://cms-assets.unrealengine.com/AVzjeqAbLRKi3W5jq0CAvz/cmb81xhrx3tsh07mzz3amnbyl" 
              alt="Unreal Engine" 
              className="h-8 w-auto"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-1 h-full">
            {navItems.map((item) => (
              <div key={item.label} className="relative group h-full flex items-center">
                <button className="px-3 py-2 text-[13px] font-medium text-[#ccc] hover:text-white transition-colors flex items-center gap-1">
                  {item.label}
                  {item.hasDropdown && <ChevronDown size={12} className="opacity-50 group-hover:opacity-100" />}
                </button>
              </div>
            ))}
          </nav>
        </div>

        {/* Right: Tools & CTA */}
        <div className="flex items-center gap-4">
          
          {/* Search Box (Desktop) */}
          <div className="hidden lg:flex items-center bg-[#202020] rounded-full px-3 py-1.5 w-64 border border-transparent focus-within:border-white/20 transition-all">
             <Search size={16} className="text-gray-400" />
             <input 
               type="text" 
               placeholder="搜索" 
               className="bg-transparent border-none text-sm text-white ml-2 w-full focus:outline-none placeholder-gray-500"
             />
          </div>

          <button className="text-[#ccc] hover:text-white p-2">
            <Globe size={20} />
          </button>

          <button className="hidden sm:flex items-center gap-2 text-[#ccc] hover:text-white p-2">
            <User size={20} />
            <span className="text-[13px] font-medium">登录</span>
          </button>

          <a href="#" className="bg-ue-blue hover:bg-ue-blue-hover text-white text-[13px] font-medium px-6 py-3 rounded-md transition-colors uppercase tracking-wide">
            下载
          </a>

          {/* Mobile Menu Toggle */}
          <button 
            className="xl:hidden text-[#ccc] hover:text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="xl:hidden absolute top-[72px] left-0 w-full bg-[#0e0e0e] border-t border-[#333] h-[calc(100vh-72px)] overflow-y-auto">
          <div className="flex flex-col p-4">
             <div className="mb-6">
                <div className="flex items-center bg-[#202020] rounded-md px-4 py-3 w-full">
                  <Search size={18} className="text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="搜索" 
                    className="bg-transparent border-none text-base text-white ml-3 w-full focus:outline-none"
                  />
                </div>
             </div>
             {navItems.map((item) => (
              <button key={item.label} className="flex items-center justify-between py-4 border-b border-[#222] text-left">
                <span className="text-lg font-medium text-[#eee]">{item.label}</span>
                {item.hasDropdown && <ChevronDown size={16} className="text-gray-500" />}
              </button>
            ))}
             <button className="mt-6 flex items-center justify-center gap-2 py-4 text-[#ccc] border border-[#333] rounded-md">
                <User size={20} />
                <span>登录</span>
             </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;