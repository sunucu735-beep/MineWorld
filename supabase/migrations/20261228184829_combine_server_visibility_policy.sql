drop policy if exists "Approved servers are public" on public.community_servers;
drop policy if exists "Owners can view their submissions" on public.community_servers;
create policy "Approved servers or own submissions are readable"
on public.community_servers for select to anon, authenticated
using (status = 'approved' or (select auth.uid()) = owner_id);
