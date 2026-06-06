-- IdeaWatts schema — run once in Supabase SQL Editor (safe to re-run)

create table if not exists public.threads (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  description text check (description is null or char_length(description) <= 1000),
  created_by uuid not null references auth.users (id) on delete cascade,
  reveal_mode text not null default '5min'
    check (reveal_mode in ('immediate', '5min', '10min')),
  created_at timestamptz not null default now()
);

create table if not exists public.ideas (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.threads (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  content text not null check (char_length(content) between 1 and 2000),
  created_at timestamptz not null default now()
);

create table if not exists public.upvotes (
  idea_id uuid not null references public.ideas (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (idea_id, user_id)
);

create index if not exists ideas_thread_id_idx on public.ideas (thread_id);
create index if not exists upvotes_idea_id_idx on public.upvotes (idea_id);

alter table public.threads enable row level security;
alter table public.ideas enable row level security;
alter table public.upvotes enable row level security;

drop policy if exists "Threads are viewable by everyone" on public.threads;
create policy "Threads are viewable by everyone"
  on public.threads for select using (true);

drop policy if exists "Authenticated users can create threads" on public.threads;
create policy "Authenticated users can create threads"
  on public.threads for insert
  with check (auth.uid() = created_by);

drop policy if exists "Ideas are viewable by everyone" on public.ideas;
create policy "Ideas are viewable by everyone"
  on public.ideas for select using (true);

drop policy if exists "Authenticated users can post ideas" on public.ideas;
create policy "Authenticated users can post ideas"
  on public.ideas for insert
  with check (auth.uid() = user_id);

drop policy if exists "Upvotes are viewable by everyone" on public.upvotes;
create policy "Upvotes are viewable by everyone"
  on public.upvotes for select using (true);

drop policy if exists "Authenticated users can upvote" on public.upvotes;
create policy "Authenticated users can upvote"
  on public.upvotes for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can remove their upvote" on public.upvotes;
create policy "Users can remove their upvote"
  on public.upvotes for delete
  using (auth.uid() = user_id);

-- Reload PostgREST schema cache so new tables are visible immediately
notify pgrst, 'reload schema';
