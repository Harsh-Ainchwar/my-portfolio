import { Award, ExternalLink } from 'lucide-react';
import { certificationsList } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="border-t border-zinc-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          title="Certifications"
          subtitle="Specialized courses and certifications"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {certificationsList.map((cert) => (
            <article
              key={cert.title}
              className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-sky-400">
                  <Award className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-xs font-medium uppercase tracking-wider text-sky-400">
                      Certification
                    </span>
                    {cert.date && (
                      <span className="text-xs text-zinc-500">
                        • {cert.date}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-zinc-100">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-300">{cert.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {cert.details}
                  </p>
                </div>
              </div>

              {cert.certificateUrl && (
                <div className="mt-5 border-t border-zinc-800/80 pt-4">
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-sky-400"
                  >
                    <ExternalLink className="h-4 w-4" />
                    View Certificate
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
