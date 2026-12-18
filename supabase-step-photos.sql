-- Apply once to an existing project after reviewing the change.
-- Protects recipe step photographs as well as cover photographs.
begin;
create or replace function public.photo_is_cover(photo_url text)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists(
    select 1 from public.recipes
    where payload ->> 'image' = photo_url
       or jsonb_path_exists(payload, '$.stepPhotos[*][*] ? (@.url == $url)', jsonb_build_object('url', photo_url))
  )
$$;
commit;
