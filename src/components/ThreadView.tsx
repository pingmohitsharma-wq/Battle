"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShareLink, CountdownTimer } from "./ShareLink";
import { PostIdeaForm, IdeaFeed, LeaderboardPanel } from "./IdeaFeed";
import { BentoCard } from "./BentoCard";
import { AnimatedNumber } from "./AnimatedNumber";
import { ThreadIcon, IdeaIcon, BoltIcon, ArrowUpRight } from "./icons";
import type { Idea, Thread } from "@/lib/types";
import { getLeaderboardVisibleAt, isLeaderboardVisible } from "@/lib/types";

type ThreadViewProps = {
  thread: Thread;
  ideas: Idea[];
  isLoggedIn: boolean;
  shareUrl: string;
};

export function ThreadView({ thread, ideas, isLoggedIn, shareUrl }: ThreadViewProps) {
  const [leaderboardVisible, setLeaderboardVisible] = useState(() =>
    isLeaderboardVisible(thread),
  );
  const revealAt = getLeaderboardVisibleAt(thread);
  const router = useRouter();

  const totalWatts = ideas.reduce((sum, i) => sum + i.upvote_count, 0);

  useEffect(() => {
    if (leaderboardVisible) return;
    const ms = revealAt.getTime() - Date.now();
    if (ms <= 0) {
      setLeaderboardVisible(true);
      return;
    }
    const id = setTimeout(() => {
      setLeaderboardVisible(true);
      router.refresh();
    }, ms);
    return () => clearTimeout(id);
  }, [leaderboardVisible, revealAt, router]);

  return (
    <div className="bento-grid">
      {/* Thread header */}
      <BentoCard variant="light" span="md:col-span-8" delay={0}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#7c3aed]">
              <ThreadIcon size={18} />
              <span className="text-xs font-semibold uppercase tracking-widest">Brainstorm room</span>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-[#1e1b2e] md:text-3xl">{thread.title}</h1>
            {thread.description && (
              <p className="mt-2 text-[#5b21b6]/70">{thread.description}</p>
            )}
          </div>
          <ShareLink url={shareUrl} />
        </div>
      </BentoCard>

      {/* Stats mini cards */}
      <BentoCard variant="purple" span="md:col-span-2" delay={0.05}>
        <IdeaIcon className="text-white/70" size={18} />
        <p className="mt-2 text-3xl font-bold">
          <AnimatedNumber value={ideas.length} />
        </p>
        <p className="text-xs text-white/60">Ideas</p>
      </BentoCard>

      <BentoCard variant="dark" span="md:col-span-2" delay={0.1}>
        <BoltIcon className="text-[#a78bfa]" size={18} />
        <p className="mt-2 text-3xl font-bold text-[#a78bfa]">
          <AnimatedNumber value={totalWatts} />
        </p>
        <p className="text-xs text-white/40">Watts</p>
      </BentoCard>

      {/* Countdown */}
      {!leaderboardVisible && thread.reveal_mode !== "immediate" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="col-span-12"
        >
          <CountdownTimer targetDate={revealAt} />
        </motion.div>
      )}

      {/* Leaderboard */}
      {leaderboardVisible && (
        <div className="col-span-12">
          <LeaderboardPanel ideas={ideas} visible={leaderboardVisible} />
        </div>
      )}

      {/* Post form */}
      <div className="col-span-12">
        {isLoggedIn ? (
          <PostIdeaForm threadId={thread.id} />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[28px] border border-[#7c3aed]/20 bg-[#7c3aed]/10 px-6 py-5 text-center"
          >
            <p className="text-[#c4b5fd]">
              <Link href="/login" className="inline-flex items-center gap-1 font-semibold text-white hover:underline">
                Sign in <ArrowUpRight className="text-white" size={14} />
              </Link>{" "}
              to post ideas and cast your watts.
            </p>
          </motion.div>
        )}
      </div>

      {/* Ideas feed */}
      <div className="col-span-12 space-y-4">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm font-semibold uppercase tracking-widest text-white/40"
        >
          {leaderboardVisible ? "All ideas — ranked by watts" : "Live idea feed"}
        </motion.h2>
        <IdeaFeed ideas={ideas} leaderboardVisible={leaderboardVisible} canVote={isLoggedIn} />
      </div>
    </div>
  );
}
