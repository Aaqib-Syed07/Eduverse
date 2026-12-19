import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CaretDown, HouseLine, ShieldCheck, StarFour } from '@phosphor-icons/react';
import { FAQ_ITEMS } from '../data/content';

const TRUST_ITEMS = [
  {
    icon: HouseLine,
    title: 'Home Tuitions',
    text: 'Comfort of your home, better focus and learning for your child.',
    bg: 'bg-[#F4C430]',
    iconColor: 'text-[#1E2656]',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Trusted',
    text: 'A safe, friendly, and positive environment where every child speaks up.',
    bg: 'bg-[#4B3B8C]',
    iconColor: 'text-white',
  },
  {
    icon: StarFour,
    title: 'Better Concepts. Better Grades.',
    text: 'Steady progress tracking designed for a brighter, confident future.',
    bg: 'bg-[#3F8A2E]',
    iconColor: 'text-white',
  },
];

export function TrustAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Trust Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TRUST_ITEMS.map(({ icon: Icon, title, text, bg, iconColor }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="glass-panel rounded-[26px] p-6 sm:p-7 flex flex-col gap-4"
            >
              <div
                className={`w-12 h-12 rounded-2xl ${bg} ${iconColor} flex items-center justify-center shadow-md`}
              >
                <Icon size={24} weight="duotone" />
              </div>
              <div>
                <h3 className="font-display font-bold text-[#1E2656] text-xl">{title}</h3>
                <p className="mt-1.5 text-sm sm:text-[15px] text-[#1E2656]/74 leading-relaxed">
                  {text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display font-extrabold text-[#1E2656] text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.08]">
              Questions parents ask us most.
            </h2>
            <p className="mt-4 text-base text-[#1E2656]/75 leading-relaxed max-w-[44ch]">
              Everything you need to know about our boards, reading stages, assessments, and how
              the free demo class works.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="glass-panel rounded-2xl overflow-hidden transition-shadow hover:shadow-[0_18px_36px_-22px_rgba(30,38,86,0.22)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4B3B8C]"
                  >
                    <span className="font-display font-bold text-[#1E2656] text-base sm:text-[17px] leading-snug">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.24 }}
                      className="w-8 h-8 rounded-full bg-[#1E2656]/6 text-[#1E2656] flex items-center justify-center shrink-0"
                    >
                      <CaretDown size={16} weight="bold" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-[15px] text-[#1E2656]/76 leading-relaxed border-t border-[#1E2656]/6">
                          <p className="pt-3.5">{item.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
