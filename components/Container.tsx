import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

// 外层容器：对应截图中的 section-container，最大宽度 1440px，左右内边距 64px
export const SectionContainer: React.FC<ContainerProps> = ({ children, className = '', id }) => {
  return (
    <div id={id} className={`w-full max-w-[1440px] mx-auto px-6 lg:px-16 ${className}`}>
      {children}
    </div>
  );
};

// 内容容器：对应内部文本区域，最大宽度 824px，居中
export const ContentContainer: React.FC<ContainerProps> = ({ children, className = '' }) => {
  return (
    <div className={`w-full max-w-[824px] mx-auto ${className}`}>
      {children}
    </div>
  );
};