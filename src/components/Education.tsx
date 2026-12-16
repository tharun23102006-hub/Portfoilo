import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Education() {
  const totalItems = portfolioData.education.length;

  return (
    <section id="education" className="py-5 sm:py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Timeline"
          description="Consistent academic progression leading to B.Tech Information Technology."
        />

        <div className="flex flex-col">
          {portfolioData.education.map((edu, index) => {
            const isFirst = index === 0;
            const isLast = index === totalItems - 1;

            return (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex items-stretch gap-4 sm:gap-5 pb-4 last:pb-0"
              >
                {/* Timeline Rail & Centered Node */}
                <div className="relative w-8 sm:w-9 shrink-0 flex justify-center">
                  {totalItems > 1 && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-blue-500/70 via-violet-500/50 to-white/15 ${
                        isFirst ? 'top-8 bottom-0' : isLast ? 'top-0 h-8' : 'top-0 bottom-0'
                      }`}
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="relative z-10 mt-4 w-8 h-8 rounded-full bg-[#0a1020] border border-blue-400/50 flex items-center justify-center shadow-[0_0_0_4px_#060913] shrink-0"
                  >
                    <GraduationCap className="w-4 h-4 text-blue-400" />
                  </span>
                </div>

                {/* Education Card */}
                <div className="flex-1 min-w-0 glass-surface rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2.5 md:gap-6 pb-3 border-b border-white/[0.07]">
                    <div className="min-w-0">
                      <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                        {edu.degree}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                        {edu.institution}
                        {edu.location && (
                          <>
                            <span aria-hidden="true" className="mx-2 text-slate-600">
                              ·
                            </span>
                            <span className="text-slate-400">{edu.location}</span>
                          </>
                        )}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md border border-white/10 bg-slate-900/70 font-mono text-xs tabular-nums text-slate-300 whitespace-nowrap">
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md border border-blue-400/25 bg-blue-500/10 font-mono text-xs tabular-nums font-medium text-blue-300 whitespace-nowrap">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>
                  </div>

                  <p className="pt-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {edu.highlights}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
