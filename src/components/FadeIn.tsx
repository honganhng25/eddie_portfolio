import React, { useMemo } from 'react';
import { motion } from 'motion/react';

type ElementTag = keyof React.JSX.IntrinsicElements;

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: ElementTag;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
}

const componentCache = new Map<ElementTag, React.ComponentType<any>>();

function getMotionComponent(tag: ElementTag) {
  if (!componentCache.has(tag)) {
    componentCache.set(tag, motion.create(tag as any));
  }
  return componentCache.get(tag)!;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className,
  id,
  style,
}) => {
  const MotionTag = useMemo(() => getMotionComponent(as), [as]);

  return (
    <MotionTag
      id={id}
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </MotionTag>
  );
};
