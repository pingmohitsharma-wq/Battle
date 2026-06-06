"use client";

import { motion } from "framer-motion";

type IconProps = { className?: string; size?: number };

export function LogoMark({ className = "", size = 32 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
      <rect width="32" height="32" rx="10" fill="currentColor" />
      <path
        d="M16 7L19 14H25L20 18.5L22 26L16 21.5L10 26L12 18.5L7 14H13L16 7Z"
        fill="#12101f"
      />
    </svg>
  );
}

export function BoltIcon({ className = "", size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
      <path
        d="M11 2L4 11H10L9 18L16 9H10L11 2Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThreadIcon({ className = "", size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
      <rect x="3" y="4" width="14" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 8H13M7 11H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IdeaIcon({ className = "", size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
      <path
        d="M10 3C7.2 3 5 5.2 5 8c0 2 1 3.7 2.5 4.7V14h5v-1.3C14 11.7 15 10 15 8c0-2.8-2.2-5-5-5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 16h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function TrophyIcon({ className = "", size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
      <path
        d="M6 3h8v3c0 2.2-1.8 4-4 4s-4-1.8-4-4V3Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M6 5H4a1 1 0 001 1v1c0 1.7 1.3 3 3 3M14 5h2a1 1 0 00-1-1v1c0 1.7-1.3 3-3 3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 14h4v2H8v-2Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ArrowUpRight({ className = "", size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M4 12L12 4M12 4H6M12 4v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ShareIcon({ className = "", size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className}>
      <circle cx="14" cy="4" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="4" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="14" cy="14" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.3 7.8l5.4-3.1M6.3 10.2l5.4 3.1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function SparkIcon({ className = "", size = 48 }: IconProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      animate={{ rotate: [0, 8, -8, 0] }}
      transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
    >
      <path
        d="M24 4L27 18H42L30 27L34 42L24 33L14 42L18 27L6 18H21L24 4Z"
        fill="url(#sparkGrad)"
      />
      <defs>
        <linearGradient id="sparkGrad" x1="6" y1="4" x2="42" y2="42">
          <stop stopColor="#a78bfa" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

export function WaveChart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 80" className={`w-full ${className}`} preserveAspectRatio="none">
      <motion.path
        d="M0 60 Q35 20 70 45 T140 35 T210 50 T280 25 V80 H0Z"
        fill="rgba(124,58,237,0.35)"
        animate={{ d: ["M0 60 Q35 20 70 45 T140 35 T210 50 T280 25 V80 H0Z", "M0 55 Q35 30 70 40 T140 45 T210 35 T280 30 V80 H0Z", "M0 60 Q35 20 70 45 T140 35 T210 50 T280 25 V80 H0Z"] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      />
      <motion.path
        d="M0 65 Q40 40 80 55 T160 48 T240 58 T280 40 V80 H0Z"
        fill="rgba(167,139,250,0.25)"
        animate={{ d: ["M0 65 Q40 40 80 55 T160 48 T240 58 T280 40 V80 H0Z", "M0 60 Q40 50 80 48 T160 55 T240 45 T280 48 V80 H0Z", "M0 65 Q40 40 80 55 T160 48 T240 58 T280 40 V80 H0Z"] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
    </svg>
  );
}

export function DonutChart({ percent = 72, className = "" }: { percent?: number; className?: string }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;

  return (
    <svg width="72" height="72" viewBox="0 0 72 72" className={className}>
      <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(124,58,237,0.2)" strokeWidth="8" />
      <motion.circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke="#7c3aed"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        transform="rotate(-90 36 36)"
      />
      <text x="36" y="40" textAnchor="middle" fill="#7c3aed" fontSize="14" fontWeight="700">
        {percent}%
      </text>
    </svg>
  );
}

export function AvatarStack({ count = 4 }: { count?: number }) {
  const colors = ["#7c3aed", "#a78bfa", "#6d28d9", "#c4b5fd", "#8b5cf6"];
  return (
    <div className="flex -space-x-2">
      {Array.from({ length: Math.min(count, 5) }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.06 }}
          className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#12101f] text-xs font-bold text-white"
          style={{ backgroundColor: colors[i % colors.length] }}
        >
          {String.fromCharCode(65 + i)}
        </motion.div>
      ))}
    </div>
  );
}
