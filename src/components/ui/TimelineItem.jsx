import { Building2, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export function TimelineItem({ item }) {
  return (
    <motion.article
      className="relative border-l border-slate-300 pl-6 dark:border-slate-700"
      initial={{ opacity: 0, x: -18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45 }}
    >
      <span className="absolute -left-2 top-1 h-4 w-4 rounded-full border-4 border-white bg-accent-teal dark:border-ink-950" />
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{item.role}</h3>
        <span className="rounded-full border border-accent-amber/50 px-3 py-1 font-mono text-xs text-amber-600 dark:text-accent-amber">
          {item.period}
        </span>
      </div>
      <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <Building2 size={16} /> {item.company} · Client: {item.client}
      </p>
      <p className="mt-1 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <MapPin size={16} /> {item.location}
      </p>
      <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
        {item.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-teal" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
