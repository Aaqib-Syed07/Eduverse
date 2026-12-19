import { motion } from 'motion/react';
import { Sparkle, UsersThree, BookBookmark, Compass } from '@phosphor-icons/react';
import eduverseStudyImg from '../assets/eduverse-study.jpg';
import { EDUVERSE_FEATURES, ACCENT_STYLES } from '../data/content';
import { FeatureIconBadge } from './IconBadge';
import { EduverseLogo } from './BrandLogos';

export function EduverseBento() {
  const coreFeatures = EDUVERSE_FEATURES.filter((f) => f.tag === 'Feature');
  const edgeFeatures = EDUVERSE_FEATURES.filter((f) => f.tag === 'Innovative Edge');

  return (
    <section id="eduverse" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header — clean vertical stack, zero clutter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-10 sm:mb-12"
        >
          <EduverseLogo compact className="mb-4" />
          <h2 className="font-display font-extrabold text-[#1E2656] text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.08]">
            Premium home tuitions that build concepts, confidence &amp; character.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#1E2656]/75 leading-relaxed max-w-[60ch]">
            One goal — your child’s overall growth. Tailored academic support for students from
            LKG to 9th across all boards, subjects, and backgrounds.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid — Exact cell count, rich visual variation */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
          {/* Anchor Editorial Photo Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6 lg:col-span-7 glass-panel rounded-[28px] p-3 flex flex-col"
          >
            <div className="relative rounded-[20px] overflow-hidden aspect-[4/3] sm:aspect-auto flex-1 min-h-[280px] lg:min-h-[420px] bg-[#E8EEF8]">
              <img
                src={eduverseStudyImg}
                alt="Smiling tutor guiding a young student writing neatly in a notebook at a sunlit study desk"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1E2656]/72 via-[#1E2656]/12 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4C430] text-[#1E2656] text-xs font-extrabold px-3 py-1 mb-2">
                    LKG to 9th
                  </span>
                  <h3 className="font-display font-bold text-white text-xl sm:text-2xl leading-tight">
                    Comfort of your home, better learning for your child.
                  </h3>
                </div>
              </div>
            </div>

            {/* Who Can Join inline pills */}
            <div className="px-3 pt-4 pb-2 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9465B]/12 text-[#A82A3D] text-xs font-bold px-3 py-1.5">
                <Sparkle size={14} weight="fill" />
                All Boards
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4B3B8C]/12 text-[#3C2E73] text-xs font-bold px-3 py-1.5">
                <BookBookmark size={14} weight="fill" />
                All Subjects
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3F8A2E]/12 text-[#2D6820] text-xs font-bold px-3 py-1.5">
                <UsersThree size={14} weight="fill" />
                All Backgrounds
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563B0]/12 text-[#1D4E8C] text-xs font-bold px-3 py-1.5">
                <Compass size={14} weight="fill" />
                Leelanagar, Ameerpet
              </span>
            </div>
          </motion.div>

          {/* Navy Highlight Panel — Our Innovative Edge intro + first 2 edge items */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6 lg:col-span-5 glass-navy rounded-[28px] p-6 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#F4C430]/20 blur-3xl pointer-events-none"
            />
            <div className="relative">
              <span className="inline-block rounded-full bg-[#F4C430] text-[#1E2656] text-[11px] font-extrabold uppercase tracking-[0.14em] px-3 py-1 mb-4">
                Our Innovative Edge
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight">
                Beyond rote learning — smart, relatable, value-driven coaching.
              </h3>
            </div>

            <div className="relative mt-7 space-y-4">
              {edgeFeatures.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white/10 border border-white/14 p-3.5 flex items-start gap-3.5 hover:bg-white/14 transition-colors"
                >
                  <FeatureIconBadge name={item.iconName} accent={item.accent} size="sm" />
                  <div className="min-w-0">
                    <h4 className="font-display font-bold text-white text-sm sm:text-base leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-white/78 leading-relaxed mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 5 Core Features in crisp varied glass tiles */}
          {coreFeatures.map((item, idx) => {
            const spanClass =
              idx === 0 || idx === 1
                ? 'md:col-span-3 lg:col-span-4'
                : idx === 2
                  ? 'md:col-span-6 lg:col-span-4'
                  : 'md:col-span-3 lg:col-span-6';
            const tone = ACCENT_STYLES[item.accent];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className={`${spanClass} glass-panel glass-shine rounded-[24px] p-6 flex flex-col justify-between gap-4 transition-shadow hover:shadow-[0_24px_48px_-20px_rgba(30,38,86,0.22)]`}
              >
                <div className="flex items-start justify-between gap-4">
                  <FeatureIconBadge name={item.iconName} accent={item.accent} />
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${tone.softBg} ${tone.text}`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-[#1E2656] text-lg sm:text-xl leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#1E2656]/74 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
