import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Star, Quotes, ArrowUpRight } from '@phosphor-icons/react';
import phoniverseReadingImg from '../assets/phoniverse-reading.jpg';
import {
  PHONIVERSE_BENEFITS,
  PHONIVERSE_STAGES,
  ACCENT_STYLES,
} from '../data/content';
import { PhoniverseWordmark } from './BrandLogos';
import { FeatureIconBadge } from './IconBadge';
import { MagneticButton } from './FloatingElements';

export function PhoniverseSection() {
  const [selectedId, setSelectedId] = useState<'early' | 'fluency' | 'advanced'>('early');
  const activeStage =
    PHONIVERSE_STAGES.find((stage) => stage.id === selectedId) ?? PHONIVERSE_STAGES[0];
  const stageTone = ACCENT_STYLES[activeStage.accent];

  return (
    <section
      id="phoniverse"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Cosmic Frosted Container */}
        <div className="glass-panel rounded-[34px] p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          {/* Ambient pamphlet-matched pastel orbs inside panel */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#3F8A2E]/10 blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-[#4B3B8C]/12 blur-3xl pointer-events-none"
          />

          {/* Top Split — Wordmark + Quote + Photo */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="pt-6 sm:pt-8">
                <PhoniverseWordmark size="lg" />
              </div>

              <p className="mt-3 font-display font-semibold text-lg sm:text-xl text-[#4B3B8C] italic">
                Launching Readers into a World of Words
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1E2656] text-white text-xs sm:text-sm font-bold px-4 py-1.5 shadow-sm">
                <Star size={14} weight="fill" className="text-[#F4C430]" />
                For Children Ages 3–16
              </div>

              <p className="mt-5 text-base sm:text-lg text-[#1E2656]/78 leading-relaxed max-w-[50ch]">
                Give your child the gift of reading. We build confident, expressive readers —
                one word at a time — blending phonics mastery, joyful storytelling, and good moral
                values.
              </p>

              <div className="mt-6 rounded-2xl bg-[#FFF4C7]/75 border border-[#F4C430]/50 px-4 py-3.5 inline-flex items-start gap-3 max-w-md">
                <Quotes size={22} weight="fill" className="text-[#E6901A] shrink-0 mt-0.5" />
                <p className="text-sm sm:text-[15px] font-semibold text-[#1E2656] leading-snug">
                  Every word they learn today,{' '}
                  <span className="text-[#D9465B]">shapes their tomorrow.</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative">
                <div className="glass-pill rounded-[28px] p-2.5">
                  <div className="relative rounded-[20px] overflow-hidden aspect-[4/3] bg-[#E8EEF8]">
                    <img
                      src={phoniverseReadingImg}
                      alt="Two joyful children reading a navy hardcover storybook together by a sunlit window"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 glass-panel rounded-full px-4 py-2 absolute -bottom-4 left-6 shadow-md">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3F8A2E]" />
                  <span className="text-xs font-bold text-[#1E2656]">
                    Build Skills. Build Confidence. Build a Brighter Future.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive 3-Stage Program Selector */}
          <div className="relative z-10 mt-14 sm:mt-16 pt-10 border-t border-[#1E2656]/10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7">
              <div>
                <h3 className="font-display font-extrabold text-[#1E2656] text-2xl sm:text-3xl tracking-[-0.02em]">
                  Programs for Every Stage
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-[#1E2656]/72">
                  Pick your child’s age group to explore their reading journey.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Phoniverse age stages"
                className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex gap-1 sm:gap-1.5 p-1.5 rounded-full bg-[#1E2656]/6 border border-white/80 self-start"
              >
                {PHONIVERSE_STAGES.map((stage) => {
                  const isActive = stage.id === selectedId;
                  const tone = ACCENT_STYLES[stage.accent];
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedId(stage.id)}
                      className={`relative px-2 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer text-center ${
                        isActive ? 'text-white' : 'text-[#1E2656]/78 hover:text-[#1E2656]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="phoniverse-stage-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className={`absolute inset-0 rounded-full ${tone.bg} shadow-md`}
                        />
                      )}
                      <span className="relative z-10">{stage.ages}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="glass-pill rounded-[26px] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-7">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold ${stageTone.bg} text-white mb-3`}
                  >
                    {activeStage.ages}
                  </span>
                  <h4 className="font-display font-extrabold text-[#1E2656] text-2xl sm:text-3xl leading-tight">
                    {activeStage.title}
                  </h4>
                  <p className="mt-3 text-sm sm:text-base text-[#1E2656]/76 leading-relaxed max-w-[52ch]">
                    {activeStage.summary}
                  </p>
                  <p className={`mt-4 text-xs sm:text-sm font-bold ${stageTone.text}`}>
                    Milestone: {activeStage.milestone}
                  </p>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeStage.skills.map((skill) => (
                    <div
                      key={skill}
                      className="rounded-2xl bg-white/80 border border-white px-4 py-3 flex items-center gap-2.5 shadow-[0_6px_16px_-10px_rgba(30,38,86,0.16)]"
                    >
                      <span
                        className={`w-6 h-6 rounded-full ${stageTone.bg} text-white flex items-center justify-center shrink-0`}
                      >
                        <Check size={13} weight="bold" />
                      </span>
                      <span className="text-sm font-bold text-[#1E2656]">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 7 Core Literacy Benefits */}
          <div className="relative z-10 mt-12">
            <h3 className="font-display font-bold text-[#1E2656] text-xl sm:text-2xl mb-5">
              Why kids love learning with Phoniverse
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PHONIVERSE_BENEFITS.map((benefit, idx) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl bg-white/65 border border-white/90 p-4 flex flex-col gap-3 shadow-[0_10px_24px_-16px_rgba(30,38,86,0.16)]"
                >
                  <FeatureIconBadge name={benefit.iconName} accent={benefit.accent} size="sm" />
                  <div>
                    <h4 className="font-display font-bold text-[#1E2656] text-sm sm:text-[15px] leading-snug">
                      {benefit.title}
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-[#1E2656]/72 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* 8th cell CTA so grid completes with zero blank space */}
              <div className="rounded-2xl bg-[#1E2656] text-white p-5 flex flex-col justify-between gap-4 shadow-[0_16px_32px_-16px_rgba(30,38,86,0.5)]">
                <div>
                  <p className="font-display font-bold text-lg leading-snug">
                    Ready to launch your reader?
                  </p>
                  <p className="text-xs sm:text-sm text-white/75 mt-1">
                    Building confident readers, one word at a time.
                  </p>
                </div>
                <MagneticButton strength={0.14} className="self-start">
                  <a
                    href="#book-demo"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F4C430] hover:bg-[#FFD447] text-[#1E2656] text-xs sm:text-sm font-bold px-4 py-2.5 transition-colors whitespace-nowrap"
                  >
                    Book Free Demo
                    <ArrowUpRight size={15} weight="bold" />
                  </a>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
