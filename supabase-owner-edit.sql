-- Review and run in the intended existing Supabase project's SQL Editor.
begin;
drop policy if exists "recipes edit admin" on public.recipes;
drop policy if exists "recipes edit owner or admin" on public.recipes;
create policy "recipes edit owner or admin" on public.recipes for update to authenticated
  using (owner_uid = auth.uid() or public.is_recipe_admin())
  with check (owner_uid = auth.uid() or public.is_recipe_admin());

create or replace function public.protect_recipe_ownership_and_cover()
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
drop trigger if exists protect_recipe_ownership_and_cover on public.recipes;
create trigger protect_recipe_ownership_and_cover before update on public.recipes
  for each row execute function public.protect_recipe_ownership_and_cover();
commit;
