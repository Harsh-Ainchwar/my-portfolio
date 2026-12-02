import { ExternalLink } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import { projects } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-zinc-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          title="Projects"
          subtitle="Selected full-stack and software development projects"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
            >
              <div>
                <h3 className="text-lg font-semibold text-zinc-100">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <ul
                  aria-label={`Technologies used in ${project.title}`}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs font-medium text-sky-400/90"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center gap-4 border-t border-zinc-800/80 pt-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-sky-400"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-sky-400"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
