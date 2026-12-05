import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const INTRO_DURATION_MS = 1900;
const INTRO_STORAGE_KEY = 'huurbaken_intro_seen';
const SILKY_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const CURTAIN_EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

export function SiteIntro() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;

    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, INTRO_DURATION_MS);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setVisible(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-intro"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: CURTAIN_EASE }}
          onClick={() => setVisible(false)}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-deep-forest)] px-6 text-[var(--color-warm-ivory)] select-none cursor-pointer will-change-transform"
        >
          <motion.div
            initial={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.98 }}
            transition={{ duration: 0.45, ease: SILKY_OUT }}
            className="flex flex-col items-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 500 281.65"
              className="w-40 sm:w-52 md:w-60 h-auto overflow-visible"
            >
              <defs>
                {/* Clip above the curved horizon arc so structures rise seamlessly from the baseline */}
                <clipPath id="huurbaken-horizon-clip">
                  <path d="M0,0 H500 V272 C340,224 160,224 0,272 Z" />
                </clipPath>
              </defs>

              <g clipPath="url(#huurbaken-horizon-clip)">
                {/* Main gable structure */}
                <motion.path
                  fill="var(--color-warm-ivory)"
                  d="M212.04,93.73c-9.66,6.12-18.27,11.53-26.83,17.01-27.22,17.41-54.38,34.89-81.67,52.19-3.5,2.22-5.02,4.58-4.97,8.88.24,21.34.03,42.68.18,64.02.03,3.73-.93,5.49-4.87,6.07-9.13,1.33-18.2,3.11-27.8,4.8-.2-1.56-.51-2.86-.51-4.16-.03-30.47-.09-60.93.11-91.39.01-1.99,1.56-4.74,3.24-5.83,56.37-36.38,112.84-72.61,169.3-108.84,1.68-1.08,3.41-2.06,5.94-3.58.16,2.56.38,4.44.38,6.32.02,31.08.09,62.17-.09,93.25-.03,4.3,1.08,6.98,4.8,9.46,17.64,11.72,35.02,23.83,52.59,35.64,2.75,1.85,3.91,3.85,3.87,7.17-.16,13.61-.16,27.22-.04,40.82.03,3.62-1.19,4.85-4.87,4.63-9.87-.59-19.75-.93-29.64-1.21-3.76-.11-5.46-1.36-5.32-5.5.27-8.34-.1-16.7.08-25.05.07-3.31-1.05-5.35-3.78-7.24-15.4-10.62-30.61-21.51-46.03-32.09-3.08-2.11-4.11-4.46-4.08-8.04.12-16.7.04-33.4.02-50.1,0-1.99,0-3.98,0-7.22Z"
                  initial={{ opacity: 0, y: 44 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.16, ease: SILKY_OUT }}
                />

                {/* Central Muted Gold tower */}
                <motion.path
                  fill="var(--color-muted-gold)"
                  d="M267.05,3.84c11.2,7.5,21.61,14.42,31.96,21.42,15.1,10.22,30.12,20.59,45.29,30.71,2.92,1.95,4.03,4.09,4.02,7.58-.07,54.42-.02,108.83-.01,163.25,0,6.16-.07,6.25-6.23,5.85-5.7-.37-11.38-1.09-17.08-1.36-3.29-.16-3.9-1.55-3.88-4.66.11-16.84-.12-33.69-.08-50.54,0-2.99-1.08-4.72-3.53-6.37-15.76-10.63-31.38-21.46-47.13-32.11-2.54-1.72-3.79-3.58-3.78-6.77.07-40.81.02-81.62.02-122.44,0-1.19.22-2.37.44-4.56Z"
                  initial={{ opacity: 0, y: 52 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.95, delay: 0.26, ease: SILKY_OUT }}
                />

                {/* Right architectural wing */}
                <motion.path
                  fill="var(--color-warm-ivory)"
                  d="M365.92,235.43V91.57c1.92,1.08,3.38,1.74,4.68,2.64,19.33,13.33,38.67,26.64,57.89,40.12,1.37.96,2.66,3.16,2.67,4.79.16,34.46.13,68.92.12,103.37,0,1.04-.26,2.09-.43,3.39-21.63-3.49-43.04-6.93-64.92-10.46Z"
                  initial={{ opacity: 0, y: 42 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.36, ease: SILKY_OUT }}
                />

                {/* Four window panes */}
                <motion.g
                  fill="var(--color-warm-ivory)"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.62, ease: SILKY_OUT }}
                >
                  <rect x="139.18" y="171.88" width="20.94" height="20.94" rx="3.02" ry="3.02" />
                  <rect x="166.96" y="171.88" width="20.94" height="20.94" rx="3.02" ry="3.02" />
                  <rect x="139.18" y="199.1" width="20.94" height="20.94" rx="3.02" ry="3.02" />
                  <rect x="166.96" y="199.1" width="20.94" height="20.94" rx="3.02" ry="3.02" />
                </motion.g>
              </g>

              {/* Muted Gold architectural baseline arc */}
              <motion.path
                fill="var(--color-muted-gold)"
                d="M7.24,277.1c58.85-21.77,119.18-32.93,180.72-37.73,104.1-8.13,205.95,2.85,304.8,37.46-161.59-29.73-323.15-30.06-485.53.27Z"
                initial={{ opacity: 0, scaleX: 0.15 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.85, delay: 0.05, ease: SILKY_OUT }}
                style={{ transformOrigin: '250px 258px' }}
              />
            </svg>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.65, ease: SILKY_OUT }}
              className="mt-6 h-[1px] w-24 origin-center bg-[var(--color-muted-gold)]/70"
            />

            <motion.p
              initial={{ opacity: 0, y: 10, letterSpacing: '0.36em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.28em' }}
              transition={{ duration: 0.8, delay: 0.76, ease: SILKY_OUT }}
              className="mt-4 font-[family-name:var(--font-serif)] text-xl sm:text-2xl text-[var(--color-warm-ivory)] uppercase"
            >
              HUURBAKEN
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
