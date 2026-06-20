import { GraduationCap } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { education } from '../../data/education.js';

export function Education() {
  return (
    <section id="education" className="section-pad bg-slate-100/70 dark:bg-slate-950/40">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading eyebrow="// 06_education" title="Education." />
        {education.map((item) => (
          <article
            key={item.degree}
            className="flex flex-col gap-4 rounded-lg border border-slate-300 bg-white p-5 md:flex-row md:items-center dark:border-slate-800 dark:bg-ink-950/80"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-slate-100 text-accent-teal dark:bg-slate-900">
              <GraduationCap size={24} />
            </span>
            <div>
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{item.degree}</h3>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{item.field}</p>
              <p className="mt-2 font-mono text-sm text-accent-amber">{item.grade}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
