import { Briefcase } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-zinc-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          title="Experience"
          subtitle="Practical industry and internship experience"
        />

        <div className="space-y-6">
          {experiences.map((exp) => (
            <article
              key={`${exp.company}-${exp.position}`}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-sky-400">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-100">
                      {exp.position}
                    </h3>
                    <p className="text-sm font-medium text-zinc-300">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <span className="text-sm text-zinc-400">{exp.duration}</span>
              </div>

              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
                {exp.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
