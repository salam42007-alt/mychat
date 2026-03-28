// ============================================================
//  supabase.js — اربط هنا مع Supabase
//  1. روح https://supabase.com وسوي مشروع جديد
//  2. من Settings > API انسخ Project URL و anon key
//  3. حط القيم هنا
// ============================================================

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL  = 'https://hjhtwurqcectnjpudsxl.supabase.co'; // ← غيّر هذا
const SUPABASE_ANON = 'sb_publishable_XP6PQTRgqfeDr1ItTkbWdA_Goe1Vafo';                   // ← غيّر هذا

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

// ============================================================
//  SQL لإنشاء الجدول — شغّله مرة واحدة في Supabase SQL Editor
// ============================================================
/*
create table messages (
  id          bigint generated always as identity primary key,
  username    text not null,
  content     text not null,
  created_at  timestamptz default now()
);

-- السماح بالقراءة والكتابة للعموم (عدّل حسب احتياجك)
alter table messages enable row level security;

create policy "anyone can read"
  on messages for select using (true);

create policy "anyone can insert"
  on messages for insert with check (true);
*/
