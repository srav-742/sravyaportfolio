"use client";

import React, { useRef, useMemo, useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useInView,
} from "framer-motion";
import { Briefcase, Code2, Users, Layers } from "lucide-react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

/* ─── Stats Data ─── */
const STATS = [
  { icon: Briefcase, value: 1, suffix: "+", label: "Years Experience" },
  { icon: Code2, value: 4, suffix: "+", label: "Real-time Projects" },
  { icon: Users, value: 400, suffix: "+", label: "Users Served" },
  { icon: Layers, value: 10, suffix: "+", label: "Technologies" },
];

/* ─── Counter Hook ─── */
function useCountUp(target: number, inView: boolean, duration = 2000) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);

  return count;
}

/* ─── Particles ─── */
function useParticles(count: number) {
  return useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const size = Math.random() * 3 + 1.5;
      const colors = [
        "#FBCFE8",
        "#F5D0FE",
        "#E9D5FF",
        "#C084FC",
        "#FFFFFF",
      ];
      return {
        id: i,
        size,
        color: colors[Math.floor(Math.random() * colors.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        travelX: (Math.random() - 0.5) * 60,
        travelY: (Math.random() - 0.5) * 60,
        duration: Math.random() * 12 + 10,
        delay: Math.random() * -15,
      };
    });
  }, [count]);
}

