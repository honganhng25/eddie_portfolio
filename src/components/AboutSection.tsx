import React from 'react';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { ABOUT_TEXT } from '../utils/portfolioLogic';

interface AboutSectionProps {
  onOpenContact: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="about"
      className="min-h-screen relative z-10 flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 bg-transparent overflow-hidden"
    >
      {/* Top-left: Canva icon */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0"
      >
        <img
          src="./assets/about/canva-3d.png"
          alt="Canva 3D icon"
          referrerPolicy="no-referrer"
          className="about-float w-[64px] sm:w-[88px] md:w-[120px] h-auto object-contain"
          style={{ ['--tilt' as string]: '-8deg', animationDelay: '0s' }}
        />
      </FadeIn>

      {/* Bottom-left: Claude icon */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0"
      >
        <img
          src="./assets/about/claude-3d.png"
          alt="Claude 3D icon"
          referrerPolicy="no-referrer"
          className="about-float w-[56px] sm:w-[76px] md:w-[104px] h-auto object-contain"
          style={{ ['--tilt' as string]: '9deg', animationDelay: '-3.4s' }}
        />
      </FadeIn>

      {/* Top-right: Illustrator icon */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0"
      >
        <img
          src="./assets/about/illustrator-3d.png"
          alt="Adobe Illustrator 3D icon"
          referrerPolicy="no-referrer"
          className="about-float w-[64px] sm:w-[88px] md:w-[120px] h-auto object-contain"
          style={{ ['--tilt' as string]: '7deg', animationDelay: '-2.1s' }}
        />
      </FadeIn>

      {/* Bottom-right: Figma icon */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0"
      >
        <img
          src="./assets/about/figma-3d.png"
          alt="Figma 3D icon"
          referrerPolicy="no-referrer"
          className="about-float w-[56px] sm:w-[76px] md:w-[104px] h-auto object-contain"
          style={{ ['--tilt' as string]: '-6deg', animationDelay: '-1.2s' }}
        />
      </FadeIn>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24 max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="text-[#FFFFFF] font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)', color: '#FFFFFF' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_TEXT}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <FadeIn delay={0.2} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
};
