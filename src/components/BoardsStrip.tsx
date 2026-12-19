import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, GraduationCap, RocketLaunch, ArrowRight } from '@phosphor-icons/react';
import { BOARDS } from '../data/content';

export function BoardsStrip() {
  const [activeBrand, setActiveBrand] = useState<'eduverse' | 'phoniverse'>('eduverse');

  return (
    <section className="relative z-10 px-4 sm:px-6 lg:px-8 pb-10 sm:pb-16">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Boards & Syllabus Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel-subtle rounded-3xl px-5 py-4 sm:px-7 sm:py-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {BOARDS.map((board) => (
              <div key={board.label} className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[#1E2656]/8 text-[#1E2656] flex items-center justify-center shrink-0">
                  <CheckCircle size={20} weight="duotone" className="text-[#3F8A2E]" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm sm:text-base text-[#1E2656] leading-snug">
                    {board.label}
                  </p>
                  <p className="text-xs text-[#1E2656]/68 leading-snug">{board.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Interactive Unified Brand Switcher Preview */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel rounded-[28px] p-5 sm:p-7"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div
              role="tablist"
              aria-label="Compare our two programs"
              className="w-full md:w-auto grid grid-cols-2 md:inline-flex p-1.5 rounded-full bg-[#1E2656]/6 border border-white/80 self-start"
            >
              {(
                [
                  { id: 'eduverse', label: 'Eduverse Tuitions', icon: GraduationCap },
                  { id: 'phoniverse', label: 'Phoniverse', icon: RocketLaunch },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const isActive = activeBrand === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveBrand(id)}
                    className={`relative px-3 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                      isActive ? 'text-white' : 'text-[#1E2656]/75 hover:text-[#1E2656]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="brand-switcher-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className={`absolute inset-0 rounded-full ${
                          id === 'eduverse' ? 'bg-[#1E2656]' : 'bg-[#4B3B8C]'
                        } shadow-[0_8px_20px_-6px_rgba(30,38,86,0.45)]`}
                      />
                    )}
                    <Icon size={17} weight="duotone" className="relative z-10" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex-1 md:max-w-xl">
              <AnimatePresence mode="wait">
                {activeBrand === 'eduverse' ? (
                  <motion.div
                    key="eduverse-preview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-display font-bold text-[#1E2656] text-base sm:text-lg">
                        Students from LKG to 9th · All Subjects
                      </p>
                      <p className="text-sm text-[#1E2656]/72">
                        Concepts, handwriting, weekly tests, and life skills in a safe home environment.
                      </p>
                    </div>
                    <a
                      href="#eduverse"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4B3B8C] hover:text-[#1E2656] whitespace-nowrap shrink-0"
                    >
                      View details
                      <ArrowRight size={15} weight="bold" />
                    </a>
                  </motion.div>
                ) : (
                  <motion.div
                    key="phoniverse-preview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-display font-bold text-[#1E2656] text-base sm:text-lg">
                        Launching Readers into a World of Words · Ages 3–16
                      </p>
                      <p className="text-sm text-[#1E2656]/72">
                        Phonics, fluency, comprehension, vocabulary, and moral values in 3 progressive tiers.
                      </p>
                    </div>
                    <a
                      href="#phoniverse"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4B3B8C] hover:text-[#1E2656] whitespace-nowrap shrink-0"
                    >
                      View stages
                      <ArrowRight size={15} weight="bold" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
