'use client'
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FounderQuote = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const authorRef = useRef<HTMLParagraphElement>(null);
  const highlightSpans = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const quote = quoteRef.current;
    const author = authorRef.current;
    const spans = highlightSpans.current;

    if (!section || !quote || !author) return;

    gsap.set([quote, author], { 
      autoAlpha: 0,
      y: 50 
    });

    const tl = gsap.timeline({
      delay: 0.2
    });

    tl.to(quote, {
      autoAlpha: 1,
      y: 0,
      duration: 1.2,
      ease: "power2.out"
    });

    tl.to(author, {
      autoAlpha: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out"
    }, "-=0.4");

    spans.forEach((span, index) => {
      if (!span) return;

      const originalBg = window.getComputedStyle(span).backgroundColor;
      
      gsap.set(span, {
        scale: 1,
        rotation: index === 0 ? -1 : 1,
        autoAlpha: 0.8
      });

      const hoverTl = gsap.timeline({ paused: true });
      
      hoverTl
        .to(span, {
          scale: 1.1,
          duration: 0.3,
          ease: "back.out(1.7)"
        })
        .to(span, {
          rotation: 0,
          duration: 0.3,
          ease: "power2.out"
        }, 0)
        .to(span, {
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          duration: 0.3,
          ease: "power2.out"
        }, 0)
        .to(span, {
          backgroundColor: lightenColor(originalBg, 20),
          duration: 0.3
        }, 0);

      const handleMouseEnter = () => hoverTl.play();
      const handleMouseLeave = () => hoverTl.reverse();

      span.addEventListener('mouseenter', handleMouseEnter);
      span.addEventListener('mouseleave', handleMouseLeave);

      gsap.to(span, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.6,
        delay: 0.8 + (index * 0.2),
        ease: "power2.out",
        onComplete: () => {
          gsap.to(span, {
            y: -5,
            duration: 2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1
          });
        }
      });

      return () => {
        span.removeEventListener('mouseenter', handleMouseEnter);
        span.removeEventListener('mouseleave', handleMouseLeave);
      };
    });

    ScrollTrigger.create({
      trigger: section,
      start: "top 80%",
      end: "bottom 20%",
      onEnter: () => tl.play(),
      onLeave: () => tl.pause(),
      onEnterBack: () => tl.play(),
      onLeaveBack: () => tl.pause()
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const lightenColor = (color: string, percent: number): string => {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
  };

  const addToRefs = (el: HTMLSpanElement | null, index: number) => {
    if (el && !highlightSpans.current.includes(el)) {
      highlightSpans.current[index] = el;
    }
  };

  return (
    <section ref={sectionRef} className="bg-background py-32 overflow-hidden">
      <div className="container px-8 lg:px-16">
        <blockquote 
          ref={quoteRef}
          className="text-center text-5xl font-bold text-primary leading-[1.2] relative"
        >
          "I decided to build something better. Creating a talent consultancy
          rooted in{' '}
          <span 
            ref={(el) => addToRefs(el, 0)}
            className="bg-[#F4A6CD] rounded-full px-4 inline-block relative py-1 cursor-pointer transition-all duration-300 hover:shadow-lg"
            style={{ transformOrigin: 'center' }}
          >
            empathy
          </span>
          ,{' '}
          <span 
            ref={(el) => addToRefs(el, 1)}
            className="bg-[#FFD700] rounded-full px-4 inline-block relative py-1 cursor-pointer transition-all duration-300 hover:shadow-lg"
            style={{ transformOrigin: 'center' }}
          >
            honesty
          </span>{' '}
          and proper{' '}
          <span 
            ref={(el) => addToRefs(el, 2)}
            className="bg-[#87CEEB] rounded-full px-4 inline-block relative py-1 cursor-pointer transition-all duration-300 hover:shadow-lg"
            style={{ transformOrigin: 'center' }}
          >
            human connection
          </span>
          ."
        </blockquote>
        <p 
          ref={authorRef}
          className="text-center text-xl font-normal text-foreground pt-8 leading-[1.6] relative"
        >
          Kate Douglas, Golden Founder
        </p>
      </div>
    </section>
  );
};

export default FounderQuote;
