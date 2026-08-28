import Link from 'next/link';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  const {
    title,
    slug,
    tagline,
    category,
    technologies = [],
    demoUrl,
    githubUrl,
    featured,
  } = project;

  return (
    <article className="group relative bg-[#11141c] border border-[#1e2536] hover:border-blue-500/40 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5">
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-800/90 text-blue-400 border border-slate-700/60">
            {category}
          </span>
          {featured && (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30">
              Featured
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors mb-2 leading-snug">
          <Link href={`/projects/${slug}`} className="focus:outline-none focus:underline">
            {title}
          </Link>
        </h3>

        {/* Tagline / Overview */}
        <p className="text-slate-400 text-sm leading-relaxed mb-5">
          {tagline}
        </p>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="text-xs text-slate-300 bg-slate-900/90 border border-slate-800 px-2.5 py-0.5 rounded-md"
            >
              {tech}
            </span>
          ))}
          {technologies.length > 5 && (
            <span className="text-xs text-slate-500 bg-slate-900/50 border border-slate-800/60 px-2 py-0.5 rounded-md">
              +{technologies.length - 5} more
            </span>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
        <Link
          href={`/projects/${slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
        >
          View Case Study <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>

        <div className="flex items-center gap-2">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-colors"
              aria-label={`View ${title} source code on GitHub`}
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-colors"
              aria-label={`View live demo for ${title}`}
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
