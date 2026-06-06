"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import type { Idea } from "@/lib/types";
import { BoltIcon } from "./icons";
import { AnimatedNumber } from "./AnimatedNumber";

type UpvoteButtonProps = {
  idea: Idea;
  disabled?: boolean;
};

export function UpvoteButton({ idea, disabled }: UpvoteButtonProps) {
  const router = useRouter();
  const supabase = createClient();
  const [burst, setBurst] = useState(false);

  async function toggle() {
    if (disabled) return;

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      router.push("/login");
      return;
    }

    if (!idea.has_upvoted) setBurst(true);

    if (idea.has_upvoted) {
      await supabase.from("upvotes").delete().eq("idea_id", idea.id).eq("user_id", user.id);
    } else {
      await supabase.from("upvotes").insert({ idea_id: idea.id, user_id: user.id });
    }

    setTimeout(() => setBurst(false), 600);
    router.refresh();
  }

  return (
    <motion.button
      onClick={toggle}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.88 }}
      animate={
        idea.has_upvoted
          ? { boxShadow: ["0 0 0px rgba(124,58,237,0)", "0 0 28px rgba(124,58,237,0.5)", "0 0 0px rgba(124,58,237,0)"] }
          : {}
      }
      transition={{ duration: 0.5 }}
      className={`relative flex flex-col items-center gap-1 rounded-2xl px-3 py-2 ${
        idea.has_upvoted
          ? "bg-[#7c3aed]/25 text-[#a78bfa]"
          : "bg-white/5 text-white/40 hover:bg-[#7c3aed]/15 hover:text-[#a78bfa]"
      } ${disabled ? "cursor-default opacity-50" : ""}`}
    >
      {burst && (
        <>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <motion.span
              key={deg}
              className="absolute h-1.5 w-1.5 rounded-full bg-[#a78bfa]"
              initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
              animate={{
                scale: [0, 1, 0],
                x: Math.cos((deg * Math.PI) / 180) * 24,
                y: Math.sin((deg * Math.PI) / 180) * 24,
                opacity: [1, 1, 0],
              }}
              transition={{ duration: 0.5 }}
            />
          ))}
        </>
      )}

      <motion.div
        animate={idea.has_upvoted ? { scale: [1, 1.3, 1] } : {}}
        transition={{ duration: 0.35 }}
      >
        <BoltIcon size={18} />
      </motion.div>

      <span className="text-xs font-bold">
        <AnimatedNumber value={idea.upvote_count} />
      </span>
    </motion.button>
  );
}
