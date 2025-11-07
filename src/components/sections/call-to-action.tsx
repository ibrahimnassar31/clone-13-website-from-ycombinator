import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const CallToAction = () => {
  return (
    <section className="py-32 bg-background text-primary">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
        <div>
          <p className="text-body-large max-w-[50rem]">
            If you're expanding or building a team, or looking to take your next
            step, we'd love to hear from you.
          </p>
        </div>
        <div className="lg:justify-self-end w-fit">
          <Link
            href="/contact-us"
            className="group flex items-center justify-between border border-primary/20 p-6 lg:px-8 lg:py-6 rounded-3xl"
          >
            <span className="text-navigation whitespace-nowrap">
              Let's chat
            </span>
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/paper-airplane.BZdF0AyI-13.png"
              alt="Paper airplane"
              width={128}
              height={128}
              className="w-24 lg:w-32 h-auto block transform -rotate-12 -mr-4 -mt-4 lg:-mr-6 lg:-mt-6 transition-transform duration-300 ease-in-out group-hover:rotate-0 group-hover:translate-x-2 group-hover:-translate-y-2"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;