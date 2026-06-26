"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const LeetcodeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M16.102 17.93l-2.697-2.607c-.466-.467-1.225-.467-1.696 0l-2.243 2.243c-.466.467-.466 1.213 0 1.695l2.708 2.72c1.782 1.783 4.675 1.783 6.468 0l7.293-7.293c.467-.467.467-1.214 0-1.696l-2.243-2.242c-.467-.467-1.226-.467-1.696 0l-6.494 6.48zm-1.89-6.89c-.466-.467-1.225-.467-1.696 0L2.302 21.26a1.2 1.2 0 0 0 0 1.696l2.243 2.243c.466.467 1.225.467 1.696 0l10.222-10.222a1.2 1.2 0 0 0 0-1.696l-2.243-2.243zM13.43 1.34c-1.783-1.782-4.676-1.782-6.456 0L.468 7.846c-.467.467-.467 1.214 0 1.696l2.243 2.242c.466.467 1.225.467 1.696 0l6.493-6.48 2.698 2.607c.466.467 1.225.467 1.696 0l2.243-2.243c.467-.467.467-1.214 0-1.696L13.43 1.34z" />
  </svg>
);

const GmailIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L12 9.573l8.073-6.08c1.618-1.214 3.927-.059 3.927 1.964z" />
  </svg>
);

const socialLinks = [
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/srav-742" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://www.linkedin.com/in/sravya-dadi-142491375" },
  { icon: LeetcodeIcon, label: "LeetCode", href: "https://leetcode.com" },
  { icon: GmailIcon, label: "Gmail", href: "#" },
];

export default function SocialSidebar() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
      className="hidden lg:flex fixed left-4 bottom-4 z-50"
    >
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.5rem",
          padding: "1.5rem 1rem",
          borderRadius: "9999px",
          position: "relative",
          cursor: "pointer",
          transition: "all 0.45s cubic-bezier(0.4, 0, 0.2, 1)",
          background: isHovered
            ? "linear-gradient(180deg, rgba(192, 132, 252, 0.55) 0%, rgba(147, 51, 234, 0.45) 100%)"
            : "rgba(255, 255, 255, 0.6)",
          backdropFilter: "blur(16px)",
          border: isHovered
            ? "1.5px solid rgba(168, 85, 247, 0.6)"
            : "1.5px solid rgba(0, 0, 0, 0.08)",
          boxShadow: isHovered
            ? "0 0 25px 6px rgba(147, 51, 234, 0.45), 0 0 55px 12px rgba(147, 51, 234, 0.25), 0 0 90px 25px rgba(168, 85, 247, 0.12), inset 0 0 20px rgba(216, 180, 254, 0.2)"
            : "0 2px 12px rgba(0, 0, 0, 0.06), 0 1px 4px rgba(0, 0, 0, 0.04)",
        }}
      >
        {socialLinks.map((item) => (
          <motion.a
            key={item.label}
            href={item.href}
            onClick={(e) => {
              if (item.label === "Gmail") {
                e.preventDefault();
                window.dispatchEvent(new CustomEvent("open-email-modal"));
              }
            }}
            target={item.label === "Gmail" ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="relative group flex items-center justify-center"
            whileHover={{ scale: 1.25 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            style={{
              color: isHovered ? "#ffffff" : "#52525b",
              transition: "color 0.4s ease",
            }}
          >
            <item.icon
              style={{
                filter: isHovered
                  ? "drop-shadow(0 0 8px rgba(255, 255, 255, 0.5))"
                  : "none",
                transition: "filter 0.4s ease",
              }}
            />

            {/* Tooltip */}
            <span
              className="absolute left-full ml-4 px-3 py-1.5 text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap"
              style={{
                background: "rgba(30, 27, 75, 0.92)",
                color: "#e9d5ff",
                backdropFilter: "blur(10px)",
                transition: "opacity 0.3s ease",
                boxShadow: "0 4px 15px rgba(0, 0, 0, 0.25)",
              }}
            >
              {item.label}
            </span>
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}

