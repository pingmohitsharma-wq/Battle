"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import type { RevealMode } from "@/lib/types";
import { SparkIcon, ArrowUpRight } from "./icons";

const revealOptions: { value: RevealMode; label: string }[] = [
  { value: "immediate", label: "Reveal leaderboard instantly" },
  { value: "5min", label: "Unlock rankings after 5 min" },
  { value: "10min", label: "Unlock rankings after 10 min" },
];

const inputClass =
  "w-full rounded-2xl border border-[#7c3aed]/15 bg-white px-4 py-3 text-[#1e1b2e] outline-none transition focus:border-[#7c3aed]/40 focus:ring-2 focus:ring-[#7c3aed]/15";

export function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      setLoading(false);
      if (error) {
        setMessage(error.message);
        return;
      }
      setMessage("Check your email to confirm, then sign in.");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="w-full max-w-md space-y-5 rounded-[28px] bg-[#f3f0ff] p-8 shadow-2xl shadow-purple-900/20"
    >
      <div className="text-center">
        <motion.div
          className="mx-auto mb-4 flex justify-center"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 5 }}
        >
          <SparkIcon size={36} />
        </motion.div>
        <h1 className="text-2xl font-bold text-[#1e1b2e]">Welcome to IdeaWatts</h1>
        <p className="mt-1 text-sm text-[#5b21b6]/60">Sign in with email to join the brainstorm</p>
      </div>

      <div className="relative flex rounded-2xl bg-[#ede9fe] p-1">
        {(["signin", "signup"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className="relative flex-1 rounded-xl py-2.5 text-sm font-semibold"
          >
            {mode === m && (
              <motion.div
                layoutId="auth-tab"
                className="absolute inset-0 rounded-xl bg-[#7c3aed] shadow-md"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className={`relative z-10 ${mode === m ? "text-white" : "text-[#5b21b6]/60"}`}>
              {m === "signin" ? "Sign in" : "Sign up"}
            </span>
          </button>
        ))}
      </div>

      <motion.input
        whileFocus={{ scale: 1.01 }}
        type="email"
        required
        placeholder="you@company.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={inputClass}
      />
      <motion.input
        whileFocus={{ scale: 1.01 }}
        type="password"
        required
        minLength={6}
        placeholder="Password (6+ characters)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className={inputClass}
      />

      <AnimatePresence>
        {message && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-xl bg-[#7c3aed]/10 px-4 py-3 text-sm text-[#5b21b6]"
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ scale: 1.02, boxShadow: "0 12px 32px rgba(124,58,237,0.35)" }}
        whileTap={{ scale: 0.98 }}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#7c3aed] py-3.5 font-semibold text-white disabled:opacity-50"
      >
        {loading ? "Loading…" : mode === "signin" ? "Sign in" : "Create account"}
        {!loading && <ArrowUpRight className="text-white" />}
      </motion.button>
    </motion.form>
  );
}

export function CreateThreadForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [revealMode, setRevealMode] = useState<RevealMode>("5min");
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);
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

    const { data, error } = await supabase
      .from("threads")
      .insert({ title, description: description || null, created_by: user.id, reveal_mode: revealMode })
      .select("id")
      .single();

    setLoading(false);
    if (error || !data) return;
    router.push(`/thread/${data.id}`);
    router.refresh();
  }

  return (
    <motion.form
      layout
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#7c3aed]">New thread</p>
        <h2 className="mt-1 text-xl font-bold text-[#1e1b2e]">Launch a brainstorm</h2>
      </div>

      <motion.input
        whileFocus={{ scale: 1.01 }}
        required
        placeholder="What's the topic?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onFocus={() => setExpanded(true)}
        className={inputClass}
      />

      <AnimatePresence>
        {(expanded || description) && (
          <motion.textarea
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            placeholder="Add context for your team (optional)"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={`${inputClass} resize-none`}
          />
        )}
      </AnimatePresence>

      <motion.select
        whileFocus={{ scale: 1.01 }}
        value={revealMode}
        onChange={(e) => setRevealMode(e.target.value as RevealMode)}
        className={inputClass}
      >
        {revealOptions.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </motion.select>

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#7c3aed] py-3 font-semibold text-white disabled:opacity-50"
      >
        {loading ? "Creating…" : "Create & share"}
        {!loading && <ArrowUpRight className="text-white" />}
      </motion.button>
    </motion.form>
  );
}
