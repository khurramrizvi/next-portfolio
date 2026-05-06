import Link from 'next/link';
import ScrollAnimations from '@/components/ScrollAnimations';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Home",
  description: "Welcome to Khurram Rizvi's portfolio. Product Manager and Software Engineer with 7+ years of experience in Flutter, React, NextJS, and product delivery. Explore my journey from developer to product leader.",
  keywords: [
    "Khurram Rizvi",
    "Product Manager Mumbai",
    "Software Engineer India",
    "Flutter Developer",
    "React Developer",
    "Portfolio",
    "Tech Leadership",
    "Product Strategy"
  ],
  openGraph: {
    title: "Khurram Rizvi | Product Manager & Software Engineer",
    description: "Welcome to my portfolio. Product Manager and Software Engineer with 7+ years of experience in Flutter, React, NextJS, and product delivery.",
    url: "https://khurramrizvipm.netlify.app",
    images: [
      {
        url: "https://khurramrizvipm.netlify.app/og-home.png",
        width: 1200,
        height: 630,
        alt: "Khurram Rizvi Portfolio - Product Manager & Software Engineer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Khurram Rizvi | Product Manager & Software Engineer",
    description: "Welcome to my portfolio. Product Manager and Software Engineer with 7+ years of experience.",
    images: ["https://khurramrizvipm.netlify.app/og-home.png"],
  },
  alternates: {
    canonical: "https://khurramrizvipm.netlify.app",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--canvas)]">
      <ScrollAnimations />

      {/* Hero Section — Clay editorial hero */}
      <section className="section-padding responsive-padding-x">
        <div className="max-w-4xl mx-auto">
          <div className="animate-fade-in">
            <h1 className="display-xl text-[var(--ink)] mb-6">
              Product Manager
            </h1>
            <h2 className="display-lg text-[var(--body)] mb-8">
              &amp; Software Engineer
            </h2>
          </div>

          <div className="animate-fade-in animate-delay-200">
            <p className="text-xl text-[var(--body)] max-w-2xl leading-relaxed mb-10">
              7+ years delivering products from concept to launch.
              Recently promoted to Product Manager with a strong technical foundation.
            </p>
          </div>

          <div className="animate-fade-in animate-delay-400 flex items-center gap-4">
            <Link href="/contact" className="btn btn-primary">
              Resume
            </Link>
            <Link href="/projects" className="btn btn-secondary">
              Projects
            </Link>
          </div>
        </div>
      </section>

      <hr className="hairline max-w-4xl mx-auto" />

      {/* About Section */}
      <section className="section-padding responsive-padding-x">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            <h2 className="display-md text-[var(--ink)] animate-slide-up">About</h2>

            <div className="space-y-6 animate-group">
              <p className="text-lg text-[var(--body)] leading-relaxed animate-stagger">
                With 7+ years in the tech industry, I&apos;ve evolved from a passionate
                developer to a Product Manager who understands both the technical
                and business sides of product development.
              </p>

              <p className="text-lg text-[var(--body)] leading-relaxed animate-stagger">
                My technical journey spans Flutter development for mobile & web,
                React/NextJS for modern web applications, and backend development.
                I&apos;ve successfully delivered multiple projects from conception to launch.
              </p>

              <p className="text-lg text-[var(--body)] leading-relaxed animate-stagger">
                Recently promoted to Product Manager, I leverage my technical background
                to bridge the gap between engineering teams and business objectives,
                ensuring products are both technically sound and market-ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      <hr className="hairline max-w-4xl mx-auto" />

      {/* Skills Section — Clay saturated feature cards */}
      <section className="section-padding responsive-padding-x">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            <h2 className="display-md text-[var(--ink)] animate-slide-up">Skills</h2>

            <div className="grid md:grid-cols-3 gap-6 animate-on-scroll">
              {/* Pink card — mobile & web dev */}
              <div className="feature-card feature-card-pink" tabIndex={0}>
                <h3 className="feature-card-title">Mobile & Web Development</h3>
                <p className="feature-card-description">Cross-platform development with Flutter and modern web technologies</p>
                <div className="feature-card-tags">
                  <span className="feature-card-tag">Flutter</span>
                  <span className="feature-card-tag">Mobile Apps</span>
                  <span className="feature-card-tag">Web Apps</span>
                </div>
              </div>

              {/* Lavender card — full-stack */}
              <div className="feature-card feature-card-lavender" tabIndex={0}>
                <h3 className="feature-card-title">Full-Stack Development</h3>
                <p className="feature-card-description">Frontend expertise with React/NextJS and backend development experience</p>
                <div className="feature-card-tags">
                  <span className="feature-card-tag">React</span>
                  <span className="feature-card-tag">NextJS</span>
                  <span className="feature-card-tag">Backend</span>
                </div>
              </div>

              {/* Peach card — product */}
              <div className="feature-card feature-card-peach" tabIndex={0}>
                <h3 className="feature-card-title">Product & Strategy</h3>
                <p className="feature-card-description">Product management and strategic thinking</p>
                <div className="feature-card-tags">
                  <span className="feature-card-tag">Product Strategy</span>
                  <span className="feature-card-tag">Leadership</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="hairline max-w-4xl mx-auto" />

      {/* CTA Band — Clay surface-soft band */}
      <section className="section-padding responsive-padding-x">
        <div className="max-w-4xl mx-auto">
          <div className="cta-band text-center animate-on-scroll">
            <h2 className="display-sm text-[var(--ink)] mb-4">
              Let&apos;s build something together
            </h2>
            <p className="text-[var(--body)] mb-8 max-w-lg mx-auto">
              I&apos;m always open to discussing new opportunities and innovative projects.
            </p>
            <Link
              href="/contact"
              className="btn btn-primary"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
