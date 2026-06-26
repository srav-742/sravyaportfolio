"use client";

import React, { useRef, useMemo } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const experiences = [
  {
    year: "2024",
    company: "QSpiders",
    role: "Java & Python Full Stack Development Training",
    badge: "Training",
    description:
      "Built a strong foundation in modern full stack development through intensive industry-oriented training covering frontend, backend, databases, Java, Python, and software engineering principles.",
  },
  {
    year: "2025",
    company: "WEB3 Ventures",
    role: "Full Stack Developer Intern",
    badge: "Internship",
    description:
      "Worked on real-world web applications while collaborating with development teams, contributing to frontend interfaces, backend APIs, database integration, authentication systems, and production-ready features.",
  },
  {
    year: "2025 — Present",
    company: "WEB3 Ventures",
    role: "Full Stack Developer",
    badge: "Current",
    description:
      "Built scalable SaaS applications, AI-powered products, REST APIs, authentication systems, and business automation platforms while delivering production-ready software used by hundreds of users.",
    achievements: [
      { value: "500+", label: "Users Served" },
      { value: "40%", label: "API Performance Improvement" },
      { value: "30%", label: "Page Speed Improvement" },
      { value: "10+", label: "Hours Saved Weekly" },
    ],
  },
];

const ExperienceCard = ({
  data,
  index,
}: {
  data: (typeof experiences)[0];
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  // Trigger animations when the card enters the viewport
  const isInView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  
  // Track this card's scroll progress to determine if it is the "active" card
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  // Calculate an "active" state based on scroll
  const activeScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.02, 1]);
  const activeOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 0.6]);
  const activeShadow = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "0px 10px 30px rgba(244, 114, 182, 0.05)",
      "0px 20px 50px rgba(244, 114, 182, 0.25)",
      "0px 10px 30px rgba(244, 114, 182, 0.05)",
    ]
  );
  
  const activeBorder = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "rgba(255, 255, 255, 0.4)",
      "rgba(244, 114, 182, 0.6)",
      "rgba(255, 255, 255, 0.4)",
    ]
  );
  
  const nodeScale = useTransform(scrollYProgress, [0, 0.4, 0.5, 0.6, 1], [1, 1.2, 1.4, 1.2, 1]);
  const nodeGlow = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "0px 0px 10px rgba(232, 121, 249, 0.3)",
      "0px 0px 30px rgba(232, 121, 249, 0.8)",
      "0px 0px 10px rgba(232, 121, 249, 0.3)",
    ]
  );

  const isEven = index % 2 === 0;
  const isLarge = index === 2;

  return (
    <div
      ref={ref}
      className="relative grid grid-cols-1 md:grid-cols-2 w-full mb-12 md:mb-16 last:mb-0"
    >
      {/* ─── Timeline Node ─── */}
      <div className="absolute left-[22px] sm:left-[34px] md:left-1/2 top-10 md:top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
        <motion.div
          style={{ scale: nodeScale, boxShadow: nodeGlow }}
          className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white border-2 border-pink-400 flex items-center justify-center relative backdrop-blur-md"
        >
          <motion.div
            style={{ opacity: activeOpacity }}
            className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-gradient-to-tr from-pink-400 to-purple-500"
          />
        </motion.div>
      </div>

      {/* ─── Card Content ─── */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -40 : 40, scale: 0.95 }}
        animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
        transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
        style={{ scale: activeScale, boxShadow: activeShadow, borderColor: activeBorder }}
        className={`relative z-10 group rounded-[32px] border-[1.5px] bg-white/50 dark:bg-zinc-900/50 backdrop-blur-2xl transition-all duration-500
          w-[calc(100%-55px)] sm:w-[calc(100%-80px)] md:w-full md:max-w-[420px] lg:max-w-[460px]
          ${
            isEven
              ? "md:col-start-1 md:mr-10 lg:mr-12 md:ml-auto ml-[55px] sm:ml-[80px]"
              : "md:col-start-2 md:ml-10 lg:ml-12 md:mr-auto ml-[55px] sm:ml-[80px]"
          }
        `}
      >
        <div className="relative p-8 overflow-hidden rounded-[32px]">
          {/* Subtle cinematic glow inside card */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-300/10 via-transparent to-purple-300/10 dark:from-pink-900/20 dark:to-purple-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <div className="relative z-10">
            {/* Header */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-white/70 dark:bg-white/10 rounded-full text-pink-500 dark:text-pink-300 backdrop-blur-md shadow-sm">
                {data.year}
              </span>
              <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-purple-100/70 dark:bg-purple-900/40 rounded-full text-purple-600 dark:text-purple-300 backdrop-blur-md shadow-sm">
                {data.badge}
              </span>
            </div>

            <h3 className={`font-serif font-bold text-zinc-900 dark:text-white mb-2 ${isLarge ? 'text-3xl' : 'text-2xl'}`}>
              {data.role}
            </h3>
            <h4 className="text-lg text-pink-500 font-medium mb-4">
              {data.company}
            </h4>
            
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {data.description}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Use Scroll to animate the central timeline line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  
  // Footer glowing node effect when scroll completes
  const footerNodeScale = useTransform(scrollYProgress, [0.8, 1], [0.8, 1.4]);
  const footerNodeOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);
  const footerNodeGlow = useTransform(
    scrollYProgress,
    [0.8, 1],
    [
      "0px 0px 0px rgba(232, 121, 249, 0)",
      "0px 0px 40px rgba(232, 121, 249, 1)",
    ]
  );

  // Particles for background
  const particles = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => {
      const size = Math.random() * 4 + 2;
      const colors = ["#FBCFE8", "#F5D0FE", "#E9D5FF", "#C084FC", "#FFFFFF"];
      return {
        id: i,
        size,
        color: colors[Math.floor(Math.random() * colors.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        travelX: (Math.random() - 0.5) * 80,
        travelY: (Math.random() - 0.5) * 80,
        duration: Math.random() * 12 + 10,
        delay: Math.random() * -15,
      };
    });
  }, []);

  return (
    <section
      id="exp"
      ref={containerRef}
      className="relative w-full overflow-hidden flex flex-col items-center py-10"
      style={{
        background: "linear-gradient(135deg, #F0FDFA 0%, #EEF2FF 35%, #FDF4FF 70%, #FFF1F2 100%)",
      }}
    >
      {/* ─── Dynamic Background Blobs ─── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: ["0%", "5%", "-5%", "0%"],
            y: ["0%", "-5%", "5%", "0%"],
            scale: [1, 1.05, 0.95, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[20%] w-[40%] h-[40%] rounded-full bg-pink-300/20 blur-[140px]"
        />
        <motion.div
          animate={{
            x: ["0%", "-5%", "5%", "0%"],
            y: ["0%", "5%", "-5%", "0%"],
            scale: [1, 1.08, 0.92, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] right-[10%] w-[45%] h-[45%] rounded-full bg-purple-300/20 blur-[150px]"
        />
      </div>

      {/* ─── Floating Particles ─── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              left: `${p.x}%`,
              top: `${p.y}%`,
              filter: "blur(0.5px)",
            }}
            animate={{
              x: [0, p.travelX, 0],
              y: [0, p.travelY, 0],
              opacity: [0.1, 0.6, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
            }}
          />
        ))}
      </div>

      {/* ─── Section Header ─── */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-pink-500" />
            <span className="text-sm font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 uppercase">
              Experience
            </span>
            <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-purple-500" />
          </div>

          <h2 className="text-4xl md:text-5xl font-serif font-bold text-zinc-900 dark:text-white leading-tight mb-6">
            My Professional Journey
            <br />
            <span className="block mt-3 font-sans font-light text-2xl md:text-3xl text-zinc-500 dark:text-zinc-400">
              From Learning to Building <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">Production Software</span>
            </span>
          </h2>
        </motion.div>
      </div>

      {/* ─── Timeline Area ─── */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 md:px-8 pb-8">
        
        {/* Background Timeline Line */}
        <div className="absolute left-[22px] sm:left-[34px] md:left-1/2 top-0 bottom-0 w-[4px] bg-pink-100/40 dark:bg-pink-900/20 md:-translate-x-1/2 rounded-full" />

        {/* Animated Fill Timeline Line */}
        <div className="absolute left-[22px] sm:left-[34px] md:left-1/2 top-0 bottom-0 w-[4px] md:-translate-x-1/2 rounded-full overflow-hidden">
          <motion.div
            style={{ height: lineHeight }}
            className="w-full bg-gradient-to-b from-pink-400 via-purple-500 to-pink-500 origin-top shadow-[0_0_15px_rgba(232,121,249,0.5)]"
          />
        </div>

        {/* Experience Cards */}
        <div className="relative pt-8 pb-4">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} data={exp} index={index} />
          ))}
        </div>

        {/* ─── Footer Transition / End Node ─── */}
        <div className="absolute left-[22px] sm:left-[34px] md:left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 z-20 flex items-center justify-center">
          <motion.div
            style={{ scale: footerNodeScale, boxShadow: footerNodeGlow }}
            className="w-6 h-6 rounded-full bg-white border-[3px] border-purple-400 flex items-center justify-center relative backdrop-blur-md"
          >
            <motion.div
              style={{ opacity: footerNodeOpacity }}
              className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-purple-400 to-pink-500"
            />
          </motion.div>
        </div>
      </div>
        
      {/* ─── Footer Text ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col items-center justify-center mt-12 mb-8 pl-[50px] sm:pl-[70px] md:pl-0 w-full max-w-5xl mx-auto px-4 md:px-8"
      >
        <h4 className="font-serif italic text-2xl md:text-3xl text-zinc-800 dark:text-zinc-200 mb-2 md:text-center text-center">
          Learning Never Stops
        </h4>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-base font-medium text-center max-w-md">
          Always exploring new technologies and building better software.
        </p>
      </motion.div>
    </section>
  );
}
