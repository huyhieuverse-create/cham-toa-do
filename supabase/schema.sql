-- Chấm Toạ Độ — Supabase schema (chạy 1 lần trong Supabase Dashboard → SQL Editor)
-- Website đọc dữ liệu công khai từ site_store; chỉ admin đã đăng nhập mới sửa được.
-- Người dùng gửi bài qua bảng submissions (insert công khai, admin duyệt).

create table if not exists public.site_store (
  id int primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id text primary key,
  kind text not null default 'article',   -- 'article' | 'event'
  status text not null default 'pending', -- 'pending' | 'approved' | 'rejected'
  payload jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.site_store enable row level security;
alter table public.submissions enable row level security;

-- site_store: ai cũng đọc được (để hiển thị web), chỉ admin (authenticated) ghi
drop policy if exists "public read store" on public.site_store;
create policy "public read store" on public.site_store
  for select using (true);

drop policy if exists "admin write store" on public.site_store;
create policy "admin write store" on public.site_store
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- submissions: khách insert được, chỉ admin đọc/sửa trạng thái duyệt
drop policy if exists "public insert submissions" on public.submissions;
create policy "public insert submissions" on public.submissions
  for insert with check (true);

drop policy if exists "admin read submissions" on public.submissions;
create policy "admin read submissions" on public.submissions
  for select using (auth.role() = 'authenticated');

drop policy if exists "admin update submissions" on public.submissions;
create policy "admin update submissions" on public.submissions
  for update using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "admin delete submissions" on public.submissions;
create policy "admin delete submissions" on public.submissions
  for delete using (auth.role() = 'authenticated');

-- Sau khi chạy SQL: vào Authentication → Users → Add user để tạo tài khoản admin
-- (email + mật khẩu). Lần đầu admin đăng nhập, website sẽ tự đẩy dữ liệu hiện tại lên cloud.

-- =====================================================================
-- Supabase Storage bucket `media` (cho upload ảnh & video trong Admin CMS)
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  52428800, -- 50 MB
  array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm', 'video/quicktime']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "public read media" on storage.objects;
create policy "public read media" on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists "admin insert media" on storage.objects;
create policy "admin insert media" on storage.objects
  for insert with check (bucket_id = 'media' and auth.role() = 'authenticated');

drop policy if exists "admin update media" on storage.objects;
create policy "admin update media" on storage.objects
  for update using (bucket_id = 'media' and auth.role() = 'authenticated');

drop policy if exists "admin delete media" on storage.objects;
create policy "admin delete media" on storage.objects
  for delete using (bucket_id = 'media' and auth.role() = 'authenticated');
