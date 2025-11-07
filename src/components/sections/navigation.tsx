"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import gsap from "gsap";

const NavLink = ({
  href,
  children,
  onClick,
  index,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  index: number;
}) => {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const magneticWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const magneticWrap = magneticWrapRef.current;
    const link = linkRef.current;
    if (!magneticWrap || !link) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = magneticWrap.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      gsap.to(link, { x: x * 15, y: y * 10, duration: 0.8, ease: "power2.out" });
    };
    const handleMouseLeave = () => {
      gsap.to(link, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" });
    };
    magneticWrap.addEventListener("mousemove", handleMouseMove);
    magneticWrap.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      magneticWrap.removeEventListener("mousemove", handleMouseMove);
      magneticWrap.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <li className="text-2xl lg:text-base font-semibold lg:font-normal overflow-hidden">
      <div ref={magneticWrapRef} className="inline-block py-2">
        <Link
          ref={linkRef}
          href={href}
          onClick={onClick}
          className="text-navigation text-primary hover:text-accent duration-500 transition-colors relative inline-block group"
        >
          <span className="relative z-10 inline-block">
            {children}
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-500 group-hover:w-full" />
          </span>
          <div className="absolute inset-0 bg-accent/10 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-lg -z-10" />
        </Link>
      </div>
    </li>
  );
};

const MobileNavLink = ({
  href,
  children,
  onClick,
  index,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  index: number;
}) => {
  const linkRef = useRef<HTMLAnchorElement>(null);

  const handleHover = () => {
    if (!linkRef.current) return;
    gsap.to(linkRef.current, { x: 20, duration: 0.3, ease: "power2.out" });
  };
  const handleLeave = () => {
    if (!linkRef.current) return;
    gsap.to(linkRef.current, { x: 0, duration: 0.4, ease: "power2.out" });
  };

  return (
    <li className="overflow-hidden">
      <Link
        ref={linkRef}
        href={href}
        onClick={onClick}
        className="text-3xl font-medium block relative overflow-hidden group py-4"
        onMouseEnter={handleHover}
        onMouseLeave={handleLeave}
      >
        <span className="inline-block transform-gpu transition-all duration-500 group-hover:translate-x-4 group-hover:text-white">
          {children}
        </span>
        <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-500 group-hover:w-full" />
        <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>
    </li>
  );
};

