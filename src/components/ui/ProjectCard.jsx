import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SkillBadge } from './SkillBadge.jsx';

export function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="group rounded-lg border border-slate-300 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-accent-teal hover:shadow-glow dark:border-slate-800 dark:bg-slate-950/70"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="font-mono text-xs text-accent-teal">project_{String(index + 1).padStart(2, '0')}</p>
        <ArrowUpRight className="text-slate-400 transition group-hover:text-accent-teal" size={20} />
      </div>
      <h3 className="mt-4 text-xl font-semibold leading-snug text-slate-950 dark:text-white">{project.title}</h3>
      <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
        {project.description.map((line) => (
          <li key={line} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-amber" />
            <span>{line}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <SkillBadge key={tech}>{tech}</SkillBadge>
        ))}
      </div>
    </motion.article>
  );
}
