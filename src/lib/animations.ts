"use client";

import { Variants, Transition } from "framer-motion";

const easeOut: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export const pageTransitionVariants = {
  initial: "initial",
  animate: "animate",
  exit: "exit",
  variants: pageTransition,
  transition: { duration: 0.4, ease: easeOut },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easeOut } },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easeOut } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: easeOut } },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

export const slideUpReveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

export const hoverLift = {
  whileHover: { y: -8, transition: { duration: 0.3, ease: easeOut } },
  whileTap: { scale: 0.98 },
};

export const hoverScale = {
  whileHover: { scale: 1.02, transition: { duration: 0.2 } },
  whileTap: { scale: 0.98 },
};

export const scrollReveal = (
  delay: number = 0,
  direction: "up" | "left" | "right" = "up"
): Variants => {
  const base = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.7, ease: easeOut, delay } },
  };

  if (direction === "up") return { ...base, hidden: { ...base.hidden, y: 40 }, visible: { ...base.visible, y: 0 } };
  if (direction === "left") return { ...base, hidden: { ...base.hidden, x: -40 }, visible: { ...base.visible, x: 0 } };
  return { ...base, hidden: { ...base.hidden, x: 40 }, visible: { ...base.visible, x: 0 } };
};

export const reducedMotionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } },
};

export const getVariants = (prefersReducedMotion: boolean) =>
  prefersReducedMotion ? reducedMotionVariants : fadeInUp;

export const springTransition: Transition = {
  type: "spring",
  stiffness: 100,
  damping: 15,
  mass: 1,
};

export const smoothTransition: Transition = {
  duration: 0.6,
  ease: easeOut,
};

export const quickTransition: Transition = {
  duration: 0.2,
  ease: easeOut,
};