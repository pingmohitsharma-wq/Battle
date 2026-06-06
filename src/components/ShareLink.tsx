"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShareIcon } from "./icons";

export function ShareLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <motion.button
      onClick={copy}
      whileHover={{ scale: 1.03, boxShadow: "0 8px 24px rgba(124,58,237,0.25)" }}
      whileTap={{ scale: 0.97 }}
      className="flex items-center gap-2 rounded-full bg-[#7c3aed] px-5 py-2.5 text-sm font-medium text-white"
    >
      <ShareIcon className="text-white" />
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
          >
            Link copied!
          </motion.span>
        ) : (
          <motion.span key="copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            Share thread
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export function CountdownTimer({ targetDate }: { targetDate: Date }) {
  const [remaining, setRemaining] = useState(() => targetDate.getTime() - Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(targetDate.getTime() - Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  if (remaining <= 0) return null;

  const mins = Math.floor(remaining / 60000);
  const secs = Math.floor((remaining % 60000) / 1000);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1, boxShadow: ["0 0 0px rgba(124,58,237,0)", "0 0 24px rgba(124,58,237,0.2)", "0 0 0px rgba(124,58,237,0)"] }}
      transition={{ repeat: Infinity, duration: 2.5 }}
      className="rounded-[28px] border border-[#7c3aed]/30 bg-[#7c3aed]/10 px-6 py-4 text-center"
    >
      <p className="text-sm text-[#a78bfa]">Leaderboard unlocks in</p>
      <motion.p
        key={`${mins}-${secs}`}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        className="mt-1 font-mono text-3xl font-bold text-[#f4f2ff]"
      >
        {mins}:{secs.toString().padStart(2, "0")}
      </motion.p>
    </motion.div>
  );
}
