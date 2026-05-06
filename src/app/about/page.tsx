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
    <div className="min-h-screen bg-[var(--canvas)]">
      <ScrollAnimations />

      {/* Hero Section */}
      <section className="section-padding responsive-padding-x">
        <div className="max-w-4xl mx-auto">
          <div className="animate-fade-in">
            <h1 className="display-xl text-[var(--ink)] my-6">
              About
            </h1>
            <h2 className="display-lg text-[var(--body)] my-8">
              Product Manager &amp; Software Engineer
            </h2>
          </div>

          <div className="animate-fade-in animate-delay-200">
            <p className="text-xl text-[var(--body)] max-w-2xl leading-relaxed my-10">
              A passionate Product Manager and Software Engineer with 7+ years of experience
              in building thoughtful, user-centered products.
            </p>
          </div>

          <div className="animate-fade-in animate-delay-400 flex items-center gap-4">
            <a href="/contact" className="btn btn-primary">
              Get In Touch
            </a>
            <a href="/projects" className="btn btn-secondary">
              View Projects
            </a>
          </div>
        </div>
      </section>

      <hr className="hairline mx-auto" />

      <div className="max-w-4xl mx-auto responsive-padding-x section-padding">
        {/* Main Content */}
        <div className="space-y-16 mb-16">
          <div className="animate-on-scroll">
            <h2 className="display-md text-[var(--ink)] mb-6">My Journey</h2>
            <div className="space-y-4 text-[var(--body)] animate-group">
              <p className="text-lg leading-relaxed animate-stagger">
                I&apos;m Khurram Rizvi, an Indian software engineer turned Product Manager with over
                seven years of experience in the tech industry. My journey has been focused on
                creating thoughtful, intuitive interfaces and delivering products that make a real impact.
              </p>
              <p className="text-lg leading-relaxed animate-stagger">
                I specialize in software development for mobile and web-based applications with a
                strong focus on reliability and simplicity. Recently promoted to Product Manager,
                I now combine my technical expertise with product strategy and user-centered design.
              </p>
            </div>
          </div>

          <div className="animate-on-scroll">
            <hr className="hairline my-12" />
            <h2 className="display-md text-[var(--ink)] my-6">Current Focus</h2>
            <div className="space-y-4 text-[var(--body)] animate-group">
              <p className="text-lg leading-relaxed animate-stagger">
                Currently working at <strong className="text-[var(--ink)]">Enso Group</strong> as a Product Manager, where I&apos;m
                developing some of the world&apos;s best software products such as InfoProfile &mdash;
                a new generation social media platform.
              </p>
              <p className="text-lg leading-relaxed animate-stagger">
                My role involves bridging the gap between technical implementation and business
                strategy, ensuring that we build products that not only work well but also
                solve real user problems effectively.
              </p>
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="animate-on-scroll">
          <hr className="hairline mb-12" />
          <h2 className="display-md text-[var(--ink)] my-8">Professional Experience</h2>
          <div className="space-y-8 animate-group">
            <div className="timeline-item animate-stagger">
              <h3 className="text-xl font-medium text-[var(--ink)]">Product Manager</h3>
              <p className="text-[var(--muted)] font-medium mb-2">Enso Group &bull; Current Role</p>
              <p className="text-[var(--body)] leading-relaxed">
                Leading product development for InfoProfile and other innovative software solutions.
                Focus on product strategy, user experience, and cross-functional team coordination.
              </p>
            </div>

            <div className="timeline-item animate-stagger">
              <h3 className="text-xl font-medium text-[var(--ink)]">Software Engineer</h3>
              <p className="text-[var(--muted)] font-medium mb-2">Enso Group &bull; Previous Role</p>
              <p className="text-[var(--body)] leading-relaxed">
                Developed mobile and web applications using Flutter, React, and NextJS.
                Contributed to building scalable, user-friendly software solutions.
              </p>
            </div>

            <div className="timeline-item animate-stagger">
              <h3 className="text-xl font-medium text-[var(--ink)]">Lead Developer</h3>
              <p className="text-[var(--muted)] font-medium mb-2">Jai Kisan &bull; Previous</p>
              <p className="text-[var(--body)] leading-relaxed">
                Led the development of mobile apps and various mobile solutions.
                Managed technical teams and delivered multiple successful projects.
              </p>
            </div>
          </div>
        </div>

        {/* Skills & Technologies */}
        <div className="mt-16 animate-on-scroll">
          <hr className="hairline mb-12" />
          <h2 className="display-md text-[var(--ink)] my-8">Skills & Technologies</h2>
          <div className="grid md:grid-cols-2 gap-8 animate-group">
            <div className="animate-stagger">
              <h3 className="text-lg font-medium text-[var(--ink)] my-4">Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                <span className="badge-pill">Flutter</span>
                <span className="badge-pill">React</span>
                <span className="badge-pill">NextJS</span>
                <span className="badge-pill">Mobile Development</span>
                <span className="badge-pill">Web Development</span>
                <span className="badge-pill">Backend Development</span>
              </div>
            </div>

            <div className="animate-stagger">
              <h3 className="text-lg font-medium text-[var(--ink)] my-4">Product Skills</h3>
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
    </div>
  );
}
