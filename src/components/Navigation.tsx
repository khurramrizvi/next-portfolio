'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

const Navigation = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Apple-style black global nav — 44px height */}
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ backgroundColor: '#000000', height: '44px' }}>
        <div className="max-w-5xl mx-auto responsive-padding-x h-full">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <Link href="/" className="flex items-center" style={{ color: '#ffffff', fontSize: '12px', fontWeight: 400, letterSpacing: '-0.12px', fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif' }}>
              <span>Khurram Rizvi</span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-6" style={{ color: '#ffffff', fontSize: '12px', fontWeight: 400, letterSpacing: '-0.12px', fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif' }}>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-opacity hover:opacity-70"
                  style={{
                    color: pathname === item.href ? '#ffffff' : '#cccccc',
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center ml-4">
                <ThemeToggle />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2"
                aria-label="Toggle mobile menu"
                style={{ color: '#ffffff' }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden" style={{ backgroundColor: '#1d1d1f' }}>
            <div className="responsive-padding-x py-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2"
                  style={{ color: pathname === item.href ? '#ffffff' : '#cccccc', fontSize: '14px', fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif' }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
      {/* Spacer for the fixed 44px nav */}
      <div style={{ height: '44px' }} />
    </>
  );
};

export default Navigation;
