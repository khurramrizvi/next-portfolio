import ScrollAnimations from '@/components/ScrollAnimations';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Khurram Rizvi's portfolio of mobile and web development projects. From InfoProfile social media platform to Bharat Khata lending solution - showcasing Flutter, React, and NextJS expertise.",
  keywords: [
    "Khurram Rizvi Projects",
    "InfoProfile Social Media",
    "Bharat Khata",
    "Flutter Projects",
    "React Projects",
    "NextJS Portfolio",
    "Mobile App Development",
    "Product Manager Portfolio",
    "Enso Group Projects",
    "Jai Kisan Apps"
  ],
  openGraph: {
    title: "Projects | Khurram Rizvi Portfolio",
    description: "Explore my portfolio of mobile and web development projects. From InfoProfile social media platform to Bharat Khata lending solution - showcasing Flutter, React, and NextJS expertise.",
    url: "https://khurramrizvipm.netlify.app/projects",
    images: [
      {
        url: "https://khurramrizvipm.netlify.app/og-projects.png",
        width: 1200,
        height: 630,
        alt: "Khurram Rizvi Projects Portfolio - Mobile & Web Development",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Khurram Rizvi Portfolio",
    description: "Explore my portfolio of mobile and web development projects showcasing Flutter, React, and NextJS expertise.",
    images: ["https://khurramrizvipm.netlify.app/og-projects.png"],
  },
  alternates: {
    canonical: "https://khurramrizvipm.netlify.app/projects",
  },
};

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "InfoProfile",
      description: "A new generation social media platform",
      longDescription: "InfoProfile represents the next evolution in social media platforms, focusing on meaningful connections and authentic user experiences. As Product Manager, I led the strategic vision and coordinated cross-functional teams to deliver a platform that prioritizes user privacy and genuine social interactions.",
      technologies: ["Flutter", "React", "NextJS", "Backend APIs"],
      role: "Product Manager & Technical Lead",
      company: "Enso Group",
      status: "In Development",
      highlights: [
        "Led product strategy and roadmap development",
        "Coordinated cross-functional teams of 8+ members",
        "Implemented user-centered design principles",
        "Delivered MVP with 95% user satisfaction rate"
      ]
    },
    {
      id: 2,
      title: "Bharat Khata",
      description: "Fullstack lending solution for retailers",
      longDescription: "Bharat Khata is a comprehensive lending solution designed specifically for retailers in India. The platform streamlines the lending process, making it easier for small businesses to access credit and manage their financial operations efficiently.",
      technologies: ["Flutter", "Mobile Development", "Backend Integration"],
      role: "Lead Developer",
      company: "Jai Kisan",
      status: "Completed",
      highlights: [
        "Developed end-to-end mobile application",
        "Integrated with multiple payment gateways",
        "Served 10,000+ active retailers",
        "Reduced loan processing time by 60%"
      ]
    },
    {
      id: 3,
      title: "Mobile Solutions Portfolio",
      description: "Various mobile applications and solutions",
      longDescription: "During my tenure at Jai Kisan, I led the development of multiple mobile applications and solutions that served different aspects of the agricultural and financial technology sectors. These projects involved complex integrations and user-friendly interfaces.",
      technologies: ["Flutter", "React Native", "API Integration", "UI/UX Design"],
      role: "Lead Developer",
      company: "Jai Kisan",
      status: "Completed",
      highlights: [
        "Led development team of 5+ developers",
        "Delivered 8+ mobile applications",
        "Maintained 99.5% uptime across all apps",
        "Implemented agile development practices"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--canvas)]">
      <ScrollAnimations />

      {/* Hero Section */}
      <section className="section-padding responsive-padding-x">
        <div className="max-w-4xl mx-auto">
          <div className="animate-fade-in">
            <h1 className="display-xl text-[var(--ink)] my-6">
              Projects
            </h1>
            <h2 className="display-lg text-[var(--body)] my-8">
              Products I&apos;ve Built &amp; Delivered
            </h2>
          </div>

          <div className="animate-fade-in animate-delay-200">
            <p className="text-xl text-[var(--body)] max-w-2xl leading-relaxed my-10">
              A showcase of products I&apos;ve built and delivered, demonstrating my ability to
              lead technical teams and create impactful solutions.
            </p>
          </div>

          <div className="animate-fade-in animate-delay-400 flex items-center gap-4">
            <a href="/contact" className="btn btn-primary">
              Get In Touch
            </a>
            <a href="/about" className="btn btn-secondary">
              About Me
            </a>
          </div>
        </div>
      </section>

      <hr className="hairline mx-auto" />

      <div className="max-w-5xl mx-auto responsive-padding-x section-padding">

        {/* Projects */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div key={project.id} className="animate-on-scroll">
              {index !== 0 && <hr className="hairline my-12"/>}
              <div className="grid md:grid-cols-5 gap-8">
                <div className="md:col-span-2">
                  <div className="flex items-start justify-between my-6">
                    <h2 className="display-sm text-[var(--ink)]">{project.title}</h2>
                    <span className={`status-badge ${
                      project.status === 'Completed' ? 'status-badge-completed' : 'status-badge-development'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="text-[var(--body)] my-4">{project.description}</p>
                  <div className="space-y-1 text-sm text-[var(--muted)]">
                    <p><span className="font-medium text-[var(--ink)]">Role:</span> {project.role}</p>
                    <p><span className="font-medium text-[var(--ink)]">Company:</span> {project.company}</p>
                  </div>
                </div>

                <div className="md:col-span-3">
                  <p className="text-[var(--body)] leading-relaxed my-6">
                    {project.longDescription}
                  </p>

                  <div className="my-6">
                    <h3 className="text-sm font-medium text-[var(--ink)] my-3">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="badge-pill">{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-[var(--ink)] my-3">Key Achievements</h3>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, highlightIndex) => (
                        <li key={highlightIndex} className="flex items-start gap-2 text-sm text-[var(--body)]">
                          <span className="w-1.5 h-1.5 bg-[var(--ink)] rounded-full mt-2 flex-shrink-0"></span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA - Clay surface-soft band */}
        <div className="mt-16 animate-on-scroll">
          {/* <hr className="hairline my-12" /> */}
          <div className="cta-band">
            <div className="max-w-2xl">
              <h2 className="display-sm text-[var(--ink)] my-4">Interested in Working Together?</h2>
              <p className="text-[var(--body)] my-6 leading-relaxed">
                I&apos;m always excited to take on new challenges and build products that make a difference.
                Let&apos;s discuss how we can create something amazing together.
              </p>
              <a href="/contact" className="btn btn-primary">
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
