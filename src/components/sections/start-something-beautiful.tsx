import Image from 'next/image';

const CurvedText = ({ text }: { text: string }) => {
  return (
    <div className="relative mx-auto h-20 w-full max-w-lg md:h-24 lg:h-28">
      <svg viewBox="0 0 500 100" className="absolute top-0 left-0 h-full w-full overflow-visible">
        <defs>
          <path
            id="curvePath"
            d="M 25,80 C 100,10, 400,10, 475,80"
          />
        </defs>
        <text
          className="fill-primary"
          style={{
            fontSize: '34px',
            fontFamily: 'var(--font-primary, sans-serif)',
            fontWeight: 700,
            letterSpacing: '0.05em',
          }}
        >
          <textPath href="#curvePath" startOffset="50%" textAnchor="middle">
            {text}
          </textPath>
        </text>
      </svg>
    </div>
  );
};

const StartSomethingBeautiful = () => {
    return (
        <section className="overflow-hidden bg-background py-24 sm:py-32">
            <div className="container">
                <div className="relative flex flex-col items-center">
                    <CurvedText text="Let's start something beautiful" />

                    <div className="z-10 -mt-4 sm:-mt-6">
                        <Image
                            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/sunflower.CoMMjcoW_Z4taWh-7.webp?"
                            alt="Sunflower"
                            width={168}
                            height={379}
                            className="mx-auto h-auto w-[100px] lg:w-[168px]"
                            priority
                        />
                    </div>

                    <p className="text-body-large mt-8 text-center text-text-dark">
                        Your journey to the perfect match
                    </p>
                </div>
            </div>
        </section>
    );
};

export default StartSomethingBeautiful;