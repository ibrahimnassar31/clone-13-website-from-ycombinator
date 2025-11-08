"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useEffect } from "react";

const ActionButtons = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const buttonsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const iconsRef = useRef<(HTMLImageElement | null)[]>([]);
  const textRef = useRef<(HTMLHeadingElement | null)[]>([]);
  const overlayRef = useRef<(HTMLDivElement | null)[]>([]);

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
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.set(buttonsRef.current, { 
          opacity: 0, 
          y: 50,
          scale: 0.9
        });
        
        gsap.set(iconsRef.current, { 
          opacity: 0, 
          rotation: -15,
          scale: 0.8
        });
        
        gsap.set(textRef.current, { 
          opacity: 0, 
          x: -30
        });

        tl.to(buttonsRef.current, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out"
        })
        .to(iconsRef.current, {
          opacity: 1,
          rotation: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: "back.out(1.7)"
        }, "-=0.6")
        .to(textRef.current, {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: "power2.out"
        }, "-=0.6");

        buttonsRef.current.forEach((button, index) => {
          if (!button) return;
          
          const overlay = document.createElement('div');
          overlay.className = 'absolute inset-0 rounded-[32px] bg-primary opacity-0 pointer-events-none z-0';
          button.appendChild(overlay);
          overlayRef.current[index] = overlay;
          
          button.addEventListener('mouseenter', () => {
            gsap.to(button, {
              scale: 1.02,
              duration: 0.3,
              ease: "power2.out"
            });
            
            gsap.to(overlay, {
              opacity: 1,
              duration: 0.3,
              ease: "power2.out"
            });
            
            gsap.to(button.querySelector('h3'), {
              color: "#ffffff",
              duration: 0.3,
              ease: "power2.out"
            });
            
            if (index === 0) {
              gsap.to(iconsRef.current[index], {
                rotation: 15,
                duration: 0.5,
                ease: "power2.inOut",
                yoyo: true,
                repeat: 1
              });
            } else {
              gsap.to(iconsRef.current[index], {
                x: 10,
                duration: 0.3,
                ease: "power2.out",
                yoyo: true,
                repeat: 1
              });
            }
          });
          
          button.addEventListener('mouseleave', () => {
            gsap.to(button, {
              scale: 1,
              duration: 0.3,
              ease: "power2.out"
            });
            
            gsap.to(overlay, {
              opacity: 0,
              duration: 0.3,
              ease: "power2.out"
            });
            
            gsap.to(button.querySelector('h3'), {
              color: "",
              duration: 0.3,
              ease: "power2.out"
            });
            
            gsap.to(iconsRef.current[index], {
              rotation: 0,
              x: 0,
              duration: 0.3,
              ease: "power2.out"
            });
          });
          
          button.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { left, top, width, height } = button.getBoundingClientRect();
            
            const x = (clientX - left) / width - 0.5;
            const y = (clientY - top) / height - 0.5;
            
            gsap.to(iconsRef.current[index], {
              x: x * 10,
              y: y * 10,
              duration: 0.5,
              ease: "power2.out"
            });
            
            gsap.to(textRef.current[index], {
              x: x * 5,
              y: y * 5,
              duration: 0.5,
              ease: "power2.out"
            });
          });
          
          button.addEventListener('mouseleave', () => {
            gsap.to(iconsRef.current[index], {
              x: 0,
              y: 0,
              duration: 0.5,
              ease: "power2.out"
            });
            
            gsap.to(textRef.current[index], {
              x: 0,
              y: 0,
              duration: 0.5,
              ease: "power2.out"
            });
          });
        });

        buttonsRef.current.forEach((button, index) => {
          if (!button) return;
          
          gsap.to(button, {
            y: "random(-5, 5)",
            duration: "random(4, 6)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.5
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

  const setButtonRef = (el: HTMLAnchorElement | null, index: number) => {
    buttonsRef.current[index] = el;
  };

  const setIconRef = (el: HTMLImageElement | null, index: number) => {
    iconsRef.current[index] = el;
  };

  const setTextRef = (el: HTMLHeadingElement | null, index: number) => {
    textRef.current[index] = el;
  };

  return (
    <section ref={sectionRef} className="bg-background py-[120px]">
      <div className="max-w-[1200px] mx-auto px-8 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Link
            ref={(el) => setButtonRef(el, 0)}
            href="/find-talent"
            className="group relative flex justify-between items-center border border-primary text-primary rounded-[32px] p-10 overflow-hidden transition-all duration-300"
          >
            <h3 ref={(el) => setTextRef(el, 0)} className="text-3xl font-semibold leading-snug relative z-10">Find talent</h3>
            <Image
              ref={(el) => setIconRef(el, 0)}
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/binoculars.vkCxqLPH-5.png?"
              alt="Binoculars icon"
              width={63}
              height={78}
              className="w-auto h-[78px] transform-gpu transition-transform duration-300 relative z-10"
            />
          </Link>
          <Link
            ref={(el) => setButtonRef(el, 1)}
            href="/find-a-role"
            className="group relative flex justify-between items-center border border-primary text-primary rounded-[32px] p-10 overflow-hidden transition-all duration-300"
          >
            <h3 ref={(el) => setTextRef(el, 1)} className="text-3xl font-semibold leading-snug relative z-10">Find your next role</h3>
            <Image
              ref={(el) => setIconRef(el, 1)}
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/pointing-hand.BqTRvC3g-6.png?"
              alt="Pointing hand icon"
              width={80}
              height={80}
              className="w-auto h-[80px] transform-gpu transition-transform duration-300 relative z-10"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ActionButtons;