'use client'
import React, { useEffect } from 'react';
import { gsap } from 'gsap';

const roleContractTypes = [
  "Full time",
  "Part time",
  "Flexible",
  "Fixed term",
  "Freelance",
];

const roleCategories = [
  {
    name: "Marketing",
    color: "bg-accent",
    shape: "w-64 h-64 lg:w-[260px] lg:h-[260px] rounded-full scale-x-110",
    position: "relative lg:absolute lg:left-0 lg:top-0 z-10",
    textPosition: "pt-12",
  },
  {
    name: "Account/Project\nManagement",
    color: "bg-[#40E0D0]", 
    shape: "w-64 h-32 lg:w-[288px] lg:h-[128px] rounded-[32px] transform lg:-rotate-3",
    position: "relative lg:absolute lg:left-[170px] lg:top-[72px] z-20",
    textPosition: "p-4",
  },
  {
    name: "Strategy",
    color: "bg-[#4876FF]", 
    shape: "w-52 h-52 lg:w-[224px] lg:h-[224px] rounded-full",
    position: "relative lg:absolute lg:left-[430px] lg:top-0 z-30",
    textPosition: "",
  },
  {
    name: "Creative",
    color: "bg-[#F4A6CD]", 
    shape: "w-52 h-48 lg:w-[208px] lg:h-[192px] rounded-[40px] transform lg:rotate-[10deg]",
    position: "relative lg:absolute lg:left-[600px] lg:top-[48px] z-20",
    textPosition: "p-4",
  },
];

const RoleTypesSection = () => {
  useEffect(() => {
    gsap.fromTo(
      ".contract-type",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "back.out(1.7)",
        stagger: 0.1,
        delay: 0.5,
      }
    );

    gsap.fromTo(
      ".role-category",
      { scale: 0, rotation: -45, opacity: 0 },
      {
        scale: 1,
        rotation: 0,
        opacity: 1,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
        stagger: 0.2,
        delay: 1,
      }
    );
  }, []);

  return (
    <section className="bg-background py-[120px] overflow-x-clip">
      <div className="container mx-auto px-4">
        <h2 className="mx-auto max-w-3xl text-center text-[48px] font-bold leading-tight text-primary mb-12">
          Happiness comes in all shapes and sizes, so our roles do too
        </h2>
        
        <ul className="flex flex-wrap items-center justify-center gap-4 mb-20">
          {roleContractTypes.map((type) => (
            <li key={type} className="contract-type">
              <a
                href="#"
                className="block rounded-full bg-primary px-8 py-4 text-xl font-medium text-primary-foreground transition-colors duration-300 hover:bg-accent hover:text-accent-foreground"
              >
                {type}
              </a>
            </li>
          ))}
        </ul>
        
        <div className="mx-auto mt-10">
          <div className="flex flex-col items-center gap-8 lg:relative lg:h-[330px] lg:max-w-[816px] lg:mx-auto lg:gap-0">
            {roleCategories.map((category) => (
              <div 
                key={category.name} 
                className={`role-category flex items-center justify-center text-center ${category.position} ${category.color} ${category.shape}`}
              >
                  <p className={`whitespace-pre-line text-2xl font-medium text-primary ${category.textPosition}`}>
                    {category.name}
                  </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoleTypesSection;
