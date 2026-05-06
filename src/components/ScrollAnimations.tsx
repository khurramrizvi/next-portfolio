'use client';

import { useEffect } from 'react';

export default function ScrollAnimations() {
  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // If user prefers reduced motion, immediately show all elements
      const animateElements = document.querySelectorAll('.animate-on-scroll');
      animateElements.forEach((el) => {
        el.classList.add('in-view');
      });
      return;
    }

    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          
          // Add the in-view class to trigger animations
          element.classList.add('in-view');
          
          // Handle staggered animations for grouped elements
          handleStaggeredAnimations(element);
          
          // Stop observing this element once it's animated
          observer.unobserve(element);
        }
      });
    }, observerOptions);

    // Function to handle staggered animations for child elements
    const handleStaggeredAnimations = (parentElement: HTMLElement) => {
      // Look for staggered children within this element
      const staggeredChildren = parentElement.querySelectorAll('.animate-stagger');
      
      if (staggeredChildren.length > 0) {
        staggeredChildren.forEach((child, index) => {
          const delay = index * 100; // 100ms delay between each child
          setTimeout(() => {
            child.classList.add('in-view');
          }, delay);
        });
      }
      
      // Handle skill cards with special staggered animation
      const skillCards = parentElement.querySelectorAll('.skill-card');
      if (skillCards.length > 0 && parentElement.classList.contains('skill-cards-container')) {
        skillCards.forEach((card, index) => {
          const delay = index * 150; // 150ms delay between skill cards
          setTimeout(() => {
            card.classList.add('in-view');
          }, delay);
        });
      }
    };

    // Initialize animations - observe all elements with animate-on-scroll class
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach((el) => {
      // Add initial animation state
      if (!el.classList.contains('in-view')) {
        observer.observe(el);
      }
    });

    // Handle elements that should animate together as a group
    const animateGroups = document.querySelectorAll('.animate-group');
    animateGroups.forEach((group) => {
      observer.observe(group);
    });

    // Listen for reduced motion preference changes
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        // User now prefers reduced motion - show all elements immediately
        const hiddenElements = document.querySelectorAll('.animate-on-scroll:not(.in-view)');
        hiddenElements.forEach((el) => {
          el.classList.add('in-view');
          observer.unobserve(el);
        });
      }
    };
    
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      // Cleanup observers
      animateElements.forEach((el) => observer.unobserve(el));
      animateGroups.forEach((group) => observer.unobserve(group));
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return null;
}