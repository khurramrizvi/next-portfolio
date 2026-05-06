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
    <div>
      <ScrollAnimations />

      {/* Light Tile — Hero */}
      <section className="product-tile product-tile-light">
        <div className="max-w-3xl mx-auto responsive-padding-x">
          <div className="animate-fade-in">
            <h1 className="hero-display text-[var(--ink)] mb-4">
              Product Manager
            </h1>
            <p className="product-tile-subtitle text-[var(--ink)]">
              &amp; Software Engineer
            </p>
          </div>

          <div className="animate-fade-in animate-delay-200">
            <p className="lead-text text-[var(--body)] max-w-xl mx-auto mb-10">
              7+ years delivering products from concept to launch.
              Recently promoted to Product Manager with a strong technical foundation.
            </p>
          </div>

          <div className="animate-fade-in animate-delay-400 flex items-center justify-center gap-4">
            <Link href="/contact" className="btn btn-primary">
              Resume
            </Link>
            <Link href="/projects" className="btn btn-secondary">
              Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Dark Tile — About Me */}
      <section className="product-tile product-tile-dark">
        <div className="max-w-3xl mx-auto responsive-padding-x">
          <div className="animate-on-scroll">
            <h2 className="display-lg text-[var(--on-dark)] mb-4">About</h2>
            <div className="space-y-6 text-left max-w-2xl mx-auto">
              <p className="text-base text-[var(--body-on-dark)] leading-[1.47]">
                With 7+ years in the tech industry, I&apos;ve evolved from a passionate
                developer to a Product Manager who understands both the technical
                and business sides of product development.
              </p>
              <p className="text-base text-[var(--body-on-dark)] leading-[1.47]">
                My technical journey spans Flutter development for mobile &amp; web,
                React/NextJS for modern web applications, and backend development.
                I&apos;ve successfully delivered multiple projects from conception to launch.
              </p>
              <p className="text-base text-[var(--body-on-dark)] leading-[1.47]">
                Recently promoted to Product Manager, I leverage my technical background
                to bridge the gap between engineering teams and business objectives,
                ensuring products are both technically sound and market-ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Parchment Tile — Skills */}
      <section className="product-tile product-tile-parchment">
        <div className="max-w-4xl mx-auto responsive-padding-x">
          <div className="animate-on-scroll">
            <h2 className="display-lg text-[var(--ink)] mb-8 text-center">Skills</h2>

            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="utility-card">
                <h3 className="text-base font-semibold text-[var(--ink)] mb-2" style={{ fontWeight: 600 }}>Mobile &amp; Web Development</h3>
                <p className="text-sm text-[var(--ink-muted-80)] mb-4" style={{ lineHeight: '1.47' }}>Cross-platform development with Flutter and modern web technologies</p>
                <div className="flex flex-wrap gap-2">
                  <span className="badge-pill">Flutter</span>
                  <span className="badge-pill">Mobile Apps</span>
                  <span className="badge-pill">Web Apps</span>
                </div>
              </div>

              <div className="utility-card">
                <h3 className="text-base font-semibold text-[var(--ink)] mb-2" style={{ fontWeight: 600 }}>Full-Stack Development</h3>
                <p className="text-sm text-[var(--ink-muted-80)] mb-4" style={{ lineHeight: '1.47' }}>Frontend expertise with React/NextJS and backend development experience</p>
                <div className="flex flex-wrap gap-2">
                  <span className="badge-pill">React</span>
                  <span className="badge-pill">NextJS</span>
                  <span className="badge-pill">Backend</span>
                </div>
              </div>

              <div className="utility-card">
                <h3 className="text-base font-semibold text-[var(--ink)] mb-2" style={{ fontWeight: 600 }}>Product &amp; Strategy</h3>
                <p className="text-sm text-[var(--ink-muted-80)] mb-4" style={{ lineHeight: '1.47' }}>Product management and strategic thinking</p>
                <div className="flex flex-wrap gap-2">
                  <span className="badge-pill">Product Strategy</span>
                  <span className="badge-pill">Leadership</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Tile — CTA */}
      <section className="product-tile product-tile-dark">
        <div className="max-w-2xl mx-auto responsive-padding-x">
          <div className="animate-on-scroll">
            <h2 className="display-lg text-[var(--on-dark)] mb-4">
              Let&apos;s build something together
            </h2>
            <p className="text-base text-[var(--body-on-dark)] mb-8 opacity-80 max-w-md mx-auto">
              I&apos;m always open to discussing new opportunities and innovative projects.
            </p>
            <Link
              href="/contact"
              className="btn btn-primary inline-flex"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
