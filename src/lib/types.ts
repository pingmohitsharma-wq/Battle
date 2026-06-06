export type RevealMode = "immediate" | "5min" | "10min";

export type Thread = {
  id: string;
  title: string;
  description: string | null;
  created_by: string;
  reveal_mode: RevealMode;
  created_at: string;
};

export type Idea = {
  id: string;
  thread_id: string;
  user_id: string;
  content: string;
  created_at: string;
  upvote_count: number;
  has_upvoted: boolean;
  author_email?: string;
};

export function getLeaderboardVisibleAt(thread: Thread): Date {
  const created = new Date(thread.created_at);
  if (thread.reveal_mode === "immediate") return created;
  const minutes = thread.reveal_mode === "5min" ? 5 : 10;
  return new Date(created.getTime() + minutes * 60 * 1000);
}

export function isLeaderboardVisible(thread: Thread, now = new Date()): boolean {
  return now >= getLeaderboardVisibleAt(thread);
}
