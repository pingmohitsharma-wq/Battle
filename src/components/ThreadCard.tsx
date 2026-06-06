"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Thread } from "@/lib/types";
import { getLeaderboardVisibleAt, isLeaderboardVisible } from "@/lib/types";
import { ThreadIcon, ArrowUpRight } from "./icons";

export function ThreadCard({ thread, delay = 0 }: { thread: Thread; delay?: number }) {
  const visible = isLeaderboardVisible(thread);
  const revealAt = getLeaderboardVisibleAt(thread);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 350, damping: 28, delay }}
      whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(124, 58, 237, 0.12)" }}
    >
      <Link
        href={`/thread/${thread.id}`}
        className="group block rounded-[28px] border border-white/5 bg-[#1e1b2e] p-6 transition-colors hover:border-[#7c3aed]/30"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#7c3aed]/20 text-[#a78bfa]">
            <ThreadIcon size={20} />
          </div>
          <motion.span
            className="text-[#a78bfa] opacity-0 transition group-hover:opacity-100"
            whileHover={{ x: 2, y: -2 }}
          >
            <ArrowUpRight />
          </motion.span>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-[#f4f2ff]">{thread.title}</h3>
        {thread.description && (
          <p className="mt-1 line-clamp-2 text-sm text-white/50">{thread.description}</p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-[#7c3aed]/15 px-3 py-1 text-xs font-medium text-[#a78bfa]">
            {thread.reveal_mode === "immediate"
              ? "Live rankings"
              : `${thread.reveal_mode} reveal`}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              visible
                ? "bg-emerald-500/15 text-emerald-400"
                : "bg-white/5 text-white/50"
            }`}
          >
            {visible ? "Leaderboard open" : `Opens ${revealAt.toLocaleTimeString()}`}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
