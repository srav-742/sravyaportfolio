"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useSpring, useInView } from "framer-motion";
import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Clock,
  Send,
  Download,
  CheckCircle,
  ChevronUp,
  Copy,
  ExternalLink
} from "lucide-react";

// ── CUSTOM BRAND ICONS FOR COMPATIBILITY ──
const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ── MAGNETIC WRAPPER FOR BUTTONS ──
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

    const radius = 50;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    if (distance < radius) {
      const strength = 0.35; // slightly stronger pull for satisfying interaction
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

// ── DYNAMIC TOOLTIP COMPONENT ──
interface TooltipProps {
  text: string;
  visible: boolean;
  children: React.ReactNode;
}
function Tooltip({ text, visible, children }: TooltipProps) {
  return (
    <div className="relative inline-block w-full">
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: -4, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 text-xs font-bold text-pink-600 bg-white/95 dark:bg-zinc-900/95 dark:text-pink-400 rounded-lg border border-pink-500/20 backdrop-blur-md shadow-lg pointer-events-none whitespace-nowrap"
          >
            {text}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white dark:border-t-zinc-900" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── FLOATING LABEL INPUT COMPONENT ──
interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}
function GlassInput({ label, id, ...props }: GlassInputProps) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setFocused(false);
    setValue(e.target.value);
    if (props.onBlur) props.onBlur(e);
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setFocused(true);
    if (props.onFocus) props.onFocus(e);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    if (props.onChange) props.onChange(e);
  };

  const isActive = focused || value.length > 0;

  return (
    <div className="relative w-full mb-4">
      <motion.label
        htmlFor={id}
        initial={{ y: 12, x: 16, scale: 1 }}
        animate={{
          y: isActive ? -10 : 12,
          x: isActive ? 12 : 16,
          scale: isActive ? 0.85 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className={`absolute left-0 top-0 pointer-events-none origin-left font-semibold z-10 px-1.5 ${
          isActive
            ? "text-pink-600 dark:text-pink-400 bg-white dark:bg-zinc-900 rounded-md"
            : "text-muted-foreground"
        }`}
      >
        {label}
      </motion.label>
      <input
        {...props}
        id={id}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleChange}
        className="w-full px-4 py-3 rounded-xl bg-white/30 dark:bg-zinc-900/10 border border-white/50 dark:border-zinc-800/35 backdrop-blur-md text-foreground placeholder-transparent focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500/40 transition-all duration-300 shadow-inner"
      />
    </div>
  );
}

// ── FLOATING LABEL TEXTAREA COMPONENT ──
interface GlassTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
}
function GlassTextarea({ label, id, ...props }: GlassTextareaProps) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");

  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    setFocused(false);
    setValue(e.target.value);
    if (props.onBlur) props.onBlur(e);
  };

  const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    setFocused(true);
    if (props.onFocus) props.onFocus(e);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    if (props.onChange) props.onChange(e);
  };

  const isActive = focused || value.length > 0;

  return (
    <div className="relative w-full mb-4">
      <motion.label
        htmlFor={id}
        initial={{ y: 12, x: 16, scale: 1 }}
        animate={{
          y: isActive ? -10 : 12,
          x: isActive ? 12 : 16,
          scale: isActive ? 0.85 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className={`absolute left-0 top-0 pointer-events-none origin-left font-semibold z-10 px-1.5 ${
          isActive
            ? "text-pink-600 dark:text-pink-400 bg-white dark:bg-zinc-900 rounded-md"
            : "text-muted-foreground"
        }`}
      >
        {label}
      </motion.label>
      <textarea
        {...props}
        id={id}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleChange}
        className="w-full px-4 py-3 rounded-xl bg-white/30 dark:bg-zinc-900/10 border border-white/50 dark:border-zinc-800/35 backdrop-blur-md text-foreground placeholder-transparent focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500/40 transition-all duration-300 shadow-inner resize-y"
      />
    </div>
  );
}

