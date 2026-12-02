import { Award, GraduationCap } from 'lucide-react';
import { educationList } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-zinc-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          title="Education"
          subtitle="Academic background and certifications"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {educationList.map((item) => {
            const Icon = item.type === 'Certification' ? Award : GraduationCap;
            return (
              <article
                key={item.degree}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-sky-400">
                      {item.type}
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-zinc-100">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-300">
                      {item.institution}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {item.details}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
