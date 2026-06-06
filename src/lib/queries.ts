import type { Idea, Thread } from "@/lib/types";
import { createClient } from "@/lib/supabase/server";
import { isMissingTableError } from "@/lib/supabase/errors";

export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function getThreads(): Promise<Thread[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("threads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function getThread(id: string): Promise<Thread | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("threads")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data;
}

export async function getIdeasForThread(
  threadId: string,
  userId?: string,
): Promise<Idea[]> {
  const supabase = await createClient();

  const { data: ideas, error } = await supabase
    .from("ideas")
    .select("id, thread_id, user_id, content, created_at")
    .eq("thread_id", threadId)
    .order("created_at", { ascending: true });

  if (error) throw error;
  if (!ideas?.length) return [];

  const ideaIds = ideas.map((i) => i.id);

  const { data: upvotes } = await supabase
    .from("upvotes")
    .select("idea_id, user_id")
    .in("idea_id", ideaIds);

  const countMap = new Map<string, number>();
  const userUpvotes = new Set<string>();

  upvotes?.forEach((u) => {
    countMap.set(u.idea_id, (countMap.get(u.idea_id) ?? 0) + 1);
    if (userId && u.user_id === userId) userUpvotes.add(u.idea_id);
  });

  return ideas.map((idea) => ({
    ...idea,
    upvote_count: countMap.get(idea.id) ?? 0,
    has_upvoted: userUpvotes.has(idea.id),
    author_email: shortUserLabel(idea.user_id),
  }));
}

function shortUserLabel(userId: string): string {
  return `User ${userId.slice(0, 6)}`;
}

export type DashboardStats = {
  threadCount: number;
  ideaCount: number;
  upvoteCount: number;
  liveThreads: number;
};

export async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = await createClient();

  const [threadsRes, ideasRes, upvotesRes] = await Promise.all([
    supabase.from("threads").select("id, reveal_mode, created_at"),
    supabase.from("ideas").select("*", { count: "exact", head: true }),
    supabase.from("upvotes").select("*", { count: "exact", head: true }),
  ]);

  const schemaError = threadsRes.error ?? ideasRes.error ?? upvotesRes.error;
  if (schemaError) {
    if (isMissingTableError(schemaError)) throw schemaError;
    throw schemaError;
  }

  const threads = threadsRes.data ?? [];
  const now = Date.now();

  const liveThreads = threads.filter((t) => {
    if (t.reveal_mode === "immediate") return true;
    const mins = t.reveal_mode === "5min" ? 5 : 10;
    return now - new Date(t.created_at).getTime() < mins * 60 * 1000;
  }).length;

  return {
    threadCount: threads.length,
    ideaCount: ideasRes.count ?? 0,
    upvoteCount: upvotesRes.count ?? 0,
    liveThreads,
  };
}
