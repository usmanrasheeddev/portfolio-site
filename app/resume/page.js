import Link from 'next/link';
import {
  Download,
  Mail,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Code2,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import Button from '@/components/Button';
import { skillsData } from '@/data/skills';
import { experienceData } from '@/data/experience';
import { projectsData } from '@/data/projects';

export const metadata = {
  title: 'Resume & Qualifications | Usman Rasheed',
  description:
    'Professional resume of Usman Rasheed — BSCS candidate at GIFT University, Full-Stack Web Developer specialized in Next.js, React, Node.js, and Tailwind CSS.',
};

export default function ResumePage() {
  return (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-10">
      {/* Top Navigation & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to About Page
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <Button href="/resume.pdf" variant="primary" size="sm">
            <Download className="w-4 h-4" /> Download PDF
          </Button>
          <Button href="/contact" variant="outline" size="sm">
            Contact Me
          </Button>
        </div>
      </div>

      {/* Main Resume Container */}
      <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 sm:p-10 space-y-10 shadow-2xl">
        {/* Resume Header */}
        <div className="space-y-4 pb-8 border-b border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                Usman Rasheed
              </h1>
              <p className="text-blue-400 font-medium text-base mt-1">
                Full-Stack Developer & Software Engineer
              </p>
            </div>
            <div className="text-xs text-slate-400 sm:text-right space-y-1">
              <p>GIFT University • BSCS</p>
              <p>Email: usmanrasheed.dev@example.com</p>
              <p>Portfolio: usmanrasheed.dev</p>
            </div>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
            Passionate BSCS student at GIFT University with strong expertise in building scalable, production-ready web applications using Next.js 15, React, Node.js, and Tailwind CSS. Dedicated to clean architecture, responsive user experiences, and maintainable software engineering.
          </p>
        </div>

        {/* Education Section */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800/80 pb-2">
            <GraduationCap className="w-5 h-5 text-blue-400" /> Education
          </h2>

          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <h3 className="font-semibold text-white text-base">
                Bachelor of Science in Computer Science (BSCS)
              </h3>
              <span className="text-xs text-blue-400 font-medium">2022 - Present (Exp. 2026)</span>
            </div>
            <p className="text-xs font-semibold text-slate-400">GIFT University</p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Relevant Coursework: Data Structures & Algorithms, Database Systems, Web Engineering, Software Architecture, Object-Oriented Programming, Operating Systems.
            </p>
          </div>
        </section>

        {/* Technical Skills Section */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800/80 pb-2">
            <Code2 className="w-5 h-5 text-blue-400" /> Technical Skills
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="font-semibold text-slate-200">Frontend: </span>
              <span className="text-slate-400">
                {skillsData.frontend.map((s) => s.name).join(', ')}
              </span>
            </div>
            <div>
              <span className="font-semibold text-slate-200">Backend & APIs: </span>
              <span className="text-slate-400">
                {skillsData.backend.map((s) => s.name).join(', ')}
              </span>
            </div>
            <div>
              <span className="font-semibold text-slate-200">Developer Tools: </span>
              <span className="text-slate-400">
                {skillsData.tools.map((s) => s.name).join(', ')}
              </span>
            </div>
            <div>
              <span className="font-semibold text-slate-200">Core Practices: </span>
              <span className="text-slate-400">
                {skillsData.coreConcepts.map((s) => s.name).join(', ')}
              </span>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800/80 pb-2">
            <Briefcase className="w-5 h-5 text-blue-400" /> Professional Experience
          </h2>

          {experienceData.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <h3 className="font-semibold text-white text-sm">{item.title}</h3>
                <span className="text-xs text-blue-400 font-medium">{item.period}</span>
              </div>
              <p className="text-xs text-slate-400 font-medium">{item.organization}</p>
              <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
              <ul className="space-y-1 pt-1">
                {item.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                    <span className="w-1 h-1 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Featured Projects Highlights */}
        <section className="space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800/80 pb-2">
            <Code2 className="w-5 h-5 text-blue-400" /> Key Project Highlights
          </h2>

          {projectsData.map((project) => (
            <div key={project.id} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <h3 className="font-semibold text-white text-sm">
                  {project.title}
                </h3>
                <span className="text-xs text-slate-400">{project.category}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{project.tagline}</p>
              <p className="text-xs text-slate-400">
                <span className="font-medium text-slate-300">Stack:</span>{' '}
                {project.technologies.join(', ')}
              </p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

