"use client";

import React, { useMemo, useEffect, useState } from "react";
import { motion } from "framer-motion";

const TECH_STACK = [
  { label: "React", color: "#61DAFB", icon: "⚛" },
  { label: "Next.js", color: "#888888", icon: "▲" },
  { label: "Node.js", color: "#68A063", icon: "⬡" },
  { label: "Python", color: "#FFD43B", icon: "🐍" },
  { label: "TypeScript", color: "#3178C6", icon: "TS" },
  { label: "AWS", color: "#FF9900", icon: "☁" },
];

export default function FloatingTechBadges() {
  const badges = useMemo(() => {
    const count = TECH_STACK.length;
    return TECH_STACK.map((tech, i) => {
      const angleOffset = (i / count) * 360;
      // Single orbit tier — all badges on the same ring
      const tier = 0;
      const orbitDuration = 50;
      // Floating breathe
      const floatDuration = 3.5 + (i % 4) * 0.8;
      const floatDelay = -(i / count) * floatDuration;

      // Orbit just outside the girl image — close but not touching
      const radiusX = 240;
      const radiusY = 240;

      return {
        ...tech,
        angleOffset,
        tier,
        orbitDuration,
        floatDuration,
        floatDelay,
        radiusX,
        radiusY,
        id: i,
      };
    });
  }, []);

  return (
    <div
      className="absolute inset-0 pointer-events-none z-20"
      style={{
        /* Badges must stay visible — no overflow clipping here.
           The parent container handles clipping at the section level. */
      }}
    >
      {badges.map((badge, idx) => (
        <OrbitingBadge key={badge.id} badge={badge} index={idx} total={TECH_STACK.length} />
      ))}
    </div>
  );
}

interface BadgeData {
  label: string;
  color: string;
  icon: string;
  angleOffset: number;
  tier: number;
  orbitDuration: number;
  floatDuration: number;
  floatDelay: number;
  radiusX: number;
  radiusY: number;
  id: number;
}

function OrbitingBadge({ badge, index, total }: { badge: BadgeData; index: number; total: number }) {
  return (
    /*
     * Outer wrapper: centers badge in the container and applies the orbit rotation.
     * Uses CSS `rotate()` keyframe animation.
     * animationDelay offsets each badge to its starting angle position.
     */
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.3 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.8,
        delay: 0.5 + index * 0.1,
        ease: "easeOut",
      }}
    >
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          animation: `techOrbit ${badge.orbitDuration}s linear infinite`,
          animationDelay: `${-(badge.angleOffset / 360) * badge.orbitDuration}s`,
        }}
      >
        {/*
         * Arm: pushes the badge out from center by radius.
         * Uses fixed pixel values to guarantee orbit stays within bounds.
         */}
        <div
          className="absolute"
          style={{
            transform: `translateX(${badge.radiusX}px)`,
          }}
        >
          {/*
           * Counter-rotate so the badge text stays upright while orbiting.
           */}
          <div
            style={{
              animation: `techOrbitReverse ${badge.orbitDuration}s linear infinite`,
              animationDelay: `${-(badge.angleOffset / 360) * badge.orbitDuration}s`,
            }}
          >
            {/* Gentle float / breathe animation via Framer Motion */}
            <motion.div
              animate={{
                y: [-3, 3, -3],
                scale: [1, 1.04, 1],
                opacity: [0.75, 1, 0.75],
              }}
              transition={{
                duration: badge.floatDuration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: badge.floatDelay,
              }}
            >
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full whitespace-nowrap select-none"
                style={{
                  background: "rgba(255, 255, 255, 0.2)",
                  backdropFilter: "blur(14px) saturate(1.8)",
                  WebkitBackdropFilter: "blur(14px) saturate(1.8)",
                  border: "1px solid rgba(255, 255, 255, 0.35)",
                  boxShadow: [
                    "0 4px 24px -2px rgba(0, 0, 0, 0.07)",
                    "0 1px 3px rgba(0, 0, 0, 0.04)",
                    "inset 0 1px 0 rgba(255, 255, 255, 0.5)",
                    `0 0 16px ${badge.color}20`,
                  ].join(", "),
                }}
              >
                <span
                  className="font-bold leading-none"
                  style={{
                    color: badge.color,
                    textShadow: `0 0 10px ${badge.color}40`,
                    fontSize: "12px",
                  }}
                >
                  {badge.icon}
                </span>
                <span
                  className="font-semibold leading-none"
                  style={{
                    color: "rgba(55, 55, 75, 0.9)",
                    fontSize: "11px",
                    letterSpacing: "0.05em",
                  }}
                >
                  {badge.label}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
