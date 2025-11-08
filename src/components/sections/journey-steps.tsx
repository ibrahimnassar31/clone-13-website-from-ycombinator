"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useEffect } from "react";

const journeyData = [
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/knob.BrlfdlUj_Z23YgdJ-8.webp?",
    title: "A warm welcome through Golden door",
    description: "We love connecting with ambitious, creative companies and talent.",
    color: "from-[#87CEEB] to-[#5DADE2]"
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/magnifying-glass.Cx91N-ws_ZIHQjq-9.webp?",
    title: "We discover what matters most",
    description: "Through warm conversations, we ensure our values align and explore what a happy fit looks like.",
    color: "from-[#B19CD9] to-[#8E44AD]"
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/chip.PLybczqF_1adAxi-10.webp?",
    title: "Smart tech takes care of the admin",
    description: "So we can focus on what matters most - real human connection.",
    color: "from-[#F4A6CD] to-[#E91E63]"
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/hands.mP3xTTZB_171Mps-11.webp?",
    title: "We curate thoughtful matches",
    description: "Based on skillset, personality, values and cultural fit.",
    color: "from-[#48D1CC] to-[#16A085]"
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/people.C6viljdk_1M2igx-12.webp?",
    title: "We connect exceptional people",
    description: "And we watch sparks fly.",
    color: "from-[#FFD700] to-[#F39C12]"
  },
];

const JourneySteps = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const stepsRef = useRef<(HTMLLIElement | null)[]>([]);
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const iconsRef = useRef<(HTMLImageElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const connectorRef = useRef<HTMLDivElement>(null);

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
        
        const connector = document.createElement('div');
        connector.className = 'absolute left-1/2 top-0 w-1 h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent transform -translate-x-1/2 hidden lg:block';
        connectorRef.current = connector;
        
        gsap.set(titleRef.current, { opacity: 0, y: 50 });
        gsap.set(stepsRef.current, { opacity: 0, y: 60 });
        gsap.set(cardsRef.current, { scale: 0.9, rotationY: 15 });
        gsap.set(iconsRef.current, { scale: 0.8, rotation: -10 });
        gsap.set(textRefs.current, { opacity: 0, y: 20 });
        gsap.set(connector, { scaleY: 0, transformOrigin: "top center" });
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        });

        tl.to(titleRef.current, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out"
        });

        tl.to(connector, {
          scaleY: 1,
          duration: 1.5,
          ease: "power2.inOut"
        }, "-=0.5");

        tl.to(stepsRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out"
        }, "-=1");

        tl.to(cardsRef.current, {
          scale: 1,
          rotationY: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.2)"
        }, "-=0.8");

        tl.to(iconsRef.current, {
          scale: 1,
          rotation: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)"
        }, "-=0.6");

        tl.to(textRefs.current, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out"
        }, "-=0.4");

        if (sectionRef.current) {
          sectionRef.current.querySelector('.container')?.appendChild(connector);
        }

        cardsRef.current.forEach((card, index) => {
          if (!card) return;
          
          const icon = iconsRef.current[index];
          const text = textRefs.current[index];
          
          card.addEventListener('mouseenter', () => {
            gsap.to(card, {
              y: -10,
              scale: 1.03,
              rotationY: 5,
              duration: 0.4,
              ease: "power2.out"
            });
            
            if (icon) {
              gsap.to(icon, {
                scale: 1.1,
                rotation: 5,
                duration: 0.4,
                ease: "back.out(1.7)"
              });
            }
            
            if (text) {
              gsap.to(text, {
                y: -5,
                duration: 0.4,
                ease: "power2.out"
              });
            }
          });
          
          card.addEventListener('mouseleave', () => {
            gsap.to(card, {
              y: 0,
              scale: 1,
              rotationY: 0,
              duration: 0.4,
              ease: "power2.out"
            });
            
            if (icon) {
              gsap.to(icon, {
                scale: 1,
                rotation: 0,
                duration: 0.4,
                ease: "power2.out"
              });
            }
            
            if (text) {
              gsap.to(text, {
                y: 0,
                duration: 0.4,
                ease: "power2.out"
              });
            }
          });

          if (icon) {
            gsap.to(icon, {
              scale: 1.05,
              duration: 2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: index * 0.2
            });
          }
        });

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          onUpdate: (self) => {
            gsap.to(iconsRef.current, {
              y: self.progress * -20,
              duration: 0.5
            });
          }
        });

        const dots = [];
        for (let i = 0; i < journeyData.length; i++) {
          const dot = document.createElement('div');
          dot.className = 'absolute w-4 h-4 bg-white rounded-full shadow-lg';
          dot.style.top = `${20 + (i * 20)}%`;
          dot.style.left = '50%';
          dot.style.transform = 'translateX(-50%)';
          connector.appendChild(dot);
          dots.push(dot);
          
          gsap.fromTo(dot, 
            { scale: 0 },
            { 
              scale: 1,
              duration: 0.5,
              delay: 0.5 + (i * 0.2),
              ease: "back.out(1.7)"
            }
          );
          
          gsap.to(dot, {
            scale: 1.3,
            opacity: 0.7,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.3
          });
        }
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

  const setStepRef = (el: HTMLLIElement | null, index: number) => {
    stepsRef.current[index] = el;
  };

  const setCardRef = (el: HTMLAnchorElement | null, index: number) => {
    cardsRef.current[index] = el;
  };

  const setIconRef = (el: HTMLImageElement | null, index: number) => {
    iconsRef.current[index] = el;
  };

  const setTextRef = (el: HTMLDivElement | null, index: number) => {
    textRefs.current[index] = el;
  };

  return (
    <section ref={sectionRef} className="bg-background py-[120px] text-center relative overflow-hidden">
      <div className="container relative">
        <h2 ref={titleRef} className="text-5xl font-bold text-primary tracking-tight leading-tight mb-8">
          Your journey to <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">perfect match</span>
        </h2>
        <div className="mx-auto mt-20 max-w-[900px] lg:mt-[120px] relative">
          <ul className="flex flex-col gap-10 lg:gap-16">
            {journeyData.map((step, index) => (
              <li
                key={step.title}
                ref={(el) => setStepRef(el, index)}
                className={`flex w-full lg:w-1/2 ${
                  index % 2 !== 0 ? "lg:self-end lg:translate-x-1/2" : "lg:translate-x-0"
                } relative`}
              >
                <div className="absolute left-1/2 top-1/2 w-4 h-4 bg-white rounded-full shadow-lg transform -translate-x-1/2 -translate-y-1/2 hidden lg:block z-10"></div>
                <Link
                  ref={(el) => setCardRef(el, index)}
                  href="/contact-us"
                  className={`flex w-full flex-col items-center gap-8 rounded-[24px] bg-gradient-to-br ${step.color} p-10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden group`}
                >
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300"></div>
                  <div className="relative z-10">
                    <Image
                      ref={(el) => setIconRef(el, index)}
                      src={step.icon}
                      alt={step.title}
                      width={200}
                      height={200}
                      className="h-auto w-full max-w-[200px] transition-transform duration-300"
                    />
                  </div>
                  <div 
                    ref={(el) => setTextRef(el, index)}
                    className="max-w-[340px] text-center relative z-10"
                  >
                    <h3 className="text-2xl font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-base text-white/90">
                      {step.description}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default JourneySteps;