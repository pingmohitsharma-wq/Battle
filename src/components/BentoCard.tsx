"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type BentoCardProps = {
  children: ReactNode;
  className?: string;
  variant?: "purple" | "light" | "dark" | "gradient";
  delay?: number;
  span?: string;
  onClick?: () => void;
};

const variants = {
  purple: "bg-[#7c3aed] text-white shadow-lg shadow-purple-900/30",
  light: "bg-[#f3f0ff] text-[#1e1b2e]",
  dark: "bg-[#1e1b2e] text-[#f4f2ff] border border-white/5",
  gradient: "bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] text-white shadow-lg shadow-purple-900/40",
};

export function BentoCard({
  children,
  className = "",
  variant = "dark",
  delay = 0,
  span = "col-span-12",
  onClick,
}: BentoCardProps) {
  const Tag = onClick ? motion.button : motion.div;

  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(124, 58, 237, 0.15)" }}
      whileTap={onClick ? { scale: 0.98 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 24, delay }}
      className={`${span} overflow-hidden rounded-[28px] p-5 text-left transition-shadow ${variants[variant]} ${className}`}
    >
      {children}
    </Tag>
  );
}

export const staggerContainer = {
  animate: { transition: { staggerChildren: 0.08 } },
};