/* ─── Stat Card ─── */
function StatCard({
  icon: Icon,
  value,
  suffix,
  label,
  index,
}: {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useCountUp(value, isInView);

  // Alternate themes: even indices are pink, odd indices are purple
  const isPink = index % 2 === 0;
  
  const theme = isPink
    ? {
        iconBg: "bg-pink-50/80 border border-pink-100",
        iconColor: "text-pink-500",
        numColor: "text-pink-500",
      }
    : {
        iconBg: "bg-purple-50/80 border border-purple-100",
        iconColor: "text-purple-500",
        numColor: "text-purple-500",
      };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: 0.1 * index,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -5,
        boxShadow: "0 12px 30px rgba(244, 63, 94, 0.04)",
        transition: { duration: 0.3 },
      }}
      className="flex flex-col items-start gap-3 p-5 rounded-2xl bg-white border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.02)] backdrop-blur-md cursor-default"
    >
      {/* Icon Container */}
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${theme.iconBg}`}>
        <Icon className={`w-5 h-5 ${theme.iconColor}`} strokeWidth={2} />
      </div>

      {/* Number */}
      <span className={`text-3xl font-bold ${theme.numColor} ${playfair.className}`}>
        {count}
        {suffix}
      </span>

      {/* Label */}
      <span className="text-xs font-semibold text-zinc-500 tracking-wide text-left leading-tight">
        {label}
      </span>
    </motion.div>
  );
}

/* ─── Main About Section ─── */
export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const particles = useParticles(15);

  // Mouse parallax for image
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 30, stiffness: 100, mass: 0.8 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);
  const imgTranslateX = useTransform(springX, [-1, 1], [-12, 12]);
  const imgTranslateY = useTransform(springY, [-1, 1], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="about"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #FFF5F7 0%, #FFF5F7 25%, #FDF4FF 65%, #FAE8FF 100%)",
      }}
    >
      {/* ─── Background Blobs ─── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: ["0%", "8%", "-4%", "0%"],
            y: ["0%", "-8%", "4%", "0%"],
            scale: [1, 1.06, 0.94, 1],
          }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-5%] left-[5%] w-[50%] h-[50%] rounded-full bg-pink-400/10 blur-[160px]"
        />
        <motion.div
          animate={{
            x: ["0%", "-8%", "6%", "0%"],
            y: ["0%", "8%", "-6%", "0%"],
            scale: [1, 1.08, 0.92, 1],
          }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[5%] w-[45%] h-[45%] rounded-full bg-purple-400/10 blur-[150px]"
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
              opacity: [0.08, 0.5, 0.08],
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

      {/* ─── Content ─── */}
      <div
        className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12"
        style={{ paddingTop: 80, paddingBottom: 60 }}
      >
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* ═══ LEFT COLUMN — Content ═══ */}
          <div className="w-full lg:w-[54%] flex flex-col gap-6 lg:gap-7 text-left">
            {/* Small Label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2"
            >
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-pink-500">
                ABOUT ME
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-pink-500 mx-1" />
              <span className="h-[1.5px] w-14 bg-pink-300" />
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className={`text-4xl md:text-5xl lg:text-[3.2rem] font-bold leading-tight text-zinc-900 ${playfair.className}`}
            >
              Hi, I&apos;m{" "}
              <span className="text-[#D946EF]">
                Sravya Dadi
              </span>{" "}
              👋
            </motion.h2>

            {/* Professional Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div
                className="inline-flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-xl text-xs md:text-sm font-semibold text-fuchsia-600 bg-white/60 border border-purple-100/60 shadow-[0_4px_15px_rgba(243,232,255,0.4)]"
              >
                <span>Full Stack Developer</span>
                <span className="text-pink-300 mx-1">|</span>
                <span>SaaS Developer</span>
                <span className="text-pink-300 mx-1">|</span>
                <span>AI Enthusiast</span>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[15px] md:text-[16px] leading-relaxed text-zinc-600 max-w-xl space-y-4"
            >
              <p>
                I&apos;m a Full Stack Developer with 1+ years of experience building
                scalable, user-centric web applications and AI-powered solutions.
                I love turning complex problems into simple, efficient and
                beautiful digital experiences.
              </p>
              <p>
                I specialize in building end-to-end applications using modern
                technologies and integrating AI to solve real-world problems and
                deliver high-performance products.
              </p>
            </motion.div>

            {/* ─── Statistics ─── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 w-full"
            >
              {STATS.map((stat, i) => (
                <StatCard key={stat.label} {...stat} index={i} />
              ))}
            </motion.div>
          </div>

          {/* ═══ RIGHT COLUMN — Image ═══ */}
          <motion.div
            className="w-full lg:w-[46%] flex justify-center lg:justify-end items-center relative"
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Background glows and aura behind image - Matched to Hero Section */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {/* Layer 2: Aura Glow */}
              <motion.div
                style={{
                  x: imgTranslateX,
                  y: imgTranslateY,
                  background: "radial-gradient(circle, rgba(251,207,232,0.55) 0%, rgba(245,208,254,0.45) 25%, rgba(233,213,255,0.3) 50%, rgba(192,132,252,0.15) 75%, rgba(192,132,252,0) 100%)",
                  filter: "blur(60px)",
                }}
                animate={{
                  scale: [1, 1.05, 1],
                  opacity: [0.45, 0.7, 0.45],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute w-[320px] h-[320px] sm:w-[450px] sm:h-[450px] md:w-[550px] md:h-[550px] lg:w-[700px] lg:h-[700px] rounded-full pointer-events-none"
              />

              {/* Layer 2.5: Pulsing Concentric Orbit Rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {[200, 280, 360].map((size, i) => (
                  <motion.div
                    key={`ring-${i}`}
                    className="absolute rounded-full"
                    style={{
                      width: size,
                      height: size,
                      border: `1px solid rgba(192, 132, 252, ${0.12 - i * 0.03})`,
                      background: "transparent",
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: [0.08, 0.2, 0.08],
                      scale: [1, 1.03, 1],
                    }}
                    transition={{
                      duration: 5 + i * 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.8,
                    }}
                  />
                ))}
              </div>

              {/* Layer 2.6: Soft Light Rays from Behind Center */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                <motion.div
                  className="absolute"
                  style={{
                    width: 600,
                    height: 600,
                    background: `
                      conic-gradient(
                        from 0deg,
                        transparent 0deg,
                        rgba(251, 207, 232, 0.06) 15deg,
                        transparent 30deg,
                        transparent 60deg,
                        rgba(233, 213, 255, 0.06) 75deg,
                        transparent 90deg,
                        transparent 120deg,
                        rgba(192, 132, 252, 0.05) 135deg,
                        transparent 150deg,
                        transparent 180deg,
                        rgba(251, 207, 232, 0.06) 195deg,
                        transparent 210deg,
                        transparent 240deg,
                        rgba(233, 213, 255, 0.06) 255deg,
                        transparent 270deg,
                        transparent 300deg,
                        rgba(192, 132, 252, 0.05) 315deg,
                        transparent 330deg,
                        transparent 360deg
                      )
                    `,
                  }}
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </div>

              {/* Layer 2.7: Diagonal Shimmer Sweep */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div
                  className="absolute"
                  style={{
                    top: "-20%",
                    left: "-10%",
                    width: "30%",
                    height: "140%",
                    background: "linear-gradient(105deg, transparent 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0) 60%, transparent 100%)",
                    transform: "rotate(15deg)",
                  }}
                  animate={{
                    x: ["-100%", "500%"],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 6,
                  }}
                />
              </div>
            </div>

            {/* Floating image with parallax */}
            <motion.div
              style={{ x: imgTranslateX, y: imgTranslateY }}
              className="relative z-10 w-full flex justify-center lg:justify-end"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-full max-w-[450px] lg:max-w-none flex justify-center lg:justify-end"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/about-half.png"
                  alt="Sravya Dadi"
                  className="w-auto pointer-events-none drop-shadow-[0_15px_40px_rgba(219,39,119,0.1)] mix-blend-multiply contrast-[1.15] brightness-[1.1]"
                  style={{
                    height: "auto",
                    maxHeight: "560px",
                    objectFit: "contain",
                    maxWidth: "100%",
                    maskImage: "radial-gradient(ellipse at center 45%, black 50%, transparent 90%)",
                    WebkitMaskImage: "radial-gradient(ellipse at center 45%, black 50%, transparent 90%)",
                  }}
                />
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
