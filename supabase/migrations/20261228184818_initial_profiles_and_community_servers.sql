create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text not null default '',
  avatar_url text,
  bio text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_username_format check (username is null or username ~ '^[a-zA-Z0-9_]{3,20}$'),
  constraint profiles_display_name_length check (char_length(display_name) <= 40),
  constraint profiles_bio_length check (char_length(bio) <= 240)
);

create table if not exists public.community_servers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text not null default '',
  edition text not null check (edition in ('java','bedrock','both')),
  address text not null,
  port integer not null default 25565 check (port between 1 and 65535),
  minecraft_version text not null default '',
  website_url text,
  discord_url text,
  status text not null default 'pending' check (status in ('pending','approved','rejected','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint community_servers_name_length check (char_length(name) between 2 and 60),
  constraint community_servers_description_length check (char_length(description) <= 1200),
  constraint community_servers_address_length check (char_length(address) between 3 and 253),
  constraint community_servers_version_length check (char_length(minecraft_version) <= 40),
  constraint community_servers_website_url check (website_url is null or website_url ~ '^https?://'),
  constraint community_servers_discord_url check (discord_url is null or discord_url ~ '^https?://')
);

create index if not exists community_servers_status_created_idx on public.community_servers(status, created_at desc);
create index if not exists community_servers_owner_created_idx on public.community_servers(owner_id, created_at desc);
alter table public.profiles enable row level security;
alter table public.community_servers enable row level security;

create policy "Public profiles are readable" on public.profiles for select to anon, authenticated using (true);
create policy "Users update their own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "Approved servers are public" on public.community_servers for select to anon, authenticated using (status = 'approved');
create policy "Owners can view their submissions" on public.community_servers for select to authenticated using ((select auth.uid()) = owner_id);
create policy "Authenticated users can submit servers" on public.community_servers for insert to authenticated with check ((select auth.uid()) = owner_id and status = 'pending');
create policy "Owners can edit pending submissions" on public.community_servers for update to authenticated using ((select auth.uid()) = owner_id and status = 'pending') with check ((select auth.uid()) = owner_id and status = 'pending');
create policy "Owners can delete pending submissions" on public.community_servers for delete to authenticated using ((select auth.uid()) = owner_id and status = 'pending');

grant select on public.profiles to anon, authenticated;
grant update (username, display_name, avatar_url, bio, updated_at) on public.profiles to authenticated;
grant select on public.community_servers to anon, authenticated;
grant insert (owner_id, name, description, edition, address, port, minecraft_version, website_url, discord_url) on public.community_servers to authenticated;
grant update (name, description, edition, address, port, minecraft_version, website_url, discord_url, updated_at) on public.community_servers to authenticated;
grant delete on public.community_servers to authenticated;

create or replace function private.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(nullif(new.raw_user_meta_data ->> 'display_name', ''), split_part(coalesce(new.email, ''), '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;
revoke all on function private.handle_new_user() from public, anon, authenticated;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function private.handle_new_user();

create or replace function private.set_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
revoke all on function private.set_updated_at() from public, anon, authenticated;
create trigger profiles_set_updated_at before update on public.profiles for each row execute function private.set_updated_at();
create trigger community_servers_set_updated_at before update on public.community_servers for each row execute function private.set_updated_at();

revoke all on function public.rls_auto_enable() from public, anon, authenticated;
