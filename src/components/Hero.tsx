import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/generateResumePdf';

interface HeroProps {
  onExploreProjects?: () => void;
}

export function Hero({ onExploreProjects }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const { personal, social } = portfolioData;

  const keyFacts = [
    { label: 'Institution', value: personal.college },
    { label: 'Program', value: personal.role },
    { label: 'Graduation', value: `Class of ${personal.graduationYear}` },
    { label: 'Current CGPA', value: personal.cgpa, mono: true },
  ];

  return (
    <section
      id="top"
      className="relative py-5 sm:py-6 lg:py-8 overflow-hidden"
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

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-tight text-white leading-[1.12] mb-4">
              Hi, I&apos;m <span className="accent-gradient-text">{personal.name}</span>
            </h1>

            <p className="font-display text-base sm:text-lg lg:text-xl font-medium text-slate-200 leading-snug mb-4 max-w-2xl">
              {personal.headline}
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl mb-6">
              {personal.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              {onExploreProjects ? (
                <button
                  type="button"
                  onClick={onExploreProjects}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              ) : (
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={downloadResumePdf}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-100 rounded-lg border border-white/15 bg-slate-900/60 hover:bg-slate-800/80 hover:border-blue-400/40 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
              >
                <Download className="w-4 h-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-200 rounded-lg border border-white/15 bg-slate-900/60 hover:bg-slate-800/80 hover:border-blue-400/40 hover:text-white hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 shrink-0 text-slate-100"
                  aria-hidden="true"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span>{social.githubLabel}</span>
              </a>

              <a
                href={social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-200 rounded-lg border border-white/15 bg-slate-900/60 hover:bg-slate-800/80 hover:border-blue-400/40 hover:text-white hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 shrink-0 text-blue-400"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span>{social.linkedinLabel}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full aspect-[3/4] max-h-[340px] sm:max-h-[380px] lg:max-h-[400px] mx-auto max-w-[320px] lg:max-w-none rounded-2xl overflow-hidden glass-surface">
              {!imageError && personal.profileImage ? (
                <img
                  src={personal.profileImage}
                  alt={personal.profileImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-[50%_10%]"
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
          className="mt-6 pt-5 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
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
