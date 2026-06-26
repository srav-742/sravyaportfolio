"use client";

import React, { useRef, useMemo } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FileText } from "lucide-react";
import { Playfair_Display } from "next/font/google";
import FloatingTechBadges from "@/components/hero/FloatingTechBadges";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse Tracking for Spring Interaction
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120, mass: 0.5 };
  const mouseX = useSpring(x, springConfig);
  const mouseY = useSpring(y, springConfig);

  // Girl 3D tilt: RotateX ±5°, RotateY ±8°
  const girlRotateX = useTransform(mouseY, [-1, 1], [5, -5]);
  const girlRotateY = useTransform(mouseX, [-1, 1], [-8, 8]);

  // Aura glow attraction: Max ±15px
  const glowTranslateX = useTransform(mouseX, [-1, 1], [-15, 15]);
  const glowTranslateY = useTransform(mouseY, [-1, 1], [-15, 15]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Normalize coordinates between -1 and 1
    const rawX = event.clientX - rect.left - width / 2;
    const rawY = event.clientY - rect.top - height / 2;

    x.set(rawX / (width / 2));
    y.set(rawY / (height / 2));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Generate 25 stable particles floating in 3D space
  const particles = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => {
      const size = Math.random() * 4 + 2; // 2px - 6px
      const colors = ["#FBCFE8", "#F5D0FE", "#E9D5FF", "#C084FC", "#FFFFFF", "#38BDF8"];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const startX = Math.random() * 100;
      const startY = Math.random() * 100;
      const travelX = (Math.random() - 0.5) * 80;
      const travelY = (Math.random() - 0.5) * 80;
      const duration = Math.random() * 10 + 10;
      const delay = Math.random() * -20; // Starts immediately at random phase
      const depth = (Math.random() - 0.5) * 120; // Z-depth range -60px to +60px

      return {
        id: i,
        size,
        color,
        startX,
        startY,
        travelX,
        travelY,
        duration,
        delay,
        depth,
      };
    });
  }, []);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #FFF1F2 0%, #FDF4FF 35%, #EEF2FF 70%, #F0FDFA 100%)",
      }}
    >
      {/* Dynamic Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: ["0%", "10%", "-5%", "0%"],
            y: ["0%", "-10%", "5%", "0%"],
            scale: [1, 1.05, 0.95, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[0%] left-[10%] w-[45%] h-[45%] rounded-full bg-pink-400/20 blur-[140px]"
        />
        <motion.div
          animate={{
            x: ["0%", "-10%", "5%", "0%"],
            y: ["0%", "10%", "-5%", "0%"],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[10%] w-[50%] h-[50%] rounded-full bg-purple-400/20 blur-[150px]"
        />
        <motion.div
          animate={{
            x: ["0%", "5%", "-10%", "0%"],
            y: ["0%", "5%", "-10%", "0%"],
            scale: [1, 0.95, 1.05, 1],
          }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute top-[30%] left-[40%] w-[40%] h-[40%] rounded-full bg-violet-400/20 blur-[120px]"
        />
      </div>

      {/* 3-Column Layout with 3D Perspective Context */}
      <div
        className="relative z-10 w-full max-w-[1600px] mx-auto px-6 lg:px-12 h-full flex flex-col lg:flex-row items-center justify-center pointer-events-none"
        style={{
          perspective: 1200,
          transformStyle: "preserve-3d",
        }}
      >
        {/* LEFT COLUMN — Name */}
        <div
          className="w-full lg:w-[30%] flex flex-col justify-center items-start z-30 pointer-events-auto shrink-0 order-2 lg:order-1 h-full lg:pl-16"
          style={{
            transform: "translateZ(30px)",
            transformStyle: "preserve-3d",
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.p
              className={`text-xl font-medium text-pink-600 mb-2 italic ${playfair.className}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              Hello, I&apos;m
            </motion.p>
            <motion.h1
              className={`text-6xl xl:text-7xl 2xl:text-8xl font-black text-zinc-900 leading-[0.95] tracking-tight mb-8 ${playfair.className}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
            >
              SRAVYA<br />
              <motion.span
                className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 inline-block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              >
                DADI
              </motion.span>
            </motion.h1>
          </motion.div>
        </div>

        {/* CENTER COLUMN — Premium 3D Animation Arena */}
        <div
          className="w-full lg:w-[40%] flex justify-center items-center order-1 lg:order-2 relative z-20 pointer-events-none shrink-0 py-8 lg:py-0 min-h-[400px] md:min-h-[600px] lg:min-h-[700px]"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          {/* Layer 2: Aura Glow */}
          <motion.div
            style={{
              x: glowTranslateX,
              y: glowTranslateY,
              z: -80,
              transformStyle: "preserve-3d",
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

          {/* Layer 3: Floating Tech Stack Badges (Orbiting) */}
          <FloatingTechBadges />

          {/* Layer 6: Hero Girl PNG — Static position, interactive tilt only */}
          <motion.div
            style={{
              rotateX: girlRotateX,
              rotateY: girlRotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative z-10 flex items-center justify-center pointer-events-auto"
          >
            {/* Entrance animation only — no continuous floating */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 1.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                transformStyle: "preserve-3d",
                z: 10,
              }}
              className="w-[350px] md:w-[500px] lg:w-[620px] aspect-square flex items-center justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero-girl.png"
                alt="Sravya Dadi"
                className="w-full h-full object-contain pointer-events-none drop-shadow-[0_20px_50px_rgba(192,132,252,0.15)]"
              />
            </motion.div>
          </motion.div>

          {/* Layer 7: Floating Particles (3D Scattered) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ transformStyle: "preserve-3d" }}>
            {particles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  left: `${p.startX}%`,
                  top: `${p.startY}%`,
                  filter: "blur(0.5px)",
                  z: p.depth,
                  transformStyle: "preserve-3d",
                }}
                animate={{
                  x: [0, p.travelX, 0],
                  y: [0, p.travelY, 0],
                  opacity: [0.1, 0.7, 0.1],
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
        </div>

        {/* RIGHT COLUMN — Title */}
        <div
          className="w-full lg:w-[30%] flex flex-col justify-center items-end z-30 pointer-events-auto text-right shrink-0 order-3 h-full"
          style={{
            transform: "translateZ(30px)",
            transformStyle: "preserve-3d",
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col items-end"
          >
            <motion.p
              className="text-2xl xl:text-3xl font-bold text-purple-600 mb-3 tracking-[0.25em] uppercase"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            >
              Full Stack
            </motion.p>
            <motion.h2
              className={`text-5xl xl:text-6xl 2xl:text-7xl font-bold leading-none mb-4 text-zinc-800 ${playfair.className}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.8, ease: "easeOut" }}
            >
              DEVELOPER
            </motion.h2>
          </motion.div>
        </div>
      </div>

      {/* Resume CTA */}
      <motion.a
        href="/Sravya_Dadi_Resume%20(1).docx"
        target="_blank"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        whileHover={{ x: -5 }}
        className="fixed bottom-10 right-10 z-50 group flex items-center gap-3 pointer-events-auto text-zinc-500 hover:text-zinc-900 transition-colors"
      >
        <span className="text-sm font-bold tracking-[0.3em] uppercase">
          Resume
        </span>
        <FileText className="w-5 h-5" />
      </motion.a>
    </section>
  );
}
