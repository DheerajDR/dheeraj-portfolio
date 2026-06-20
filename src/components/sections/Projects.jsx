import { SectionHeading } from '../ui/SectionHeading.jsx';
import { ProjectCard } from '../ui/ProjectCard.jsx';
import { projects } from '../../data/projects.js';

export function Projects() {
  return (
    <section id="projects" className="section-pad bg-slate-100/70 dark:bg-slate-950/40">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="// 04_projects"
          title="Selected backend and cloud systems."
          intro="Each project focuses on scalable APIs, event-driven automation, or operational reliability."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
