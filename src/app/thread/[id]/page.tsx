import { Header } from "@/components/Header";
import { SetupRequired } from "@/components/SetupRequired";
import { ThreadView } from "@/components/ThreadView";
import { getCurrentUser, getIdeasForThread, getThread } from "@/lib/queries";
import { isMissingTableError } from "@/lib/supabase/errors";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

export default async function ThreadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  try {
    const [thread, user] = await Promise.all([getThread(id), getCurrentUser()]);

    if (!thread) notFound();

    const ideas = await getIdeasForThread(id, user?.id);

    const headersList = await headers();
    const host = headersList.get("host") ?? "localhost:3000";
    const protocol = host.includes("localhost") ? "http" : "https";
    const shareUrl = `${protocol}://${host}/thread/${id}`;

    return (
      <>
        <Header email={user?.email} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 md:px-6 md:py-10">
          <ThreadView
            thread={thread}
            ideas={ideas}
            isLoggedIn={!!user}
            shareUrl={shareUrl}
          />
        </main>
      </>
    );
  } catch (error) {
    if (isMissingTableError(error)) return <SetupRequired />;
    throw error;
  }
}
