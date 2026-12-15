import { motion } from 'motion/react';
import {
  Clock,
  Cpu,
  Lightbulb,
  MessageSquare,
  Presentation,
  Users,
} from 'lucide-react';
import { portfolioData, type CoreSkill } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function CoreSkillIcon({ name }: { name: CoreSkill['iconName'] }) {
  const className = 'w-5 h-5 text-violet-400';
  switch (name) {
    case 'lightbulb':
      return <Lightbulb className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'message':
      return <MessageSquare className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'presentation':
      return <Presentation className={className} aria-hidden="true" />;
    case 'clock':
      return <Clock className={className} aria-hidden="true" />;
  }
}

export function CoreSkills() {
  return (
    <section id="core-skills" className="py-16 sm:py-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core Skills"
          title="Collaboration & Professional Strengths"
          description="Interpersonal and analytical habits supporting dependable execution in team environments."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioData.coreSkills.map((skill, index) => (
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
              className="glass-surface glass-surface-hover rounded-2xl p-6"
            >
              <div className="w-11 h-11 rounded-xl bg-violet-500/10 border border-violet-400/20 flex items-center justify-center mb-5">
                <CoreSkillIcon name={skill.iconName} />
              </div>

              <h3 className="font-display text-lg font-semibold text-white mb-2">
                {skill.name}
              </h3>

              <p className="text-sm text-slate-400 leading-relaxed">
                {skill.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
