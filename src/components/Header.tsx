"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { LogoMark } from "./icons";

type HeaderProps = {
  email?: string | null;
};

export function Header({ email }: HeaderProps) {
  const router = useRouter();
  const supabase = createClient();

  async function signOut() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 border-b border-white/5 bg-[#12101f]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <motion.div whileHover={{ rotate: 8, scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <LogoMark size={36} className="text-[#7c3aed]" />
          </motion.div>
          <span className="text-lg font-bold tracking-tight text-[#f4f2ff]">
            Idea<span className="text-[#a78bfa]">Watts</span>
          </span>
        </Link>

        <nav className="flex items-center gap-3 text-sm">
          {email ? (
            <>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="hidden max-w-[180px] truncate rounded-full bg-white/5 px-3 py-1.5 text-[#a78bfa] sm:inline"
              >
                {email}
              </motion.span>
              <motion.button
                onClick={signOut}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full border border-white/10 px-4 py-2 text-white/70 transition hover:border-[#7c3aed]/40 hover:text-white"
              >
                Sign out
              </motion.button>
            </>
          ) : (
            <Link href="/login">
              <motion.span
                whileHover={{ scale: 1.03, boxShadow: "0 8px 24px rgba(124,58,237,0.35)" }}
                whileTap={{ scale: 0.97 }}
                className="inline-block rounded-full bg-[#7c3aed] px-5 py-2 font-medium text-white"
              >
                Sign in
              </motion.span>
            </Link>
          )}
        </nav>
      </div>
    </motion.header>
  );
}
