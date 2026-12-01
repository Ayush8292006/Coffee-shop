import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function PageTransition({ children }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0.01 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0.99 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>

      {/* Espresso curtain slides up and away on enter */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[100] bg-espresso"
        initial={{ scaleY: 1, transformOrigin: 'top center' }}
        animate={{ scaleY: 0, transformOrigin: 'top center' }}
        exit={{ scaleY: 1, transformOrigin: 'bottom center' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
      />
    </div>
  );
}
