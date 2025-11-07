import React from 'react';

const FounderQuote = () => {
  return (
    <section className="bg-background py-32">
      <div className="container px-8 lg:px-16">
        <blockquote className="text-center text-5xl font-bold text-primary leading-[1.2]">
          “I decided to build something better. Creating a talent consultancy
          rooted in{' '}
          <span className="bg-[#F4A6CD] rounded-full px-4 inline-block -rotate-1 relative py-1">
            empathy
          </span>
          ,{' '}
          <span className="bg-[#FFD700] rounded-full px-4 inline-block rotate-1 relative py-1">
            honesty
          </span>{' '}
          and proper{' '}
          <span className="bg-[#87CEEB] rounded-full px-4 inline-block rotate-1 relative py-1">
            human connection
          </span>
          .”
        </blockquote>
        <p className="text-center text-xl font-normal text-foreground pt-8 leading-[1.6]">
          Kate Douglas, Golden Founder
        </p>
      </div>
    </section>
  );
};

export default FounderQuote;