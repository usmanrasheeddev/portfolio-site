import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Layout,
  Rocket,
  Server,
  CheckCircle2,
  Sparkles,
  Star,
  GraduationCap,
  Briefcase,
  Layers,
  Download,
  Mail,
} from 'lucide-react';

import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import ProjectCard from '@/components/ProjectCard';

import { projectsData } from '@/data/projects';
import { skillsData } from '@/data/skills';
import { servicesData } from '@/data/services';
import { experienceData } from '@/data/experience';
import { testimonialsData } from '@/data/testimonials';

const serviceIcons = {
  Code2: Code2,
  Layout: Layout,
  Rocket: Rocket,
  Server: Server,
};

export default function HomePage() {
  const featuredProjects = projectsData.filter((p) => p.featured);

  return (
    <div className="flex flex-col gap-20 sm:gap-28 pb-20">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION                                                          */}
      {/* ========================================================================= */}
      <section className="relative pt-12 sm:pt-20 md:pt-28 pb-6 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/60 border border-blue-800/40 text-blue-300 text-xs sm:text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Available for Freelance & Contract Projects</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
            Crafting Scalable Web Apps with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-indigo-400">
              Clean Architecture
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl">
            Hi, I'm <strong className="text-white font-semibold">Usman Rasheed</strong> — a Full-Stack Developer and BSCS student at GIFT University. I build fast, responsive, and production-ready applications designed for real-world impact.
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 w-full sm:w-auto">
            <Button href="#featured-projects" variant="primary" size="lg">
              View Featured Work <ArrowRight className="w-4 h-4" />
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Get in Touch
            </Button>
            <Button href="/resume.pdf" variant="outline" size="lg">
              <Download className="w-4 h-4" /> Resume
            </Button>
          </div>

          {/* Metric / Trust Indicators */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 border-t border-slate-850 w-full mt-8">
            <div className="text-center p-3 rounded-xl bg-slate-900/40 border border-slate-800/50">
              <div className="text-xl sm:text-2xl font-bold text-white">Next.js 15</div>
              <div className="text-xs text-slate-400 mt-0.5">App Router Expert</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-slate-900/40 border border-slate-800/50">
              <div className="text-xl sm:text-2xl font-bold text-white">100%</div>
              <div className="text-xs text-slate-400 mt-0.5">Responsive & Fast</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-slate-900/40 border border-slate-800/50">
              <div className="text-xl sm:text-2xl font-bold text-white">GIFT Uni</div>
              <div className="text-xs text-slate-400 mt-0.5">BSCS Student</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-slate-900/40 border border-slate-800/50">
              <div className="text-xl sm:text-2xl font-bold text-white">Clean Code</div>
              <div className="text-xs text-slate-400 mt-0.5">Maintainable Design</div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. ABOUT PREVIEW SECTION                                                 */}
      {/* ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/40 px-3 py-1 rounded-full">
                About Usman Rasheed
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                A passionate developer focused on speed, precision, and clean code.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Currently pursuing my Bachelor’s in Computer Science at <strong>GIFT University</strong>, I bridge the gap between rigorous computer science fundamentals and modern, user-centric web engineering.
              </p>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Whether creating client-facing MVPs or building full-scale SaaS platforms, I prioritize scalable architectures, minimal dependencies, and pixel-perfect responsiveness.
              </p>
              <div className="pt-2">
                <Button href="/about" variant="outline" size="md">
                  Read Full Bio & Background <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Right Pillars / Stats */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-3">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="flex items-center gap-3 mb-1">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-white text-sm">Computer Science Roots</h3>
                </div>
                <p className="text-xs text-slate-400 leading-normal pl-11">
                  Solid foundation in algorithms, databases, and clean software architecture.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="flex items-center gap-3 mb-1">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                    <Layout className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-white text-sm">Modern Frontend & UI/UX</h3>
                </div>
                <p className="text-xs text-slate-400 leading-normal pl-11">
                  Clean Tailwind CSS layouts with smooth accessibility and mobile responsiveness.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="flex items-center gap-3 mb-1">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Server className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-white text-sm">Pragmatic Full-Stack</h3>
                </div>
                <p className="text-xs text-slate-400 leading-normal pl-11">
                  REST APIs, database integration, and high-converting client deliverables.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. FEATURED PROJECTS SECTION                                             */}
      {/* ========================================================================= */}
      <section id="featured-projects" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full scroll-mt-24">
        <SectionHeading
          badge="Featured Projects"
          title="Engineered for Performance & Real Utility"
          subtitle="A selection of recent projects built with Next.js 15, React, and modern full-stack workflows."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="text-center">
          <Button href="/projects" variant="secondary" size="md">
            Explore All Projects & Case Studies <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SKILLS SECTION                                                        */}
      {/* ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <SectionHeading
          badge="Technical Skills"
          title="Tools & Technologies I Work With"
          subtitle="Carefully chosen modern stack focused on speed, reliability, and maintainability."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Frontend */}
          <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4 pb-2 border-b border-slate-800 flex items-center justify-between">
              <span>Frontend</span>
              <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">Core</span>
            </h3>
            <ul className="space-y-3">
              {skillsData.frontend.map((skill) => (
                <li key={skill.name} className="flex items-center justify-between text-xs">
                  <span className="text-slate-200">{skill.name}</span>
                  <span className="text-slate-500 text-[11px]">{skill.level}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Backend */}
          <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4 pb-2 border-b border-slate-800 flex items-center justify-between">
              <span>Backend & APIs</span>
              <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">Server</span>
            </h3>
            <ul className="space-y-3">
              {skillsData.backend.map((skill) => (
                <li key={skill.name} className="flex items-center justify-between text-xs">
                  <span className="text-slate-200">{skill.name}</span>
                  <span className="text-slate-500 text-[11px]">{skill.level}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Workflow */}
          <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4 pb-2 border-b border-slate-800 flex items-center justify-between">
              <span>Dev Tools & DevOps</span>
              <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">Workflow</span>
            </h3>
            <ul className="space-y-3">
              {skillsData.tools.map((skill) => (
                <li key={skill.name} className="flex items-center justify-between text-xs">
                  <span className="text-slate-200">{skill.name}</span>
                  <span className="text-slate-500 text-[11px]">{skill.level}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Principles */}
          <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4 pb-2 border-b border-slate-800 flex items-center justify-between">
              <span>Practices & Principles</span>
              <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">Quality</span>
            </h3>
            <ul className="space-y-3">
              {skillsData.coreConcepts.map((skill) => (
                <li key={skill.name} className="flex items-center justify-between text-xs">
                  <span className="text-slate-200">{skill.name}</span>
                  <span className="text-slate-500 text-[11px]">{skill.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. SERVICES SECTION                                                      */}
      {/* ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <SectionHeading
          badge="Freelance Services"
          title="How I Can Help Your Business"
          subtitle="End-to-end web development services tailored to founders, agencies, and growing companies."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesData.map((service) => {
            const IconComponent = serviceIcons[service.icon] || Code2;
            return (
              <div
                key={service.id}
                className="bg-[#11141c] border border-[#1e2536] hover:border-slate-700 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-5">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Key Deliverables:
                    </p>
                    <ul className="space-y-1.5">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Request this service <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. EXPERIENCE & EDUCATION SECTION                                        */}
      {/* ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <SectionHeading
          badge="Experience & Education"
          title="My Journey & Milestones"
          subtitle="A timeline of academic foundation and real-world development experience."
        />

        <div className="max-w-3xl mx-auto space-y-6">
          {experienceData.map((item, index) => (
            <div
              key={index}
              className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 sm:p-7 relative"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                <div className="flex items-center gap-2">
                  {item.type === 'education' ? (
                    <GraduationCap className="w-4 h-4 text-blue-400" />
                  ) : (
                    <Briefcase className="w-4 h-4 text-emerald-400" />
                  )}
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                </div>
                <span className="text-xs text-blue-400 font-medium px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 w-fit">
                  {item.period}
                </span>
              </div>

              <p className="text-xs font-semibold text-slate-400 mb-3">{item.organization}</p>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">{item.description}</p>

              <div className="space-y-1.5">
                {item.highlights.map((highlight, hIndex) => (
                  <div key={hIndex} className="flex items-start gap-2 text-xs text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. TESTIMONIALS & TRUST SECTION                                          */}
      {/* ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <SectionHeading
          badge="Testimonials & Trust"
          title="What Collaborators & Clients Say"
          subtitle="Feedback on project execution, reliability, and code quality."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                {/* 5-star rating */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  "{item.content}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                <div className="font-semibold text-white text-sm">{item.name}</div>
                <div className="text-xs text-slate-400">{item.role}</div>
                <div className="text-xs text-blue-400 font-medium">{item.company}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. CALL TO ACTION (CTA) BANNER                                           */}
      {/* ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#141b2d] to-[#0d121f] border border-blue-500/30 p-8 sm:p-12 md:p-16 text-center">
          {/* Subtle decoration */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-blue-300 bg-blue-500/15 border border-blue-400/30 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Let's Collaborate
            </span>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Ready to bring your web project to life?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed">
              Whether you need a brand-new Next.js application, an MVP developed quickly, or a frontend revamp, I am available to help.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button href="/contact" variant="primary" size="lg">
                Start a Conversation <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                href="mailto:usmanrasheed.dev@example.com"
                variant="outline"
                size="lg"
              >
                <Mail className="w-4 h-4" /> Send Email
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
