import { Award, BadgeCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { certifications } from '../../data/certifications.js';

export function Certifications() {
  return (
    <section id="certifications" className="section-pad">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading eyebrow="// 05_certifications" title="Certifications and signals." />
        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((certification, index) => (
            <motion.article
              key={certification}
              className="flex items-center gap-4 rounded-lg border border-slate-300 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/70"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.06 }}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-slate-100 text-accent-teal dark:bg-slate-900">
                {index === 0 ? <Award size={22} /> : <BadgeCheck size={22} />}
              </span>
              <h3 className="font-semibold text-slate-950 dark:text-white">{certification}</h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
