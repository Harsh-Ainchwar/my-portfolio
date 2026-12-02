import { ArrowRight, Download } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-sky-400">
          Computer Engineering Student
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 sm:text-5xl sm:leading-tight">
          {personalInfo.headline}
        </h1>

        <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
          {personalInfo.intro}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-sky-400"
          >
            View Projects
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href={personalInfo.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-800"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </div>

        <div className="mt-8 flex items-center gap-5 border-t border-zinc-800/80 pt-6">
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
