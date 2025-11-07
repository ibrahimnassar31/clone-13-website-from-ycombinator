"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HeroSection = () => {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const cloudsRef = useRef<(HTMLImageElement | null)[]>([]);
  const gradientRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!heroRef.current) return;
    
    gsap.set(titleRef.current, { opacity: 0, y: 50 });
    gsap.set(descriptionRef.current, { opacity: 0, y: 30 });
    gsap.set(cloudsRef.current, { opacity: 0 });
    
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" }
    });
    
    tl.fromTo(
      gradientRef.current,
      { backgroundPosition: "0% 0%" },
      { 
        backgroundPosition: "0% 100%", 
        duration: 3,
        ease: "power2.inOut"
      },
      0
    );
    
    tl.to(cloudsRef.current, {
      opacity: 1,
      duration: 1.5,
      stagger: 0.2,
      ease: "power2.out"
    }, 0.3);
    
    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out"
    }, 0.8);
    
    const titleText = titleRef.current?.textContent;
    if (titleRef.current && titleText) {
      titleRef.current.innerHTML = titleText.split('').map(char => 
        `<span class="title-char">${char === ' ' ? '&nbsp;' : char}</span>`
      ).join('');
      
      gsap.fromTo(".title-char", 
        { 
          opacity: 0, 
          y: 50,
          rotationX: 90,
          transformPerspective: 500
        },
        { 
          opacity: 1, 
          y: 0,
          rotationX: 0,
          duration: 0.8,
          stagger: 0.02,
          ease: "back.out(1.7)",
          delay: 0.8
        }
      );
    }
    
    tl.to(descriptionRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out"
    }, 1.2);
    
    cloudsRef.current.forEach((cloud, index) => {
      if (!cloud) return;
      
      const cloudTL = gsap.timeline({ repeat: -1, yoyo: true });
      
      if (index === 0) {
        cloudTL.to(cloud, { y: 30, rotation: 2, duration: 15, ease: "sine.inOut" });
      } else if (index === 1) {
        cloudTL.to(cloud, { y: -20, rotation: -1, duration: 18, ease: "sine.inOut" });
      } else if (index === 2) {
        cloudTL.to(cloud, { y: 15, x: 10, rotation: 1, duration: 20, ease: "sine.inOut" });
      } else {
        cloudTL.to(cloud, { y: -10, x: -5, rotation: -2, duration: 22, ease: "sine.inOut" });
      }
    });
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const { clientX, clientY } = e;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      
      const x = (clientX - left) / width - 0.5;
      const y = (clientY - top) / height - 0.5;
      
      cloudsRef.current.forEach((cloud, index) => {
        if (!cloud) return;
        
        const depth = 0.5 + (index * 0.1);
        const moveX = x * 40 * depth;
        const moveY = y * 30 * depth;
        
        gsap.to(cloud, {
          x: moveX,
          y: moveY,
          duration: 1,
          ease: "power2.out"
        });
      });
      
      gsap.to(starsRef.current, {
        x: x * 20,
        y: y * 20,
        duration: 1,
        ease: "power2.out"
      });
      
      gsap.to(titleRef.current, {
        x: x * -5,
        y: y * -5,
        duration: 1,
        ease: "power2.out"
      });
      
      gsap.to(descriptionRef.current, {
        x: x * -3,
        y: y * -3,
        duration: 1,
        ease: "power2.out"
      });
    };
    
    if (containerRef.current) {
      containerRef.current.addEventListener("mousemove", handleMouseMove);
    }
    
    ScrollTrigger.create({
      trigger: heroRef.current,
      start: "top top",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        cloudsRef.current.forEach((cloud, index) => {
          if (!cloud) return;
          
          const speed = 0.2 + (index * 0.05);
          gsap.to(cloud, {
            y: self.progress * 100 * speed,
            duration: 0.5
          });
        });
        
        gsap.to(starsRef.current, {
          y: self.progress * 50,
          duration: 0.5
        });
        
        gsap.to(titleRef.current, {
          y: self.progress * -30,
          opacity: 1 - (self.progress * 0.5),
          duration: 0.5
        });
        
        gsap.to(descriptionRef.current, {
          y: self.progress * -20,
          opacity: 1 - (self.progress * 0.5),
          duration: 0.5
        });
      }
    });
    
    return () => {
      if (containerRef.current) {
        containerRef.current.removeEventListener("mousemove", handleMouseMove);
      }
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, { scope: heroRef });

  const setCloudRef = (el: HTMLImageElement | null, index: number) => {
    cloudsRef.current[index] = el;
  };

  return (
    <section ref={heroRef} className="relative bg-[#FAF9F7] p-4 lg:p-8">
      <div ref={containerRef} className="relative h-[calc(100vh_-_2rem)] lg:h-[calc(100vh_-_4rem)] min-h-[700px] w-full rounded-[32px] overflow-hidden">
        <div 
          ref={gradientRef}
          className="absolute inset-0 bg-gradient-to-b from-[#87CEEB] via-[#F4A6CD] via-30% to-[#FAD9C1]" 
        />
        <div
          ref={starsRef}
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: "url('https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/stars-14.png?')",
            backgroundSize: '800px auto',
          }}
        />

        <Image
          ref={(el) => setCloudRef(el, 0)}
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/cloud-1.C_9MDCPm_Z1LbSI0-1.webp?"
          alt="Large decorative cloud on the left"
          width={3320}
          height={2203}
          priority
          className="absolute max-w-none pointer-events-none w-[180%] md:w-[150%] h-auto -left-[35%] top-[5%] opacity-0"
        />
        <Image
          ref={(el) => setCloudRef(el, 1)}
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/cloud-1.C_9MDCPm_Z1LbSI0-1.webp?"
          alt="Decorative cloud on the top right"
          width={3320}
          height={2203}
          className="absolute max-w-none pointer-events-none w-[120%] h-auto -right-[30%] -top-[25%] opacity-0"
        />
        <Image
          ref={(el) => setCloudRef(el, 2)}
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/cloud-1.C_9MDCPm_Z1LbSI0-1.webp?"
          alt="Decorative cloud on the bottom left"
          width={3320}
          height={2203}
          className="absolute max-w-none pointer-events-none w-[100%] h-auto -left-[20%] -bottom-1/3 opacity-0"
        />
        <Image
          ref={(el) => setCloudRef(el, 3)}
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/cloud-1.C_9MDCPm_Z1LbSI0-1.webp?"
          alt="Decorative cloud on the bottom right"
          width={3320}
          height={2203}
          className="absolute max-w-none pointer-events-none w-[80%] h-auto -right-[15%] -bottom-[20%] opacity-0 transform scale-x-[-1]"
        />
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <div className="max-w-5xl">
            <h1 ref={titleRef} className="text-5xl font-black leading-tight text-primary sm:text-6xl md:text-7xl lg:text-[72px] lg:leading-[1.1]">
              Making work <br className="lg:hidden" />
              feel good
            </h1>
            <p ref={descriptionRef} className="max-w-2xl mx-auto mt-6 text-xl leading-relaxed text-text-dark">
              We're Golden, a new kind of talent consultancy. We help ambitious
              companies and brilliant talent thrive through smart,
              strategic&nbsp;matching.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .title-char {
          display: inline-block;
          transform-origin: center bottom;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;