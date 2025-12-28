import React, { useState, useRef, useEffect, useCallback } from 'react';

interface CompareSliderProps {
  leftImage: string;
  rightImage: string;
  leftAlt?: string;
  rightAlt?: string;
  attribution?: string;
}

const CompareSlider: React.FC<CompareSliderProps> = ({
  leftImage,
  rightImage,
  leftAlt = "Before",
  rightAlt = "After",
  attribution
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const percentage = (x / rect.width) * 100;
      setSliderPosition(percentage);
    }
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  }, [isDragging, handleMove]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (isDragging) {
      handleMove(e.touches[0].clientX);
    }
  }, [isDragging, handleMove]);

  useEffect(() => {
    const handleUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchend', handleUp);
    return () => {
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchend', handleUp);
    };
  }, []);

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <div 
        ref={containerRef}
        className="relative w-full aspect-video rounded-2xl overflow-hidden select-none cursor-ew-resize group border border-[#333]"
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
        onMouseMove={onMouseMove}
        onTouchMove={onTouchMove}
      >
        {/* Right Image (Background/After) */}
        <img 
          src={rightImage} 
          alt={rightAlt} 
          className="absolute top-0 left-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Left Image (Foreground/Before) - Clipped */}
        <div 
          className="absolute top-0 left-0 w-full h-full overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img 
            src={leftImage} 
            alt={leftAlt} 
            className="absolute top-0 left-0 w-full h-full object-cover max-w-none" 
            style={{ width: '100%' }} // Ensure it maintains aspect ratio relative to container
            draggable={false}
          />
        </div>

        {/* Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-black/20 backdrop-blur-md rounded-full border-2 border-white flex items-center justify-center gap-1 shadow-lg">
             {/* Left Arrow */}
             <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                <path d="M13.97 4.47a.75.75 0 1 1 1.06 1.06L8.56 12l6.47 6.47a.75.75 0 1 1-1.06 1.06L6.44 12z"></path>
             </svg>
             {/* Right Arrow */}
             <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                <path d="M8.97 4.47a.75.75 0 0 1 1.06 0L17.56 12l-7.53 7.53a.75.75 0 0 1-1.06-1.06L15.44 12 8.97 5.53a.75.75 0 0 1 0-1.06"></path>
             </svg>
          </div>
        </div>

        {/* Attribution Label */}
        {attribution && (
          <div className="absolute bottom-4 right-4 z-10">
             <div className="bg-[#0e0e0e]/80 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded-[4px] border border-white/10 shadow-sm">
                {attribution}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompareSlider;