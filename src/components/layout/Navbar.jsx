import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle.jsx';

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
];

export function Navbar() {
  const [active, setActive] = useState('hero');
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sections = ['hero', ...links.map(([id]) => id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.4, 0.7] },
    );

    sections.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-300/60 bg-white/85 backdrop-blur-xl dark:border-slate-800/80 dark:bg-ink-950/80">
      <div className="h-0.5 bg-slate-200 dark:bg-slate-800">
        <div className="h-full bg-accent-teal" style={{ width: `${progress}%` }} />
      </div>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="font-mono text-sm font-semibold text-slate-950 dark:text-white"
          aria-label="Go to hero section"
        >
          <span className="text-accent-teal">&gt;</span> dheeraj.dev
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {links.map(([id, label]) => (
            <button
              type="button"
              key={id}
              onClick={() => scrollTo(id)}
              className={`rounded-md px-3 py-2 font-mono text-xs transition ${
                active === id
                  ? 'bg-slate-100 text-slate-950 dark:bg-slate-900 dark:text-accent-teal'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 md:hidden dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-ink-950">
          {links.map(([id, label]) => (
            <button
              type="button"
              key={id}
              onClick={() => scrollTo(id)}
              className="block w-full rounded-md px-3 py-3 text-left font-mono text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
            >
              {label}
            </button>
          ))}
        </div>
      ) : null}
    </header>
  );
}
