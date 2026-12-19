import React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, PaperPlaneTilt, RocketLaunch, Star } from '@phosphor-icons/react';
import heroOrbitImg from '../assets/hero-orbit.jpg';
import { FloatingHeroToken, MagneticButton } from './FloatingElements';

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const reduce = useReducedMotion();

  const cardRotateY = useSpring(useTransform(mouseX, [-1, 1], [-5, 5]), {
    stiffness: 110,
    damping: 20,
  });
  const cardRotateX = useSpring(useTransform(mouseY, [-1, 1], [5, -5]), {
    stiffness: 110,
    damping: 20,
  });

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative min-h-[100dvh] pt-24 pb-12 sm:pt-28 sm:pb-16 flex items-center overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left — Focused 4-element Hero Stack */}
          <div className="lg:col-span-6 relative z-10 text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-[#3F8A2E]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1E2656]">
                Ameerpet · LKG–9th &amp; Ages 3–16
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-extrabold text-[#1E2656] text-4xl sm:text-5xl lg:text-[3.65rem] tracking-[-0.035em] leading-[1.06] pb-1"
            >
              Learn Today,{' '}
              <span className="text-[#4B3B8C] italic pr-1">Lead Tomorrow.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-base sm:text-lg text-[#1E2656]/78 leading-relaxed max-w-[46ch]"
            >
              Premium home tuitions and joyful phonics building concepts, fluent reading,
              neat handwriting, and strong values together.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton>
                <a
                  href="#book-demo"
                  className="glass-shine inline-flex items-center gap-2 rounded-full bg-[#F4C430] hover:bg-[#FFD447] text-[#1E2656] font-bold text-sm sm:text-base px-6 sm:px-7 py-3.5 shadow-[0_14px_30px_-10px_rgba(244,196,48,0.85)] ring-1 ring-[#E2B21B]/50 transition-all active:scale-[0.98] whitespace-nowrap"
                >
                  Book Free Demo
                  <ArrowUpRight size={18} weight="bold" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.16}>
                <a
                  href="#eduverse"
                  className="inline-flex items-center gap-2 rounded-full glass-pill hover:bg-white/90 text-[#1E2656] font-semibold text-sm sm:text-base px-6 py-3.5 transition-all active:scale-[0.98] whitespace-nowrap"
                >
                  Explore Programs
                  <ArrowDownRight size={18} weight="bold" />
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right — Antigravity Floating Visual & Interactive Tokens */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              style={{
                rotateY: reduce ? 0 : cardRotateY,
                rotateX: reduce ? 0 : cardRotateX,
                transformPerspective: 1100,
              }}
              className="relative w-full max-w-[560px]"
            >
              {/* Soft glow halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#4B3B8C]/18 via-[#2563B0]/14 to-[#F4C430]/20 blur-2xl"
              />

              {/* Main Glass Frame */}
              <div className="relative glass-panel rounded-[30px] p-2.5 sm:p-3.5">
                <div className="relative rounded-[22px] overflow-hidden bg-[#EEF3FC] aspect-[4/3]">
                  <img
                    src={heroOrbitImg}
                    alt="Floating open navy book surrounded by a ringed green planet, rocket, paper airplane, and golden stars"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Floating A / B / C Pamphlet Badges */}
              <FloatingHeroToken
                mouseX={mouseX}
                mouseY={mouseY}
                depth={26}
                floatDelay={0}
                floatDistance={9}
                className="absolute -top-5 -right-2 sm:-right-6 z-20"
              >
                <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#3F8A2E] text-white font-display font-extrabold text-lg sm:text-xl flex items-center justify-center shadow-[0_14px_26px_-8px_rgba(63,138,46,0.65)] ring-4 ring-white/85">
                  A
                </div>
              </FloatingHeroToken>

              <FloatingHeroToken
                mouseX={mouseX}
                mouseY={mouseY}
                depth={34}
                floatDelay={0.9}
                floatDistance={11}
                className="absolute top-[36%] -right-4 sm:-right-7 z-20"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#2563B0] text-white font-display font-extrabold text-base sm:text-lg flex items-center justify-center shadow-[0_14px_26px_-8px_rgba(37,99,176,0.65)] ring-4 ring-white/85">
                  B
                </div>
              </FloatingHeroToken>

              <FloatingHeroToken
                mouseX={mouseX}
                mouseY={mouseY}
                depth={22}
                floatDelay={1.6}
                floatDistance={8}
                className="absolute bottom-[14%] -right-3 sm:-right-6 z-20"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#E67A28] text-white font-display font-extrabold text-base sm:text-lg flex items-center justify-center shadow-[0_14px_26px_-8px_rgba(230,122,40,0.65)] ring-4 ring-white/85">
                  C
                </div>
              </FloatingHeroToken>

              {/* Floating Rocket Glass Chip */}
              <FloatingHeroToken
                mouseX={mouseX}
                mouseY={mouseY}
                depth={28}
                floatDelay={0.4}
                floatDistance={12}
                className="hidden sm:block absolute -top-6 -left-6 z-20"
              >
                <div className="glass-panel rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-[#D9465B] text-white flex items-center justify-center shadow-sm">
                    <RocketLaunch size={18} weight="fill" />
                  </span>
                  <div className="leading-tight">
                    <span className="block text-[11px] font-bold text-[#1E2656]">Phoniverse</span>
                    <span className="block text-[11px] text-[#1E2656]/70">Ages 3–16</span>
                  </div>
                </div>
              </FloatingHeroToken>

              {/* Floating Paper Plane / Star Glass Chip */}
              <FloatingHeroToken
                mouseX={mouseX}
                mouseY={mouseY}
                depth={20}
                floatDelay={1.2}
                floatDistance={8}
                className="hidden sm:block absolute -bottom-5 -left-5 z-20"
              >
                <div className="glass-panel rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-[#4B3B8C] text-white flex items-center justify-center shadow-sm">
                    <PaperPlaneTilt size={18} weight="fill" />
                  </span>
                  <div className="leading-tight">
                    <span className="block text-[11px] font-bold text-[#1E2656]">
                      Eduverse Tuitions
                    </span>
                    <span className="block text-[11px] text-[#1E2656]/70">LKG–9th · All Boards</span>
                  </div>
                </div>
              </FloatingHeroToken>

              {/* Delicate Golden Star */}
              <FloatingHeroToken
                mouseX={mouseX}
                mouseY={mouseY}
                depth={18}
                floatDelay={0.6}
                floatDistance={7}
                className="hidden md:block absolute -bottom-6 right-12 z-20 text-[#F4C430]"
              >
                <Star size={28} weight="fill" className="drop-shadow-sm" />
              </FloatingHeroToken>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
