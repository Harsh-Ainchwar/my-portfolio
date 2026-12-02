import { aboutParagraphs, personalInfo } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-zinc-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          title="About Me"
          subtitle="Background, technical interests, and learning mindset"
        />

        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base md:col-span-2">
            {aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <aside className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Quick Overview
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-zinc-500">Name</dt>
                <dd className="font-medium text-zinc-200">
                  {personalInfo.name}
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500">Role</dt>
                <dd className="font-medium text-zinc-200">
                  {personalInfo.role}
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500">Education</dt>
                <dd className="font-medium text-zinc-200">
                  Computer Engineering, VPKBIET Baramati
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500">Certification</dt>
                <dd className="font-medium text-zinc-200">
                  Apna College Sigma 7.0 – Full Stack Web Development
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
