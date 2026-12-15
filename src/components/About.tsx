import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function About() {
  const { personal, areasOfInterest } = portfolioData;

  const profileDetails = [
    { label: 'Full Name', value: personal.name },
    { label: 'Degree', value: personal.role },
    { label: 'College', value: personal.collegeFull },
    { label: 'Location', value: personal.location },
    { label: 'Expected Graduation', value: personal.graduationYear },
    { label: 'Current CGPA', value: personal.cgpa, mono: true },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Building Strong Foundations in Software & Data"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5 text-base text-slate-300 leading-relaxed"
          >
            <p>{personal.summary}</p>
            <p>{personal.aboutExtended}</p>

            <div className="pt-4 border-t border-white/[0.08]">
              <h3 className="font-display text-sm font-semibold text-white mb-3">
                Areas of Interest
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {areasOfInterest.map((interest, idx) => (
                  <span key={interest}>
                    <span className="text-slate-100 font-medium">{interest}</span>
                    {idx < areasOfInterest.length - 1 && (
                      <span aria-hidden="true" className="mx-2.5 text-blue-400">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Clean Structured Academic Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 glass-surface rounded-2xl p-6 sm:p-8"
          >
            <h3 className="font-display text-lg font-semibold text-white mb-5">
              Academic Snapshot
            </h3>

            <dl className="divide-y divide-white/[0.07]">
              {profileDetails.map((detail) => (
                <div
                  key={detail.label}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                >
                  <dt className="text-xs font-medium text-slate-400 shrink-0">
                    {detail.label}
                  </dt>
                  <dd
                    className={`text-sm font-medium text-slate-100 sm:text-right ${
                      detail.mono ? 'font-mono tabular-nums text-blue-400' : ''
                    }`}
                  >
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
