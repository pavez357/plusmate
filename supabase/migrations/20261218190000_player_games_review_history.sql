create table if not exists public.player_games (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  source text not null check (source in ('plusmate','external')),
  pgn text not null,
  event_name text,
  white_name text,
  black_name text,
  result text check (result is null or result in ('1-0','0-1','1/2-1/2','*')),
  moves_count integer not null default 0 check (moves_count >= 0),
  analysis jsonb,
  analyzed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists player_games_user_created_idx on public.player_games(user_id, created_at desc);
alter table public.player_games enable row level security;
drop policy if exists "Players can read their own games" on public.player_games;
create policy "Players can read their own games" on public.player_games for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Players can save their own games" on public.player_games;
create policy "Players can save their own games" on public.player_games for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Players can update their own games" on public.player_games;
create policy "Players can update their own games" on public.player_games for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Players can delete their own games" on public.player_games;
create policy "Players can delete their own games" on public.player_games for delete to authenticated using ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.player_games to authenticated;
