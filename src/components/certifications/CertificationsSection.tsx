"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import { motion, useSpring, useTransform, useInView } from "framer-motion";
import {
  Sparkles,
  Award,
  Trophy,
  Users,
  Code,
  Briefcase,
  Brain,
  ArrowRight,
  GraduationCap
} from "lucide-react";
import {
  certificationsData,
  achievementHeroData,
  achievementMetricsData,
  Certification,
  AchievementMetric
} from "@/data/certifications";

// ── MAGNETIC WRAPPER ──
export function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    const radius = 40;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    if (distance < radius) {
      const strength = 0.25;
      setPosition({ x: distanceX * strength, y: distanceY * strength });
    } else {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  const x = useSpring(position.x, springConfig);
  const y = useSpring(position.y, springConfig);

  useEffect(() => {
    x.set(position.x);
    y.set(position.y);
  }, [position, x, y]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

// ── ANIMATED COUNTER UTILITY ──
export function AnimatedCounter({ value, suffix, isInView }: { value: string; suffix: string; isInView: boolean }) {
  const [displayValue, setDisplayValue] = useState(0);
  const target = parseInt(value, 10);

  useEffect(() => {
    if (isNaN(target)) return;
    if (!isInView) return;

    let start = 0;
    const end = target;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeProgress = progress * (2 - progress);
      const current = Math.floor(start + (end - start) * easeProgress);

      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [target, isInView]);

  if (isNaN(target)) {
    return <span className="font-sans font-black tracking-tight">{value}{suffix}</span>;
  }

  return <span className="font-sans font-black tracking-tight">{displayValue}{suffix}</span>;
}

// ── CUSTOM LOGO BUILDER ──
function CertLogo({ type }: { type: Certification['logoType'] }) {
  switch (type) {
    case "aws":
      return (
        <div className="relative w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-tr from-amber-500/10 to-orange-500/10 border border-orange-500/20 shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-500">
          <svg className="w-6.5 h-6.5 object-contain" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.98 16.32c0 1.95-1.12 2.94-2.6 2.94-1.37 0-2.22-.97-2.22-2.58 0-2.07 1.48-2.88 3.59-2.88.52 0 .97 0 1.23.09v2.43zm3.76-4.66c-.73-.34-1.61-.53-2.6-.53-3.4 0-5.46 1.88-5.46 5.1 0 2.87 1.88 4.22 4.29 4.22 1.52 0 2.68-.45 3.31-1v.54c0 1.07-.71 1.7-2.06 1.7-1.16 0-2.23-.36-3.04-.8l-.53 1.52c1 .62 2.5 1 4.02 1 2.68 0 4.11-1.43 4.11-4.02V12.1h-1.43v1.43c-.45-.63-1.61-1.07-2.6-1.07V11.66zm5.82 9.22c.62.45 1.52.72 2.33.72.8 0 1.34-.36 1.34-.9 0-.54-.36-.8-1.34-1.16-1.61-.54-2.77-1.16-2.77-2.86 0-1.79 1.43-2.87 3.4-2.87.98 0 1.79.27 2.41.63l-.45 1.52c-.44-.27-1.16-.54-1.87-.54-.8 0-1.25.36-1.25.8 0 .54.45.8 1.43 1.16 1.7.54 2.68 1.25 2.68 2.86 0 1.79-1.43 2.95-3.57 2.95-1.07 0-2.14-.36-2.77-.8l.45-1.52v.06zm10.02-9.22l-2.15 7.15-2.06-7.15h-1.7l-2.06 7.15-2.15-7.15h-1.7l3.13 10.02h1.61L25 14.5l2.06 7.15h1.61l3.13-10.02h-1.7z" fill="#232F3E"/>
            <path d="M9.13 26.4c5.54 3.4 14.77 3.4 20.4.18.8-.45 1.07-1.16.36-1.52-.71-.36-1.7-.09-2.41.36-4.74 2.77-12.6 2.77-17.34.18-.72-.36-1.7-.54-2.24-.18-.62.36-.44.98 1.25 1.16z" fill="#FF9900"/>
            <path d="M29.23 24.08c-.27-.36-1.43-.18-1.97.09-.53.27-.45.9.09 1.16.53.27 1.78.45 2.14.09.36-.36.09-1.34-.26-1.34z" fill="#FF9900"/>
          </svg>
        </div>
      );
    case "aicte":
      return (
        <div className="relative w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-tr from-orange-600/10 to-amber-500/10 border border-orange-500/20 shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-500">
          <svg className="w-6.5 h-6.5 object-contain" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="14" fill="none" stroke="#EA580C" strokeWidth="1.5"/>
            <circle cx="16" cy="16" r="11" fill="#FFFBF7"/>
            <path d="M16,5 L16,8 M16,24 L16,27 M5,16 L8,16 M24,16 L27,16 M8,8 L10.5,10.5 M21.5,21.5 L24,24 M8,24 L10.5,21.5 M21.5,10.5 L24,8" stroke="#EA580C" strokeWidth="1" strokeLinecap="round"/>
            <circle cx="16" cy="16" r="6" fill="#0E548A"/>
            <circle cx="16" cy="16" r="3" fill="#EAB308"/>
          </svg>
        </div>
      );
    case "cisco":
      return (
        <div className="relative w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-tr from-blue-500/10 to-cyan-500/10 border border-blue-500/20 shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-500">
          <svg className="w-7 h-7 object-contain" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="12" width="2" height="6" fill="#00b0ed" rx="1" />
            <rect x="8" y="9" width="2" height="9" fill="#00b0ed" rx="1" />
            <rect x="12" y="6" width="2" height="12" fill="#00b0ed" rx="1" />
            <rect x="16" y="3" width="2" height="15" fill="#00b0ed" rx="1" />
            <rect x="20" y="6" width="2" height="12" fill="#00b0ed" rx="1" />
            <rect x="24" y="9" width="2" height="9" fill="#00b0ed" rx="1" />
            <rect x="28" y="12" width="2" height="6" fill="#00b0ed" rx="1" />
            <text x="5" y="26" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="7" fill="#038cc4">CISCO</text>
          </svg>
        </div>
      );
    case "qspiders":
      return (
        <div className="relative w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-tr from-orange-500/10 to-amber-500/10 border border-orange-500/20 shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-500">
          <svg className="w-8 h-8 object-contain" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 6,8 C 8,8 10,9 10,12 C 10,15 7,17 4,17 C 2,17 1,15 1,12 C 1,9 3,8 6,8 Z M 7,14 L 11,18" stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
            <text x="11.5" y="16" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="8" fill="#F97316">J</text>
            <text x="16" y="16" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="7.5" fill="#18181B">Spiders</text>
          </svg>
        </div>
      );
    default:
      return null;
  }
}

// ── CERTIFICATE CARD COMPONENT (COMPACT) ──
interface CertCardProps {
  cert: Certification;
  index: number;
}
function CertificationCard({ cert, index }: CertCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        delay: 0.05 + index * 0.08,
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
      className="group relative overflow-hidden rounded-[18px] bg-white/40 dark:bg-zinc-900/15 backdrop-blur-md border border-white/40 dark:border-zinc-800/20 p-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_24px_rgba(236,72,153,0.06)] transition-all duration-500 hover:-translate-y-1 hover:bg-white/60 dark:hover:bg-zinc-900/25 flex items-center gap-3.5"
    >
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1500ms] ease-out pointer-events-none bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />

      {/* Left Logo */}
      <CertLogo type={cert.logoType} />
      
      {/* Right Content */}
      <div className="flex flex-col flex-grow min-w-0 relative z-10">
        <div className="flex flex-col">
          <h4 className="text-base font-bold text-foreground leading-snug group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors duration-300 truncate">
            {cert.title}
          </h4>
          <p className="text-xs font-semibold text-muted-foreground/90 truncate">
            {cert.issuer}
          </p>
        </div>
        <p className="text-xs text-muted-foreground/80 mt-0.5 leading-relaxed line-clamp-2">
          {cert.description}
        </p>
      </div>
    </motion.div>
  );
}

// ── METRIC CARD COMPONENT (COMPACT) ──
interface MetricCardProps {
  item: AchievementMetric;
  index: number;
  isInView: boolean;
}
function MetricCard({ item, index, isInView }: MetricCardProps) {
  const renderIcon = () => {
    const iconClass = "w-4.5 h-4.5 text-pink-500 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500";
    switch (item.iconName) {
      case "users":
        return <Users className={iconClass} />;
      case "code":
        return <Code className={iconClass} />;
      case "briefcase":
        return <Briefcase className={iconClass} />;
      case "sparkles":
        return <Brain className={iconClass} />;
      default:
        return null;
    }
  };

  const isAiCard = item.id === "metric-ai";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        delay: 0.1 + index * 0.08,
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
      className="group relative overflow-hidden rounded-[20px] bg-white/40 dark:bg-zinc-900/15 backdrop-blur-md border border-white/30 dark:border-zinc-800/20 p-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_24px_rgba(236,72,153,0.06)] transition-all duration-500 hover:-translate-y-1 hover:bg-white/60 dark:hover:bg-zinc-900/25 flex items-center gap-3.5"
    >
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1200ms] ease-out pointer-events-none bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      {/* Left Icon Circle */}
      <div className="w-10 h-10 rounded-full bg-white/60 dark:bg-zinc-800/20 flex items-center justify-center border border-white/50 dark:border-zinc-700/20 shadow-sm shrink-0 group-hover:bg-pink-500/10 group-hover:border-pink-500/25 transition-colors duration-300">
        {renderIcon()}
      </div>

      {/* Right Content */}
      <div className="flex flex-col min-w-0">
        {isAiCard ? (
          <div className="flex items-center gap-1">
            <span className="text-base font-black bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 bg-clip-text text-transparent animate-pulse">
              AI Powered
            </span>
          </div>
        ) : (
          <h5 className="text-xl md:text-2xl font-black text-foreground tracking-tight flex items-baseline">
            <AnimatedCounter value={item.metric || "0"} suffix={item.suffix || ""} isInView={isInView} />
          </h5>
        )}
        <p className="text-sm font-bold text-foreground leading-snug group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors duration-300 truncate">
          {item.title}
        </p>
        <p className="text-xs text-muted-foreground truncate leading-normal">
          {item.subtitle}
        </p>
      </div>
    </motion.div>
  );
}

