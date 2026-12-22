-- Chấm Toạ Độ — Bảng đếm lượt xem thật theo từng bài viết (chạy 1 lần trong Supabase Dashboard → SQL Editor)
-- An toàn với RLS: khách truy cập chỉ được tăng +1 qua hàm RPC, không thể ghi đè site_store hay sửa trực tiếp bảng.

create table if not exists public.article_views (
  slug text primary key,
  view_count bigint not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.article_views enable row level security;

drop policy if exists "public read article views" on public.article_views;
create policy "public read article views" on public.article_views
  for select using (true);

create or replace function public.increment_article_view(p_slug text)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count bigint;
begin
  if p_slug is null or length(trim(p_slug)) = 0 or length(p_slug) > 200 then
    return 0;
  end if;

  insert into public.article_views (slug, view_count, updated_at)
  values (trim(p_slug), 1, now())
  on conflict (slug) do update
    set view_count = public.article_views.view_count + 1,
        updated_at = now()
  returning view_count into new_count;

  return new_count;
end;
$$;

grant execute on function public.increment_article_view(text) to anon, authenticated;
