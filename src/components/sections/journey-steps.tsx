import Image from "next/image";
import Link from "next/link";

const journeyData = [
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/knob.BrlfdlUj_Z23YgdJ-8.webp?",
    title: "A warm welcome through the Golden door",
    description: "We love connecting with ambitious, creative companies and talent.",
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/magnifying-glass.Cx91N-ws_ZIHQjq-9.webp?",
    title: "We discover what matters most",
    description: "Through warm conversations, we ensure our values align and explore what a happy fit looks like.",
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/chip.PLybczqF_1adAxi-10.webp?",
    title: "Smart tech takes care of the admin",
    description: "So we can focus on what matters most - real human connection.",
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/hands.mP3xTTZB_171Mps-11.webp?",
    title: "We curate thoughtful matches",
    description: "Based on skillset, personality, values and cultural fit.",
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/people.C6viljdk_1M2igx-12.webp?",
    title: "We connect exceptional people",
    description: "And we watch the sparks fly.",
  },
];

const JourneySteps = () => {
  return (
    <section className="bg-background py-[120px] text-center">
      <div className="container">
        <h2 className="text-5xl font-bold text-primary tracking-tight leading-tight">
          Your journey to the perfect match
        </h2>
        <div className="mx-auto mt-20 max-w-[900px] lg:mt-[120px]">
          <ul className="flex flex-col gap-10 lg:gap-8">
            {journeyData.map((step, index) => (
              <li
                key={step.title}
                className={`flex w-full lg:w-1/2 ${
                  index % 2 !== 0 ? "lg:self-end" : ""
                }`}
              >
                <Link
                  href="/contact-us"
                  className="flex w-full flex-col items-center gap-8 rounded-[24px] bg-gradient-to-br from-[#87CEEB] to-[#B19CD9] p-10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-2"
                >
                  <Image
                    src={step.icon}
                    alt={step.title}
                    width={200}
                    height={200}
                    className="h-auto w-full max-w-[200px]"
                  />
                  <div className="max-w-[340px] text-center">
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