'use client'
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

const rules = [
  {
    title: "Golden by name, golden by nature",
    description: "We're built on authenticity, integrity and real human connection.",
    gradient: "from-yellow-400/20 to-orange-500/20",
    borderColor: "border-yellow-400/30",
    hoverBorder: "hover:border-yellow-400/60",
  },
  {
    title: "We're human-led but tech smart",
    description: "We offer the right balance between human connection and advanced tech tools.",
    gradient: "from-blue-400/20 to-cyan-500/20",
    borderColor: "border-blue-400/30",
    hoverBorder: "hover:border-blue-400/60",
  },
  {
    title: "We only work with the good ones",
    description: "Top talent who elevate businesses. Companies driven by culture and performance.",
    gradient: "from-emerald-400/20 to-teal-500/20",
    borderColor: "border-emerald-400/30",
    hoverBorder: "hover:border-emerald-400/60",
  },
  {
    title: "Strategic matching for better outcomes",
    description: "Tailored matches aligned to business objectives and talent goals.",
    gradient: "from-purple-400/20 to-pink-500/20",
    borderColor: "border-purple-400/30",
    hoverBorder: "hover:border-purple-400/60",
  },
  {
    title: "With you every step of the way",
    description: "Proper listening. Clear, authentic communication and no ghosting, ever.",
    gradient: "from-indigo-400/20 to-violet-500/20",
    borderColor: "border-indigo-400/30",
    hoverBorder: "hover:border-indigo-400/60",
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0.9,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: index * 0.15,
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
  hover: {
    scale: 1.05,
    y: -8,
    transition: {
      duration: 0.3,
      ease: "easeOut" as const,
    },
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const titleVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

const GoldenRules = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
      setIsVisible(true);
    }
  }, [isInView, controls]);

  return (
    <section className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-yellow-400/10 to-orange-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 -left-20 w-60 h-60 bg-gradient-to-tr from-purple-400/10 to-pink-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -20, 0],
            y: [0, 15, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container relative z-10 py-20 md:py-32 px-6 lg:px-16">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start"
        >
          <motion.div variants={titleVariants} className="flex flex-col lg:sticky lg:top-20">
            <div className="relative">
              <motion.h2 
                className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[0.9] tracking-tight"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 bg-clip-text text-transparent">
                  Our Golden
                </span>
                <br />
                <span className="text-white">rules</span>
              </motion.h2>
              
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
            
            <motion.p 
              className="text-xl md:text-2xl text-slate-300 mt-8 max-w-lg leading-relaxed"
              variants={titleVariants}
            >
              Finding the right fit can be very powerful for our clients and talent, so we take our role seriously.
            </motion.p>

            <motion.div
              variants={titleVariants}
              className="mt-12"
            >
              <Link
                href="/about-us"
                className="group relative inline-flex items-center justify-between gap-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 px-8 py-6 rounded-2xl font-semibold text-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/25 hover:scale-105"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                
                <span className="relative z-10">More about us</span>
                
                <motion.div
                  className="relative z-10"
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.2 }}
                >
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/pointing-hand.BqTRvC3g-6.png?"
                    alt="Pointing hand"
                    width={64}
                    height={64}
                    className="transition-transform duration-500 group-hover:rotate-12"
                  />
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>

          <motion.ul 
            className="grid grid-cols-1 gap-6"
            variants={containerVariants}
          >
            {rules.map((rule, index) => (
              <motion.li
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate={controls}
                whileHover="hover"
                className="relative group"
              >
                <div className={`bg-gradient-to-br ${rule.gradient} backdrop-blur-sm border-2 ${rule.borderColor} ${rule.hoverBorder} rounded-3xl p-8 h-full transition-all duration-500 hover:shadow-2xl hover:shadow-black/25`}>
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-sm font-bold">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  
                  <motion.h3 
                    className="text-2xl md:text-3xl font-bold leading-tight mb-4 text-white"
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {rule.title}
                  </motion.h3>
                  
                  <p className="text-base text-slate-300 leading-relaxed">
                    {rule.description}
                  </p>

                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    whileHover={{ opacity: 1 }}
                  />
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-0 -left-1/4 w-[150%] h-auto max-w-none pointer-events-none opacity-20"
        initial={{ opacity: 0, scale: 0.8, x: -50 }}
        whileInView={{ opacity: 0.2, scale: 1, x: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/cloud-1.C_9MDCPm_Z1LbSI0-1.webp?"
          alt="Cloud decoration"
          width={3320}
          height={2203}
          className="w-full h-auto mix-blend-soft-light"
        />
      </motion.div>
    </section>
  );
};

export default GoldenRules;