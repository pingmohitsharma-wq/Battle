import Link from "next/link";
import { SparkIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <SparkIcon size={48} className="opacity-50" />
      <h1 className="text-2xl font-bold text-[#f4f2ff]">Thread not found</h1>
      <p className="text-white/50">This brainstorm may have moved or the link is incorrect.</p>
      <Link
        href="/"
        className="rounded-full bg-[#7c3aed] px-6 py-2.5 font-medium text-white transition hover:bg-[#6d28d9]"
      >
        Back to IdeaWatts
      </Link>
    </main>
  );
}
