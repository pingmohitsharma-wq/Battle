"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { UpvoteButton } from "./UpvoteButton";
import { TrophyIcon, IdeaIcon, BoltIcon } from "./icons";
import type { Idea } from "@/lib/types";

type IdeaCardProps = {
  idea: Idea;
  rank?: number;
  showRank?: boolean;
  canVote: boolean;
};

export function IdeaCard({ idea, rank, showRank, canVote }: IdeaCardProps) {
  return (
    <motion.article
      layout
      layoutId={idea.id}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ type: "spring", stiffness: 350, damping: 28 }}
      whileHover={{ boxShadow: "0 12px 32px rgba(124, 58, 237, 0.08)" }}
      className="flex gap-4 rounded-[28px] border border-white/5 bg-[#1e1b2e] p-5"
    >
      {showRank && rank !== undefined && (
        <motion.div
          layout
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-bold ${
            rank === 1
              ? "bg-[#7c3aed] text-white shadow-lg shadow-purple-900/40"
              : rank === 2
                ? "bg-[#a78bfa]/30 text-[#c4b5fd]"
                : rank === 3
                  ? "bg-white/10 text-white/60"
                  : "bg-white/5 text-white/40"
          }`}
        >
          {rank}
        </motion.div>
      )}
      <div className="min-w-0 flex-1">
        <p className="whitespace-pre-wrap text-[#f4f2ff]">{idea.content}</p>
        <p className="mt-2 text-xs text-white/40">
          {idea.author_email} · {new Date(idea.created_at).toLocaleString()}
        </p>
      </div>
      <UpvoteButton idea={idea} disabled={!canVote} />
    </motion.article>
  );
}

type PostIdeaFormProps = {
  threadId: string;
};

export function PostIdeaForm({ threadId }: PostIdeaFormProps) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [justPosted, setJustPosted] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      router.push("/login");
      return;
    }

    const { error } = await supabase.from("ideas").insert({
      thread_id: threadId,
      user_id: user.id,
      content: content.trim(),
    });

    setLoading(false);
    if (error) return;

    setContent("");
    setJustPosted(true);
    setTimeout(() => setJustPosted(false), 2000);
    router.refresh();
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="rounded-[28px] bg-[#f3f0ff] p-5"
      whileFocus={{ boxShadow: "0 0 0 2px rgba(124,58,237,0.2)" }}
    >
      <div className="mb-3 flex items-center gap-2 text-[#7c3aed]">
        <IdeaIcon size={18} />
        <span className="text-sm font-semibold">Drop your idea</span>
      </div>
      <motion.textarea
        whileFocus={{ scale: 1.005 }}
        required
        rows={3}
        placeholder="What spark do you want to share?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full resize-none rounded-2xl border border-[#7c3aed]/15 bg-white px-4 py-3 text-[#1e1b2e] outline-none transition focus:border-[#7c3aed]/40 focus:ring-2 focus:ring-[#7c3aed]/15"
      />
      <div className="mt-3 flex items-center gap-3">
        <motion.button
          type="submit"
          disabled={loading || !content.trim()}
          whileHover={{ scale: 1.02, boxShadow: "0 8px 24px rgba(124,58,237,0.3)" }}
          whileTap={{ scale: 0.97 }}
          className="rounded-2xl bg-[#7c3aed] px-6 py-2.5 font-semibold text-white disabled:opacity-50"
        >
          {loading ? "Sending…" : "Post idea"}
        </motion.button>
        <AnimatePresence>
          {justPosted && (
            <motion.span
              initial={{ opacity: 0, x: -12, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-center gap-1 text-sm font-medium text-emerald-600"
            >
              <BoltIcon size={14} className="text-emerald-500" />
              Idea live!
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </motion.form>
  );
}

type IdeaFeedProps = {
  ideas: Idea[];
  leaderboardVisible: boolean;
  canVote: boolean;
};

export function IdeaFeed({ ideas, leaderboardVisible, canVote }: IdeaFeedProps) {
  const sorted = leaderboardVisible
    ? [...ideas].sort(
        (a, b) =>
          b.upvote_count - a.upvote_count ||
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
      )
    : ideas;

  return (
    <LayoutGroup>
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {sorted.map((idea, index) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              rank={index + 1}
              showRank={leaderboardVisible}
              canVote={canVote}
            />
          ))}
        </AnimatePresence>
        {ideas.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-[28px] border border-dashed border-white/10 py-16 text-center text-white/40"
          >
            No ideas yet — be the first to spark something.
          </motion.p>
        )}
      </div>
    </LayoutGroup>
  );
}

type LeaderboardPanelProps = {
  ideas: Idea[];
  visible: boolean;
};

export function LeaderboardPanel({ ideas, visible }: LeaderboardPanelProps) {
  if (!visible) return null;

  const top = [...ideas].sort((a, b) => b.upvote_count - a.upvote_count).slice(0, 5);
  if (top.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="rounded-[28px] bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] p-6 shadow-2xl shadow-purple-900/30"
    >
      <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-white">
        <TrophyIcon className="text-white" />
        Top Ideas — Leaderboard
      </h2>
      <ol className="space-y-2">
        {top.map((idea, i) => (
          <motion.li
            key={idea.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 350 }}
            whileHover={{ x: 4, backgroundColor: "rgba(255,255,255,0.08)" }}
            className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3"
          >
            <motion.span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                i === 0 ? "bg-white text-[#7c3aed]" : "bg-white/20 text-white"
              }`}
              animate={i === 0 ? { scale: [1, 1.08, 1] } : {}}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              {i + 1}
            </motion.span>
            <span className="min-w-0 flex-1 text-sm text-white/90">{idea.content}</span>
            <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-[#c4b5fd]">
              {idea.upvote_count}
              <BoltIcon size={12} />
            </span>
          </motion.li>
        ))}
      </ol>
    </motion.section>
  );
}
