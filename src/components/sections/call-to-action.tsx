"use client";

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const CallToAction = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const airplaneRef = useRef<HTMLImageElement>(null);
  const buttonBgRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<(HTMLDivElement | null)[]>([]);
  const trailRef = useRef<HTMLDivElement>(null);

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
        
        const starsContainer = document.createElement('div');
        starsContainer.className = 'absolute inset-0 overflow-hidden pointer-events-none';
        
        for (let i = 0; i < 20; i++) {
          const star = document.createElement('div');
          star.className = 'absolute rounded-full bg-primary/10';
          star.style.width = `${Math.random() * 4 + 1}px`;
          star.style.height = star.style.width;
          star.style.left = `${Math.random() * 100}%`;
          star.style.top = `${Math.random() * 100}%`;
          starsContainer.appendChild(star);
          starsRef.current[i] = star;
        }
        
        sectionRef.current?.appendChild(starsContainer);
        
        const trail = document.createElement('div');
        trail.className = 'absolute w-1 h-8 bg-gradient-to-b from-transparent to-primary/20 rounded-full opacity-0 pointer-events-none';
        trailRef.current = trail;
        
        gsap.set(textRef.current, { opacity: 0, y: 50 });
        gsap.set(buttonRef.current, { opacity: 0, x: 50 });
        gsap.set(airplaneRef.current, { rotation: -12, scale: 0.8 });
        gsap.set(starsRef.current, { opacity: 0, scale: 0 });
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        });

        tl.to(textRef.current, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out"
        });

        tl.to(buttonRef.current, {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out"
        }, "-=0.5");

        tl.to(airplaneRef.current, {
          rotation: 0,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)"
        }, "-=0.5");

        tl.to(starsRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: "back.out(1.2)"
        }, "-=0.3");

        starsRef.current.forEach((star) => {
          if (!star) return;
          
          gsap.to(star, {
            y: "random(-20, 20)",
            x: "random(-10, 10)",
            duration: "random(3, 6)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        });

        buttonRef.current?.addEventListener('mouseenter', () => {
          if (!buttonRef.current) return;

          if (trailRef.current) {
            buttonRef.current.appendChild(trailRef.current);
            
            gsap.set(trailRef.current, {
              top: '50%',
              left: '10%',
              height: '0px',
              opacity: 0
            });
            
            gsap.to(trailRef.current, {
              height: '40px',
              opacity: 1,
            });
          }
          
          gsap.to(buttonRef.current, {
            backgroundColor: '#F4A6CD',
            borderColor: '#F4A6CD',
            duration: 0.3,
            ease: "power2.out"
          });
          
          gsap.to(buttonRef.current.querySelector('span'), {
            color: '#ffffff',
            x: 5,
            duration: 0.3,
            ease: "power2.out"
          });
          
          gsap.to(airplaneRef.current, {
            rotation: 15,
            x: 20,
            y: -10,
            scale: 1.1,
            duration: 0.5,
            ease: "power2.out"
          });
          
          gsap.timeline({ repeat: -1 })
            .to(airplaneRef.current, {
              rotation: 5,
              duration: 1,
              ease: "sine.inOut"
            })
            .to(airplaneRef.current, {
              rotation: 15,
              duration: 1,
              ease: "sine.inOut"
            });
        });
        
        buttonRef.current?.addEventListener('mouseleave', () => {
          if (trailRef.current && trailRef.current.parentNode) {
            gsap.to(trailRef.current, {
              height: '0px',
              opacity: 0,
              duration: 0.2,
              ease: "power2.in",
              onComplete: () => {
                if (trailRef.current?.parentNode) {
                  trailRef.current.parentNode.removeChild(trailRef.current);
                }
              }
            });
          }
          
          gsap.to(buttonRef.current, {
            backgroundColor: 'transparent',
            borderColor: '',
            duration: 0.3,
            ease: "power2.out"
          });
          
          gsap.to(buttonRef.current.querySelector('span'), {
            color: '',
            x: 0,
            duration: 0.3,
            ease: "power2.out"
          });
          
          gsap.to(airplaneRef.current, {
            rotation: -12,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.5,
            ease: "power2.out"
          });
        });

        buttonRef.current?.addEventListener('click', (e) => {
          const ripple = document.createElement('div');
          ripple.className = 'absolute rounded-full bg-primary/20 pointer-events-none';
          ripple.style.width = '20px';
          ripple.style.height = '20px';
          
          const rect = buttonRef.current!.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          ripple.style.left = `${x}px`;
          ripple.style.top = `${y}px`;
          ripple.style.transform = 'translate(-50%, -50%)';
          
          buttonRef.current!.appendChild(ripple);
          
          gsap.to(ripple, {
            width: '300px',
            height: '300px',
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            onComplete: () => {
              if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
              }
            }
          });
          
          gsap.to(airplaneRef.current, {
            x: 100,
            y: -50,
            rotation: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power2.in",
            onComplete: () => {
              setTimeout(() => {
                gsap.set(airplaneRef.current, { opacity: 1 });
                gsap.to(airplaneRef.current, {
                  x: 0,
                  y: 0,
                  rotation: -12,
                  duration: 0.5,
                  ease: "back.out(1.7)"
                });
              }, 300);
            }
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

  return (
    <section ref={sectionRef} className="py-32 bg-gradient-to-br from-background to-[#FAF9F7] text-primary relative overflow-hidden">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center relative z-10">
        <div>
          <p 
            ref={textRef}
            className="text-body-large max-w-[50rem] leading-relaxed"
          >
            If you're expanding or building a team, or looking to take your next
            step, we'd <span className="text-accent font-semibold">love to hear</span> from you.
          </p>
        </div>
        <div className="lg:justify-self-end w-fit relative">
          <Link
            ref={buttonRef}
            href="/contact-us"
            className="group flex items-center justify-between border border-primary/20 p-6 lg:px-8 lg:py-6 rounded-3xl transition-all duration-300 relative overflow-hidden"
          >
            <span className="text-navigation whitespace-nowrap relative z-10">
              Let's chat
            </span>
            <Image
              ref={airplaneRef}
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/paper-airplane.BZdF0AyI-13.png"
              alt="Paper airplane"
              width={128}
              height={128}
              className="w-24 lg:w-32 h-auto block transform -rotate-12 -mr-4 -mt-4 lg:-mr-6 lg:-mt-6 relative z-10"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;