// ── INDIVIDUAL GLASS CONTACT CARD COMPONENT ──
interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  onClickAction?: () => void;
  tooltipText?: string;
  showTooltip?: boolean;
  href?: string;
  statusBadge?: boolean;
}
function ContactCard({
  icon,
  title,
  value,
  onClickAction,
  tooltipText = "",
  showTooltip = false,
  href,
  statusBadge = false
}: ContactCardProps) {
  const [hovered, setHovered] = useState(false);

  const cardContent = (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className={`relative w-full overflow-hidden rounded-[20px] bg-white/40 dark:bg-zinc-900/15 backdrop-blur-md border border-white/40 dark:border-zinc-800/25 p-3 shadow-[0_2px_12px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_30px_rgba(236,72,153,0.05)] transition-all duration-500 cursor-pointer flex items-center gap-3 ${
        onClickAction ? "active:scale-95" : ""
      }`}
      onClick={onClickAction}
    >
      <div className="absolute inset-0 -translate-x-full hover:translate-x-full transition-transform duration-[1500ms] ease-out pointer-events-none bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
      
      {/* Icon Wrapper */}
      <div className="relative z-10 w-9.5 h-9.5 rounded-full flex items-center justify-center bg-gradient-to-tr from-pink-500/10 to-purple-500/10 border border-pink-500/15 dark:border-pink-500/10 shadow-sm shrink-0">
        {icon}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow min-w-0 relative z-10">
        <span className="text-[10px] font-bold text-muted-foreground/80 tracking-wider uppercase">
          {title}
        </span>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-sm md:text-base font-bold text-foreground truncate select-all">
            {value}
          </span>
          {statusBadge && (
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Available
            </span>
          )}
        </div>
      </div>

      {onClickAction && (
        <Copy className={`w-4 h-4 text-muted-foreground/50 transition-colors duration-300 ${hovered ? "text-pink-500" : ""}`} />
      )}
      {href && !onClickAction && (
        <ExternalLink className={`w-4 h-4 text-muted-foreground/50 transition-colors duration-300 ${hovered ? "text-pink-500" : ""}`} />
      )}
    </motion.div>
  );

  const wrappedCard = href ? (
    <a href={href} target={href.startsWith("tel:") ? undefined : "_blank"} rel="noopener noreferrer" className="block w-full">
      {cardContent}
    </a>
  ) : (
    cardContent
  );

  return showTooltip ? (
    <Tooltip text={tooltipText} visible={hovered}>
      {wrappedCard}
    </Tooltip>
  ) : (
    wrappedCard
  );
}

// ── CIRCULAR GLASS SOCIAL BUTTON COMPONENT ──
interface SocialButtonProps {
  icon: React.ReactNode;
  href?: string;
  tooltip: string;
  download?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}
function SocialButton({ icon, href, tooltip, download = false, onClick }: SocialButtonProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Magnetic>
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className="relative p-1">
        <a
          href={href || "#"}
          download={download}
          onClick={onClick}
          target={download || onClick ? undefined : "_blank"}
          rel="noopener noreferrer"
          className="relative flex items-center justify-center w-12 h-12 rounded-full bg-white/40 dark:bg-zinc-900/15 backdrop-blur-md border border-white/50 dark:border-zinc-800/30 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_20px_rgba(236,72,153,0.12)] transition-all duration-300 hover:text-pink-500 dark:hover:text-pink-400 outline-none hover:rotate-5"
        >
          {icon}
        </a>
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className="absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 text-[10px] font-bold text-pink-600 bg-white/95 dark:bg-zinc-900/95 dark:text-pink-400 rounded-md border border-pink-500/20 shadow-md whitespace-nowrap pointer-events-none"
            >
              {tooltip}
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white dark:border-t-zinc-900" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Magnetic>
  );
}

