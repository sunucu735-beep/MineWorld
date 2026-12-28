drop policy if exists "Approved servers or own submissions are readable" on public.community_servers;
create policy "Approved servers own submissions or admin are readable"
on public.community_servers for select to anon, authenticated
using (
  status = 'approved'
  or (select auth.uid()) = owner_id
  or coalesce((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false)
);

grant update (status) on public.community_servers to authenticated;

drop policy if exists "Admins can moderate server submissions" on public.community_servers;
create policy "Admins can moderate server submissions"
on public.community_servers for update to authenticated
using (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false))
with check (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false));

drop policy if exists "Admins can delete server submissions" on public.community_servers;
create policy "Admins can delete server submissions"
on public.community_servers for delete to authenticated
using (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false));
