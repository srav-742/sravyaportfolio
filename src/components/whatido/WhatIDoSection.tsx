"use client";

import React, { useRef, useMemo } from "react";
import {
  motion,
} from "framer-motion";

export default function WhatIDoSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // 3D scattered particles matching the hero vibe
  const particles = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => {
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
      id="what-i-do"
      ref={containerRef}
      className="relative w-full overflow-hidden flex flex-col items-center justify-center py-10"
      style={{
        background: "linear-gradient(135deg, #FFF1F2 0%, #FDF4FF 35%, #EEF2FF 70%, #F0FDFA 100%)",
      }}
    >
      {/* ─── Dynamic Background Blobs ─── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: ["0%", "8%", "-4%", "0%"],
            y: ["0%", "-8%", "4%", "0%"],
            scale: [1, 1.05, 0.95, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[5%] left-[10%] w-[45%] h-[45%] rounded-full bg-pink-400/20 blur-[140px]"
        />
        <motion.div
          animate={{
            x: ["0%", "-8%", "5%", "0%"],
            y: ["0%", "8%", "-5%", "0%"],
            scale: [1, 1.08, 0.92, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-5%] right-[10%] w-[50%] h-[50%] rounded-full bg-purple-400/20 blur-[150px]"
        />
        <motion.div
          animate={{
            x: ["0%", "5%", "-10%", "0%"],
            y: ["0%", "5%", "-10%", "0%"],
            scale: [1, 0.95, 1.05, 1],
          }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute top-[30%] left-[40%] w-[40%] h-[40%] rounded-full bg-violet-400/20 blur-[130px]"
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

      {/* ─── Hero-Style Aura Glow Behind Image ─── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <motion.div
          style={{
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
          className="absolute w-[320px] h-[320px] sm:w-[450px] sm:h-[450px] md:w-[600px] md:h-[600px] lg:w-[700px] lg:h-[700px] rounded-full pointer-events-none"
        />

        {/* Pulsing Concentric Orbit Rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {[300, 420, 540, 660].map((size, i) => (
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
        
        {/* Soft Light Rays from Behind */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <motion.div
            className="absolute"
            style={{
              width: 800,
              height: 800,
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
      </div>

      {/* ─── Image Content ─── */}
      <div className="relative z-10 w-full max-w-[95%] lg:max-w-[1100px] mx-auto flex items-center justify-center px-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/image.png"
          alt="What I Do"
          className="w-full h-auto max-h-[85vh] object-contain drop-shadow-[0_20px_60px_rgba(192,132,252,0.25)] rounded-[24px]"
        />
      </div>
    </section>
  );
}
