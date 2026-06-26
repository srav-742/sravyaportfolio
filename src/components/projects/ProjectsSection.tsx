"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { 
  ExternalLink, 
  Layers, 
  Sparkles, 
  ArrowRight,
  GraduationCap,
  Lock,
  Shield,
  Zap,
  Check
} from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiOpenai,
  SiPostgresql,
  SiRedis,
  SiGithub,
  SiVercel,
  SiRender
} from "react-icons/si";

// ── PROJECT TYPES & DATA ──

interface TechSkill {
  name: string;
  icon: React.ReactNode;
}

interface ProjectData {
  category: string;
  title: string;
  tagline: string;
  description: string;
  technology: TechSkill[];
  image: string;
  liveUrl: string;
  githubUrl: string;
}

const projects: ProjectData[] = [
  {
    category: "AI Recruitment Platform",
    title: "Hire1Percent",
    tagline: "Accelerating the hiring cycle through automated resume parsing, intelligent skill grading, and structured AI interview workflows.",
    description: "An enterprise-grade talent acquisition portal designed to streamline modern recruitment. It scans thousands of candidate resumes, executes context-aware technical grading, runs automated candidate test environments, and creates role-based applicant management dashboards to help recruiters identify and hire top 1% tech candidates efficiently.",
    technology: [
      { name: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
      { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
      { name: "Express.js", icon: <SiExpress className="text-current dark:text-white" /> },
      { name: "Firebase", icon: <SiFirebase className="text-[#FFCA28]" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
      { name: "API Gateway", icon: <Layers className="text-purple-400 w-3.5 h-3.5" /> },
      { name: "Auth System", icon: <Lock className="text-slate-400 w-3.5 h-3.5" /> },
      { name: "Prompting AI", icon: <Sparkles className="text-blue-500 w-3.5 h-3.5" /> },
      { name: "API Boosting", icon: <Zap className="text-yellow-500 w-3.5 h-3.5" /> },
      { name: "Vercel", icon: <SiVercel className="text-current dark:text-white" /> },
      { name: "Render", icon: <SiRender className="text-[#46E3B7]" /> }
    ],
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
    liveUrl: "https://hire1percent.vercel.app",
    githubUrl: "https://github.com/sravya-dadi/hire1percent"
  },
  {
    category: "AI SaaS Platform",
    title: "Resume Builder & AI Career Coach",
    tagline: "Building ATS-optimized professional resumes backed by context-aware AI coaching and grading.",
    description: "A comprehensive SaaS application designed to help job seekers stand out. It provides real-time ATS optimization scoring, dynamic AI resume recommendations, interactive template customization, secure credit transactions, and a virtual career coach to guide applicants through step-by-step career path planning.",
    technology: [
      { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-current dark:text-white" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
      { name: "Firebase", icon: <SiFirebase className="text-[#FFCA28]" /> },
      { name: "API Integration", icon: <Layers className="text-purple-400 w-3.5 h-3.5" /> },
      { name: "Vercel", icon: <SiVercel className="text-current dark:text-white" /> },
      { name: "Render", icon: <SiRender className="text-[#46E3B7]" /> },
      { name: "AI (OpenAI)", icon: <SiOpenai className="text-current dark:text-white" /> },
      { name: "Prompting", icon: <Sparkles className="text-blue-500 w-3.5 h-3.5" /> }
    ],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    liveUrl: "https://resume-coach.vercel.app",
    githubUrl: "https://github.com/sravya-dadi/ai-resume-builder"
  },
  {
    category: "AI Productivity",
    title: "Email Flow AI",
    tagline: "Automating high-throughput email parsing, conversation summarization, and draft generation.",
    description: "A high-performance productivity tool that integrates directly with major email APIs. It implements background message polling via queues, clusters incoming emails by category, generates smart contextual replies, and manages workflow automations using Redis caching and BullMQ workers.",
    technology: [
      { name: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
      { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
      { name: "Express.js", icon: <SiExpress className="text-current dark:text-white" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
      { name: "Firebase", icon: <SiFirebase className="text-[#FFCA28]" /> },
      { name: "Google OAuth", icon: <Lock className="text-slate-400 w-3.5 h-3.5" /> },
      { name: "Redis Cache", icon: <SiRedis className="text-[#DC382D]" /> },
      { name: "BullMQ", icon: <Layers className="text-pink-500 w-3.5 h-3.5" /> },
      { name: "Vercel", icon: <SiVercel className="text-current dark:text-white" /> },
      { name: "Render", icon: <SiRender className="text-[#46E3B7]" /> }
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    liveUrl: "https://emailflow.vercel.app",
    githubUrl: "https://github.com/sravya-dadi/email-flow-ai"
  },
  {
    category: "Healthcare Platform",
    title: "Health Hub Management System",
    tagline: "Connecting patients, doctors, and clinic staff through a secure, digital healthcare workspace.",
    description: "A unified health portal that modernizes clinic scheduling and medical documentation. It features secure booking logic to prevent slot conflicts, multi-tier role-based access for patients and doctors, and a digital prescription dashboard with automated billing workflows.",
    technology: [
      { name: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
      { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
      { name: "Express.js", icon: <SiExpress className="text-current dark:text-white" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
      { name: "Firebase", icon: <SiFirebase className="text-[#FFCA28]" /> }
    ],
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef",
    liveUrl: "https://healthhub-management.vercel.app",
    githubUrl: "https://github.com/sravya-dadi/health-hub"
  }
];

// ── MAGNETIC BUTTON WRAPPER ──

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
    
    const radius = 60;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    if (distance < radius) {
      const strength = 0.35;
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
      className="w-full sm:w-auto"
    >
      {children}
    </motion.div>
  );
}

// ── MAIN PROJECTS SECTION ──

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position in entire section (which spans 450vh)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Spring configuration for scroll smoothness - slightly stiffer for precise lock
  const springConfig = { damping: 24, stiffness: 90, mass: 0.15 };
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  // Generate stable background floating particles (20 particles)
  const particles = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => {
      const size = Math.random() * 3 + 2; // 2px - 5px
      const colors = ["#FBCFE8", "#F5D0FE", "#E9D5FF", "#C084FC", "#FFFFFF", "#38BDF8"];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const startX = Math.random() * 100;
      const startY = Math.random() * 100;
      const travelX = (Math.random() - 0.5) * 60;
      const travelY = (Math.random() - 0.5) * 60;
      const duration = Math.random() * 12 + 10;
      const delay = Math.random() * -20;
      const depth = (Math.random() - 0.5) * 100;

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

  // Card transform definitions for desktop with lock (plateau) phases
  // Card 0 Range & Outputs
  const range0 = [0.0, 0.18, 0.28, 0.48, 0.58, 0.78, 0.88, 1.0];
  const y0 = useTransform(smoothProgress, range0, [0, 0, -20, -20, -40, -40, -60, -60]);
  const scale0 = useTransform(smoothProgress, range0, [1, 1, 0.96, 0.96, 0.92, 0.92, 0.88, 0.88]);
  const opacity0 = useTransform(smoothProgress, range0, [1, 1, 0.92, 0.92, 0.84, 0.84, 0.75, 0.75]);
  const blur0 = useTransform(smoothProgress, range0, [0, 0, 2, 2, 4, 4, 6, 6]);

  // Card 1 Range & Outputs
  const range1 = [0.0, 0.18, 0.28, 0.48, 0.58, 0.78, 0.88, 1.0];
  const y1 = useTransform(smoothProgress, range1, [800, 800, 0, 0, -20, -20, -40, -40]);
  const scale1 = useTransform(smoothProgress, range1, [1.05, 1.05, 1, 1, 0.96, 0.96, 0.92, 0.92]);
  const opacity1 = useTransform(smoothProgress, range1, [0, 0, 1, 1, 0.92, 0.92, 0.84, 0.84]);
  const blur1 = useTransform(smoothProgress, range1, [0, 0, 0, 0, 2, 2, 4, 4]);

  // Card 2 Range & Outputs
  const range2 = [0.0, 0.48, 0.58, 0.78, 0.88, 1.0];
  const y2 = useTransform(smoothProgress, range2, [800, 800, 0, 0, -20, -20]);
  const scale2 = useTransform(smoothProgress, range2, [1.05, 1.05, 1, 1, 0.96, 0.96]);
  const opacity2 = useTransform(smoothProgress, range2, [0, 0, 1, 1, 0.92, 0.92]);
  const blur2 = useTransform(smoothProgress, range2, [0, 0, 0, 0, 2, 2]);

  // Card 3 Range & Outputs
  const range3 = [0.0, 0.78, 0.88, 1.0];
  const y3 = useTransform(smoothProgress, range3, [800, 800, 0, 0]);
  const scale3 = useTransform(smoothProgress, range3, [1.05, 1.05, 1, 1]);
  const opacity3 = useTransform(smoothProgress, range3, [0, 0, 1, 1]);
  const blur3 = useTransform(smoothProgress, range3, [0, 0, 0, 0]);

  // Pack into arrays for easier layout mapping
  const desktopTransforms = [
    { y: y0, scale: scale0, opacity: opacity0, blur: blur0, zIndex: 10 },
    { y: y1, scale: scale1, opacity: opacity1, blur: blur1, zIndex: 11 },
    { y: y2, scale: scale2, opacity: opacity2, blur: blur2, zIndex: 12 },
    { y: y3, scale: scale3, opacity: opacity3, blur: blur3, zIndex: 13 },
  ];

  return (
    <section id="project" className="relative overflow-visible bg-white dark:bg-zinc-950">
      {/* ══════════════════════════════════════════════════════════════
          DESKTOP & TABLET STICKY STACK LAYOUT (md+)
          ══════════════════════════════════════════════════════════════ */}
      <div className="hidden md:block">
        {/* Scroll tracker parent - spans 450vh */}
        <div ref={containerRef} className="relative h-[450vh] w-full">
          
          {/* Sticky container - locked inside the h-[450vh] */}
          <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-6 lg:py-8">
            
            {/* Background elements */}
            <div className="absolute inset-0 pointer-events-none z-0">
              {/* Dark mode overlay */}
              <div className="absolute inset-0 bg-background/50 backdrop-blur-[120px]" />

              {/* Aurora Blobs */}
              <motion.div
                animate={{
                  x: ["0%", "12%", "-8%", "0%"],
                  y: ["0%", "-10%", "10%", "0%"],
                  scale: [1, 1.05, 0.95, 1],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-pink-500/15 dark:bg-pink-500/10 rounded-full blur-[140px]"
              />
              <motion.div
                animate={{
                  x: ["0%", "-10%", "12%", "0%"],
                  y: ["0%", "8%", "-8%", "0%"],
                  scale: [1, 1.1, 0.9, 1],
                }}
                transition={{ duration: 28, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-purple-500/15 dark:bg-purple-500/10 rounded-full blur-[140px]"
              />
              <motion.div
                animate={{
                  x: ["0%", "6%", "-6%", "0%"],
                  y: ["0%", "12%", "-12%", "0%"],
                  scale: [1, 0.95, 1.05, 1],
                }}
                transition={{ duration: 32, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-1/4 left-1/2 w-[550px] h-[550px] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-[160px] -translate-x-1/2"
              />

              {/* Noise Grain Overlay */}
              <div
                className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03] mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage:
                    'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
                }}
              />

              {/* Particles */}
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
                    opacity: [0.1, 0.4, 0.1],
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

            {/* ── HEADER (Inside Sticky Container) ── */}
            <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center shrink-0 mb-4 md:mb-5">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center justify-center gap-4 mb-2 md:mb-3"
              >
                <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-pink-500/50" />
                <span className="text-xs md:text-sm font-semibold tracking-widest uppercase bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                  FEATURED PROJECTS
                </span>
                <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-pink-500/50" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-2xl md:text-4xl lg:text-5xl font-playfair font-black text-foreground mb-1 leading-tight"
              >
                Building Products That Solve{" "}
                <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent inline-block">
                  Real Problems
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="text-muted-foreground text-xs md:text-sm max-w-2xl mx-auto leading-relaxed line-clamp-2"
              >
                Explore some of the production-ready applications I&apos;ve designed and developed using modern technologies, scalable architecture, and AI-powered solutions.
              </motion.p>
            </div>

            {/* ── CARDS STACK CONTAINER ── */}
            <div className="relative z-10 w-full flex-grow flex items-center justify-center px-4 overflow-visible">
              <div className="relative w-[90%] max-w-[1200px] h-[430px] md:h-[460px]">
                {projects.map((project, idx) => {
                  const transform = desktopTransforms[idx];
                  const blurStyle = useTransform(transform.blur, (val) => `blur(${val}px)`);

                  return (
                    <motion.div
                      key={idx}
                      style={{
                        y: transform.y,
                        scale: transform.scale,
                        opacity: transform.opacity,
                        filter: blurStyle,
                        zIndex: transform.zIndex,
                      }}
                      className="absolute inset-0 w-full h-full flex rounded-[28px] md:rounded-[32px] bg-background/30 dark:bg-zinc-950/40 backdrop-blur-2xl border border-white/10 dark:border-zinc-800/40 shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:border-pink-500/20 dark:hover:border-pink-500/10 group transition-colors duration-500 overflow-hidden"
                    >
                      {/* Glow overlay inside card */}
                      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                      
                      {/* Card Content Grid (2 Columns: Image Left, Info Right) */}
                      <div className="w-full h-full grid grid-cols-1 md:grid-cols-12 p-6 md:p-8 gap-6 md:gap-10 items-center overflow-hidden relative z-10">
                        
                        {/* LEFT COLUMN: Project Screenshot (Fully Rounded Glass Border) */}
                        <div className="md:col-span-5 flex items-center justify-center relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_10px_25px_rgba(0,0,0,0.05)] bg-zinc-900/10 h-full max-h-[290px] group/img">
                          {/* Inner glow border */}
                          <div className="absolute inset-0 border border-white/5 rounded-2xl z-10 pointer-events-none" />
                          <div className="absolute inset-0 bg-pink-50/5 opacity-0 group-hover/img:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                          
                          {/* Image */}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-750 ease-out group-hover/img:scale-103"
                          />
                        </div>

                        {/* RIGHT COLUMN: Project Information (Filled completely, larger fonts) */}
                        <div className="md:col-span-7 flex flex-col justify-between h-full py-2">
                          
                          {/* Top Segment: Category, Title, Tagline, Description */}
                          <div className="flex flex-col gap-3">
                            <div>
                              <span className="px-3 py-1 text-[10px] md:text-xs font-bold tracking-widest uppercase rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400 border border-pink-500/20 w-fit block">
                                {project.category}
                              </span>
                              <h3 className="text-3xl md:text-4xl font-playfair font-black text-foreground leading-tight mt-3 mb-1">
                                {project.title}
                              </h3>
                              <p className="text-sm md:text-base font-bold text-purple-600 dark:text-purple-400 tracking-wide mb-2 italic">
                                &ldquo;{project.tagline}&rdquo;
                              </p>
                            </div>

                            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                              {project.description}
                            </p>
                          </div>

                          {/* Bottom Segment: Tech Stack, Buttons */}
                          <div className="flex flex-col gap-4 mt-auto">
                            
                            {/* Technology Stack Pills */}
                            <div>
                              <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-foreground/80 mb-2">Technology Stack</h4>
                              <div className="flex flex-wrap gap-1.5">
                                {project.technology.map((tech, tIdx) => (
                                  <div
                                    key={tIdx}
                                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] md:text-xs font-semibold text-foreground hover:scale-105 hover:bg-white/10 hover:border-pink-500/20 transition-all duration-300"
                                  >
                                    <span className="text-xs md:text-sm shrink-0 flex items-center justify-center">{tech.icon}</span>
                                    <span>{tech.name}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex items-center gap-4 pt-4 border-t border-white/10 shrink-0 z-20">
                              <Magnetic>
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-bold text-xs md:text-sm text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 shadow-md hover:shadow-[0_0_20px_rgba(236,72,153,0.35)] transition-all duration-300 cursor-pointer text-center"
                                >
                                  <span>Live Demo</span>
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              </Magnetic>

                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-bold text-xs md:text-sm bg-white/5 border border-white/10 dark:bg-zinc-950/20 hover:bg-white/10 hover:border-pink-500/30 hover:shadow-[0_0_15px_rgba(236,72,153,0.15)] transition-all duration-300 cursor-pointer text-center text-foreground"
                              >
                                <SiGithub className="w-3.5 h-3.5" />
                                <span>GitHub</span>
                              </a>
                            </div>

                          </div>

                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Empty footer area to align items vertically inside sticky height */}
            <div className="h-4 shrink-0" />
            
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          MOBILE LAYOUT (< md) - Normal vertical flow with viewport entries
          ══════════════════════════════════════════════════════════════ */}
      <div className="block md:hidden py-12 px-4 relative z-10">
        
        {/* Background elements */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute inset-0 bg-background/60 backdrop-blur-[80px]" />
          <div className="absolute top-10 left-10 w-[250px] h-[250px] bg-pink-500/10 rounded-full blur-[80px]" />
          <div className="absolute bottom-20 right-10 w-[200px] h-[200px] bg-purple-500/10 rounded-full blur-[80px]" />
        </div>

        {/* ── HEADER ── */}
        <div className="relative z-10 text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="h-[1px] w-6 bg-gradient-to-r from-transparent to-pink-500/50" />
            <span className="text-xs font-semibold tracking-widest uppercase bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              FEATURED PROJECTS
            </span>
            <div className="h-[1px] w-6 bg-gradient-to-l from-transparent to-pink-500/50" />
          </div>

          <h2 className="text-3xl font-playfair font-black text-foreground mb-2 leading-tight">
            Building Products That Solve{" "}
            <span className="bg-gradient-to-r from-pink-500 to-purple-650 bg-clip-text text-transparent inline-block">
              Real Problems
            </span>
          </h2>

          <p className="text-muted-foreground text-xs leading-relaxed max-w-md mx-auto">
            Explore some of the production-ready applications I&apos;ve designed and developed using modern technologies, scalable architecture, and AI-powered solutions.
          </p>
        </div>

        {/* ── VERTICAL FLOW CARDS ── */}
        <div className="relative z-10 flex flex-col gap-6 max-w-md mx-auto">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, type: "spring", stiffness: 90 }}
              className="p-5 rounded-2xl bg-background/40 backdrop-blur-xl border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.05)] flex flex-col gap-4 overflow-hidden group hover:border-pink-500/20"
            >
              {/* Screenshot image */}
              <div className="w-full aspect-video rounded-xl overflow-hidden border border-white/5 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Info */}
              <div className="flex flex-col gap-3">
                <div>
                  <span className="px-2.5 py-0.5 text-[9px] font-bold tracking-widest uppercase rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400 border border-pink-500/15">
                    {project.category}
                  </span>
                  
                  <h3 className="text-2xl font-playfair font-black text-foreground mt-2">
                    {project.title}
                  </h3>

                  <p className="text-xs md:text-sm text-purple-600 dark:text-purple-400 italic font-bold">
                    &ldquo;{project.tagline}&rdquo;
                  </p>
                </div>

                <p className="text-[11px] md:text-xs text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div>
                  <h4 className="text-[9px] font-bold uppercase tracking-widest text-foreground/80 mb-1.5">Technology Stack</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.technology.map((tech, tIdx) => (
                      <div key={tIdx} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9px] text-foreground">
                        <span className="text-[10px]">{tech.icon}</span>
                        <span>{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex gap-3 pt-3 border-t border-white/10 mt-1">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full font-bold text-[11px] text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 shadow transition-all text-center"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full font-bold text-[11px] bg-white/5 border border-white/10 hover:bg-white/10 text-center text-foreground transition-all"
                  >
                    <SiGithub className="w-3 h-3" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* ══════════════════════════════════════════════════════════════
          BOTTOM TRANSITION SECTION (Continuous Learning)
          Runs normally after the sticky/mobile sections
          ══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full py-8 px-4 border-t border-white/5 overflow-hidden z-10">
        
        {/* Subtle background glow */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-pink-500/5 via-purple-500/5 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-2xl mx-auto text-center relative z-10 flex flex-col items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500/20 to-purple-500/20 flex items-center justify-center mb-4 border border-pink-500/20 shadow-[0_0_20px_rgba(236,72,153,0.15)] transition-transform duration-500"
          >
            <GraduationCap className="w-6 h-6 text-pink-500" />
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl font-playfair font-black text-foreground mb-2 leading-tight"
          >
            Continuous Learning
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="text-muted-foreground text-xs md:text-sm leading-relaxed mb-6"
          >
            Building impactful software is only part of the journey. Constant learning and professional growth drive every project.
          </motion.p>

          {/* Smooth transition indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-pink-500"
          >
            <span>Scroll for Certifications</span>
            <ArrowRight className="w-3.5 h-3.5 rotate-90" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
