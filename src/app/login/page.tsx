import { BoltIcon, ShareIcon, TrophyIcon } from "@/components/icons";
import { AuthForm } from "@/components/AuthForm";
import { BentoCard } from "@/components/BentoCard";
import { Header } from "@/components/Header";
import { getCurrentUser } from "@/lib/queries";
import { redirect } from "next/navigation";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await getCurrentUser();
  if (user) redirect("/");

  const params = await searchParams;

  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-6xl flex-1 flex-col items-center justify-center px-4 py-16">
        <div className="grid w-full max-w-4xl gap-4 md:grid-cols-2">
          <BentoCard variant="gradient" span="col-span-1" className="hidden min-h-[320px] flex-col justify-between md:flex">
            <div>
              <p className="text-sm text-white/70">IdeaWatts</p>
              <h1 className="mt-2 text-3xl font-bold leading-tight">
                Turn brainstorms into ranked breakthroughs
              </h1>
              <p className="mt-4 text-sm text-white/70">
                Create threads, share links with your team, collect ideas, and let the crowd vote the best ones to the top.
              </p>
            </div>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-center gap-2"><BoltIcon size={14} className="text-[#c4b5fd]" /> Real-time upvoting</li>
              <li className="flex items-center gap-2"><TrophyIcon size={14} className="text-[#c4b5fd]" /> Timed leaderboard reveals</li>
              <li className="flex items-center gap-2"><ShareIcon size={14} className="text-[#c4b5fd]" /> Shareable thread links</li>
            </ul>
          </BentoCard>

          <div className="flex flex-col items-center">
            {params.error && (
              <p className="mb-4 rounded-2xl bg-red-500/10 px-4 py-2 text-sm text-red-400">
                Authentication failed. Please try again.
              </p>
            )}
            <AuthForm />
          </div>
        </div>
      </main>
    </>
  );
}
