import ScrollAnimations from '@/components/ScrollAnimations';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "About Me",
  description: "Learn about Khurram Rizvi's journey from Software Engineer to Product Manager. 7+ years of experience in Flutter, React, NextJS development and product strategy at Enso Group.",
  keywords: [
    "About Khurram Rizvi",
    "Product Manager Experience",
    "Software Engineer Journey",
    "Enso Group",
    "InfoProfile",
    "Flutter Expert",
    "React Developer",
    "Tech Leadership",
    "Product Strategy",
    "Mumbai Tech"
  ],
  openGraph: {
    title: "About Khurram Rizvi | Product Manager & Software Engineer",
    description: "Learn about my journey from Software Engineer to Product Manager. 7+ years of experience in Flutter, React, NextJS development and product strategy.",
    url: "https://khurramrizvipm.netlify.app/about",
    images: [
      {
        url: "https://khurramrizvipm.netlify.app/og-about.png",
        width: 1200,
        height: 630,
        alt: "About Khurram Rizvi - Product Manager & Software Engineer Journey",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Khurram Rizvi | Product Manager & Software Engineer",
    description: "Learn about my journey from Software Engineer to Product Manager. 7+ years of experience in tech.",
    images: ["https://khurramrizvipm.netlify.app/og-about.png"],
  },
  alternates: {
    canonical: "https://khurramrizvipm.netlify.app/about",
  },
};

export default function About() {
  return (
    <div>
      <ScrollAnimations />

      {/* Light Tile — Hero */}
      <section className="product-tile product-tile-light">
        <div className="max-w-3xl mx-auto responsive-padding-x">
          <div className="animate-fade-in">
            <h1 className="hero-display text-[var(--ink)] mb-4">About</h1>
            <p className="product-tile-subtitle text-[var(--ink)]">
              Product Manager &amp; Software Engineer
            </p>
          </div>
          <div className="animate-fade-in animate-delay-200">
            <p className="lead-text text-[var(--body)] max-w-xl mx-auto mb-10">
              A passionate PM and Engineer with 7+ years building thoughtful, user-centered products.
            </p>
          </div>
          <div className="animate-fade-in animate-delay-400 flex items-center justify-center gap-4">
            <a href="/contact" className="btn btn-primary">Get In Touch</a>
            <a href="/projects" className="btn btn-secondary">View Projects</a>
          </div>
        </div>
      </section>

      {/* Parchment Tile — Main Content */}
      <section className="product-tile product-tile-parchment">
        <div className="max-w-3xl mx-auto responsive-padding-x text-left">
          <div className="space-y-16">
            <div className="animate-on-scroll">
              <h2 className="display-md text-[var(--ink)] mb-6">My Journey</h2>
              <div className="space-y-4 text-[var(--ink-muted-80)]">
                <p className="text-base leading-[1.47] animate-stagger">
                  I&apos;m Khurram Rizvi, an Indian software engineer turned Product Manager with over
                  seven years of experience in the tech industry. My journey has been focused on
                  creating thoughtful, intuitive interfaces and delivering products that make a real impact.
                </p>
                <p className="text-base leading-[1.47] animate-stagger">
                  I specialize in software development for mobile and web-based applications with a
                  strong focus on reliability and simplicity. Recently promoted to Product Manager,
                  I now combine my technical expertise with product strategy and user-centered design.
                </p>
              </div>
            </div>

            <div className="animate-on-scroll">
              <h2 className="display-md text-[var(--ink)] mb-6">Current Focus</h2>
              <div className="space-y-4 text-[var(--ink-muted-80)]">
                <p className="text-base leading-[1.47] animate-stagger">
                  Currently working at <strong className="text-[var(--ink)]" style={{ fontWeight: 600 }}>Enso Group</strong> as a Product Manager, where I&apos;m
                  developing some of the world&apos;s best software products such as InfoProfile &mdash;
                  a new generation social media platform.
                </p>
                <p className="text-base leading-[1.47] animate-stagger">
                  My role involves bridging the gap between technical implementation and business
                  strategy, ensuring that we build products that not only work well but also
                  solve real user problems effectively.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Tile — Timeline */}
      <section className="product-tile product-tile-dark">
        <div className="max-w-3xl mx-auto responsive-padding-x text-left">
          <div className="animate-on-scroll">
            <h2 className="display-md text-[var(--on-dark)] mb-8">Professional Experience</h2>
            <div className="space-y-8">
              <div className="timeline-item">
                <h3 className="text-base font-semibold text-[var(--body-on-dark)]" style={{ fontWeight: 600 }}>Product Manager</h3>
                <p className="text-sm text-[var(--body-muted)] mb-2">Enso Group &bull; Current Role</p>
                <p className="text-sm text-[var(--body-on-dark)] leading-[1.47]">
                  Leading product development for InfoProfile and other innovative software solutions.
                  Focus on product strategy, user experience, and cross-functional team coordination.
                </p>
              </div>

              <div className="timeline-item">
                <h3 className="text-base font-semibold text-[var(--body-on-dark)]" style={{ fontWeight: 600 }}>Software Engineer</h3>
                <p className="text-sm text-[var(--body-muted)] mb-2">Enso Group &bull; Previous Role</p>
                <p className="text-sm text-[var(--body-on-dark)] leading-[1.47]">
                  Developed mobile and web applications using Flutter, React, and NextJS.
                  Contributed to building scalable, user-friendly software solutions.
                </p>
              </div>

              <div className="timeline-item">
                <h3 className="text-base font-semibold text-[var(--body-on-dark)]" style={{ fontWeight: 600 }}>Lead Developer</h3>
                <p className="text-sm text-[var(--body-muted)] mb-2">Jai Kisan &bull; Previous</p>
                <p className="text-sm text-[var(--body-on-dark)] leading-[1.47]">
                  Led the development of mobile apps and various mobile solutions.
                  Managed technical teams and delivered multiple successful projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Tile — Skills */}
      <section className="product-tile product-tile-light">
        <div className="max-w-3xl mx-auto responsive-padding-x text-left">
          <div className="animate-on-scroll">
            <h2 className="display-md text-[var(--ink)] mb-8">Skills &amp; Technologies</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-base font-semibold text-[var(--ink)] mb-4" style={{ fontWeight: 600 }}>Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="badge-pill">Flutter</span>
                  <span className="badge-pill">React</span>
                  <span className="badge-pill">NextJS</span>
                  <span className="badge-pill">Mobile Development</span>
                  <span className="badge-pill">Web Development</span>
                  <span className="badge-pill">Backend Development</span>
                </div>
              </div>
              <div>
                <h3 className="text-base font-semibold text-[var(--ink)] mb-4" style={{ fontWeight: 600 }}>Product Skills</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="badge-pill">Product Strategy</span>
                  <span className="badge-pill">User Experience</span>
                  <span className="badge-pill">Project Delivery</span>
                  <span className="badge-pill">Team Leadership</span>
                  <span className="badge-pill">Cross-functional Collaboration</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
