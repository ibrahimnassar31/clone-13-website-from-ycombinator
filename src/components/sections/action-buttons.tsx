import Image from "next/image";
import Link from "next/link";

const ActionButtons = () => {
  return (
    <section className="bg-background py-[120px]">
      <div className="max-w-[1200px] mx-auto px-8 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Link
            href="/find-talent"
            className="group flex justify-between items-center border border-primary text-primary rounded-[32px] p-10 hover:bg-primary hover:text-white transition-colors duration-300"
          >
            <h3 className="text-3xl font-semibold leading-snug">Find talent</h3>
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/binoculars.vkCxqLPH-5.png?"
              alt="Binoculars icon"
              width={63}
              height={78}
              className="w-auto h-[78px] transform-gpu transition-transform duration-300 group-hover:scale-110"
            />
          </Link>
          <Link
            href="/find-a-role"
            className="group flex justify-between items-center border border-primary text-primary rounded-[32px] p-10 hover:bg-primary hover:text-white transition-colors duration-300"
          >
            <h3 className="text-3xl font-semibold leading-snug">Find your next role</h3>
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/pointing-hand.BqTRvC3g-6.png?"
              alt="Pointing hand icon"
              width={80}
              height={80}
              className="w-auto h-[80px] transform-gpu transition-transform duration-300 group-hover:scale-110"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ActionButtons;