// ── GLASS PANEL CONTAINER ──
interface GlassPanelProps {
  children: React.ReactNode;
  title: string;
  icon: React.ReactNode;
}
function GlassPanel({ children, title, icon }: GlassPanelProps) {
  return (
    <div className="relative group rounded-[32px] bg-white/20 dark:bg-zinc-950/20 backdrop-blur-xl border border-white/40 dark:border-zinc-800/20 p-5 md:p-6.5 shadow-[0_4px_24px_0_rgba(0,0,0,0.01)] hover:shadow-[0_12px_36px_rgba(236,72,153,0.05)] transition-all duration-700 hover:-translate-y-0.5 flex flex-col justify-between h-full overflow-hidden">
      <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-pink-500/5 blur-[100px] pointer-events-none group-hover:bg-pink-500/10 transition-colors duration-700" />
      <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-purple-500/5 blur-[100px] pointer-events-none group-hover:bg-purple-500/10 transition-colors duration-700" />

      <div className="relative z-10 flex flex-col h-full">
        {/* Panel Header */}
        <div className="flex items-center gap-2.5 mb-5 shrink-0">
          <div className="w-8.5 h-8.5 rounded-full bg-white/40 dark:bg-zinc-800/20 flex items-center justify-center border border-white/50 dark:border-zinc-700/20 shadow-sm">
            {icon}
          </div>
          <h3 className="text-lg font-bold text-foreground font-sans tracking-tight">
            {title}
          </h3>
        </div>

        {/* Content */}
        <div className="flex-grow flex flex-col justify-between">
          {children}
        </div>
      </div>
    </div>
  );
}

