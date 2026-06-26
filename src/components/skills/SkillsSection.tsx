"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { 
  Code2, 
  Server, 
  Database, 
  Cloud, 
  Brain, 
  Wrench, 
  Rocket, 
  Lock, 
  ServerCog, 
  Bot, 
  MessageSquare,
  Sparkles
} from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiMysql,
  SiRedis,
  SiDocker,
  SiVercel,
  SiRender,
  SiNetlify,
  SiOpenai,
  SiGit,
  SiGithub,
  SiVscodium,
  SiPostman,
  SiFigma,
  SiJsonwebtokens
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

export function SkillsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / 25;
      const y = (e.clientY - rect.top - rect.height / 2) / 25;
      setMousePosition({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  /* ── Left column categories ── */
  const leftCategories = [
    {
      title: "Frontend",
      icon: <Code2 className="w-5 h-5 text-pink-500" />,
      description: "Building responsive and interactive user interfaces.",
      color: "from-pink-500/20 to-rose-500/20",
      border: "group-hover:border-pink-500/50",
      skills: [
        { name: "React", icon: <SiReact className="text-[#61DAFB]" /> },
        { name: "Next.js", icon: <SiNextdotjs className="text-foreground" /> },
        { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
        { name: "HTML5", icon: <SiHtml5 className="text-[#E34F26]" /> },
        { name: "CSS3", icon: <SiCss className="text-[#1572B6]" /> },
        { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
        { name: "Tailwind", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
      ],
    },
    {
      title: "Database",
      icon: <Database className="w-5 h-5 text-blue-500" />,
      description: "Managing and storing data efficiently and securely.",
      color: "from-blue-500/20 to-cyan-500/20",
      border: "group-hover:border-blue-500/50",
      skills: [
        { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
        { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
        { name: "MySQL", icon: <SiMysql className="text-[#4479A1]" /> },
        { name: "Firebase", icon: <SiFirebase className="text-[#FFCA28]" /> },
        { name: "Redis", icon: <SiRedis className="text-[#DC382D]" /> },
      ],
    },
    {
      title: "AI & Integrations",
      icon: <Brain className="w-5 h-5 text-pink-400" />,
      description: "Integrating AI capabilities to build smarter applications.",
      color: "from-pink-400/20 to-purple-400/20",
      border: "group-hover:border-pink-400/50",
      skills: [
        { name: "OpenAI", icon: <SiOpenai className="text-foreground" /> },
        { name: "Gemini", icon: <Sparkles className="text-blue-500 w-[18px] h-[18px]" /> },
        { name: "Prompt Eng.", icon: <MessageSquare className="text-purple-500 w-[18px] h-[18px]" /> },
        { name: "AI Chatbots", icon: <Bot className="text-pink-500 w-[18px] h-[18px]" /> },
      ],
    },
  ];

  /* ── Right column categories ── */
  const rightCategories = [
    {
      title: "Backend",
      icon: <Server className="w-5 h-5 text-purple-500" />,
      description: "Developing robust server-side applications and APIs.",
      color: "from-purple-500/20 to-indigo-500/20",
      border: "group-hover:border-purple-500/50",
      skills: [
        { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
        { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
        { name: "Express.js", icon: <SiExpress className="text-foreground" /> },
        { name: "REST APIs", icon: <ServerCog className="text-gray-400 w-[18px] h-[18px]" /> },
        { name: "Auth", icon: <Lock className="text-slate-400 w-[18px] h-[18px]" /> },
        { name: "JWT", icon: <SiJsonwebtokens className="text-[#000000] dark:text-white" /> },
      ],
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud className="w-5 h-5 text-sky-500" />,
      description: "Deploying, managing and scaling applications in the cloud.",
      color: "from-sky-500/20 to-blue-500/20",
      border: "group-hover:border-sky-500/50",
      skills: [
        { name: "AWS", icon: <FaAws className="text-[#FF9900]" /> },
        { name: "Docker", icon: <SiDocker className="text-[#2496ED]" /> },
        { name: "Vercel", icon: <SiVercel className="text-foreground" /> },
        { name: "Render", icon: <SiRender className="text-[#46E3B7]" /> },
        { name: "Netlify", icon: <SiNetlify className="text-[#00C7B7]" /> },
      ],
    },
    {
      title: "Tools & Others",
      icon: <Wrench className="w-5 h-5 text-purple-400" />,
      description: "Essential tools that help me build better, faster and efficiently.",
      color: "from-purple-400/20 to-violet-400/20",
      border: "group-hover:border-purple-400/50",
      skills: [
        { name: "Git", icon: <SiGit className="text-[#F05032]" /> },
        { name: "GitHub", icon: <SiGithub className="text-foreground" /> },
        { name: "VS Code", icon: <SiVscodium className="text-[#007ACC]" /> },
        { name: "Postman", icon: <SiPostman className="text-[#FF6C37]" /> },
        { name: "Figma", icon: <SiFigma className="text-[#F24E1E]" /> },
      ],
    },
  ];

  /* Interleaved order for mobile: Frontend, Backend, Database, Cloud, AI, Tools */
  const mobileCategories = [
    leftCategories[0], rightCategories[0],
    leftCategories[1], rightCategories[1],
    leftCategories[2], rightCategories[2],
  ];

  /* ── Reusable card renderer ── */
  const renderCard = (
    category: (typeof leftCategories)[number],
    index: number,
    side: "left" | "right",
  ) => (
    <motion.div
      key={`${side}-${index}`}
      initial={{ opacity: 0, x: side === "left" ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3 + index * 0.15, type: "spring", stiffness: 100 }}
      className="p-4 rounded-xl bg-background/40 backdrop-blur-xl border border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.03)] group hover:shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-0.5 hover:bg-background/60 overflow-hidden relative"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />
      <div className="relative z-10">
        {/* Title row */}
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform duration-500 group-hover:border-white/20">
            {category.icon}
          </div>
          <h3 className="text-sm font-bold text-foreground">
            {category.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">
          {category.description}
        </p>

        {/* Skills grid: 3 cols for 6+ skills, 2 cols for 5 or fewer */}
        <div
          className={`grid ${
            category.skills.length <= 5 ? "grid-cols-2" : "grid-cols-3"
          } gap-x-4 gap-y-3`}
        >
          {category.skills.map((skill, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              <span className="text-base w-[18px] h-[18px] shrink-0 flex items-center justify-center">{skill.icon}</span>
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="relative py-8 overflow-hidden" ref={containerRef}>
      {/* ── Background with aurora and blurs ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-background/50 backdrop-blur-[100px]" />

        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-1/4 left-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px] -translate-x-1/2"
        />

        {/* Grain overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        {/* ── Header Section ── */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-pink-500/50" />
            <span className="text-sm font-semibold tracking-widest uppercase bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              TECHNICAL SKILLS
            </span>
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-pink-500/50" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-3xl lg:text-4xl font-playfair font-bold text-foreground mb-0 leading-tight"
          >
            Building modern digital experiences with the{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent inline-block">
              right technologies.
            </span>
          </motion.h2>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            DESKTOP ECOSYSTEM LAYOUT (xl+)
            Two flex columns with a centered hub in between
            ══════════════════════════════════════════════════════════════ */}
        <div className="hidden xl:block">
          <div className="relative max-w-[1100px] mx-auto">
            {/* ── SVG Connection Lines ── */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
              viewBox="0 0 1100 450"
              preserveAspectRatio="none"
              style={{
                filter: "drop-shadow(0 0 6px rgba(236,72,153,0.2))",
              }}
            >
              <defs>
                <linearGradient
                  id="skill-line-grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#ec4899" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.35" />
                </linearGradient>
              </defs>

              {/* Left → Center */}
              <motion.path
                d="M 350 75 C 440 75 480 225 550 225"
                fill="none"
                stroke="url(#skill-line-grad)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1 }}
              />
              <motion.path
                d="M 350 225 Q 450 215 550 225"
                fill="none"
                stroke="url(#skill-line-grad)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 1 }}
              />
              <motion.path
                d="M 350 375 C 440 375 480 225 550 225"
                fill="none"
                stroke="url(#skill-line-grad)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9, duration: 1 }}
              />

              {/* Right → Center */}
              <motion.path
                d="M 750 75 C 660 75 620 225 550 225"
                fill="none"
                stroke="url(#skill-line-grad)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 1 }}
              />
              <motion.path
                d="M 750 225 Q 650 235 550 225"
                fill="none"
                stroke="url(#skill-line-grad)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 1 }}
              />
              <motion.path
                d="M 750 375 C 660 375 620 225 550 225"
                fill="none"
                stroke="url(#skill-line-grad)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.0, duration: 1 }}
              />

              {/* Endpoint dots */}
              {[
                { cx: 350, cy: 75 },
                { cx: 350, cy: 225 },
                { cx: 350, cy: 375 },
                { cx: 750, cy: 75 },
                { cx: 750, cy: 225 },
                { cx: 750, cy: 375 },
              ].map((d, i) => (
                <motion.circle
                  key={i}
                  cx={d.cx}
                  cy={d.cy}
                  r="3"
                  fill="#ec4899"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2 + i * 0.08 }}
                />
              ))}

              {/* Mid-path accent dots */}
              {[
                { cx: 450, cy: 150 },
                { cx: 450, cy: 220 },
                { cx: 450, cy: 300 },
                { cx: 650, cy: 150 },
                { cx: 650, cy: 230 },
                { cx: 650, cy: 300 },
              ].map((d, i) => (
                <motion.circle
                  key={`m-${i}`}
                  cx={d.cx}
                  cy={d.cy}
                  r="2.5"
                  fill="#8b5cf6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.5 }}
                />
              ))}
            </svg>

            {/* ── Card columns + Center hub ── */}
            <div className="flex justify-between relative z-10">
              {/* Left column */}
              <div className="flex flex-col gap-3 w-[350px]">
                {leftCategories.map((cat, i) => renderCard(cat, i, "left"))}
              </div>

              {/* Right column */}
              <div className="flex flex-col gap-3 w-[350px]">
                {rightCategories.map((cat, i) => renderCard(cat, i, "right"))}
              </div>
            </div>

            {/* Center Hub — absolutely positioned over the gap */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", duration: 1.5, bounce: 0.3 }}
              style={{ x: mousePosition.x * 2, y: mousePosition.y * 2 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <div className="relative w-[160px] h-[160px] rounded-full flex items-center justify-center group cursor-pointer">
                {/* Rotating outer ring 1 */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-[-6px] rounded-full border border-dashed border-pink-500/30"
                />
                {/* Rotating outer ring 2 */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-[-16px] rounded-full border border-dashed border-purple-500/20"
                />
                {/* Glow pulse */}
                <motion.div
                  animate={{
                    opacity: [0.4, 0.8, 0.4],
                    scale: [0.95, 1.05, 0.95],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-500/20 via-purple-500/20 to-blue-500/20 blur-xl"
                />

                <div className="relative w-full h-full rounded-full bg-background/40 backdrop-blur-md border border-white/10 flex flex-col items-center justify-center p-4 text-center transition-all duration-500 group-hover:scale-105 group-hover:bg-background/60 group-hover:border-white/20 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Code2 className="w-6 h-6 text-pink-500 mb-1" />
                  <h3 className="text-base font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent mb-0.5">
                    FULL STACK
                  </h3>
                  <p className="text-[9px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                    Developer
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            MOBILE / TABLET LAYOUT (< xl)
            ══════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 xl:hidden relative z-10">
          {/* Mobile Center Hub */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-2 flex justify-center mb-6"
          >
            <div className="relative w-[200px] h-[200px] rounded-full flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-500/20 via-purple-500/20 to-blue-500/20 blur-xl animate-pulse" />
              <div className="relative w-full h-full rounded-full bg-background/40 backdrop-blur-md border border-white/10 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                <Code2 className="w-8 h-8 text-pink-500 mb-2" />
                <h3 className="text-lg font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent mb-0.5">
                  FULL STACK
                </h3>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                  Developer
                </p>
              </div>
            </div>
          </motion.div>

          {mobileCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="w-full p-5 rounded-2xl bg-background/40 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.04)] group hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 hover:bg-background/60 overflow-hidden relative"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-500">
                    {cat.icon}
                  </div>
                  <h3 className="text-base font-bold text-foreground">
                    {cat.title}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground mb-4">
                  {cat.description}
                </p>
                <div
                  className={`grid ${
                    cat.skills.length <= 5 ? "grid-cols-2" : "grid-cols-3"
                  } gap-x-4 gap-y-3`}
                >
                  {cat.skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm font-semibold text-foreground"
                    >
                      <span className="text-base w-[18px] h-[18px] shrink-0 flex items-center justify-center">{skill.icon}</span>
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Bottom Transition ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-6 max-w-2xl mx-auto"
        >
          <div className="relative rounded-xl bg-background/30 backdrop-blur-md border border-white/5 p-4 text-center group hover:bg-background/50 transition-colors duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/5 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform duration-500 group-hover:shadow-[0_0_20px_rgba(236,72,153,0.25)] border border-pink-500/20">
                <Rocket className="w-4 h-4 text-pink-500" />
              </div>
              <h3 className="text-base font-bold text-foreground mb-1 font-playfair bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text group-hover:text-transparent transition-colors duration-500">
                From Technologies to Real Impact
              </h3>
              <p className="text-muted-foreground text-xs">
                I use these technologies to build solutions that solve real-world problems.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
