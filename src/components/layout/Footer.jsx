import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../../data/profile.js';

export function Footer() {
  return (
    <footer className="border-t border-slate-300 py-8 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-slate-600 md:flex-row md:items-center md:justify-between md:px-6 dark:text-slate-400">
        <p className="font-mono">Built with React, Vite, Tailwind, and a backend engineer's bias for clarity.</p>
        <div className="flex gap-3">
          <a href={profile.github} aria-label="GitHub" className="hover:text-accent-teal">
            <Github size={18} />
          </a>
          <a href={profile.linkedin} aria-label="LinkedIn" className="hover:text-accent-teal">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-accent-teal">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
