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
    title: "Contact | Khurram Rizvi Portfolio",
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
    title: "Contact | Khurram Rizvi Portfolio",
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
    <div className="min-h-screen bg-[var(--canvas)]">
      <ScrollAnimations />
      <div className="max-w-4xl mx-auto responsive-padding-x section-padding">
        {/* Header */}
        <div className="mb-16">
          <h1 className="display-lg text-[var(--ink)] mb-6 animate-slide-up">
            Contact
          </h1>
          <p className="text-xl text-[var(--body)] max-w-3xl leading-relaxed animate-fade-in-scroll">
            I&apos;m always interested in discussing new opportunities, innovative projects,
            and ways to create impactful products together.
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12 animate-group">
          <div className="bg-[var(--surface-card)] rounded-[var(--rounded-lg)] p-8 animate-stagger">
            <h2 className="display-sm text-[var(--ink)] mb-6">Get In Touch</h2>
            <div className="space-y-4 text-[var(--body)] leading-relaxed">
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

          <div className="bg-[var(--surface-card)] rounded-[var(--rounded-lg)] p-8 animate-stagger">
            <h2 className="display-sm text-[var(--ink)] mb-6">Current Status</h2>
            <div className="space-y-4 text-[var(--body)] leading-relaxed">
              <div className="flex items-center gap-3">
                <div className="status-dot status-dot-available"></div>
                <span className="font-medium text-[var(--ink)]">Available for new opportunities</span>
              </div>
              <p>
                I&apos;m currently working as a Product Manager at Enso Group, but I&apos;m always
                open to discussing exciting new challenges and opportunities that align
                with my passion for building impactful products.
              </p>
              <p>
                <strong className="text-[var(--ink)]">Location:</strong> India (Open to remote work)
              </p>
              <p>
                <strong className="text-[var(--ink)]">Response Time:</strong> Usually within 24 hours
              </p>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="mb-12 animate-on-scroll">
          <hr className="hairline mb-12" />
          <h2 className="display-md text-[var(--ink)] mb-8">Find Me Online</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-[var(--hairline)] rounded-[var(--rounded-lg)] p-6 text-center hover:bg-[var(--surface-soft)] transition-colors animate-scale-in-scroll"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-3xl mb-3 flex justify-center text-[var(--ink)]">{link.icon}</div>
                <h3 className="font-medium text-[var(--ink)] mb-2 group-hover:text-[var(--muted)] transition-colors">
                  {link.name}
                </h3>
                <p className="text-sm text-[var(--muted)]">{link.description}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="animate-on-scroll">
          <hr className="hairline mb-12" />
          <h2 className="display-md text-[var(--ink)] mb-6">Send a Message</h2>
          <div className="border border-[var(--hairline)] rounded-[var(--rounded-lg)] p-8">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--ink)] mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 border border-[var(--hairline)] rounded-[var(--rounded-md)] focus:outline-none focus:border-[var(--primary)] bg-[var(--canvas)] text-[var(--ink)] placeholder:text-[var(--muted-soft)]"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--ink)] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 border border-[var(--hairline)] rounded-[var(--rounded-md)] focus:outline-none focus:border-[var(--primary)] bg-[var(--canvas)] text-[var(--ink)] placeholder:text-[var(--muted-soft)]"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[var(--ink)] mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-3 border border-[var(--hairline)] rounded-[var(--rounded-md)] focus:outline-none focus:border-[var(--primary)] bg-[var(--canvas)] text-[var(--ink)] placeholder:text-[var(--muted-soft)]"
                  placeholder="What's this about?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[var(--ink)] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className="w-full px-4 py-3 border border-[var(--hairline)] rounded-[var(--rounded-md)] focus:outline-none focus:border-[var(--primary)] bg-[var(--canvas)] text-[var(--ink)] placeholder:text-[var(--muted-soft)]"
                  placeholder="Tell me about your project or opportunity..."
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                Send Message
              </button>
            </form>
            <p className="text-sm text-[var(--muted)] mt-4 text-center">
              Note: This is a demo form. Please use the email or social links above to contact me directly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
