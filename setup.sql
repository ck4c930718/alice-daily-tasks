-- 愛麗絲每日任務清單：Supabase 資料庫設定
-- 使用方式：在 Supabase 後台左側選 SQL Editor，貼上這整份內容，按 Run 執行一次即可。
--
-- 安全設計：
--   * rooms 資料表開啟 RLS，且不給 anon 任何直接讀寫的 policy，
--     所以任何人拿 anon key 都不能直接讀取或列出房間資料。
--   * 前端只能透過下面三個 security definer 函式存取，
--     而且每個函式都必須同時提供正確的房間代碼與密碼雜湊才會回傳資料。
--   * 密碼在瀏覽器端就先以 SHA-256（加房間代碼為鹽）雜湊，
--     資料庫裡只存雜湊，不存明文密碼。

create table if not exists public.rooms (
  room_code text primary key,
  password_hash text not null,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.rooms enable row level security;

revoke all on table public.rooms from anon;
revoke all on table public.rooms from authenticated;

-- 建立房間：代碼已被使用時回傳 false，成功建立回傳 true。
create or replace function public.create_room(p_code text, p_hash text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_inserted integer;
begin
  if p_code is null or length(p_code) < 1 or length(p_code) > 64
     or p_hash is null or length(p_hash) < 1 or length(p_hash) > 256 then
    return false;
  end if;

  insert into public.rooms (room_code, password_hash)
  values (p_code, p_hash)
  on conflict (room_code) do nothing;

  get diagnostics v_inserted = row_count;
  return v_inserted > 0;
end;
$$;

-- 讀取房間狀態：代碼或密碼雜湊不正確時回傳 null。
create or replace function public.get_room(p_code text, p_hash text)
returns jsonb
language sql
security definer
set search_path = ''
as $$
  select state
  from public.rooms
  where room_code = p_code
    and password_hash = p_hash;
$$;

-- 儲存房間狀態：代碼或密碼雜湊不正確時回傳 false。
create or replace function public.save_room(p_code text, p_hash text, p_state jsonb)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_updated integer;
begin
  if p_state is null then
    return false;
  end if;

  update public.rooms
  set state = p_state,
      updated_at = now()
  where room_code = p_code
    and password_hash = p_hash;

  get diagnostics v_updated = row_count;
  return v_updated > 0;
end;
$$;

revoke execute on function public.create_room(text, text) from public;
revoke execute on function public.get_room(text, text) from public;
revoke execute on function public.save_room(text, text, jsonb) from public;

grant execute on function public.create_room(text, text) to anon;
grant execute on function public.get_room(text, text) to anon;
grant execute on function public.save_room(text, text, jsonb) to anon;
