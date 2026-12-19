import { Phone, WhatsappLogo, MapPin, Heart } from '@phosphor-icons/react';
import { CONTACT_INFO, getDynamicCopyrightYear } from '../data/content';
import { EduverseLogo, PhoniverseWordmark } from './BrandLogos';

export function Footer() {
  const copyrightYear = getDynamicCopyrightYear();

  return (
    <>
      <footer className="relative mt-10 pb-24 md:pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto glass-navy rounded-[34px] p-8 sm:p-12 text-white overflow-hidden relative">
          <div
            aria-hidden="true"
            className="absolute -top-24 left-1/3 w-96 h-48 rounded-full bg-[#4B3B8C]/40 blur-3xl pointer-events-none"
          />

          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/14">
            <div className="md:col-span-5 space-y-5">
              <EduverseLogo dark compact />
              <div>
                <PhoniverseWordmark size="sm" dark />
                <p className="text-xs text-white/70 mt-1">
                  Launching Readers into a World of Words
                </p>
              </div>
              <p className="text-sm text-white/76 max-w-sm leading-relaxed">
                Premium home tuitions (LKG–9th, All Boards) and joyful phonics coaching (Ages
                3–16) in Leelanagar, Ameerpet.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="font-display font-bold text-sm uppercase tracking-[0.12em] text-[#F4C430]">
                Explore
              </h3>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <a href="#eduverse" className="hover:text-white transition-colors">
                    Eduverse Tuitions
                  </a>
                </li>
                <li>
                  <a href="#method" className="hover:text-white transition-colors">
                    Learn. Practice. Excel.
                  </a>
                </li>
                <li>
                  <a href="#phoniverse" className="hover:text-white transition-colors">
                    Phoniverse Reading
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    Parent FAQ
                  </a>
                </li>
                <li>
                  <a href="#book-demo" className="hover:text-white transition-colors">
                    Book Free Demo
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="font-display font-bold text-sm uppercase tracking-[0.12em] text-[#F4C430]">
                Contact
              </h3>
              <p className="text-sm text-white/82">
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-white font-semibold">
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-sm text-white/74 leading-relaxed">{CONTACT_INFO.addressFull}</p>
              <div className="pt-1 flex items-center gap-2 text-xs text-[#F4C430] font-semibold">
                <Heart size={14} weight="fill" />
                <span>Because Every Child Deserves the Best!</span>
              </div>
            </div>
          </div>

          <div className="relative pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/72">
            <p>
              © {copyrightYear}{' '}
              <span className="font-semibold text-white">{CONTACT_INFO.copyrightOwner}</span>. All
              rights reserved.
            </p>
            <p className="inline-flex items-center gap-2">
              <span className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-semibold text-white/90">
                MIT License
              </span>
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile-only Sticky Glass Quick Action Pill */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-40 pointer-events-none">
        <div className="pointer-events-auto glass-panel rounded-full p-1.5 grid grid-cols-3 gap-1 shadow-[0_14px_36px_-10px_rgba(30,38,86,0.34)]">
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold text-[#1E2656] hover:bg-white/70"
          >
            <Phone size={15} weight="fill" className="text-[#4B3B8C]" />
            Call Now
          </a>
          <a
            href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Hello! I would like to enquire about Eduverse Tuitions & Phoniverse.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-full bg-[#F4C430] py-2.5 text-xs font-extrabold text-[#1E2656]"
          >
            <WhatsappLogo size={16} weight="fill" className="text-[#1F6B35]" />
            WhatsApp
          </a>
          <a
            href={CONTACT_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold text-[#1E2656] hover:bg-white/70"
          >
            <MapPin size={15} weight="fill" className="text-[#D9465B]" />
            Directions
          </a>
        </div>
      </div>
    </>
  );
}
