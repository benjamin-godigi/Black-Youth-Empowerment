import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from '@phosphor-icons/react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.92 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="group fixed bottom-[122px] right-4 z-40 inline-flex items-center justify-center rounded-full bg-slate-900 hover:bg-slate-800 text-white h-11 w-11 shadow-lg border border-slate-700/80 transition-colors"
        >
          <ArrowUp
            className="h-5 w-5 transition-transform duration-150 group-hover:-translate-y-0.5"
            weight="bold"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
