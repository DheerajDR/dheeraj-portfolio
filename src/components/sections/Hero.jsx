import { useEffect, useState } from 'react';
import { Download, Github, Linkedin, Mail, ServerCog } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button.jsx';
import { profile } from '../../data/profile.js';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % profile.roles.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden pt-32 md:pt-40">
      <div className="absolute inset-0 -z-10 code-grid opacity-80" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 md:grid-cols-[1.08fr_0.92fr] md:px-6 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="mb-4 font-mono text-sm text-accent-teal">// java_backend_profile</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-slate-950 dark:text-white md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 max-w-2xl text-xl font-medium text-slate-700 dark:text-slate-200">
            {profile.title}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
            {profile.tagline}{' '}
            <span className="font-mono text-accent-amber">
              {profile.roles[roleIndex]}
              <span className="typing-cursor">_</span>
            </span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#projects">View Projects</Button>
            <Button href="/resume.pdf" download variant="secondary">
              <Download size={17} /> Download Resume
            </Button>
          </div>

          <div className="mt-8 flex gap-3">
            <a className="icon-link" href={profile.github} aria-label="GitHub">
              <Github size={19} />
            </a>
            <a className="icon-link" href={profile.linkedin} aria-label="LinkedIn">
              <Linkedin size={19} />
            </a>
            <a className="icon-link" href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={19} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="terminal-panel"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <span className="font-mono text-xs text-slate-500">service.yaml</span>
          </div>
          <div className="space-y-4 p-5 font-mono text-sm">
            <div className="flex items-center gap-3 text-accent-teal">
              <ServerCog size={18} />
              <span>backend.runtime</span>
            </div>
            <pre className="overflow-hidden whitespace-pre-wrap text-slate-300">
{`developer:
  name: "Dheeraj D R"
  focus:
    - Spring Boot APIs
    - Event-driven microservices
    - AWS serverless pipelines
  reliability:
    tests: "JUnit + Mockito > 90%"
    delivery: "CI/CD via CodePipeline"
  location: "Bangalore, India"`}
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
