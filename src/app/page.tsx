import { Header } from "@/components/Header";
import { HomeDashboard } from "@/components/HomeDashboard";
import { SetupRequired } from "@/components/SetupRequired";
import { getCurrentUser, getDashboardStats, getThreads } from "@/lib/queries";
import { isMissingTableError } from "@/lib/supabase/errors";

export default async function HomePage() {
  const user = await getCurrentUser();

  try {
    const [threads, stats] = await Promise.all([getThreads(), getDashboardStats()]);

    return (
      <>
        <Header email={user?.email} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 md:px-6 md:py-10">
          <HomeDashboard
            threads={threads}
            stats={stats}
            userEmail={user?.email}
            isLoggedIn={!!user}
          />
        </main>
      </>
    );
  } catch (error) {
    if (isMissingTableError(error)) return <SetupRequired />;
    throw error;
  }
}
