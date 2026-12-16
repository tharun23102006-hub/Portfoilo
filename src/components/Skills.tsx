import { useState } from 'react';
import { TechnicalSkills } from './TechnicalSkills';
import { CoreSkills } from './CoreSkills';

export function Skills() {
  const [skillGroup, setSkillGroup] = useState<'technical' | 'core'>('technical');

  return (
    <div className="w-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5 flex justify-start sm:justify-end">
        <div
          role="tablist"
          aria-label="Skill categories"
          className="inline-flex p-1 rounded-xl border border-white/10 bg-slate-900/70 backdrop-blur-md"
        >
          <button
            type="button"
            role="tab"
            aria-selected={skillGroup === 'technical'}
            onClick={() => setSkillGroup('technical')}
            className={`px-4 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer ${
              skillGroup === 'technical'
                ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Technical Skills
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={skillGroup === 'core'}
            onClick={() => setSkillGroup('core')}
            className={`px-4 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer ${
              skillGroup === 'core'
                ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Core Skills
          </button>
        </div>
      </div>

      {skillGroup === 'technical' ? <TechnicalSkills /> : <CoreSkills />}
    </div>
  );
}
