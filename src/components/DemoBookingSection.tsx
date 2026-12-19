import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Phone,
  WhatsappLogo,
  CheckCircle,
  ArrowUpRight,
  Clock,
} from '@phosphor-icons/react';
import { CONTACT_INFO } from '../data/content';

interface FormState {
  childName: string;
  gradeOrAge: string;
  program: string;
  board: string;
  parentPhone: string;
  preferredTime: string;
}

const INITIAL_FORM: FormState = {
  childName: '',
  gradeOrAge: '',
  program: 'Both (Eduverse Tuitions + Phoniverse)',
  board: 'CBSE',
  parentPhone: '',
  preferredTime: 'Evening (4 PM – 7 PM)',
};

export function DemoBookingSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.childName.trim()) {
      setError('Please enter your child’s name.');
      return;
    }
    if (!form.gradeOrAge.trim()) {
      setError('Please enter your child’s class or age.');
      return;
    }
    const cleanPhone = form.parentPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit parent mobile number.');
      return;
    }

    const message = [
      'Hello! I would like to book a Free Demo Class.',
      `Child Name: ${form.childName.trim()}`,
      `Class / Age: ${form.gradeOrAge.trim()}`,
      `Program: ${form.program}`,
      `Board: ${form.board}`,
      `Preferred Slot: ${form.preferredTime}`,
      `Parent Phone: ${form.parentPhone.trim()}`,
    ].join('\n');

    const url = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="book-demo"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left — Contact & Location Navy Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 glass-navy rounded-[32px] p-7 sm:p-9 text-white flex flex-col justify-between gap-8 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#F4C430]/20 blur-3xl pointer-events-none"
            />

            <div className="relative">
              <span className="inline-block rounded-full bg-[#F4C430] text-[#1E2656] text-[11px] font-extrabold uppercase tracking-[0.15em] px-3 py-1 mb-4">
                Free Demo Class
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.08]">
                Let’s begin the journey to success.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/78 leading-relaxed">
                Reach out directly on WhatsApp or call us to schedule a friendly free demo session
                for your child.
              </p>
            </div>

            <div className="relative space-y-4">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="flex items-center gap-4 rounded-2xl bg-white/10 hover:bg-white/16 border border-white/15 p-4 transition-colors"
              >
                <span className="w-11 h-11 rounded-xl bg-[#F4C430] text-[#1E2656] flex items-center justify-center shrink-0">
                  <Phone size={22} weight="fill" />
                </span>
                <div>
                  <span className="block text-xs text-white/70 font-medium">Call Anytime</span>
                  <span className="block font-display font-bold text-xl tracking-wide">
                    {CONTACT_INFO.phone}
                  </span>
                </div>
              </a>

              <a
                href={CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl bg-white/10 hover:bg-white/16 border border-white/15 p-4 transition-colors group"
              >
                <span className="w-11 h-11 rounded-xl bg-[#D9465B] text-white flex items-center justify-center shrink-0">
                  <MapPin size={22} weight="fill" />
                </span>
                <div className="flex-1 min-w-0">
                  <span className="block text-xs text-white/70 font-medium">Area &amp; City</span>
                  <span className="block text-sm font-semibold text-white leading-snug mt-0.5">
                    {CONTACT_INFO.addressFull}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#F4C430] mt-2 group-hover:underline">
                    Get Directions
                    <ArrowUpRight size={13} weight="bold" />
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3 px-2 pt-1 text-xs text-white/75">
                <Clock size={16} weight="duotone" className="text-[#F4C430] shrink-0" />
                <span>Flexible slots tailored for school students (LKG–9th) &amp; Phoniverse.</span>
              </div>
            </div>
          </motion.div>

          {/* Right — Interactive WhatsApp Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7 glass-panel rounded-[32px] p-6 sm:p-9"
          >
            <h3 className="font-display font-extrabold text-[#1E2656] text-2xl sm:text-3xl">
              Send details on WhatsApp
            </h3>
            <p className="mt-1.5 text-sm sm:text-base text-[#1E2656]/72">
              Your details stay private — submitting opens a pre-filled WhatsApp chat directly with{' '}
              <span className="font-semibold text-[#1E2656]">{CONTACT_INFO.phone}</span>.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="childName"
                    className="text-xs font-bold uppercase tracking-[0.08em] text-[#1E2656]"
                  >
                    Child’s Name *
                  </label>
                  <input
                    id="childName"
                    name="childName"
                    type="text"
                    required
                    value={form.childName}
                    onChange={handleChange}
                    placeholder="e.g., Aarav Sharma"
                    className="rounded-xl bg-white/85 border border-[#1E2656]/18 px-4 py-3 text-sm text-[#1E2656] placeholder:text-[#1E2656]/48 focus:outline-none focus:ring-2 focus:ring-[#4B3B8C] focus:border-transparent"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="gradeOrAge"
                    className="text-xs font-bold uppercase tracking-[0.08em] text-[#1E2656]"
                  >
                    Class or Age *
                  </label>
                  <input
                    id="gradeOrAge"
                    name="gradeOrAge"
                    type="text"
                    required
                    value={form.gradeOrAge}
                    onChange={handleChange}
                    placeholder="e.g., 4th Standard / 9 yrs"
                    className="rounded-xl bg-white/85 border border-[#1E2656]/18 px-4 py-3 text-sm text-[#1E2656] placeholder:text-[#1E2656]/48 focus:outline-none focus:ring-2 focus:ring-[#4B3B8C] focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="program"
                    className="text-xs font-bold uppercase tracking-[0.08em] text-[#1E2656]"
                  >
                    Program
                  </label>
                  <select
                    id="program"
                    name="program"
                    value={form.program}
                    onChange={handleChange}
                    className="rounded-xl bg-white/85 border border-[#1E2656]/18 px-4 py-3 text-sm text-[#1E2656] focus:outline-none focus:ring-2 focus:ring-[#4B3B8C] focus:border-transparent"
                  >
                    <option value="Eduverse Tuitions (LKG–9th)">Eduverse Tuitions (LKG–9th)</option>
                    <option value="Phoniverse Phonics (Ages 3–16)">
                      Phoniverse Phonics (Ages 3–16)
                    </option>
                    <option value="Both (Eduverse Tuitions + Phoniverse)">
                      Both Programs
                    </option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="board"
                    className="text-xs font-bold uppercase tracking-[0.08em] text-[#1E2656]"
                  >
                    School Board
                  </label>
                  <select
                    id="board"
                    name="board"
                    value={form.board}
                    onChange={handleChange}
                    className="rounded-xl bg-white/85 border border-[#1E2656]/18 px-4 py-3 text-sm text-[#1E2656] focus:outline-none focus:ring-2 focus:ring-[#4B3B8C] focus:border-transparent"
                  >
                    <option value="CBSE">CBSE</option>
                    <option value="ICSE">ICSE</option>
                    <option value="SSC / State Board">SSC / State Board</option>
                    <option value="Other / Preschool">Other / Preschool</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="parentPhone"
                    className="text-xs font-bold uppercase tracking-[0.08em] text-[#1E2656]"
                  >
                    Parent Mobile Number *
                  </label>
                  <input
                    id="parentPhone"
                    name="parentPhone"
                    type="tel"
                    required
                    value={form.parentPhone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className="rounded-xl bg-white/85 border border-[#1E2656]/18 px-4 py-3 text-sm text-[#1E2656] placeholder:text-[#1E2656]/48 focus:outline-none focus:ring-2 focus:ring-[#4B3B8C] focus:border-transparent"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="preferredTime"
                    className="text-xs font-bold uppercase tracking-[0.08em] text-[#1E2656]"
                  >
                    Preferred Time
                  </label>
                  <select
                    id="preferredTime"
                    name="preferredTime"
                    value={form.preferredTime}
                    onChange={handleChange}
                    className="rounded-xl bg-white/85 border border-[#1E2656]/18 px-4 py-3 text-sm text-[#1E2656] focus:outline-none focus:ring-2 focus:ring-[#4B3B8C] focus:border-transparent"
                  >
                    <option value="Morning (9 AM – 12 PM)">Morning (9 AM – 12 PM)</option>
                    <option value="Afternoon (1 PM – 4 PM)">Afternoon (1 PM – 4 PM)</option>
                    <option value="Evening (4 PM – 7 PM)">Evening (4 PM – 7 PM)</option>
                    <option value="Flexible / Weekend">Flexible / Weekend</option>
                  </select>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm font-semibold text-[#A82A3D] bg-[#D9465B]/10 border border-[#D9465B]/25 rounded-xl px-4 py-2.5"
                >
                  {error}
                </p>
              )}

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="glass-shine inline-flex items-center justify-center gap-2 rounded-full bg-[#F4C430] hover:bg-[#FFD447] text-[#1E2656] font-extrabold text-sm sm:text-base px-7 py-3.5 shadow-[0_14px_28px_-10px_rgba(244,196,48,0.8)] ring-1 ring-[#E2B21B]/50 transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  <WhatsappLogo size={20} weight="fill" className="text-[#1F6B35]" />
                  Book via WhatsApp
                </button>
              </div>

              {submittedUrl && (
                <div className="rounded-2xl bg-[#3F8A2E]/10 border border-[#3F8A2E]/25 px-4 py-3 flex items-start gap-2.5 text-sm text-[#1E2656]">
                  <CheckCircle size={20} weight="fill" className="text-[#3F8A2E] shrink-0 mt-0.5" />
                  <p>
                    WhatsApp chat prepared! If it didn’t open automatically,{' '}
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#2D6820] underline"
                    >
                      tap here to send your message
                    </a>
                    .
                  </p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
