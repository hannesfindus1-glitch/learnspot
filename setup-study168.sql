-- Run once in Supabase SQL editor. Atomic per-user quota, service role only.
create table if not exists public.ls_study168_usage (user_id uuid not null references auth.users(id) on delete cascade, day date not null, calls int not null default 0, primary key(user_id,day));
alter table public.ls_study168_usage enable row level security;
revoke all on public.ls_study168_usage from anon, authenticated;
create or replace function public.ls_study168_quota(p_user uuid,p_limit int) returns boolean language plpgsql security definer set search_path=public,pg_temp as $$
declare n int;
begin
 insert into public.ls_study168_usage as u(user_id,day,calls) values(p_user,(now() at time zone 'utc')::date,1)
 on conflict(user_id,day) do update set calls=u.calls+1 where u.calls<p_limit returning calls into n;
 return n is not null;
end;$$;
revoke all on function public.ls_study168_quota(uuid,int) from public,anon,authenticated;
grant execute on function public.ls_study168_quota(uuid,int) to service_role;
