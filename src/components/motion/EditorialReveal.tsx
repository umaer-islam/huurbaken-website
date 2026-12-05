import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface EditorialRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Adapted from ReactBits FadeContent for restrained European editorial reveals.
 * Uses transform & opacity only; respects MotionConfig reducedMotion="user".
 */
export function EditorialReveal({
  children,
  delay = 0,
  className = '',
}: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0.85, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
