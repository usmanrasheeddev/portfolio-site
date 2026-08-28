import Link from 'next/link';
import {
  GraduationCap,
  Briefcase,
  Download,
  ArrowRight,
  Code2,
  CheckCircle2,
  Sparkles,
  Layers,
  Cpu,
  ShieldCheck,
  Compass,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';
import { experienceData } from '@/data/experience';
import { skillsData } from '@/data/skills';

export const metadata = {
  title: 'About Usman Rasheed | Full-Stack Developer & CS Student',
  description:
    'Learn more about Usman Rasheed, a BSCS student at GIFT University, full-stack web developer, his technical skills, and software development philosophy.',
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-16 sm:space-y-20">
      {/* ========================================================================= */}
      {/* 1. HEADER & INTRO                                                         */}
      {/* ========================================================================= */}
      <SectionHeading
        badge="About Me"
        title="Engineering Modern Web Solutions with Purpose"
        subtitle="Full-Stack Developer and BSCS student at GIFT University focused on building fast, accessible, and production-ready applications."
      />

      {/* ========================================================================= */}
      {/* 2. BIO & BACKGROUND                                                      */}
      {/* ========================================================================= */}
      <section className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Usman Rasheed
            </h2>
            <p className="text-blue-400 text-sm font-medium mt-1">
              Full-Stack Developer • GIFT University BSCS Candidate
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/resume" variant="primary" size="sm">
              <Download className="w-4 h-4" /> View Resume
            </Button>
            <Button href="/contact" variant="outline" size="sm">
              Get in Touch
            </Button>
          </div>
        </div>

        <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
          <p>
            Hello! I am a passionate developer currently pursuing my Bachelor’s in Computer Science at <strong>GIFT University</strong>. My journey revolves around crafting software that balances elegant visual design with robust, scalable engineering.
          </p>
          <p>
            I specialize in the modern JavaScript ecosystem, primarily focusing on <strong>Next.js (App Router)</strong>, <strong>React</strong>, <strong>Node.js</strong>, and <strong>Tailwind CSS</strong>. I believe that exceptional software is born from clear requirements, thoughtful component architecture, and an uncompromising focus on user experience.
          </p>
          <p className="text-slate-400">
            When working with freelance clients or collaborating on engineering teams, my goal is straightforward: deliver clean, well-tested code on time, without unnecessary bloat or complexity.
          </p>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. CORE VALUES & PHILOSOPHY                                              */}
      {/* ========================================================================= */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/40 px-3 py-1 rounded-full">
            Engineering Values
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
            How I Approach Software Development
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#11141c] border border-[#1e2536] space-y-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 w-fit">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Clean Architecture</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              I avoid over-engineering. Code should be clean, modular, self-documenting, and easy for any developer to maintain and scale.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#11141c] border border-[#1e2536] space-y-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Performance & Speed</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Every millisecond matters. I optimize bundle sizes, leverage static pre-rendering, and prioritize Core Web Vitals for instant page loads.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#11141c] border border-[#1e2536] space-y-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 w-fit">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Accessibility & Standards</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Semantic HTML, keyboard navigation, and responsive touch targets ensure web apps work seamlessly across all screen sizes and assistive tools.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#11141c] border border-[#1e2536] space-y-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 w-fit">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Transparent Collaboration</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Clear communication, continuous milestones, and proactive updates ensure project requirements and delivery timelines are always met.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SKILLS MATRIX SECTION                                                 */}
      {/* ========================================================================= */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/40 px-3 py-1 rounded-full">
            Technical Stack
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
            Skills & Competencies
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6">
            <h3 className="text-sm font-bold text-white mb-4 pb-2 border-b border-slate-800 flex items-center justify-between">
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

          <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6">
            <h3 className="text-sm font-bold text-white mb-4 pb-2 border-b border-slate-800 flex items-center justify-between">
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

          <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6">
            <h3 className="text-sm font-bold text-white mb-4 pb-2 border-b border-slate-800 flex items-center justify-between">
              <span>Tools & DevOps</span>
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

          <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6">
            <h3 className="text-sm font-bold text-white mb-4 pb-2 border-b border-slate-800 flex items-center justify-between">
              <span>Principles</span>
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
      {/* 5. EXPERIENCE & EDUCATION TIMELINE                                       */}
      {/* ========================================================================= */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/40 px-3 py-1 rounded-full">
            Timeline
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
            Education & Professional Background
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {experienceData.map((item, index) => (
            <div
              key={index}
              className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 sm:p-7 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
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

              <p className="text-xs font-semibold text-slate-400">{item.organization}</p>
              <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>

              <div className="space-y-1.5 pt-1">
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
      {/* 6. BOTTOM ACTION CTA                                                     */}
      {/* ========================================================================= */}
      <div className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-8 sm:p-10 text-center max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
          <Sparkles className="w-3.5 h-3.5" /> Next Steps
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
          Interested in working together on a project?
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6 max-w-xl mx-auto">
          Explore my freelance service offerings or reach out directly to discuss your product requirements.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href="/services" variant="primary" size="md">
            View Services & Packages <ArrowRight className="w-4 h-4" />
          </Button>
          <Button href="/contact" variant="outline" size="md">
            Contact Me
          </Button>
        </div>
      </div>
    </div>
  );
}

