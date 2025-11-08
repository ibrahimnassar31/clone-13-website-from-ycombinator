"use client";

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const navLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const legalLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const socialLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const logoRef = useRef<HTMLDivElement>(null);
  const cloudLeftRef = useRef<HTMLImageElement>(null);
  const cloudRightRef = useRef<HTMLImageElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<(HTMLDivElement | null)[]>([]);
  const footerBarRef = useRef<HTMLDivElement>(null);
  const copyrightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js';
    script.async = true;
    
    script.onload = () => {
      const scrollTriggerScript = document.createElement('script');
      scrollTriggerScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js';
      scrollTriggerScript.async = true;
      
      scrollTriggerScript.onload = () => {
        const { gsap } = window;
        gsap.registerPlugin(ScrollTrigger);
        
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'absolute inset-0 overflow-hidden pointer-events-none';
        
        for (let i = 0; i < 50; i++) {
          const particle = document.createElement('div');
          particle.className = 'absolute rounded-full bg-white/10';
          particle.style.width = `${Math.random() * 3 + 1}px`;
          particle.style.height = particle.style.width;
          particle.style.left = `${Math.random() * 100}%`;
          particle.style.top = `${Math.random() * 100}%`;
          particlesContainer.appendChild(particle);
          particlesRef.current[i] = particle;
        }
        
        for (let i = 0; i < 3; i++) {
          const shootingStar = document.createElement('div');
          shootingStar.className = 'absolute w-1 h-1 bg-white rounded-full opacity-0';
          shootingStar.style.left = `${Math.random() * 100}%`;
          shootingStar.style.top = `${Math.random() * 50}%`;
          
          const trail = document.createElement('div');
          trail.className = 'absolute w-20 h-px bg-gradient-to-r from-transparent to-white opacity-0';
          trail.style.transformOrigin = 'left center';
          shootingStar.appendChild(trail);
          
          particlesContainer.appendChild(shootingStar);
          particlesRef.current.push(shootingStar);
        }
        
        footerRef.current?.appendChild(particlesContainer);
        
        gsap.set(navLinksRef.current, { opacity: 0, y: 30 });
        gsap.set(legalLinksRef.current, { opacity: 0, y: 20 });
        gsap.set(socialLinksRef.current, { opacity: 0, scale: 0.8 });
        gsap.set(logoRef.current, { opacity: 0, scale: 0.8 });
        gsap.set(cloudLeftRef.current, { x: -100, opacity: 0.7 });
        gsap.set(cloudRightRef.current, { x: 100, opacity: 0.7 });
        gsap.set(particlesRef.current, { opacity: 0 });
        gsap.set(footerBarRef.current, { opacity: 0, y: 50 });
        gsap.set(copyrightRef.current, { opacity: 0, y: 20 });
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            end: "bottom 0%",
            toggleActions: "play none none reverse",
          },
        });

        tl.to(navLinksRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out"
        });

        tl.to(logoRef.current, {
          opacity: 0.2,
          scale: 1,
          duration: 1,
          ease: "power2.out"
        }, "-=0.4");

        tl.to(cloudLeftRef.current, {
          x: 0,
          opacity: 0.9,
          duration: 1.5,
          ease: "power2.out"
        }, "-=0.6");
        
        tl.to(cloudRightRef.current, {
          x: 0,
          opacity: 0.9,
          duration: 1.5,
          ease: "power2.out"
        }, "-=1.2");

        tl.to(particlesRef.current, {
          opacity: 1,
          duration: 1,
          stagger: 0.02,
          ease: "power2.out"
        }, "-=0.8");

        tl.to(legalLinksRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: "power2.out"
        }, "-=0.4");

        tl.to(socialLinksRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)"
        }, "-=0.3");

        tl.to(footerBarRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out"
        }, "-=0.2");

        tl.to(copyrightRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out"
        }, "-=0.4");

        gsap.to(cloudLeftRef.current, {
          y: "random(-20, 20)",
          x: "random(-10, 10)",
          duration: "random(15, 25)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
        
        gsap.to(cloudRightRef.current, {
          y: "random(-20, 20)",
          x: "random(-10, 10)",
          duration: "random(15, 25)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });

        particlesRef.current.forEach((particle) => {
          if (!particle) return;
          
          gsap.to(particle, {
            y: "random(-30, 30)",
            x: "random(-20, 20)",
            duration: "random(4, 8)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        });

        particlesRef.current.slice(-3).forEach((star, index) => {
          if (!star) return;
          
          const shootingStarTL = gsap.timeline({ repeat: -1, delay: index * 3 });
          
          shootingStarTL.to(star, {
            opacity: 1,
            duration: 0.2,
            ease: "power2.out"
          })
          .to(star.querySelector('div'), {
            scaleX: 1,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out"
          }, 0)
          .to(star, {
            x: 300,
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
          }, 0.2)
          .to(star.querySelector('div'), {
            scaleX: 0,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out"
          }, 0.2)
          .set(star, {
            x: 0,
            y: 0
          });
        });

        ScrollTrigger.create({
          trigger: footerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          onUpdate: (self) => {
            gsap.to(cloudLeftRef.current, {
              y: self.progress * 50,
              duration: 0.5
            });
            
            gsap.to(cloudRightRef.current, {
              y: self.progress * 50,
              duration: 0.5
            });
            
            gsap.to(particlesRef.current, {
              y: self.progress * 30,
              duration: 0.5
            });
          }
        });

        navLinksRef.current.forEach((link) => {
          if (!link) return;
          
          link.addEventListener('mouseenter', () => {
            gsap.to(link, {
              y: -5,
              scale: 1.05,
              duration: 0.3,
              ease: "power2.out"
            });
          });
          
          link.addEventListener('mouseleave', () => {
            gsap.to(link, {
              y: 0,
              scale: 1,
              duration: 0.3,
              ease: "power2.out"
            });
          });
        });

        legalLinksRef.current.forEach((link) => {
          if (!link) return;
          
          link.addEventListener('mouseenter', () => {
            gsap.to(link, {
              x: 5,
              duration: 0.3,
              ease: "power2.out"
            });
          });
          
          link.addEventListener('mouseleave', () => {
            gsap.to(link, {
              x: 0,
              duration: 0.3,
              ease: "power2.out"
            });
          });
        });

        socialLinksRef.current.forEach((link) => {
          if (!link) return;
          
          link.addEventListener('mouseenter', () => {
            gsap.to(link, {
              scale: 1.2,
              rotation: 5,
              duration: 0.3,
              ease: "back.out(1.7)"
            });
            
            for (let i = 0; i < 5; i++) {
              const particle = document.createElement('div');
              particle.className = 'absolute rounded-full bg-white/40';
              particle.style.width = `${Math.random() * 4 + 2}px`;
              particle.style.height = particle.style.width;
              particle.style.left = '50%';
              particle.style.top = '50%';
              link.appendChild(particle);
              
              const angle = (i / 5) * Math.PI * 2;
              const distance = Math.random() * 20 + 10;
              
              gsap.set(particle, {
                transformOrigin: 'center'
              });
              
              gsap.to(particle, {
                x: Math.cos(angle) * distance,
                y: Math.sin(angle) * distance,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
                onComplete: () => {
                  if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                  }
                }
              });
            }
          });
          
          link.addEventListener('mouseleave', () => {
            gsap.to(link, {
              scale: 1,
              rotation: 0,
              duration: 0.3,
              ease: "power2.out"
            });
          });
        });
      };
      
      document.head.appendChild(scrollTriggerScript);
    };

    document.head.appendChild(script);

    return () => {
      const scripts = document.head.querySelectorAll('script');
      scripts.forEach(script => {
        if (script.src.includes('gsap') || script.src.includes('ScrollTrigger')) {
          document.head.removeChild(script);
        }
      });
    };
  }, []);

  const setNavLinkRef = (el: HTMLAnchorElement | null, index: number) => {
    navLinksRef.current[index] = el;
  };

  const setLegalLinkRef = (el: HTMLAnchorElement | null, index: number) => {
    legalLinksRef.current[index] = el;
  };

  const setSocialLinkRef = (el: HTMLAnchorElement | null, index: number) => {
    socialLinksRef.current[index] = el;
  };

  return (
    <footer ref={footerRef} className="relative bg-[#FAF9F7] text-primary print:hidden w-full">
      <div className="relative flex flex-col items-center justify-center p-8 lg:p-16 min-h-[70vh] overflow-hidden rounded-t-[2.5rem] w-full">
        <div className="absolute inset-0 bg-gradient-to-b from-[#114a6e] via-[#1a5f8a] to-[#2cb1e3] w-full"></div>
        <div
          ref={starsRef}
          className="absolute top-[-50vh] left-0 right-0 bottom-[-50vh] bg-repeat opacity-50 w-full"
          style={{ backgroundImage: "url('https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/stars-14.png?')" }}
        ></div>

        <Image
          ref={cloudLeftRef}
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/cloud-1.C_9MDCPm_Z1LbSI0-1.webp?"
          alt=""
          width={3320}
          height={2203}
          className="max-w-none pointer-events-none absolute -bottom-[50vh] -left-1/4 h-auto w-[250%] lg:-left-full lg:top-auto lg:-bottom-1/4 lg:w-[150%] xl:-left-[80%]"
          unoptimized
        />
        <Image
          ref={cloudRightRef}
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/cloud-1.C_9MDCPm_Z1LbSI0-1.webp?"
          alt=""
          width={3320}
          height={2203}
          className="max-w-none pointer-events-none absolute -bottom-[50vh] -right-1/4 h-auto w-[250%] lg:-right-full lg:top-auto lg:-bottom-1/4 lg:w-[150%] xl:-right-[80%]"
          unoptimized
        />

        <ul className="flex items-center flex-wrap justify-center gap-x-8 gap-y-2 relative text-white font-medium text-sm md:text-base z-10">
          <li><Link ref={(el) => setNavLinkRef(el, 0)} href="/find-a-role" className="hover:opacity-50 duration-500">Find a role</Link></li>
          <li><Link ref={(el) => setNavLinkRef(el, 1)} href="/find-talent" className="hover:opacity-50 duration-500">Find talent</Link></li>
          <li><Link ref={(el) => setNavLinkRef(el, 2)} href="/about-us" className="hover:opacity-50 duration-500">About us</Link></li>
          <li><Link ref={(el) => setNavLinkRef(el, 3)} href="/contact-us" className="hover:opacity-50 duration-500">Contact us</Link></li>
        </ul>

        <div ref={logoRef} className="absolute bottom-0 text-[35vw] lg:text-[25vw] font-black text-black leading-none pointer-events-none opacity-20">
          <div className="flex justify-center">
            <span>golden</span>
          </div>
        </div>

        <div ref={footerBarRef} className="absolute bottom-0 left-0 right-0 p-8 lg:p-16 flex flex-wrap justify-center sm:justify-between items-end gap-x-8 gap-y-4 text-white z-10">
          <ul className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-sm relative">
            <li><Link ref={(el) => setLegalLinkRef(el, 0)} href="/terms-conditions/" className="hover:opacity-50 duration-500">Terms &amp; conditions</Link></li>
            <li><Link ref={(el) => setLegalLinkRef(el, 1)} href="/privacy-policy/" className="hover:opacity-50 duration-500">Privacy policy</Link></li>
            <li><Link ref={(el) => setLegalLinkRef(el, 2)} href="/equality-policy/" className="hover:opacity-50 duration-500">Equality policy</Link></li>
          </ul>
          <ul className="flex gap-4 relative">
            <li>
              <a ref={(el) => setSocialLinkRef(el, 0)} href="https://www.linkedin.com/company/makeitgolden/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="w-6 h-6 text-white fill-white"/>
              </a>
            </li>
            <li>
              <a ref={(el) => setSocialLinkRef(el, 1)} href="https://www.instagram.com/golden_ldn" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="w-6 h-6 text-white"/>
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <div ref={copyrightRef} className="px-8 lg:px-16 py-4 flex flex-col md:flex-row gap-4 items-center justify-between text-primary text-xs bg-[#FAF9F7] w-full">
        <p className="text-center md:text-left">© 2025 Golden LDN Limited. All rights reserved.</p>
        <p className="text-center md:text-right max-w-lg">Registered in England. Registered company address: 85 Great Portland Street, First Floor, London, W1W 7LT. Company number: 15359041.</p>
      </div>
    </footer>
  );
};

export default Footer;