// ── MAIN CERTIFICATIONS SECTION ──
export default function CertificationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10% 0px -10% 0px" });

  const particles = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => {
      const size = Math.random() * 2.5 + 1.5;
      const colors = ["#FBCFE8", "#F5D0FE", "#E9D5FF", "#C084FC", "#FFFFFF", "#38BDF8"];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const startX = Math.random() * 100;
      const startY = Math.random() * 100;
      const travelX = (Math.random() - 0.5) * 40;
      const travelY = (Math.random() - 0.5) * 40;
      const duration = Math.random() * 12 + 10;
      const delay = Math.random() * -20;
      const depth = (Math.random() - 0.5) * 60;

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
      ref={sectionRef}
      className="relative overflow-visible pt-10 pb-8 w-full flex flex-col justify-between items-center"
      style={{
        background: "linear-gradient(135deg, #FFF1F2 0%, #FDF4FF 35%, #EEF2FF 70%, #F0FDFA 100%)",
      }}
    >
      {/* ── BACKGROUND EFFECTS ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            x: ["0%", "5%", "-4%", "0%"],
            y: ["0%", "-5%", "5%", "0%"],
            scale: [1, 1.03, 0.97, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-pink-500/8 dark:bg-pink-500/4 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            x: ["0%", "-4%", "5%", "0%"],
            y: ["0%", "4%", "-4%", "0%"],
            scale: [1, 1.05, 0.95, 1],
          }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/3 w-[350px] h-[350px] bg-purple-500/8 dark:bg-purple-500/4 rounded-full blur-[110px]"
        />

        <div
          className="absolute inset-0 opacity-[0.015] dark:opacity-[0.02] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
          }}
        />

        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              left: `${p.startX}%`,
              top: `${p.startY}%`,
              z: p.depth,
            }}
            animate={{
              x: [0, p.travelX, 0],
              y: [0, p.travelY, 0],
              opacity: [0.15, 0.45, 0.15],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* ── CONTAINER ── */}
      <div className="relative z-10 w-full max-w-[1500px] mx-auto px-4 md:px-8 xl:px-12 flex-grow flex flex-col justify-between">
        
        {/* ── SECTION HEADER (COMPACT) ── */}
        <div className="w-full text-center mb-8 max-w-4xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/40 dark:bg-zinc-800/35 border border-white/50 dark:border-zinc-700/20 backdrop-blur-md shadow-sm mb-3 hover:scale-102 transition-transform duration-300"
          >
            <Sparkles className="w-3 h-3 text-pink-500 animate-pulse" />
            <span className="text-[9px] md:text-xs font-bold tracking-[0.2em] bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent uppercase">
              Certifications & Achievements
            </span>
            <Sparkles className="w-3 h-3 text-pink-500 animate-pulse" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05, type: "spring", stiffness: 90 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-playfair font-black text-foreground mb-2 leading-tight"
          >
            Recognized Learning.{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 bg-clip-text text-transparent inline-block">
              Real World Impact.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, type: "spring", stiffness: 90 }}
            className="text-muted-foreground text-xs md:text-sm max-w-[700px] leading-relaxed"
          >
            My commitment to continuous learning and solving real-world problems is reflected through professional certifications, government recognition and production-ready software development.
          </motion.p>
        </div>

        {/* ── MAIN 2-COLUMN PANELS LAYOUT (COMPACT) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch w-full mb-8">
          
          {/* LEFT PANEL: CERTIFICATIONS */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, type: "spring", stiffness: 70, damping: 15 }}
          >
            <GlassPanel
              title="Certifications"
              icon={<Award className="w-4.5 h-4.5 text-purple-500" />}
            >
              <div className="flex flex-col space-y-3 justify-between h-full">
                <div className="flex flex-col space-y-2.5">
                  {certificationsData.map((cert, index) => (
                    <CertificationCard key={cert.id} cert={cert} index={index} />
                  ))}
                </div>

                {/* Bottom Left Panel Banner */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35, type: "spring", stiffness: 90 }}
                  className="group relative overflow-hidden rounded-[16px] bg-white/40 dark:bg-zinc-900/15 backdrop-blur-md border border-white/40 dark:border-zinc-800/20 p-2.5 mt-1.5 flex items-center gap-2.5"
                >
                  <div className="w-8 h-8 rounded-full bg-purple-500/10 dark:bg-purple-500/15 flex items-center justify-center border border-purple-500/20 shrink-0 group-hover:scale-105 transition-transform duration-500">
                    <Award className="w-3.5 h-3.5 text-purple-500" />
                  </div>
                  <p className="text-xs text-muted-foreground font-semibold leading-snug">
                    Every certificate represents a step forward in my journey of growth and excellence.
                  </p>
                </motion.div>
              </div>
            </GlassPanel>
          </motion.div>

          {/* RIGHT PANEL: ACHIEVEMENTS */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring", stiffness: 70, damping: 15 }}
          >
            <GlassPanel
              title="Achievements"
              icon={<Trophy className="w-4.5 h-4.5 text-purple-500" />}
            >
              <div className="flex flex-col gap-4 h-full justify-between">
                {/* Top Highlight Achievement Card */}
                <motion.div
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 90, damping: 15 }}
                  className="group relative overflow-hidden rounded-[24px] bg-gradient-to-br from-pink-500/5 to-purple-500/5 dark:from-pink-500/10 dark:to-purple-500/10 backdrop-blur-md border border-pink-500/20 dark:border-pink-500/30 p-4 md:p-5 shadow-[0_4px_16px_0_rgba(236,72,153,0.02)] hover:shadow-[0_8px_24px_rgba(236,72,153,0.08)] transition-all duration-500 hover:-translate-y-1"
                >
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1500ms] ease-out pointer-events-none bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex flex-col">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400 text-[9px] font-extrabold uppercase tracking-widest border border-pink-500/20 mb-1.5 w-fit">
                        <MedalIcon />
                        {achievementHeroData.badge}
                      </span>
                      <h4 className="text-lg font-black text-foreground leading-snug">
                        {achievementHeroData.title}
                      </h4>
                      <p className="text-[10px] font-bold text-pink-600 dark:text-pink-400">
                        {achievementHeroData.caption}
                      </p>
                    </div>
                    
                    {/* Gold Medal SVG */}
                    <div className="shrink-0 group-hover:scale-105 group-hover:rotate-3 transition-transform duration-500">
                      <svg viewBox="0 0 64 64" className="w-12 h-12 drop-shadow-md" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24,28 L16,48 L24,48 L29,36 Z" fill="#EF4444" />
                        <path d="M40,28 L48,48 L40,48 L35,36 Z" fill="#EF4444" />
                        <path d="M28,28 L22,48 L27,48 L31,36 Z" fill="#F43F5E" />
                        <path d="M36,28 L42,48 L37,48 L33,36 Z" fill="#F43F5E" />
                        <circle cx="32" cy="28" r="14" fill="url(#goldGradient)" stroke="#F59E0B" strokeWidth="2" />
                        <circle cx="32" cy="28" r="10" fill="none" stroke="#FBBF24" strokeWidth="0.8" strokeDasharray="3 2" />
                        <polygon points="32,21 34.5,25 39.5,25 35.5,28 37,33 32,30 27,33 28.5,28 24.5,25 29.5,25" fill="#FFF" />
                        <defs>
                          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FBBF24" />
                            <stop offset="50%" stopColor="#F59E0B" />
                            <stop offset="100%" stopColor="#D97706" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {achievementHeroData.description}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-pink-500/10 pt-2">
                    <span className="text-[9px] font-extrabold text-pink-600 dark:text-pink-400 uppercase tracking-wider">
                      {achievementHeroData.bottomBadge}
                    </span>
                    <span className="text-[9px] text-zinc-400 font-semibold uppercase">
                      SIH Portal Submitted
                    </span>
                  </div>
                </motion.div>

                {/* 2x2 Metric Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {achievementMetricsData.map((item, index) => (
                    <MetricCard
                      key={item.id}
                      item={item}
                      index={index}
                      isInView={isInView}
                    />
                  ))}
                </div>
              </div>
            </GlassPanel>
          </motion.div>

        </div>

        {/* ── BOTTOM MOTIVATIONAL BANNER (FULL WIDTH - COMPACT) ── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, type: "spring", stiffness: 70, damping: 15 }}
          className="group relative overflow-hidden rounded-[28px] bg-white/20 dark:bg-zinc-950/20 backdrop-blur-xl border border-white/40 dark:border-zinc-800/20 p-5 md:p-6.5 shadow-[0_4px_16px_0_rgba(0,0,0,0.01)] hover:shadow-[0_12px_36px_rgba(236,72,153,0.05)] hover:-translate-y-1 transition-all duration-500 flex flex-col md:flex-row items-center justify-between gap-5 w-full"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-500/5 to-purple-500/5 opacity-80" />
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-pink-500/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[2000ms] ease-in-out" />
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-pink-500/10 to-purple-500/10 dark:from-pink-500/20 dark:to-purple-500/20 flex items-center justify-center border border-pink-500/20 shrink-0 group-hover:scale-105 group-hover:rotate-12 transition-all duration-500">
              <GraduationCap className="w-6 h-6 text-pink-500" />
            </div>
            
            <div className="flex flex-col max-w-3xl">
              <h3 className="text-lg md:text-xl font-black text-foreground leading-tight tracking-tight">
                Learning Never Stops,{" "}
                <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 bg-clip-text text-transparent inline-block">
                  Impact Never Ends.
                </span>
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mt-1">
                Every certification represents a step forward. Every achievement reflects continuous learning, innovation and the passion to solve meaningful real-world problems through technology.
              </p>
            </div>
          </div>

          {/* Mountains SVG */}
          <div className="relative z-10 shrink-0 select-none hidden md:block">
            <svg viewBox="0 0 160 80" className="w-32 h-16 opacity-90" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20,80 L60,35 L100,80 Z" fill="#E879F9" opacity="0.1" />
              <path d="M70,80 L110,45 L150,80 Z" fill="#A78BFA" opacity="0.12" />
              <path d="M40,80 L85,25 L130,80 Z" fill="url(#mountainGrad)" stroke="white" strokeWidth="0.5" />
              <line x1="85" y1="25" x2="85" y2="10" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M85,10 L100,14 L85,18 Z" fill="#F43F5E" />
              <circle cx="85" cy="25" r="2.5" fill="#FFF" className="animate-pulse" />
              <defs>
                <linearGradient id="mountainGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#C084FC" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#F472B6" stopOpacity="0.05" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </motion.div>

        {/* ── BOTTOM TRANSITION DIVIDER (COMPACT) ── */}
        <BottomDivider />

      </div>
    </section>
  );
}

