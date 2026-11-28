-- Run once as project owner in Supabase SQL Editor.
begin;
create table if not exists public.ls_founder_identity159 (singleton boolean primary key default true check(singleton), user_id uuid not null unique references auth.users(id) on delete cascade);
alter table public.ls_founder_identity159 enable row level security;
revoke all on public.ls_founder_identity159 from public, anon, authenticated;
do $$ declare founder uuid; begin
 select id into strict founder from auth.users where lower(email) = 'hannesfindus1@gmail.com' and email_confirmed_at is not null;
 insert into public.ls_founder_identity159(singleton,user_id) values(true,founder) on conflict(singleton) do nothing;
end $$;
create or replace function public.ls_founder159() returns uuid language sql stable security definer set search_path='' as $$ select user_id from public.ls_founder_identity159 where singleton and auth.uid() is not null $$;
revoke all on function public.ls_founder159() from public,anon;
grant execute on function public.ls_founder159() to authenticated;
commit;
