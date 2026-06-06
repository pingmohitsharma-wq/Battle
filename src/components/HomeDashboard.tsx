"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BentoCard } from "./BentoCard";
import { AnimatedNumber } from "./AnimatedNumber";
import { CreateThreadForm } from "./AuthForm";
import { ThreadCard } from "./ThreadCard";
import {
  LogoMark,
  SparkIcon,
  ThreadIcon,
  IdeaIcon,
  BoltIcon,
  ArrowUpRight,
  WaveChart,
  DonutChart,
  AvatarStack,
} from "./icons";
import type { Thread } from "@/lib/types";
import type { DashboardStats } from "@/lib/queries";

type HomeDashboardProps = {
  threads: Thread[];
  stats: DashboardStats;
  userEmail?: string | null;
  isLoggedIn: boolean;
};

export function HomeDashboard({ threads, stats, userEmail, isLoggedIn }: HomeDashboardProps) {
  const engagement =
    stats.ideaCount > 0
      ? Math.min(99, Math.round((stats.upvoteCount / stats.ideaCount) * 100))
      : 0;

  return (
    <div className="bento-grid">
      {/* Logo */}
      <BentoCard variant="purple" span="md:col-span-2" delay={0} className="flex aspect-square items-center justify-center md:aspect-auto md:min-h-[120px]">
        <motion.div whileHover={{ rotate: 12, scale: 1.08 }} transition={{ type: "spring", stiffness: 400 }}>
          <LogoMark size={48} className="text-white" />
        </motion.div>
      </BentoCard>

      {/* Hero CTA */}
      <BentoCard variant="light" span="md:col-span-5" delay={0.05} className="flex min-h-[160px] flex-col justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7c3aed]">Brainstorm smarter</p>
          <h1 className="mt-2 text-2xl font-bold leading-tight md:text-3xl">
            Where ideas earn their watts
          </h1>
          <p className="mt-2 text-sm text-[#5b21b6]/70">
            Launch a thread, share the link, collect sparks — then reveal the leaderboard.
          </p>
        </div>
        <motion.div className="mt-4 flex justify-end" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <SparkIcon size={40} />
        </motion.div>
      </BentoCard>

      {/* Welcome / sign in */}
      <BentoCard variant="gradient" span="md:col-span-5" delay={0.1} className="relative min-h-[160px] overflow-visible">
        <div className="relative z-10">
          {isLoggedIn ? (
            <>
              <p className="text-sm text-white/70">Welcome back</p>
              <p className="mt-1 truncate text-lg font-semibold">{userEmail}</p>
              <p className="mt-3 text-sm text-white/80">
                Ready to spark the next winning idea?
              </p>
            </>
          ) : (
            <>
              <p className="text-sm text-white/70">Join the brainstorm</p>
              <p className="mt-2 text-lg font-semibold">Sign in to post & upvote</p>
              <Link href="/login">
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-sm"
                >
                  Get started <ArrowUpRight />
                </motion.span>
              </Link>
            </>
          )}
        </div>
        <motion.div
          className="absolute -right-2 -top-2 h-20 w-20 rounded-full bg-white/10 blur-xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ repeat: Infinity, duration: 4 }}
        />
      </BentoCard>

      {/* Metric: Threads */}
      <BentoCard variant="light" span="md:col-span-3" delay={0.15}>
        <div className="flex items-start justify-between">
          <ThreadIcon className="text-[#7c3aed]" size={22} />
          <motion.span
            className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-600"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
          >
            +{stats.liveThreads} live
          </motion.span>
        </div>
        <p className="mt-4 text-4xl font-bold text-[#1e1b2e]">
          <AnimatedNumber value={stats.threadCount} />
        </p>
        <p className="mt-1 text-sm text-[#5b21b6]/60">Active threads</p>
      </BentoCard>

      {/* Metric: Ideas */}
      <BentoCard variant="purple" span="md:col-span-3" delay={0.2}>
        <IdeaIcon className="text-white/80" size={22} />
        <p className="mt-4 text-4xl font-bold">
          <AnimatedNumber value={stats.ideaCount} />
        </p>
        <p className="mt-1 text-sm text-white/70">Ideas submitted</p>
      </BentoCard>

      {/* Contributors */}
      <BentoCard variant="dark" span="md:col-span-3" delay={0.25}>
        <div className="flex items-center justify-between">
          <p className="text-3xl font-bold text-[#a78bfa]">
            {stats.upvoteCount > 0 ? "4.9" : "—"}
          </p>
          <motion.div whileHover={{ x: 2, y: -2 }}>
            <ArrowUpRight className="text-[#a78bfa]" />
          </motion.div>
        </div>
        <p className="mt-1 text-xs text-white/50">Community energy</p>
        <div className="mt-4">
          <AvatarStack count={Math.min(5, Math.max(1, stats.threadCount))} />
        </div>
      </BentoCard>

      {/* Wave chart */}
      <BentoCard variant="dark" span="md:col-span-4" delay={0.3} className="flex flex-col justify-end pb-0">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/40">Upvote momentum</p>
        <WaveChart className="opacity-90" />
      </BentoCard>

      {/* Create thread */}
      <BentoCard variant="light" span="md:col-span-4" delay={0.35} className="md:row-span-2">
        {isLoggedIn ? (
          <CreateThreadForm />
        ) : (
          <div className="flex h-full flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7c3aed]">Start here</p>
              <h2 className="mt-2 text-xl font-bold">Launch your first thread</h2>
              <p className="mt-2 text-sm text-[#5b21b6]/60">
                Create a brainstorm room, invite your team, and let the best ideas rise.
              </p>
            </div>
            <Link href="/login" className="mt-6 block">
              <motion.span
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#7c3aed] py-3 font-semibold text-white"
              >
                Sign in to create <ArrowUpRight className="text-white" />
              </motion.span>
            </Link>
          </div>
        )}
      </BentoCard>

      {/* Upvotes + donut */}
      <BentoCard variant="purple" span="md:col-span-4" delay={0.4}>
        <div className="flex items-center justify-between">
          <div>
            <BoltIcon className="text-white/80" size={22} />
            <p className="mt-3 text-4xl font-bold">
              <AnimatedNumber value={stats.upvoteCount} />
            </p>
            <p className="mt-1 text-sm text-white/70">Total watts cast</p>
          </div>
          <DonutChart percent={engagement || 0} />
        </div>
      </BentoCard>

      {/* Thread list header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
        className="col-span-12 mt-2 flex items-center justify-between"
      >
        <h2 className="text-sm font-semibold uppercase tracking-widest text-white/40">
          Open brainstorms
        </h2>
        <span className="text-xs text-white/30">{threads.length} threads</span>
      </motion.div>

      {/* Threads */}
      {threads.length === 0 ? (
        <BentoCard variant="dark" span="col-span-12" delay={0.5} className="py-16 text-center">
          <SparkIcon size={36} className="mx-auto opacity-60" />
          <p className="mt-4 text-white/50">No threads yet — be the first to ignite one.</p>
        </BentoCard>
      ) : (
        threads.map((thread, i) => (
          <div key={thread.id} className="col-span-12 md:col-span-6">
            <ThreadCard thread={thread} delay={0.5 + i * 0.05} />
          </div>
        ))
      )}
    </div>
  );
}