// ── BOTTOM DIVIDER TRANSITION COMPONENT ──
function BottomDivider() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.25, duration: 1 }}
      className="w-full text-center relative z-10 mt-10 pt-6 border-t border-dashed border-pink-500/20 flex flex-col items-center gap-4"
    >
      <div className="relative group cursor-pointer inline-flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-pink-500/20 blur-md scale-110 group-hover:scale-135 transition-transform duration-500 animate-pulse" />
        <div className="relative w-10 h-10 rounded-full bg-white/40 dark:bg-zinc-800/30 border border-white/50 dark:border-zinc-700/20 backdrop-blur-md flex items-center justify-center text-pink-500 shadow-sm group-hover:rotate-12 group-hover:scale-105 transition-all duration-500">
          <Sparkles className="w-4 h-4 text-pink-500" />
        </div>
      </div>

      <div className="flex flex-col gap-0.5">
        <h3 className="text-lg md:text-xl font-playfair font-black text-foreground leading-tight tracking-tight">
          Ready to build something together?
        </h3>
        <p className="text-muted-foreground text-[11px] md:text-xs">
          Let&apos;s connect and create something meaningful.
        </p>
      </div>

      <motion.div
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="text-pink-500/60 mt-1.5"
      >
        <ArrowRight className="w-3.5 h-3.5 rotate-90" />
      </motion.div>
    </motion.div>
  );
}

// ── AUXILIARY SMALL MEDAL ICON ──
function MedalIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34" />
      <path d="M12 2a4 4 0 0 1 4 4v5c0 2.2-1.8 4-4 4s-4-1.8-4-4V6a4 4 0 0 1 4-4z" />
    </svg>
  );
}
