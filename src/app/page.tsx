import ThreeDAvater from '@/components/3dAvatar';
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
    <div className="min-h-screen bg-transparent">
      <ScrollAnimations />
      {/* Hero Section */}
      <section className="hero-grid responsive-padding-x" style={{ 
        paddingTop: 'calc(var(--space-20) + var(--space-12))', 
        paddingBottom: 'var(--space-20)'
      }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
            {/* Main headline with staggered animation */}
            <div className="animate-fade-in">
              <h1 className="text-responsive-6xl font-semibold text-primary" style={{
                letterSpacing: '-0.02em',
                marginBottom: 'var(--space-6)'
              }}>
                Product Manager
                <span className="block text-responsive-3xl font-normal text-secondary" style={{
                  marginTop: 'var(--space-4)',
                  letterSpacing: '-0.01em'
                }}>
                  & Software Engineer
                </span>
              </h1>
            </div>
            
            {/* Supporting text with delayed animation */}
            <div className="animate-fade-in animate-delay-200">
              <p className="text-responsive-xl text-secondary max-w-2xl" style={{
                marginTop: 'var(--space-8)'
              }}>
                7+ years of experience in tech, delivering products from concept to launch. 
                Recently promoted to Product Manager with a strong technical foundation.
              </p>
            </div>
            
            {/* Call-to-action buttons with further delayed animation */}
            <div className="animate-fade-in animate-delay-400" style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-4)',
              marginTop: 'var(--space-8)'
            }}>
              <Link 
                href="/contact" 
                className="btn btn-primary"
              >
                Resume
              </Link>
              <Link 
                href="/projects" 
                className="btn btn-secondary"
              >
                Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="py-20 responsive-padding-x border-t border-geist-4 grid-overlay">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            <h2 className="text-responsive-4xl font-normal text-primary animate-slide-up">About</h2>
            
            <div className="space-y-6 animate-group">
              <p className="text-responsive-xl text-secondary leading-relaxed animate-stagger">
                 With 7+ years in the tech industry, I've evolved from a passionate 
                 developer to a Product Manager who understands both the technical 
                 and business sides of product development.
               </p>
              
              <p className="text-responsive-xl text-secondary leading-relaxed animate-stagger">
                My technical journey spans Flutter development for mobile & web, 
                React/NextJS for modern web applications, and backend development. 
                I've successfully delivered multiple projects from conception to launch.
              </p>
              
              <p className="text-responsive-xl text-secondary leading-relaxed animate-stagger">
                 Recently promoted to Product Manager, I leverage my technical background 
                 to bridge the gap between engineering teams and business objectives, 
                 ensuring products are both technically sound and market-ready.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-4xl mx-auto responsive-padding-x py-20 border-t border-geist-4 large-grid">
        <div className="space-y-12">
          <h2 className="text-responsive-4xl font-normal text-primary animate-slide-up">Skills</h2>
          
          <div className="responsive-grid skill-cards-container animate-on-scroll">
            <div className="skill-card" tabIndex={0}>
              <h3 className="skill-card-title">Mobile & Web Development</h3>
              <p className="skill-card-description">Cross-platform development with Flutter and modern web technologies</p>
              <div className="skill-card-tags">
                <span className="skill-card-tag">Flutter</span>
                <span className="skill-card-tag">Mobile Apps</span>
                <span className="skill-card-tag">Web Apps</span>
              </div>
            </div>
            
            <div className="skill-card" tabIndex={0}>
              <h3 className="skill-card-title">Full-Stack Development</h3>
              <p className="skill-card-description">Frontend expertise with React/NextJS and backend development experience</p>
              <div className="skill-card-tags">
                <span className="skill-card-tag">React</span>
                <span className="skill-card-tag">NextJS</span>
                <span className="skill-card-tag">Backend</span>
              </div>
            </div>
            
            <div className="skill-card" tabIndex={0}>
              <h3 className="skill-card-title">Product & Strategy</h3>
              <p className="skill-card-description">Product management and strategic thinking</p>
              <div className="skill-card-tags">
                <span className="skill-card-tag">Product Strategy</span>
                <span className="skill-card-tag">Leadership</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
