import { motion } from 'motion/react';

interface EditorialTextRevealProps {
  text: string;
  className?: string;
}

/**
 * Adapted from ReactBits SplitText/BlurText word-reveal pattern,
 * tailored to DM Serif Display editorial headlines without blur or flash.
 */
export function EditorialTextReveal({
  text,
  className = '',
}: EditorialTextRevealProps) {
  const words = text.split(' ');

  return (
    <motion.span
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.035,
          },
        },
      }}
      className={`inline ${className}`.trim()}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            variants={{
              hidden: { opacity: 0, y: '22%' },
              visible: {
                opacity: 1,
                y: '0%',
                transition: {
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </motion.span>
  );
}
