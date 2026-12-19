import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';

/**
 * Magnetic button wrapper using MotionValue/Spring outside React render cycle.
 */
export function MagneticButton({
  children,
  className = '',
  strength = 0.24,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Ambient Antigravity background layer with gently drifting soft orbs and subtle A/B/C sparks.
 * Strictly pointer-events-none and transform-only for smooth 60fps.
 */
export function AntigravityBackdrop() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
    >
      <motion.div
        animate={
          reduce
            ? undefined
            : { x: [0, 32, -18, 0], y: [0, -28, 18, 0], scale: [1, 1.06, 0.98, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#4B3B8C]/14 blur-[90px]"
      />
      <motion.div
        animate={
          reduce
            ? undefined
            : { x: [0, -30, 20, 0], y: [0, 24, -20, 0], scale: [1, 0.95, 1.05, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[18%] -right-24 w-[30rem] h-[30rem] rounded-full bg-[#2563B0]/14 blur-[95px]"
      />
      <motion.div
        animate={
          reduce ? undefined : { x: [0, 24, -20, 0], y: [0, -22, 16, 0] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[12%] left-[12%] w-[24rem] h-[24rem] rounded-full bg-[#F4C430]/14 blur-[90px]"
      />
      {/* Delicate orbital grid dots */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(30, 38, 86, 0.14) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 35%, black, transparent)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, black, transparent)',
        }}
      />
    </div>
  );
}

/**
 * Floating A / B / C / Star / Planet tokens that respond to shared pointer MotionValues.
 */
export function FloatingHeroToken({
  mouseX,
  mouseY,
  depth = 20,
  className = '',
  floatDelay = 0,
  floatDistance = 10,
  children,
}: {
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  depth?: number;
  className?: string;
  floatDelay?: number;
  floatDistance?: number;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const tx = useTransform(mouseX, [-1, 1], [-depth, depth]);
  const ty = useTransform(mouseY, [-1, 1], [-depth, depth]);
  const sx = useSpring(tx, { stiffness: 90, damping: 18 });
  const sy = useSpring(ty, { stiffness: 90, damping: 18 });

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.div
        animate={
          reduce
            ? undefined
            : { y: [-floatDistance, floatDistance, -floatDistance], rotate: [-3, 3, -3] }
        }
        transition={{
          duration: 5.5 + floatDelay,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: floatDelay,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
