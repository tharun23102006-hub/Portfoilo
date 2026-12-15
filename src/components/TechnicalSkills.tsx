import { motion } from 'motion/react';
import { BarChart3, Code2, Database, Network, Terminal } from 'lucide-react';
import { portfolioData, type TechnicalSkill } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function SkillIcon({ name }: { name: TechnicalSkill['iconName'] }) {
  const className = 'w-5 h-5 text-blue-400';
  switch (name) {
    case 'terminal':
      return <Terminal className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'network':
      return <Network className={className} aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
  }
}

export function TechnicalSkills() {
  return (
    <section id="skills" className="py-16 sm:py-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, Languages & Analytical Foundations"
          description="Core technologies and engineering fundamentals applied across coursework and analytics initiatives."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioData.technicalSkills.map((skill, index) => (
            <motion.article
              key={skill.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-surface glass-surface-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center shrink-0">
                    <SkillIcon name={skill.iconName} />
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    {skill.category}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  {skill.name}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {skill.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
