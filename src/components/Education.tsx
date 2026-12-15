import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" className="py-16 sm:py-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Timeline"
          description="Consistent academic progression leading to B.Tech Information Technology."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/70 via-violet-500/50 to-white/10"
          />

          <div className="space-y-8">
            {portfolioData.education.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-6 sm:-left-10 top-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#0a1020] border border-blue-400/50 flex items-center justify-center shadow-[0_0_0_4px_#060913]"
                >
                  <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" />
                </span>

                <div className="glass-surface rounded-2xl p-6 sm:p-7 ml-2 sm:ml-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-slate-300 mt-0.5">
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

                    <div className="flex items-center gap-3 text-xs sm:text-sm shrink-0">
                      <span className="font-mono tabular-nums text-slate-400">
                        {edu.period}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">
                        /
                      </span>
                      <span className="font-mono tabular-nums font-medium text-blue-400">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed">{edu.highlights}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
