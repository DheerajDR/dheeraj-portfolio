import { motion } from 'framer-motion';

export function SectionHeading({ eyebrow, title, intro }) {
  return (
    <motion.div
      className="mb-8 max-w-3xl"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45 }}
    >
      <p className="mb-3 font-mono text-sm text-accent-teal">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{intro}</p> : null}
    </motion.div>
  );
}
