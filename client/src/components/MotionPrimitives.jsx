import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];
export const BUTTON_SPRING = { type: 'spring', stiffness: 420, damping: 28, mass: 0.7 };

/**
 * Wraps each route view with a smooth vertical fade-and-slide transition.
 */
export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
      className="flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered editorial reveal block.
 */
export function Reveal({ children, delay = 0, y = 20, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered grid/list container for cards and timeline milestones.
 */
export function StaggerContainer({ children, className = '', staggerDelay = 0.08 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Tactile spring-animated button for actions and form submits.
 */
export function MotionButton({ children, className = '', ...props }) {
  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.97 }}
      transition={BUTTON_SPRING}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/**
 * Tactile spring-animated React Router link styled as a button.
 */
const MotionRouterLink = motion.create(Link);

export function MotionLinkButton({ children, className = '', to, ...props }) {
  return (
    <MotionRouterLink
      to={to}
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.97 }}
      transition={BUTTON_SPRING}
      className={className}
      {...props}
    >
      {children}
    </MotionRouterLink>
  );
}

/**
 * Tactile spring-animated external anchor link.
 */
export function MotionExternalLink({ children, className = '', ...props }) {
  return (
    <motion.a
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.985 }}
      transition={BUTTON_SPRING}
      className={className}
      {...props}
    >
      {children}
    </motion.a>
  );
}
