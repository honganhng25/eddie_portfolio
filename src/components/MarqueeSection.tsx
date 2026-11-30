import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  MARQUEE_IMAGES,
  splitAndTripleMarqueeImages,
  calculateMarqueeOffset,
} from '../utils/portfolioLogic';

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  const { row1, row2, row1Count, row2Count } = useMemo(
    () => splitAndTripleMarqueeImages(MARQUEE_IMAGES),
    []
  );

  useEffect(() => {
    const updateScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const { offset: newOffset } = calculateMarqueeOffset(
        window.scrollY,
        sectionTop,
        window.innerHeight
      );
      setOffset(newOffset);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Featured Motion Previews"
      className="relative z-10 bg-transparent pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3 overflow-hidden"
    >
      {/* Row 1: first half of the images, repeated. Moves RIGHT on scroll (translateX(offset - 200)) */}
      <div
        className="flex gap-3 justify-center"
        style={{
          transform: `translateX(${offset - 200}px)`,
          willChange: 'transform',
        }}
      >
        {row1.map((src, idx) => (
          <img
            key={`row1-${idx}`}
            src={src}
            alt={`Motion Showcase Row 1 Tile ${(idx % row1Count) + 1}`}
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover bg-[#16181C]"
          />
        ))}
      </div>

      {/* Row 2: second half of the images, repeated. Moves LEFT on scroll (translateX(-(offset - 200))) */}
      <div
        className="flex gap-3 justify-center"
        style={{
          transform: `translateX(${-(offset - 200)}px)`,
          willChange: 'transform',
        }}
      >
        {row2.map((src, idx) => (
          <img
            key={`row2-${idx}`}
            src={src}
            alt={`Motion Showcase Row 2 Tile ${(idx % row2Count) + 1}`}
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover bg-[#16181C]"
          />
        ))}
      </div>
    </section>
  );
};
