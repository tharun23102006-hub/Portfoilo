import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/generateResumePdf';

export function Hero() {
  const [imageError, setImageError] = useState(false);
  const { personal } = portfolioData;

  const keyFacts = [
    { label: 'Institution', value: personal.college },
    { label: 'Program', value: personal.role },
    { label: 'Graduation', value: `Class of ${personal.graduationYear}` },
    { label: 'Current CGPA', value: personal.cgpa, mono: true },
  ];

  return (
    <section
      id="top"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden"
    >
      {/* Subtle atmospheric dark-navy electric blue & violet light gradients */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          initial={{ opacity: 0.35, scale: 0.96 }}
          animate={{ opacity: [0.35, 0.55, 0.35], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-36 -left-24 w-[480px] h-[480px] rounded-full bg-blue-600/20 blur-[120px]"
        />
        <motion.div
          initial={{ opacity: 0.25, scale: 1 }}
          animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 0.94, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-12 -right-24 w-[460px] h-[460px] rounded-full bg-violet-600/20 blur-[130px]"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typography Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-blue-400 tracking-wide mb-4">
              {personal.role} <span aria-hidden="true" className="text-slate-500 mx-1.5">·</span>{' '}
              <span className="text-slate-300">{personal.location}</span>
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.12] mb-5">
              Hi, I&apos;m <span className="accent-gradient-text">{personal.name}</span>
            </h1>

            <p className="font-display text-lg sm:text-xl font-medium text-slate-200 leading-snug mb-5 max-w-2xl">
              {personal.headline}
            </p>

            <p className="text-base text-slate-400 leading-relaxed max-w-xl mb-8">
              {personal.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={downloadResumePdf}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-slate-100 rounded-lg border border-white/15 bg-slate-900/60 hover:bg-slate-800/80 hover:border-blue-400/40 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
              >
                <Download className="w-4 h-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full aspect-[3/4] max-h-[470px] lg:max-h-none lg:h-full rounded-2xl overflow-hidden glass-surface">
              {!imageError && personal.profileImage ? (
                <img
                  src={personal.profileImage}
                  alt={personal.profileImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0d152a] to-slate-950 p-8 text-center">
                  <div className="w-20 h-20 rounded-full bg-blue-500/10 border border-blue-400/20 flex items-center justify-center mb-4">
                    <User className="w-9 h-9 text-blue-400" aria-hidden="true" />
                  </div>
                  <p className="font-display text-lg font-semibold text-white">{personal.name}</p>
                  <p className="text-sm text-slate-400 mt-1">{personal.role}</p>
                </div>
              )}

              {/* Subtle bottom contrast scrim for visual polish */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060913]/80 via-[#060913]/25 to-transparent"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Academic Facts Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 pt-8 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {keyFacts.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-medium text-slate-400 mb-1">{item.label}</p>
              <p
                className={`text-sm sm:text-base font-semibold text-slate-100 ${
                  item.mono ? 'font-mono tabular-nums text-blue-400' : 'font-display'
                }`}
              >
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
