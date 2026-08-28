import Link from 'next/link';
import {
  Code2,
  Layout,
  Rocket,
  Server,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Clock,
  Shield,
  Layers,
  MessageSquare,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';
import { servicesData } from '@/data/services';

export const metadata = {
  title: 'Freelance Services | Usman Rasheed',
  description:
    'Full-stack web development, MVP prototyping, frontend modernization, and API integrations tailored for startups and businesses.',
};

const serviceIcons = {
  Code2: Code2,
  Layout: Layout,
  Rocket: Rocket,
  Server: Server,
};

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Requirements',
    description:
      'We discuss your product vision, target audience, technical requirements, and core features to build a clear roadmap.',
  },
  {
    step: '02',
    title: 'Architecture & Design',
    description:
      'I structure the database schema, API contracts, component tree, and Tailwind CSS design tokens before writing code.',
  },
  {
    step: '03',
    title: 'Development & Testing',
    description:
      'Building the application with Next.js 15, ensuring pixel-perfect UI, mobile responsiveness, fast load speeds, and zero bugs.',
  },
  {
    step: '04',
    title: 'Deployment & Handover',
    description:
      'Deploying the production app to Vercel, connecting custom domains, optimizing SEO, and handing over clean documentation.',
  },
];

const faqs = [
  {
    q: 'What tech stack do you use?',
    a: 'I specialize in Next.js 15 (App Router), React, JavaScript (ES6+), Tailwind CSS, Node.js, and PostgreSQL. This ensures modern, scalable, and ultra-fast applications.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Timelines vary based on scope. An MVP or single-page application typically takes 1–2 weeks, while a full-scale web application usually takes 3–5 weeks.',
  },
  {
    q: 'Do you offer post-launch support?',
    a: 'Yes, every project includes post-launch support and bug fixes to ensure smooth operation, with options for ongoing maintenance agreements.',
  },
  {
    q: 'Can you work with existing designs or Figma files?',
    a: 'Absolutely. I regularly translate Figma designs into pixel-perfect, fully responsive Tailwind CSS interfaces.',
  },
];

export default function ServicesPage() {
  return (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-16 sm:space-y-20">
      {/* ========================================================================= */}
      {/* 1. HEADER                                                                 */}
      {/* ========================================================================= */}
      <SectionHeading
        badge="Freelance Offerings"
        title="High-Impact Web Development Services"
        subtitle="Turn your ideas into fast, accessible, and production-ready applications with zero technical debt."
      />

      {/* ========================================================================= */}
      {/* 2. SERVICES GRID                                                         */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {servicesData.map((service) => {
          const IconComponent = serviceIcons[service.icon] || Code2;
          return (
            <div
              key={service.id}
              className="bg-[#11141c] border border-[#1e2536] hover:border-blue-500/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-6">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="space-y-2 mb-6">
                  <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Included Deliverables:
                  </p>
                  <ul className="space-y-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs text-slate-400">Custom Scope</span>
                <Button href="/contact" variant="primary" size="sm">
                  Inquire Now <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* 3. HOW I WORK / DEVELOPMENT PROCESS                                       */}
      {/* ========================================================================= */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/40 px-3 py-1 rounded-full">
            The Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
            How We Work Together
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            A transparent 4-step workflow designed to deliver results on time and within scope.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 relative space-y-3"
            >
              <div className="text-2xl font-extrabold text-blue-500/40">{item.step}</div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. FREQUENTLY ASKED QUESTIONS                                             */}
      {/* ========================================================================= */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/40 px-3 py-1 rounded-full">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 space-y-2"
            >
              <h3 className="text-sm sm:text-base font-bold text-white flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-blue-400 mt-1 shrink-0" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. CTA BANNER                                                            */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-r from-blue-950/40 via-slate-900 to-indigo-950/40 border border-blue-500/30 rounded-2xl p-8 sm:p-10 text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Ready to kick off your project?
        </h2>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Send me a message with your project goals, and I'll get back to you with an estimated timeline and proposal within 24 hours.
        </p>
        <div className="pt-2">
          <Button href="/contact" variant="primary" size="lg">
            Start Your Project <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

