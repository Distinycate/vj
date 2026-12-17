import type { Transition, Variants } from 'framer-motion';

/**
 * Centralized Premium Motion Standards for Vocab Journey.
 * - GPU-only properties (opacity, transform)
 * - Fast utilitarian transitions for repeated classroom & mobile input
 * - Designed to work inside <MotionConfig reducedMotion="user">
 */

export const VJ_EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VJ_TRANSITION_FAST: Transition = {
  duration: 0.16,
  ease: VJ_EASE_OUT,
};

export const VJ_TRANSITION_PANEL: Transition = {
  duration: 0.22,
  ease: VJ_EASE_OUT,
};

export const VJ_SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 360,
  damping: 30,
  mass: 0.8,
};

export const panelVariants: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: VJ_TRANSITION_PANEL },
  exit: { opacity: 0, y: -6, transition: VJ_TRANSITION_FAST },
};

export const staggerListVariants: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.02,
    },
  },
};

export const staggerItemVariants: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: VJ_EASE_OUT },
  },
};

export const celebrationPopVariants: Variants = {
  initial: { opacity: 0, scale: 0.94 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: VJ_SPRING_GENTLE,
  },
};