// ── FLOATING BACK TO TOP BUTTON ──
function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          whileHover={{ y: -4, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-[0_8px_30px_rgba(236,72,153,0.3)] hover:shadow-[0_12px_40px_rgba(236,72,153,0.45)] border border-pink-400/25 transition-all duration-300 flex items-center justify-center cursor-pointer group"
          aria-label="Back to Top"
        >
          <ChevronUp className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ── MAIN CONTACT SECTION COMPONENT ──
export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10% 0px" });

  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success">("idle");
  const [mounted, setMounted] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleOpenModal = () => setIsEmailModalOpen(true);
    window.addEventListener("open-email-modal", handleOpenModal);
    return () => window.removeEventListener("open-email-modal", handleOpenModal);
  }, []);

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sravyadadi@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormValues({
      ...formValues,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formStatus !== "idle") return;
    
    setFormStatus("loading");

    // Construct payload for Web3Forms
    const payload = {
      access_key: "02b753eb-e181-420d-9637-1b1bb1e8817f",
      name: formValues.name,
      email: formValues.email,
      subject: formValues.subject,
      message: formValues.message,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });
      
      const result = await response.json();
      
      if (result.success) {
        setFormStatus("success");
        setFormValues({ name: "", email: "", subject: "", message: "" });
        formRef.current?.reset();
      } else {
        console.error("Web3Forms error:", result);
        setFormStatus("idle");
        alert("Form submission failed. Please check your Web3Forms access key.");
      }
    } catch (error) {
      console.error("Submission failed:", error);
      setFormStatus("idle");
      alert("Something went wrong. Please try again later.");
    }
  };

  // Generate floating particle variables
  const particles = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => {
      const size = Math.random() * 2 + 1.5;
      const colors = ["#FBCFE8", "#F5D0FE", "#E9D5FF", "#C084FC", "#C5CAE9", "#E8EAF6"];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const startX = Math.random() * 100;
      const startY = Math.random() * 100;
      const travelX = (Math.random() - 0.5) * 35;
      const travelY = (Math.random() - 0.5) * 35;
      const duration = Math.random() * 10 + 12;
      const delay = Math.random() * -15;

      return {
        id: i,
        size,
        color,
        startX,
        startY,
        travelX,
        travelY,
        duration,
        delay
      };
    });
  }, []);

  return (
    <section id="contact" className="relative py-10 overflow-hidden" ref={sectionRef}>
      {/* ── BACKGROUND ANIMATED AURORA & BLUR ── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-background/40 backdrop-blur-[100px]" />
        
        {/* Soft Pink Aurora */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 20, 0],
            y: [0, -30, 0],
            opacity: [0.35, 0.45, 0.35]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-pink-500/10 rounded-full blur-[140px]"
        />

        {/* Soft Purple Aurora */}
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            x: [0, -40, 0],
            y: [0, 40, 0],
            opacity: [0.25, 0.35, 0.25]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[130px]"
        />

        {/* Soft Blue Aurora */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15]
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-indigo-500/5 rounded-full blur-[150px]"
        />

        {/* Grain overlay */}
        <div
          className="absolute inset-0 opacity-[0.015] dark:opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
          }}
        />

        {/* Floating Particles */}
        {mounted && particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              left: `${p.startX}%`,
              top: `${p.startY}%`,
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

      <div className="relative z-10 w-full max-w-[1500px] mx-auto px-4 md:px-8 xl:px-12">
        {/* ── SECTION HEADER ── */}
        <div className="w-full text-center mb-8 max-w-4xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/40 dark:bg-zinc-800/35 border border-white/50 dark:border-zinc-700/20 backdrop-blur-md shadow-sm mb-3 hover:scale-102 transition-transform duration-300"
          >
            <Sparkles className="w-3 h-3 text-pink-500 animate-pulse" />
            <span className="text-[9px] md:text-xs font-bold tracking-[0.2em] bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent uppercase">
              Contact
            </span>
            <Sparkles className="w-3 h-3 text-pink-500 animate-pulse" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05, type: "spring", stiffness: 90 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-3 leading-tight font-sans tracking-tight"
          >
            Let's Build Something{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 bg-clip-text text-transparent inline-block font-sans font-black">
              Amazing Together
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, type: "spring", stiffness: 90 }}
            className="text-muted-foreground text-sm md:text-base max-w-[750px] leading-relaxed line-clamp-2"
          >
            I'm always excited to collaborate on innovative products, AI-powered applications and scalable web solutions. Whether it's a full-time opportunity, freelance project or exciting startup idea, I'd love to hear from you.
          </motion.p>
        </div>

        {/* ── MAIN LAYOUT (TWO COLUMNS) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
          
          {/* LEFT SIDE - CONTACT INFORMATION */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="lg:col-span-5 flex flex-col justify-center h-full"
          >
            <h3 className="text-xl md:text-2xl font-black text-foreground mb-2 font-sans tracking-tight">
              Get In Touch
            </h3>
            <p className="text-muted-foreground text-xs md:text-sm mb-6 leading-relaxed">
              Feel free to reach out through any of the channels below. I'm always open to discussing new opportunities and collaborations.
            </p>

            {/* 5 Premium Glass Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <ContactCard
                icon={<Mail className="w-4.5 h-4.5 text-pink-500" />}
                title="Email"
                value="sravyadhadi@gmail.com"
                onClickAction={() => setIsEmailModalOpen(true)}
                tooltipText="Click to Connect"
                showTooltip={true}
              />
              <ContactCard
                icon={<Phone className="w-4.5 h-4.5 text-pink-500" />}
                title="Phone"
                value="+91 7993275943"
                href="tel:+917993275943"
                tooltipText="Click to Call"
                showTooltip={true}
              />
              <ContactCard
                icon={<MapPin className="w-4.5 h-4.5 text-pink-500" />}
                title="Location"
                value="Hyderabad, India"
              />
              <ContactCard
                icon={<Clock className="w-4.5 h-4.5 text-pink-500" />}
                title="Response Time"
                value="Within 24 Hours"
              />
              <div className="sm:col-span-2">
                <ContactCard
                  icon={<Briefcase className="w-4.5 h-4.5 text-pink-500" />}
                  title="Availability"
                  value="Open to Opportunities"
                  statusBadge={true}
                />
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex items-center gap-2 mt-5">
              <SocialButton
                icon={<Github className="w-4.5 h-4.5" />}
                href="https://github.com/srav-742"
                tooltip="GitHub"
              />
              <SocialButton
                icon={<Linkedin className="w-4.5 h-4.5" />}
                href="https://www.linkedin.com/in/sravya-dadi-142491375"
                tooltip="LinkedIn"
              />
              <SocialButton
                icon={<Mail className="w-4.5 h-4.5" />}
                onClick={() => setIsEmailModalOpen(true)}
                tooltip="Email Me"
              />
              <SocialButton
                icon={<Download className="w-4.5 h-4.5" />}
                href="/Sravya_Dadi_Resume%20(1).docx"
                tooltip="Download Resume"
                download={true}
              />
            </div>
          </motion.div>

          {/* SPACING COLUMN (Desktop: 10% spacing) */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* RIGHT SIDE - PREMIUM CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="lg:col-span-6"
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="relative overflow-hidden rounded-3xl bg-white/40 dark:bg-zinc-900/10 backdrop-blur-md border border-white/50 dark:border-zinc-800/35 p-6 md:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.03)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.15)] flex flex-col"
            >
              {/* Animated Inner Shine */}
              <div className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-tr from-pink-500/[0.02] to-purple-500/[0.02]" />

              <h3 className="text-lg md:text-xl font-bold text-foreground mb-4 tracking-tight relative z-10">
                Send a Message
              </h3>

              <div className="relative z-10 flex flex-col">
                <GlassInput
                  label="Name"
                  id="name"
                  type="text"
                  required
                  value={formValues.name}
                  onChange={handleInputChange}
                />
                <GlassInput
                  label="Email"
                  id="email"
                  type="email"
                  required
                  value={formValues.email}
                  onChange={handleInputChange}
                />
                <GlassInput
                  label="Subject"
                  id="subject"
                  type="text"
                  required
                  value={formValues.subject}
                  onChange={handleInputChange}
                />
                <GlassTextarea
                  label="Message"
                  id="message"
                  required
                  rows={4}
                  style={{ minHeight: "120px" }}
                  value={formValues.message}
                  onChange={handleInputChange}
                />

                <div className="relative mt-2">
                  <AnimatePresence mode="wait">
                    {formStatus === "success" ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex flex-col items-center justify-center p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 rounded-2xl gap-2 text-center"
                      >
                        <CheckCircle className="w-8 h-8 text-emerald-500 animate-bounce" />
                        <span className="font-bold text-sm">Thank you! Your message has been sent successfully.</span>
                        <motion.button
                          type="button"
                          onClick={() => setFormStatus("idle")}
                          className="mt-1 px-3 py-1 text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 rounded-lg transition-colors cursor-pointer"
                        >
                          Send another
                        </motion.button>
                      </motion.div>
                    ) : (
                      <motion.button
                        type="submit"
                        disabled={formStatus === "loading"}
                        whileHover={{ scale: 1.01, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full py-4 px-6 rounded-xl font-bold text-white flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_20px_rgba(236,72,153,0.2)] dark:shadow-[0_8px_20px_rgba(236,72,153,0.1)] transition-all duration-300 ${
                          formStatus === "loading"
                            ? "bg-zinc-400 dark:bg-zinc-700 cursor-not-allowed shadow-none"
                            : "bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-[0_12px_30px_rgba(236,72,153,0.35)]"
                        }`}
                      >
                        {formStatus === "loading" ? (
                          <>
                            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </>
                        )}
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </form>
          </motion.div>
        </div>

        {/* ── BOTTOM CTA BANNER ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
          whileHover={{ y: -4 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-white/50 to-white/30 dark:from-zinc-900/20 dark:to-zinc-900/10 backdrop-blur-md border border-white/50 dark:border-zinc-800/35 px-6 py-8 md:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.02)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.12)] text-center max-w-5xl mx-auto mb-10 transition-shadow duration-500 hover:shadow-[0_12px_40px_rgba(236,72,153,0.08)]"
        >
          <div className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-tr from-pink-500/[0.01] to-purple-500/[0.01]" />
          
          <h3 className="text-xl md:text-2xl lg:text-3xl font-black text-foreground mb-3 font-sans tracking-tight relative z-10">
            Let's Create Something Meaningful.
          </h3>
          <p className="text-muted-foreground text-xs md:text-sm max-w-3xl mx-auto mb-6 leading-relaxed relative z-10">
            Whether you're looking for a Full Stack Developer, AI Engineer, or someone passionate about building impactful products, I'm always ready for the next challenge.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 relative z-10">
            <motion.a
              href="/Sravya_Dadi_Resume%20(1).docx"
              download
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(236,72,153,0.2)] hover:shadow-[0_12px_28px_rgba(236,72,153,0.35)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/sravya-dadi-142491375"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-6 py-3 bg-white/40 dark:bg-zinc-800/40 hover:bg-white/60 dark:hover:bg-zinc-800/60 text-foreground font-bold rounded-xl border border-white/50 dark:border-zinc-700/30 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <Linkedin className="w-4 h-4" />
              <span>View LinkedIn</span>
            </motion.a>
          </div>
        </motion.div>

        {/* ── FOOTER TRANSITION DIVIDER ── */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent my-10 opacity-75" />

        {/* ── MINIMAL PREMIUM FOOTER ── */}
        <footer className="w-full text-center pb-4 flex flex-col items-center gap-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-5xl gap-4 text-xs md:text-sm text-muted-foreground/80 font-medium">
            <div>
              Designed & Developed by{" "}
              <span className="font-bold text-foreground hover:text-pink-500 transition-colors duration-300">
                Sravya Dadi
              </span>
            </div>
            <div className="font-bold text-foreground/90">
              © {new Date().getFullYear()} All Rights Reserved
            </div>
            <div className="flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-wider bg-white/40 dark:bg-zinc-800/35 border border-white/50 dark:border-zinc-700/10 px-2.5 py-1.5 rounded-full backdrop-blur-md">
              React • Next.js • Tailwind CSS • Framer Motion
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Back to Top Button */}
      <BackToTopButton />

      {/* ── EMAIL DETAILED POPUP MODAL ── */}
      <AnimatePresence>
        {isEmailModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEmailModalOpen(false)}
              className="absolute inset-0 bg-black/30 dark:bg-black/60 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-md overflow-hidden rounded-[28px] bg-white/80 dark:bg-zinc-900/90 backdrop-blur-xl border border-white/60 dark:border-zinc-800/40 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-10 flex flex-col text-center"
            >
              {/* Top colored highlight */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500" />
              
              <div className="w-12 h-12 rounded-full bg-pink-500/10 flex items-center justify-center mx-auto mb-4 border border-pink-500/20 text-pink-500 shadow-inner">
                <Mail className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-black text-zinc-900 dark:text-white tracking-tight">
                Connect via Email
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1 mb-6">
                You can copy the address below or launch your mail client.
              </p>

              {/* Email Address Container */}
              <div className="relative flex items-center justify-between w-full px-4 py-3 rounded-2xl bg-white/40 dark:bg-zinc-800/20 border border-white/50 dark:border-zinc-800/30 backdrop-blur-md shadow-inner mb-6 group">
                <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200 select-all font-mono">
                  sravyadhadi@gmail.com
                </span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText("sravyadhadi@gmail.com");
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="p-2 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 text-pink-600 dark:text-pink-400 border border-pink-500/20 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer font-bold text-xs gap-1.5"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <a
                  href="mailto:sravyadhadi@gmail.com"
                  className="w-full py-3.5 px-6 rounded-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-[0_4px_15px_rgba(236,72,153,0.2)] hover:shadow-[0_6px_20px_rgba(236,72,153,0.3)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Open Mail Client</span>
                </a>
                <button
                  onClick={() => setIsEmailModalOpen(false)}
                  className="w-full py-3 px-6 rounded-2xl font-bold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-300 cursor-pointer text-sm"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
