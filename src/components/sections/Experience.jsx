import { SectionHeading } from '../ui/SectionHeading.jsx';
import { TimelineItem } from '../ui/TimelineItem.jsx';
import { experiences } from '../../data/experience.js';

export function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="// 03_experience"
          title="Enterprise backend delivery in production environments."
        />
        <div className="space-y-8">
          {experiences.map((item) => (
            <TimelineItem key={`${item.company}-${item.period}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
