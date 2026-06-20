import { MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { achievements } from '../../data/achievements.js';
import { profile } from '../../data/profile.js';

export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="// 01_about"
          title="Backend systems with product-minded discipline."
          intro="I work across Java, Spring Boot, Hibernate, REST APIs, microservices, and AWS to build services that are observable, secure, and straightforward to evolve."
        />
        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            className="text-base leading-8 text-slate-600 dark:text-slate-300"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <p>
              I am a Java Backend Developer with 2.6+ years of experience delivering enterprise cloud
              applications, currently working with TCS for GE Aerospace. My day-to-day work sits around
              Spring Boot APIs, event-driven workflows, AWS services, PostgreSQL, Redis caching, and CI/CD
              pipelines.
            </p>
            <p className="mt-5">
              I enjoy the practical side of backend engineering: clear contracts, reliable async flows,
              secure authentication, and tests that make changes less nerve-wracking. I also collaborate
              closely in Agile teams, review work with care, and mentor junior developers when the team needs
              another steady pair of eyes.
            </p>
            <p className="mt-5 flex items-center gap-2 font-mono text-sm text-accent-teal">
              <MapPin size={17} /> {profile.location}
            </p>
          </motion.div>
          <motion.div
            className="rounded-lg border border-slate-300 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/70"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.08 }}
          >
            <p className="mb-4 font-mono text-sm text-accent-amber">highlights.log</p>
            <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {achievements.map((achievement) => (
                <li key={achievement} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-teal" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
