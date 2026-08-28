import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://usmanrasheed.dev';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Usman Rasheed | Full-Stack Developer & Software Engineer',
    template: '%s | Usman Rasheed',
  },
  description:
    'Portfolio of Usman Rasheed — BSCS candidate at GIFT University and Full-Stack Developer crafting fast, accessible, and production-ready applications with Next.js 15, React, and Tailwind CSS.',
  keywords: [
    'Usman Rasheed',
    'Full-Stack Developer',
    'Next.js 15',
    'React Developer',
    'GIFT University',
    'JavaScript Developer',
    'Freelance Web Developer',
    'Frontend Engineer',
    'Software Engineer Pakistan',
  ],
  authors: [{ name: 'Usman Rasheed', url: siteUrl }],
  creator: 'Usman Rasheed',
  publisher: 'Usman Rasheed',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Usman Rasheed | Full-Stack Developer & Software Engineer',
    description:
      'Building modern, scalable, and production-ready applications with elegant UI and clean architecture.',
    url: siteUrl,
    siteName: 'Usman Rasheed Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Usman Rasheed | Full-Stack Developer',
    description:
      'BSCS student at GIFT University & Full-Stack Developer specialized in Next.js 15, React, and Tailwind CSS.',
    creator: '@usmanrasheed',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  // Structured Data (JSON-LD) for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Usman Rasheed',
    jobTitle: 'Full-Stack Developer',
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'GIFT University',
    },
    url: siteUrl,
    sameAs: [
      'https://github.com',
      'https://linkedin.com',
      'https://twitter.com',
    ],
    knowsAbout: [
      'Next.js',
      'React',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'PostgreSQL',
      'Full-Stack Web Development',
    ],
  };

  return (
    <html lang="en" className={`dark scroll-smooth ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#0a0c10] text-slate-100 antialiased selection:bg-blue-600 selection:text-white font-sans">
        {/* Skip to Main Content Link for Keyboard Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-blue-600 text-white rounded-lg shadow-lg font-medium outline-none ring-2 ring-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-grow">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
