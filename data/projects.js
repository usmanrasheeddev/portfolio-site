export const projectsData = [
  {
    id: 'devflow-hub',
    slug: 'devflow-collaboration-platform',
    title: 'DevFlow - Developer Collaboration Platform',
    tagline: 'A streamlined web workspace for engineering teams to coordinate sprints, share syntax-highlighted snippets, and track issues in real time.',
    category: 'Full-Stack Web App',
    featured: true,
    overview:
      'DevFlow is an all-in-one developer workspace designed to simplify task management and code sharing. It integrates real-time team collaboration with lightweight issue tracking and a fast snippet repository to minimize context switching for development teams.',
    problem:
      'Modern development teams often rely on multiple bloated, disjointed tools for tracking sprint progress, sharing code snippets, and managing pull request discussions. This fragmentation leads to lost documentation, slow onboarding, and unnecessary context switching.',
    solution:
      'Engineered a centralized, lightning-fast platform using Next.js 15 App Router and Node.js. DevFlow consolidates sprint boards, markdown documentation, and syntax-highlighted snippet management into a single unified dark-mode interface with instant state synchronization.',
    features: [
      'Interactive Kanban boards with drag-and-drop task workflows',
      'Centralized code snippet vault with multi-language syntax highlighting',
      'Real-time activity logs and team member presence indicators',
      'Markdown-powered documentation workspace with live preview',
      'Role-based workspace access control and secure authentication',
    ],
    technologies: [
      'Next.js 15',
      'React',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Node.js',
      'PostgreSQL',
      'REST APIs',
    ],
    challenges: [
      {
        title: 'Optimizing Re-renders in Large Kanban Boards',
        description:
          'Handling hundreds of active tasks with drag-and-drop caused noticeable frame drops. Resolved by memoizing card components and scoping client state updates to individual swimlanes.',
      },
      {
        title: 'Server and Client Component Boundary Separation',
        description:
          'Carefully designed component boundaries to keep data-fetching on the server while isolating interactive board states to client components.',
      },
    ],
    results: [
      'Achieved a 98+ Lighthouse Performance and SEO score',
      'Reduced average team task update latency to under 100ms',
      'Successfully tested with over 500 simultaneous tasks with zero layout shifts',
    ],
    githubUrl: 'https://github.com/usmanrasheed/devflow',
    demoUrl: 'https://demo.example.com/devflow',
  },
  {
    id: 'pulsemetrics-saas-dashboard',
    slug: 'pulsemetrics-saas-dashboard',
    title: 'PulseMetrics - SaaS Analytics Dashboard',
    tagline: 'A high-performance analytics dashboard providing SaaS founders with real-time revenue metrics, retention charts, and customer health scoring.',
    category: 'Frontend & UI Engineering',
    featured: true,
    overview:
      'PulseMetrics transforms raw business metrics into actionable visual insights. Designed for SaaS founders and product managers, it features real-time MRR tracking, churn analytics, interactive cohort tables, and instant CSV reporting.',
    problem:
      'Raw subscription and user activity data is difficult to interpret without dedicated data teams. Existing analytics dashboards are often slow to render on mobile screens and lack intuitive visual hierarchy for rapid decision-making.',
    solution:
      'Built a modular, responsive dashboard using Next.js and Tailwind CSS. Implemented clean chart components, dynamic date-range filtering, and accessible data tables optimized for fast rendering across all devices.',
    features: [
      'Interactive MRR, ARR, and churn visualization charts with customizable timeframes',
      'Customer cohort retention heatmaps and active user breakdown',
      'Instant CSV/JSON export capability for business reporting',
      'Fully responsive dark-mode layout with customizable metric cards',
      'Client-side search, filtering, and multi-column table sorting',
    ],
    technologies: [
      'Next.js 15',
      'React',
      'Tailwind CSS',
      'JavaScript',
      'Chart.js',
      'Vercel Analytics',
    ],
    challenges: [
      {
        title: 'Handling Large Data Series Without Freezing UI',
        description:
          'Rendering thousands of time-series points caused lag on mobile devices. Implemented client-side data downsampling and lazy-loaded chart containers.',
      },
      {
        title: 'Maintaining Strict Design Consistency',
        description:
          'Built a reusable design system using Tailwind tokens to ensure spacing, colors, and typography remain consistent across 12+ dashboard views.',
      },
    ],
    results: [
      '100% responsive across mobile, tablet, and ultra-wide displays',
      'Sub-second page load times on initial visit with static pre-rendering',
      'Adopted by 3 beta startups for daily revenue monitoring',
    ],
    githubUrl: 'https://github.com/usmanrasheed/pulsemetrics',
    demoUrl: 'https://demo.example.com/pulsemetrics',
  },
  {
    id: 'novacommerce-storefront',
    slug: 'nova-ecommerce-storefront',
    title: 'Nova Commerce - Minimalist Storefront',
    tagline: 'An ultra-fast e-commerce shopping experience with instant catalog filtering, persistent shopping cart, and smooth checkout flow.',
    category: 'Full-Stack Web App',
    featured: false,
    overview:
      'Nova Commerce is an architectural benchmark for modern e-commerce storefronts. Built to solve slow load times and bloated scripts in traditional e-commerce platforms, it delivers a sub-second shopping experience with complete mobile optimization.',
    problem:
      'E-commerce bounce rates increase drastically when page load times exceed 2 seconds. Many platforms suffer from bulky JavaScript bundles, layout shifts during product image loading, and brittle cart persistence.',
    solution:
      'Implemented Next.js App Router static pre-rendering with optimized image loading, instant category filters, and an accessible shopping cart state synced to local storage.',
    features: [
      'Instant client-side product filtering by category, price range, and availability',
      'Slide-over shopping cart drawer with quantity adjustment and price calculation',
      'Optimized Next.js Image components with blur placeholders to eliminate layout shifts',
      'Multi-step checkout mock with form validation and order confirmation summary',
    ],
    technologies: [
      'Next.js 15',
      'React',
      'Tailwind CSS',
      'JavaScript',
      'REST API',
      'LocalStorage API',
    ],
    challenges: [
      {
        title: 'Cart State Hydration Without Mismatch Warnings',
        description:
          'Resolved React hydration mismatch issues by deferring localStorage cart sync until the client mount cycle completed.',
      },
      {
        title: 'Zero Cumulative Layout Shift (CLS)',
        description:
          'Utilized strict aspect-ratio containers and Next.js Image component optimization to ensure 0 CLS across all catalog pages.',
      },
    ],
    results: [
      'Perfect 100/100 Core Web Vitals score on Google PageSpeed Insights',
      'Cart operation response times under 16ms (60 FPS fluid UI)',
      'Clean modular architecture ready for any headless CMS/e-commerce backend',
    ],
    githubUrl: 'https://github.com/usmanrasheed/novacommerce',
    demoUrl: 'https://demo.example.com/novacommerce',
  },
];

/**
 * Helper to fetch all projects
 */
export function getAllProjects() {
  return projectsData;
}

/**
 * Helper to fetch a single project by slug
 */
export function getProjectBySlug(slug) {
  return projectsData.find((project) => project.slug === slug);
}

/**
 * Helper to fetch only featured projects
 */
export function getFeaturedProjects() {
  return projectsData.filter((project) => project.featured);
}
