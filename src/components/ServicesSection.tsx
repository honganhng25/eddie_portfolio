import React from 'react';
import { FadeIn } from './FadeIn';
import { SERVICES_DATA, SKILLS_HEADING_GRADIENT } from '../utils/portfolioLogic';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-10"
    >
      <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28">
        <h2
          className="skills-gradient-text font-black uppercase text-center leading-none tracking-tight w-fit mx-auto"
          style={{
            fontSize: 'clamp(3rem, 12vw, 160px)',
            backgroundImage: SKILLS_HEADING_GRADIENT,
          }}
        >
          Skills
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto flex flex-col">
        {SERVICES_DATA.map((service, i) => (
          <FadeIn
            key={service.number}
            delay={i * 0.1}
            y={30}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 border-b last:border-b-0"
            style={{ borderColor: 'rgba(12, 12, 12, 0.15)' }}
          >
            <span
              className="skills-gradient-text font-black leading-none shrink-0 tabular-nums w-fit"
              style={{
                fontSize: 'clamp(3rem, 10vw, 140px)',
                backgroundImage: service.gradient,
              }}
            >
              {service.number}
            </span>

            <div className="flex flex-col gap-2 sm:gap-3 flex-1 max-w-2xl">
              <h3
                className="font-medium uppercase text-[#0C0C0C] tracking-wide"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {service.name}
              </h3>
              <p
                className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-60"
                style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
              >
                {service.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};
