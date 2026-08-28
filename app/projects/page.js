import SectionHeading from '@/components/SectionHeading';
import ProjectCard from '@/components/ProjectCard';
import Button from '@/components/Button';
import { getAllProjects } from '@/data/projects';
import { ArrowRight, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Projects & Case Studies | Usman Rasheed',
  description:
    'Explore production-ready web applications, case studies, and full-stack projects built by Usman Rasheed using Next.js 15, React, and Tailwind CSS.',
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-16">
      {/* Top Header */}
      <SectionHeading
        badge="Portfolio Catalog"
        title="Featured Work & Case Studies"
        subtitle="A collection of production-ready web applications, interactive interfaces, and architectural case studies."
      />

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Bottom CTA Banner */}
      <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-8 sm:p-10 text-center max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
          <Sparkles className="w-3.5 h-3.5" /> Need a Custom Solution?
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
          Have an idea for a project or need developer support?
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6 max-w-xl mx-auto">
          I am available for freelance contracts, MVP prototyping, and frontend development. Let's discuss your project scope and timeline.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href="/contact" variant="primary" size="md">
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Button>
          <Button href="/services" variant="outline" size="md">
            View Services
          </Button>
        </div>
      </div>
    </div>
  );
}

