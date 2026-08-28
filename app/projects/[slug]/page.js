import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Trophy,
  Layers,
  Sparkles,
} from 'lucide-react';
import Button from '@/components/Button';
import { getAllProjects, getProjectBySlug, projectsData } from '@/data/projects';

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found | Usman Rasheed',
    };
  }

  return {
    title: `${project.title} | Case Study by Usman Rasheed`,
    description: project.tagline || project.overview,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  return (
    <div className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-12 sm:space-y-16">
      {/* 1. Breadcrumb */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to all projects
        </Link>
        <span className="text-xs text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
          {project.category}
        </span>
      </div>

      {/* 2. Hero Header */}
      <header className="space-y-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          {project.title}
        </h1>

        <p className="text-slate-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl">
          {project.tagline}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium text-slate-300 bg-slate-900 border border-slate-800 px-3 py-1 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.demoUrl && (
            <Button href={project.demoUrl} variant="primary" size="md">
              <ExternalLink className="w-4 h-4" /> Live Demo
            </Button>
          )}
          {project.githubUrl && (
            <Button href={project.githubUrl} variant="secondary" size="md">
              <Github className="w-4 h-4" /> View Source Code
            </Button>
          )}
        </div>
      </header>

      {/* 3. Overview */}
      <section className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-400" /> Project Overview
        </h2>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          {project.overview}
        </p>
      </section>

      {/* 4. Problem & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <section className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2 text-rose-400">
            <AlertCircle className="w-5 h-5" />
            <h2 className="text-lg font-bold text-white">The Challenge & Problem</h2>
          </div>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {project.problem}
          </p>
        </section>

        <section className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400">
            <Lightbulb className="w-5 h-5" />
            <h2 className="text-lg font-bold text-white">The Architecture & Solution</h2>
          </div>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {project.solution}
          </p>
        </section>
      </div>

      {/* 5. Features */}
      <section className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 sm:p-8 space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-400" /> Key Features & Capabilities
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {project.features.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80"
            >
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-xs sm:text-sm text-slate-300 leading-normal">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Challenges */}
      {project.challenges && project.challenges.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white">Technical Challenges Overcome</h2>
          <div className="space-y-4">
            {project.challenges.map((challengeItem, idx) => (
              <div
                key={idx}
                className="bg-[#11141c] border border-[#1e2536] rounded-xl p-5 sm:p-6 space-y-2"
              >
                <h3 className="text-base font-semibold text-blue-300">
                  {challengeItem.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {challengeItem.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. Results */}
      {project.results && project.results.length > 0 && (
        <section className="bg-gradient-to-r from-blue-950/40 via-slate-900 to-indigo-950/40 border border-blue-500/30 rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" /> Results & Impact
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.results.map((result, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-950/80 border border-blue-500/20 flex items-start gap-2.5"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
                  {result}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. Prev / Next Navigation */}
      <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <div className="text-left">
              <div className="text-[10px] text-slate-500 uppercase">Previous Case Study</div>
              <div className="font-semibold text-slate-300 group-hover:text-blue-400">
                {prevProject.title}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors group text-right"
          >
            <div className="text-right">
              <div className="text-[10px] text-slate-500 uppercase">Next Case Study</div>
              <div className="font-semibold text-slate-300 group-hover:text-blue-400">
                {nextProject.title}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : (
          <div />
        )}
      </div>

      {/* 9. Bottom CTA */}
      <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 sm:p-8 text-center space-y-4">
        <h3 className="text-lg font-bold text-white">
          Interested in building something similar?
        </h3>
        <p className="text-sm text-slate-400 max-w-lg mx-auto">
          Let's discuss how we can engineer a modern, high-converting web solution for your product or brand.
        </p>
        <Button href="/contact" variant="primary" size="md">
          Discuss Your Project <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

