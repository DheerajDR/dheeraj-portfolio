import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { SkillBadge } from '../ui/SkillBadge.jsx';
import { skillGroups } from '../../data/skills.js';

export function Skills() {
  return (
    <section id="skills" className="section-pad bg-slate-100/70 dark:bg-slate-950/40">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="// 02_skills"
          title="Grouped by the way backend work actually gets shipped."
          intro="A practical stack across API design, persistence, cloud events, CI/CD, testing, and security."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <motion.article
              key={group.category}
              className="rounded-lg border border-slate-300 bg-white p-5 dark:border-slate-800 dark:bg-ink-950/80"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.04 }}
            >
              <h3 className="mb-4 font-mono text-sm font-semibold text-slate-950 dark:text-white">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <SkillBadge key={item}>{item}</SkillBadge>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
