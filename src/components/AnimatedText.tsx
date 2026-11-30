import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { calculateCharRange } from '../utils/portfolioLogic';

interface CharSpanProps {
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
}

const CharSpan: React.FC<CharSpanProps> = ({ char, range, progress }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  const displayChar = char === ' ' ? '\u00A0' : char;

  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none" aria-hidden="true">
        {displayChar}
      </span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {displayChar}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const totalChars = text.length;
  const words = text.split(' ');
  let globalCharIndex = 0;

  return (
    <p ref={containerRef} className={className} style={style}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIdx) => {
          const wordChars = word.split('').map((char) => {
            const idx = globalCharIndex++;
            const range = calculateCharRange(idx, totalChars);
            return (
              <CharSpan
                key={idx}
                char={char}
                range={range}
                progress={scrollYProgress}
              />
            );
          });

          let spaceNode: React.ReactNode = null;
          if (wordIdx < words.length - 1) {
            const spaceIdx = globalCharIndex++;
            const spaceRange = calculateCharRange(spaceIdx, totalChars);
            spaceNode = (
              <CharSpan
                key={`space-${spaceIdx}`}
                char=" "
                range={spaceRange}
                progress={scrollYProgress}
              />
            );
          }

          return (
            <React.Fragment key={wordIdx}>
              <span className="inline-block whitespace-nowrap">{wordChars}</span>
              {spaceNode}
            </React.Fragment>
          );
        })}
      </span>
    </p>
  );
};
