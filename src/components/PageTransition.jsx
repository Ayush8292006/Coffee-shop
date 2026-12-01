import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function PageTransition({ children, isFirstLoad = false }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <div className="relative">
      <motion.div
        initial={isFirstLoad ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>

      {/* Smooth espresso curtain ONLY on route-to-route transitions (never double-flashing on initial site load) */}
      {!isFirstLoad && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] bg-espresso"
          initial={{ scaleY: 1, transformOrigin: 'top center' }}
          animate={{ scaleY: 0, transformOrigin: 'top center' }}
          exit={{ scaleY: 1, transformOrigin: 'bottom center' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        />
      )}
    </div>
  );
}
