import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { Images } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';
import {
  PROJECTS_DATA,
  ProjectItem,
  calculateCardStackTransform,
} from '../utils/portfolioLogic';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem) => void;
}

// The card preview: a short looping clip, or a still picture, or a plain panel.
const ProjectPreview: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.previewVideo) {
    return (
      <video
        src={project.previewVideo}
        poster={project.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={`${project.name} preview clip`}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }
  if (project.poster) {
    return (
      <img
        src={project.poster}
        alt={`${project.name} preview`}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className="w-full h-full"
      style={{
        background:
          'linear-gradient(135deg, rgba(10, 20, 64, 0.9) 0%, rgba(11, 59, 214, 0.45) 60%, rgba(15, 181, 224, 0.35) 100%)',
      }}
    />
  );
};

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
}) => {
  const { targetScale, topOffsetPx } = calculateCardStackTransform(
    index,
    totalCards
  );
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] flex items-start justify-center sticky top-24 md:top-32">
      <motion.article
        style={{
          scale,
          top: `${topOffsetPx}px`,
          transformOrigin: 'top center',
          background:
            'radial-gradient(ellipse 80% 70% at 50% 45%, rgba(10, 32, 68, 0.9) 0%, rgba(5, 8, 20, 0.96) 75%, rgba(5, 8, 20, 0.99) 100%)',
        }}
        className="relative w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] p-4 sm:p-6 md:p-8 flex flex-col gap-5 sm:gap-6 md:gap-8 shadow-2xl backdrop-blur-md"
      >
        {/* Top Row: Number, name + description, and Live Project button */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-2 sm:px-4">
          <div className="flex items-center gap-4 sm:gap-8 md:gap-12 min-w-0 flex-1">
            <span
              className="font-black text-[#D7E2EA] leading-none tabular-nums"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>

            <div className="flex flex-col gap-2 sm:gap-3 max-w-2xl">
              <h3
                className="text-[#FFFFFF] font-bold uppercase tracking-wide leading-tight"
                style={{ fontSize: 'clamp(1.25rem, 2.8vw, 2.5rem)' }}
              >
                {project.name}
              </h3>
              <p
                className="text-[#D7E2EA]/75 font-light leading-relaxed"
                style={{ fontSize: 'clamp(0.85rem, 1.3vw, 1.1rem)' }}
              >
                {project.description}
              </p>
            </div>
          </div>

          <LiveProjectButton
            ariaLabel={`Live Project: ${project.name}`}
            onClick={() => onSelectProject(project)}
          />
        </div>

        {/* Preview: one short clip. Clicking it opens the project with its thumbnails. */}
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          aria-label={`Open ${project.name}`}
          className="group relative block w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#16181C] cursor-pointer text-left"
          style={{
            height:
              'calc(clamp(130px, 16vw, 230px) + clamp(160px, 22vw, 340px) + 1rem)',
          }}
        >
          <ProjectPreview project={project} />
          <span className="pointer-events-none absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex items-center gap-2 rounded-full bg-[#050814]/75 px-4 py-2 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] backdrop-blur-sm transition-colors duration-200 group-hover:bg-[#0B3BD6]">
            <Images className="h-4 w-4" />
            View project
          </span>
        </button>
      </motion.article>
    </div>
  );
};

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="bg-transparent relative z-10 px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#FFFFFF] font-black uppercase leading-none tracking-tight text-center mb-14 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)', color: '#FFFFFF' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative max-w-6xl mx-auto">
        {PROJECTS_DATA.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS_DATA.length}
            progress={scrollYProgress}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
};
