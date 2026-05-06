import ScrollAnimations from '@/components/ScrollAnimations';
import type { Metadata } from 'next';
import { FiMail } from 'react-icons/fi';
import { FaTwitter, FaGithub, FaLinkedin } from 'react-icons/fa';

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Khurram Rizvi for product management opportunities, technical leadership roles, and innovative project collaborations. Available for consulting and speaking engagements.",
  keywords: [
    "Contact Khurram Rizvi",
    "Product Manager Contact",
    "Technical Leadership",
    "Project Collaboration",
    "Consulting Services",
    "Speaking Engagements",
    "Mobile App Consulting",
    "Web Development Consulting",
    "Product Strategy",
    "Tech Leadership"
  ],
  openGraph: {
    title: "Contact — Khurram Rizvi",
    description: "Get in touch with Khurram Rizvi for product management opportunities, technical leadership roles, and innovative project collaborations. Available for consulting and speaking engagements.",
    url: "https://khurramrizvipm.netlify.app/contact",
    images: [
      {
        url: "https://khurramrizvipm.netlify.app/og-contact.png",
        width: 1200,
        height: 630,
        alt: "Contact Khurram Rizvi - Product Manager & Technical Leader",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact — Khurram Rizvi",
    description: "Get in touch for product management opportunities, technical leadership roles, and innovative project collaborations.",
    images: ["https://khurramrizvipm.netlify.app/og-contact.png"],
  },
  alternates: {
    canonical: "https://khurramrizvipm.netlify.app/contact",
  },
};

export default function Contact() {
  const socialLinks = [
    {
      name: "Email",
      href: "mailto:khurram@example.com",
      icon: <FiMail className="w-8 h-8" />,
      description: "Drop me a line"
    },
    {
      name: "Twitter",
      href: "https://twitter.com/khurramrizvi",
      icon: <FaTwitter className="w-8 h-8" />,
      description: "Follow me on Twitter"
    },
    {
      name: "GitHub",
      href: "https://github.com/khurramrizvi",
      icon: <FaGithub className="w-8 h-8" />,
      description: "Check out my code"
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/khurramrizvi",
      icon: <FaLinkedin className="w-8 h-8" />,
      description: "Connect professionally"
    }
  ];

  return (
    <div>
      <ScrollAnimations />

      {/* Light Tile — Hero */}
      <section className="product-tile product-tile-light">
        <div className="max-w-3xl mx-auto responsive-padding-x">
          <div className="animate-fade-in">
            <h1 className="hero-display text-[var(--ink)] mb-4">Contact</h1>
            <p className="product-tile-subtitle text-[var(--ink)]">
              Let&apos;s Build Something Together
            </p>
          </div>
          <div className="animate-fade-in animate-delay-200">
            <p className="lead-text text-[var(--body)] max-w-xl mx-auto mb-10">
              I&apos;m always interested in discussing new opportunities, innovative projects,
              and ways to create impactful products together.
            </p>
          </div>
          <div className="animate-fade-in animate-delay-400 flex items-center justify-center gap-4">
            <a href="mailto:khurram@example.com" className="btn btn-primary">Email Me</a>
            <a href="/projects" className="btn btn-secondary">View Projects</a>
          </div>
        </div>
      </section>

      {/* Parchment Tile — Info Cards */}
      <section className="product-tile product-tile-parchment">
        <div className="max-w-4xl mx-auto responsive-padding-x text-left">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="utility-card">
              <h2 className="display-md text-[var(--ink)] mb-6">Get In Touch</h2>
              <div className="space-y-4 text-sm text-[var(--ink-muted-80)] leading-[1.47]">
                <p>
                  Whether you&apos;re looking for a Product Manager who can bridge the gap between
                  technical implementation and business strategy, or a technical leader who
                  can deliver complex projects, I&apos;d love to hear from you.
                </p>
                <p>I&apos;m particularly interested in:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full mt-2 flex-shrink-0"></span>
                    Product management opportunities
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full mt-2 flex-shrink-0"></span>
                    Technical leadership roles
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full mt-2 flex-shrink-0"></span>
                    Innovative product development projects
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full mt-2 flex-shrink-0"></span>
                    Consulting on mobile and web applications
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full mt-2 flex-shrink-0"></span>
                    Speaking at tech events and conferences
                  </li>
                </ul>
              </div>
            </div>

            <div className="utility-card">
              <h2 className="display-md text-[var(--ink)] mb-6">Current Status</h2>
              <div className="space-y-4 text-sm text-[var(--ink-muted-80)] leading-[1.47]">
                <div className="flex items-center gap-3">
                  <div className="status-dot status-dot-available"></div>
                  <span className="font-semibold text-[var(--ink)]" style={{ fontWeight: 600 }}>Available for new opportunities</span>
                </div>
                <p>
                  I&apos;m currently working as a Product Manager at Enso Group, but I&apos;m always
                  open to discussing exciting new challenges.
                </p>
                <p>
                  <strong className="text-[var(--ink)]" style={{ fontWeight: 600 }}>Location:</strong> India (Open to remote work)
                </p>
                <p>
                  <strong className="text-[var(--ink)]" style={{ fontWeight: 600 }}>Response Time:</strong> Usually within 24 hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Tile — Social Links */}
      <section className="product-tile product-tile-light">
        <div className="max-w-4xl mx-auto responsive-padding-x text-left">
          <h2 className="display-md text-[var(--ink)] mb-8">Find Me Online</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="utility-card text-center"
              >
                <div className="text-3xl mb-3 flex justify-center text-[var(--ink)]">{link.icon}</div>
                <h3 className="text-sm font-semibold text-[var(--ink)] mb-2" style={{ fontWeight: 600 }}>{link.name}</h3>
                <p className="text-xs text-[var(--ink-muted-48)]">{link.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Parchment Tile — Form */}
      <section className="product-tile product-tile-parchment">
        <div className="max-w-3xl mx-auto responsive-padding-x text-left">
          <h2 className="display-md text-[var(--ink)] mb-6">Send a Message</h2>
          <div className="utility-card">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[var(--ink)] mb-2" style={{ fontWeight: 600 }}>
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 border border-[var(--hairline)] rounded-[var(--rounded-pill)] focus:outline-none focus:border-[var(--primary)] bg-[var(--canvas)] text-[var(--ink)] placeholder:text-[var(--ink-muted-48)]"
                    placeholder="Your name"
                    style={{ height: '44px' }}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[var(--ink)] mb-2" style={{ fontWeight: 600 }}>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 border border-[var(--hairline)] rounded-[var(--rounded-pill)] focus:outline-none focus:border-[var(--primary)] bg-[var(--canvas)] text-[var(--ink)] placeholder:text-[var(--ink-muted-48)]"
                    placeholder="your.email@example.com"
                    style={{ height: '44px' }}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-[var(--ink)] mb-2" style={{ fontWeight: 600 }}>
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-3 border border-[var(--hairline)] rounded-[var(--rounded-pill)] focus:outline-none focus:border-[var(--primary)] bg-[var(--canvas)] text-[var(--ink)] placeholder:text-[var(--ink-muted-48)]"
                  placeholder="What&apos;s this about?"
                  style={{ height: '44px' }}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[var(--ink)] mb-2" style={{ fontWeight: 600 }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full px-4 py-3 border border-[var(--hairline)] rounded-[var(--rounded-lg)] focus:outline-none focus:border-[var(--primary)] bg-[var(--canvas)] text-[var(--ink)] placeholder:text-[var(--ink-muted-48)]"
                  placeholder="Tell me about your project or opportunity..."
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                Send Message
              </button>
            </form>
            <p className="text-xs text-[var(--ink-muted-48)] mt-4 text-center" style={{ letterSpacing: '-0.12px' }}>
              Note: This is a demo form. Please use the email or social links above to contact me directly.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
