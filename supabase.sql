-- Run only in the intended Supabase project's SQL Editor after review.
-- Does not import or delete existing Firebase data.
begin;
create table public.recipe_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.recipe_admins enable row level security;
revoke all on public.recipe_admins from anon, authenticated;

create function public.is_recipe_admin()
returns boolean language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.recipe_admins where user_id = auth.uid()) $$;
revoke all on function public.is_recipe_admin() from public, anon;
grant execute on function public.is_recipe_admin() to authenticated;

create table public.recipes (
  id text primary key,
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  owner_uid uuid references auth.users(id) on delete set null,
  legacy_owner_uid text,
  owner_name text not null check (length(owner_name) <= 254)
);
create table public.ratings (
  recipe_id text not null references public.recipes(id) on delete cascade,
  id uuid not null references auth.users(id) on delete cascade,
  value integer not null check (value between 1 and 5),
  name text not null check (length(name) <= 254),
  primary key (recipe_id,id)
);
create table public.photos (
  id uuid primary key,
  recipe_id text not null references public.recipes(id) on delete cascade,
  uploader_uid uuid references auth.users(id) on delete set null,
  uploader_name text not null check (length(uploader_name) <= 254),
  uploaded_at timestamptz not null default now(),
  url text not null,
  path text not null unique
);
alter table public.recipes enable row level security;
alter table public.ratings enable row level security;
alter table public.photos enable row level security;

create policy "recipes read" on public.recipes for select to authenticated using (true);
create policy "recipes create" on public.recipes for insert to authenticated with check (owner_uid = auth.uid() and length(owner_name) > 0 and legacy_owner_uid is null);
create policy "recipes edit owner or admin" on public.recipes for update to authenticated
  using (owner_uid = auth.uid() or public.is_recipe_admin())
  with check (owner_uid = auth.uid() or public.is_recipe_admin());
create policy "recipes delete admin" on public.recipes for delete to authenticated using (public.is_recipe_admin());

create function public.protect_recipe_ownership_and_cover()
returns trigger language plpgsql set search_path = ''
as $$
begin
  if current_user = 'authenticated' and not public.is_recipe_admin() and (
    new.id is distinct from old.id
    or new.owner_uid is distinct from old.owner_uid
    or new.owner_name is distinct from old.owner_name
    or new.legacy_owner_uid is distinct from old.legacy_owner_uid
    or new.payload -> 'image' is distinct from old.payload -> 'image'
  ) then
    raise exception 'Only an administrator can change recipe ownership or cover' using errcode = '42501';
  end if;
  return new;
end;
$$;
create trigger protect_recipe_ownership_and_cover before update on public.recipes
  for each row execute function public.protect_recipe_ownership_and_cover();

create policy "ratings read" on public.ratings for select to authenticated using (true);
create policy "ratings create own" on public.ratings for insert to authenticated with check (id = auth.uid());
create policy "ratings update own" on public.ratings for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "ratings delete own or admin" on public.ratings for delete to authenticated using (id = auth.uid() or public.is_recipe_admin());

create function public.photo_is_cover(photo_url text)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists(
    select 1 from public.recipes
    where payload ->> 'image' = photo_url
       or jsonb_path_exists(payload, '$.stepPhotos[*][*] ? (@.url == $url)', jsonb_build_object('url', photo_url))
  )
$$;
revoke all on function public.photo_is_cover(text) from public, anon;
grant execute on function public.photo_is_cover(text) to authenticated;

create policy "photos read" on public.photos for select to authenticated using (true);
create policy "photos create own" on public.photos for insert to authenticated with check (
  uploader_uid = auth.uid()
  and path like auth.uid()::text || '/%'
  and path !~ '/.*/'
  and url = 'https://kphdhujezaexqkmzgkmq.supabase.co/storage/v1/object/public/recipe-photos/' || path
);
create policy "photos delete own or admin" on public.photos for delete to authenticated using (
  (uploader_uid = auth.uid() or public.is_recipe_admin()) and not public.photo_is_cover(url)
);
grant select,insert,update,delete on public.recipes,public.ratings,public.photos to authenticated;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('recipe-photos','recipe-photos',true,5242880,array['image/jpeg','image/png','image/webp']);

create policy "recipe photo upload own" on storage.objects for insert to authenticated with check (
  bucket_id = 'recipe-photos' and (storage.foldername(name))[1] = auth.uid()::text
  and array_length(storage.foldername(name),1) = 1
);
create policy "recipe photo read authenticated" on storage.objects for select to authenticated using (bucket_id = 'recipe-photos');
create policy "recipe photo delete own or admin" on storage.objects for delete to authenticated using (
  bucket_id = 'recipe-photos'
  and ((storage.foldername(name))[1] = auth.uid()::text or public.is_recipe_admin())
  and not public.photo_is_cover('https://kphdhujezaexqkmzgkmq.supabase.co/storage/v1/object/public/recipe-photos/' || name)
);
commit;
