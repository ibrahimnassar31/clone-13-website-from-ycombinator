import Image from 'next/image';
import Link from 'next/link';

const rules = [
  {
    title: "Golden by name, golden by nature",
    description: "We're built on authenticity, integrity and real human connection.",
  },
  {
    title: "We’re human-led but tech smart",
    description: "We offer the right balance between human connection and advanced tech tools.",
  },
  {
    title: "We only work with the good ones",
    description: "Top talent who elevate businesses. Companies driven by culture and performance.",
  },
  {
    title: "Strategic matching for better outcomes",
    description: "Tailored matches aligned to business objectives and talent goals.",
  },
  {
    title: "With you every step of the way",
    description: "Proper listening. Clear, authentic communication and no ghosting, ever.",
  },
];

const GoldenRules = () => {
  return (
    <section className="bg-primary text-white rounded-t-[32px] overflow-hidden relative">
      <div className="container relative z-10 py-16 md:py-32 px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="flex flex-col">
            <div>
              <h2 className="text-[48px] font-bold leading-tight">Our Golden rules</h2>
              <p className="text-xl text-white/60 mt-6 max-w-md">
                Finding the right fit can be very powerful for our clients and talent, so we take our role seriously.
              </p>
            </div>
            <Link
              href="/about-us"
              className="group border-2 border-white/30 rounded-[32px] p-8 flex justify-between items-center hover:border-accent hover:text-accent transition-colors duration-300 w-full lg:w-auto mt-16 lg:mt-auto"
            >
              <span className="text-xl font-medium">More about us</span>
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/pointing-hand.BqTRvC3g-6.png?"
                alt="Pointing hand"
                width={64}
                height={64}
                className="transition-transform duration-500 group-hover:rotate-6"
              />
            </Link>
          </div>
          <ul className="grid grid-cols-1 gap-8">
            {rules.map((rule, index) => (
              <li key={index}>
                <div className="bg-secondary rounded-3xl p-10 h-full">
                  <h3 className="text-[32px] font-semibold leading-tight">{rule.title}</h3>
                  <p className="text-base text-white/60 mt-4">{rule.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Image
        src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/cloud-1.C_9MDCPm_Z1LbSI0-1.webp?"
        alt="Cloud decoration"
        width={3320}
        height={2203}
        className="absolute bottom-0 -left-1/4 w-[150%] h-auto max-w-none pointer-events-none opacity-40 mix-blend-soft-light"
      />
    </section>
  );
};

export default GoldenRules;