const GoldenLogo = ({ className }: { className?: string }) => {
  const logoRef = useRef<HTMLSpanElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const logo = logoRef.current;
    if (!logo) return;
    const text = logo.textContent || "";
    logo.innerHTML = text
      .split("")
      .map((char, i) => `<span class="logo-char" style="display: inline-block;">${char}</span>`)
      .join("");
    lettersRef.current = Array.from(logo.querySelectorAll<HTMLSpanElement>(".logo-char"));
  }, []);

  const handleHover = () => {
    if (!lettersRef.current.length) return;
    const tl = gsap.timeline();
    lettersRef.current.forEach((letter, index) => {
      if (!letter) return;
      tl.to(
        letter,
        {
          y: -10,
          rotation: index % 2 === 0 ? 10 : -10,
          scale: 1.2,
          duration: 0.2,
          ease: "power2.out",
        },
        index * 0.03
      );
    });
    tl.to(
      lettersRef.current,
      { y: 0, rotation: 0, scale: 1, duration: 0.4, stagger: 0.03, ease: "elastic.out(1, 0.5)" },
      0.3
    );
  };

  const handleLeave = () => {
    if (!lettersRef.current.length) return;
    gsap.to(lettersRef.current, {
      y: 0,
      rotation: 0,
      scale: 1,
      duration: 0.5,
      stagger: 0.02,
      ease: "elastic.out(1, 0.5)",
    });
  };

  return (
    <span
      ref={logoRef}
      className={`font-black text-4xl leading-none tracking-tighter cursor-pointer transform-gpu ${className}`}
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
    >
      golden
    </span>
  );
};

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const mobileLinksRef = useRef<(HTMLDivElement | null)[]>([]);
  const socialLinksRef = useRef<(HTMLDivElement | null)[]>([]);
  const ctaButtonRef = useRef<HTMLAnchorElement>(null);
  const mobileCtaRef = useRef<HTMLAnchorElement>(null);
  const backgroundElementsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled(scrolled);
      if (headerRef.current) {
        gsap.to(headerRef.current, {
          backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
          backgroundColor: scrolled ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0)",
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
      );
      gsap.fromTo(
        ".nav-link-item",
        { y: -30, opacity: 0, rotationX: 45, filter: "blur(5px)" },
        {
          y: 0,
          opacity: 1,
          rotationX: 0,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.15,
          delay: 0.6,
          ease: "power3.out",
        }
      );
      gsap.fromTo(
        ctaButtonRef.current,
        { scale: 0, rotation: -180, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 0.8, delay: 1, ease: "back.out(1.7)" }
      );
      if (ctaButtonRef.current) {
        const shineElement = ctaButtonRef.current.querySelector(".shine");
        if (shineElement) {
          gsap.to(shineElement, {
            x: "200%",
            duration: 2,
            repeat: -1,
            repeatDelay: 3,
            ease: "power2.inOut",
          });
        }
      }
      if (backgroundElementsRef.current) {
        const elements = backgroundElementsRef.current.children;
        gsap.to(elements, {
          y: -10,
          duration: 2,
          repeat: -1,
          yoyo: true,
          stagger: 0.5,
          ease: "sine.inOut",
        });
      }
    }, headerRef);
    return () => ctx.revert();
  }, []);

  const openMenu = () => {
    setIsMenuOpen(true);
    const tl = gsap.timeline();
    tl.to(hamburgerRef.current, { rotation: 180, scale: 1.1, duration: 0.4, ease: "power2.inOut" });
    tl.to(mobileMenuRef.current, { x: 0, scale: 1, duration: 0.8, ease: "power3.out" }, 0);
    tl.fromTo(
      ".mobile-bg-element",
      { scale: 0, opacity: 0, y: 50 },
      { scale: 1, opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      0.2
    );
    tl.fromTo(
      mobileLinksRef.current,
      { x: 100, opacity: 0, filter: "blur(10px)", scale: 0.8 },
      { x: 0, opacity: 1, filter: "blur(0px)", scale: 1, duration: 0.6, stagger: 0.15, ease: "power3.out" },
      0.4
    );
    tl.fromTo(
      socialLinksRef.current,
      { y: 30, opacity: 0, scale: 0, rotation: -180 },
      { y: 0, opacity: 1, scale: 1, rotation: 0, duration: 0.5, stagger: 0.1, ease: "back.out(1.7)" },
      0.8
    );
    tl.fromTo(
      mobileCtaRef.current,
      { y: 50, opacity: 0, scale: 0.8 },
      { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" },
      1
    );
    tl.fromTo(
      ".floating-particle",
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 0.3, duration: 1, stagger: 0.1, ease: "power2.out" },
      0.5
    );
  };

  const closeMenu = () => {
    const tl = gsap.timeline();
    tl.to(mobileLinksRef.current, {
      x: 100,
      opacity: 0,
      duration: 0.3,
      stagger: 0.05,
      ease: "power3.in",
    });
    tl.to(mobileMenuRef.current, { x: "100%", duration: 0.6, ease: "power3.in" }, 0.2);
    tl.to(hamburgerRef.current, { rotation: 0, scale: 1, duration: 0.3, ease: "power2.inOut" }, 0);
    tl.eventCallback("onComplete", () => setIsMenuOpen(false));
  };

  const toggleMenu = () => (isMenuOpen ? closeMenu() : openMenu());

  const renderFloatingParticles = () =>
    Array.from({ length: 12 }, (_, i) => (
      <div
        key={i}
        className="floating-particle absolute rounded-full bg-white/20"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: `${Math.random() * 4 + 2}px`,
          height: `${Math.random() * 4 + 2}px`,
        }}
      />
    ));

  return (
    <>
      <header ref={headerRef} className="fixed lg:absolute top-0 left-0 right-0 pt-8 lg:pt-16 px-8 lg:px-16 z-50 text-primary">
        <div ref={backgroundElementsRef} className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-4 left-10 w-2 h-2 bg-accent/30 rounded-full" />
          <div className="absolute top-12 right-20 w-1 h-1 bg-accent/20 rounded-full" />
          <div className="absolute bottom-8 left-20 w-1.5 h-1.5 bg-accent/25 rounded-full" />
        </div>
        <div className="mx-auto max-w-[1151px]">
          <nav className="relative flex items-center h-[68px]">
            <div className="flex-1 flex justify-start">
              <Link href="/" aria-label="Golden home page">
                <GoldenLogo className="text-primary-blue" />
              </Link>
            </div>
            <div className="hidden lg:flex justify-center">
              <ul className="flex items-center gap-8 text-navigation">
                {["Find a role", "Find talent", "About us"].map((item, index) => (
                  <li key={item} className="nav-link-item opacity-0">
                    <NavLink href={`/${item.toLowerCase().replace(/\s+/g, "-")}`} index={index}>
                      {item}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 flex justify-end items-center">
              <Link
                ref={ctaButtonRef}
                href="/contact-us"
                className="hidden lg:flex items-center justify-center bg-primary text-primary-foreground text-button px-10 py-6 hover:bg-accent hover:text-primary duration-300 transition-all transform-gpu hover:scale-105 hover:shadow-2xl group relative overflow-hidden rounded-lg opacity-0"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get in touch
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
                <div className="shine absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 -translate-x-full" />
                <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <button
                ref={hamburgerRef}
                onClick={toggleMenu}
                aria-label="Toggle navigation"
                className="lg:hidden relative w-12 h-11 z-30 group"
              >
                <div className="absolute inset-0 bg-white/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span
                  className={`block w-8 h-[3px] absolute left-2 transition-all duration-300 transform-gpu ${
                    isMenuOpen
                      ? "top-1/2 -translate-y-1/2 rotate-45 bg-white"
                      : "top-4 bg-primary group-hover:bg-accent"
                  }`}
                ></span>
                <span
                  className={`block w-8 h-[3px] absolute left-2 transition-all duration-300 transform-gpu ${
                    isMenuOpen
                      ? "top-1/2 -translate-y-1/2 -rotate-45 bg-white"
                      : "bottom-4 bg-primary group-hover:bg-accent"
                  }`}
                ></span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div ref={mobileMenuRef} className="fixed inset-0 z-40 p-4 lg:hidden transform translate-x-full scale-95">
        <div className="relative h-full w-full bg-gradient-to-b from-secondary to-cloud-blue rounded-[32px] p-6 flex flex-col items-center text-white overflow-hidden">
          <div className="mobile-bg-element absolute inset-0 opacity-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.makeitgolden.co.uk/_astro/noise.dPNMLt_P.png')] bg-fixed mix-blend-multiply pointer-events-none opacity-20"></div>
            <Image
              src="https://www.makeitgolden.co.uk/_astro/cloud-1.C_9MDCPm_Z1LbSI0.webp"
              alt=""
              width={3320}
              height={2203}
              className="max-w-none pointer-events-none absolute top-1/2 -left-1/2 w-[200%] h-auto opacity-50 mobile-bg-element"
            />
          </div>
          {renderFloatingParticles()}
          <div className="relative flex flex-col gap-10 text-center z-10 mt-32 w-full">
            <ul className="flex flex-col gap-2 items-center">
              {["Find a role", "Find talent", "About us"].map((item, index) => (
                <div key={item} ref={(el) => { mobileLinksRef.current[index] = el; }} className="opacity-0 w-full max-w-xs">
                  <MobileNavLink 
                    href={`/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                    onClick={closeMenu}
                    index={index}
                  >
                    {item}
                  </MobileNavLink>
                </div>
              ))}
            </ul>
            <ul className="flex gap-6 justify-center">
              {[
                { icon: Linkedin, href: "https://www.linkedin.com/in/katedouglas1/", label: "LinkedIn" },
                { icon: Instagram, href: "https://www.instagram.com/golden_ldn", label: "Instagram" }
              ].map((social, index) => (
                <div key={social.label} ref={(el) => { socialLinksRef.current[index] = el; }} className="opacity-0">
                  <li>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="block p-3 bg-white/10 rounded-full hover:bg白/20 transition-colors duration-300 transform-gpu hover:scale-110 group relative overflow-hidden"
                    >
                      <social.icon size={24} className="relative z-10" />
                      <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full" />
                    </a>
                  </li>
                </div>
              ))}
            </ul>
          </div>
          <Link
            ref={mobileCtaRef}
            href="/contact-us"
            onClick={closeMenu}
            className="absolute bottom-6 left-6 right-6 bg-primary text-primary-foreground text-button px-10 py-6 flex items-center justify-center z-10 rounded-2xl transform-gpu hover:scale-105 transition-transform duration-300 opacity-0 group overflow-hidden"
          >
            <span className="relative z-10">Get in touch</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
        }
        .floating-particle {
          animation: float ease-in-out infinite;
          animation-duration: ${() => Math.random() * 10 + 10}s;
          animation-delay: ${() => Math.random() * 5}s;
        }
      `}</style>
    </>
  );
};

export default Navigation;
