import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';
import { Check, Lightbulb, PencilSimpleLine, Trophy } from '@phosphor-icons/react';
import blendLearningImg from '../assets/blend-learning.jpg';
import eduverseStudyImg from '../assets/eduverse-study.jpg';
import heroOrbitImg from '../assets/hero-orbit.jpg';
import { METHOD_STEPS, ACCENT_STYLES } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

const STEP_MEDIA = [
  {
    src: heroOrbitImg,
    alt: 'Floating open book with planet, rocket, and stars representing curiosity-led learning',
  },
  {
    src: blendLearningImg,
    alt: 'Notebook with mind-map diagrams beside a modern educational tablet and stationery',
  },
  {
    src: eduverseStudyImg,
    alt: 'Smiling tutor guiding a confident student writing neatly in a notebook',
  },
];

const STEP_ICONS = [Lightbulb, PencilSimpleLine, Trophy];

export function MethodStickyStack() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !wrapRef.current) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.method-stack-card');
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          ScrollTrigger.create({
            trigger: card,
            start: 'top top',
            endTrigger: cards[cards.length - 1],
            end: 'top top',
            pin: true,
            pinSpacing: false,
          });
          gsap.to(card, {
            scale: 0.92,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            },
          });
        });
      });
    }, wrapRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reduce]);

  return (
    <section id="method" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-8 sm:mb-12">
          <h2 className="font-display font-extrabold text-[#1E2656] text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.06]">
            Learn. Practice. Excel.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#1E2656]/75 leading-relaxed max-w-[54ch]">
            A clear 3-step method designed to build deep understanding, steady habits, and lasting
            confidence in every child.
          </p>
        </div>

        {/* Sticky-stack container */}
        <div ref={wrapRef} className="relative space-y-6 lg:space-y-0">
          {METHOD_STEPS.map((step, i) => {
            const tone = ACCENT_STYLES[step.accent];
            const Icon = STEP_ICONS[i];
            const media = STEP_MEDIA[i];
            return (
              <div
                key={step.number}
                className="method-stack-card lg:min-h-[82dvh] flex items-center"
              >
                <article className="w-full stack-surface rounded-[34px] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  {/* Text column */}
                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-12 h-12 rounded-2xl ${tone.bg} ${
                          step.accent === 'gold' ? 'text-[#1E2656]' : 'text-white'
                        } flex items-center justify-center shadow-md`}
                      >
                        <Icon size={24} weight="duotone" />
                      </span>
                      <div>
                        <span className="font-display font-extrabold text-xs uppercase tracking-[0.16em] text-[#1E2656]/55 block">
                          Step {step.number} · {step.badge}
                        </span>
                        <span className={`font-display font-extrabold text-xl ${tone.text}`}>
                          {step.label}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display font-extrabold text-[#1E2656] text-2xl sm:text-3xl lg:text-[2.2rem] tracking-[-0.025em] leading-[1.1]">
                      {step.headline}
                    </h3>

                    <p className="text-sm sm:text-base text-[#1E2656]/76 leading-relaxed max-w-[50ch]">
                      {step.description}
                    </p>

                    <ul className="space-y-2.5 pt-1">
                      {step.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2.5 text-sm sm:text-[15px] font-semibold text-[#1E2656]"
                        >
                          <span
                            className={`w-5 h-5 rounded-full ${tone.softBg} ${tone.text} flex items-center justify-center shrink-0`}
                          >
                            <Check size={12} weight="bold" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual column */}
                  <div className="lg:col-span-6">
                    <div className="relative rounded-[24px] overflow-hidden aspect-[16/10] bg-[#E8EEF8] ring-1 ring-white/90 shadow-[0_18px_38px_-18px_rgba(30,38,86,0.22)]">
                      <img
                        src={media.src}
                        alt={media.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
