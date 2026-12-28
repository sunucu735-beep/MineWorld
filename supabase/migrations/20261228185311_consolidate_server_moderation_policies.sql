drop policy if exists "Admins can moderate server submissions" on public.community_servers;
drop policy if exists "Owners can edit pending submissions" on public.community_servers;
create policy "Owners or admins can update server submissions"
on public.community_servers for update to authenticated
using (
  ((select auth.uid()) = owner_id and status = 'pending')
  or coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false)
)
with check (
  ((select auth.uid()) = owner_id and status = 'pending')
  or coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false)
);

drop policy if exists "Admins can delete server submissions" on public.community_servers;
drop policy if exists "Owners can delete pending submissions" on public.community_servers;
create policy "Owners or admins can delete server submissions"
on public.community_servers for delete to authenticated
using (
  ((select auth.uid()) = owner_id and status = 'pending')
  or coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false)
);

drop policy if exists "Approved servers own submissions or admin are readable" on public.community_servers;
create policy "Approved servers own submissions or admin are readable"
on public.community_servers for select to anon, authenticated
using (
  status = 'approved'
  or (select auth.uid()) = owner_id
  or coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false)
);
