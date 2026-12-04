insert into public.app_settings (key, value)
values ('new_year_enabled', 'false'::jsonb)
on conflict (key) do nothing;

create or replace function public.get_season()
returns jsonb
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select jsonb_build_object(
    'newyear',
    coalesce((select value = 'true'::jsonb from public.app_settings where key = 'new_year_enabled'), false)
  );
$$;

revoke all on function public.get_season() from public;
grant execute on function public.get_season() to anon, authenticated;
