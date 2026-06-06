import { Header } from "@/components/Header";
import { SparkIcon } from "./icons";

export function SetupRequired() {
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-2xl flex-1 flex-col items-center px-4 py-16 text-center">
        <SparkIcon size={48} className="mb-6 opacity-60" />
        <h1 className="text-2xl font-bold text-[#f4f2ff]">Database setup required</h1>
        <p className="mt-3 text-white/60">
          Your Supabase project is connected, but the IdeaWatts tables haven&apos;t been created
          yet. Run the schema SQL once, then redeploy or refresh.
        </p>

        <ol className="mt-8 w-full space-y-4 rounded-[28px] border border-white/10 bg-[#1e1b2e] p-6 text-left text-sm text-white/70">
          <li>
            <span className="font-semibold text-[#a78bfa]">1.</span> Open your Supabase project →{" "}
            <strong className="text-white">SQL Editor</strong>
          </li>
          <li>
            <span className="font-semibold text-[#a78bfa]">2.</span> Paste and run the full contents
            of <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#c4b5fd]">supabase/schema.sql</code>{" "}
            from this repo
          </li>
          <li>
            <span className="font-semibold text-[#a78bfa]">3.</span> Confirm{" "}
            <strong className="text-white">Authentication → Providers → Email</strong> is enabled
          </li>
          <li>
            <span className="font-semibold text-[#a78bfa]">4.</span> In{" "}
            <strong className="text-white">Authentication → URL Configuration</strong>, add your
            Vercel URL to Redirect URLs:{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#c4b5fd]">
              https://your-app.vercel.app/auth/callback
            </code>
          </li>
          <li>
            <span className="font-semibold text-[#a78bfa]">5.</span> Refresh this page
          </li>
        </ol>

        <p className="mt-6 text-xs text-white/40">
          Error code PGRST205 means PostgREST can&apos;t find{" "}
          <code className="text-white/50">public.threads</code>. The SQL script creates{" "}
          <code className="text-white/50">threads</code>, <code className="text-white/50">ideas</code>, and{" "}
          <code className="text-white/50">upvotes</code>.
        </p>
      </main>
    </>
  );
}
