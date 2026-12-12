-- Zion Miracle Harvest Church | ZIGO Ministries — database for Supabase.
-- Run this whole file once: Supabase dashboard > SQL Editor > New query > paste > Run.
-- It is safe to read top to bottom. Table and column names match assets/scripts/schema.js.
--
-- Roles:  member < leader (ministry leader) < admin = pastor.
-- Every table has row level security ON. Anonymous visitors can only: read published/approved content,
-- and submit forms (visitor, request, prayer request, testimony, event registration).

-- ============================================================ tables
create sequence if not exists public.member_seq start 1;
create sequence if not exists public.receipt_seq start 1;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  member_no text unique,
  full_name text not null,
  email text,
  phone text default '',
  role text not null default 'member' check (role in ('member','leader','admin','pastor')),
  status text not null default 'active' check (status in ('active','inactive')),
  church_location text default '',
  dob date,
  anniversary date,
  address text default '',
  joined_on date default current_date,
  directory_visible boolean not null default false,
  show_phone boolean not null default false,
  show_email boolean not null default false,
  share_dates boolean not null default false,
  photo_url text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.family_members (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  name text not null, relation text, dob date, notes text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.visitors (
  id uuid primary key default gen_random_uuid(),
  name text not null, phone text default '', email text default '',
  first_visit date, location text default '', how_heard text default '',
  status text not null default 'new' check (status in ('new','contacted','visited-again','joined','not-interested')),
  assigned_to text default '', notes text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.followups (
  id uuid primary key default gen_random_uuid(),
  visitor_id uuid not null references public.visitors(id) on delete cascade,
  note text not null, by_name text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'contact',
  name text default '', phone text default '', email text default '', details text default '',
  status text not null default 'new' check (status in ('new','in-progress','done')),
  assigned_to text default '',
  profile_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.prayer_requests (
  id uuid primary key default gen_random_uuid(),
  name text default '', request text not null,
  is_public boolean not null default false,
  status text not null default 'pending' check (status in ('pending','approved','answered','rejected')),
  answered_note text default '',
  profile_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonies (
  id uuid primary key default gen_random_uuid(),
  name text default '', place text default '', text text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  profile_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null, description text default '', starts_at timestamptz not null,
  location text default '', ministry text default '', capacity integer,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete set null,
  name text not null, phone text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.sermons (
  id uuid primary key default gen_random_uuid(),
  title text not null, speaker text default '', preached_on date, category text default 'Sunday',
  video_url text default '', audio_url text default '', notes_url text default '',
  tags text default '', description text default '',
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.media_items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('song','playlist','inspiration','gallery')),
  title text not null, url text not null, description text default '',
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.ministries (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique, name text not null, description text default '',
  leader_name text default '', leader_phone text default '', meeting_info text default '',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.cell_groups (
  id uuid primary key default gen_random_uuid(),
  name text not null, area text not null, landmark text default '',
  leader_name text not null, leader_phone text default '',
  meeting_day text default '', meeting_time text default '',
  is_public boolean not null default true, active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.ministry_members (
  id uuid primary key default gen_random_uuid(),
  ministry_slug text not null,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  cell_group_id uuid references public.cell_groups(id) on delete set null,
  role text not null default 'member' check (role in ('member','leader')),
  joined_on date default current_date,
  created_at timestamptz not null default now(),
  unique (ministry_slug, profile_id)
);

create table if not exists public.outreach_reports (
  id uuid primary key default gen_random_uuid(),
  title text not null, report_date date not null, location text default '', summary text not null,
  people_reached integer, decisions integer, is_public boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  guest_name text default '', service_date date not null, service text not null,
  location text default '', marked_by text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.volunteer_records (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  team text default '', service_date date not null, hours numeric(6,2), notes text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  donor_name text not null, email text default '', phone text default '',
  amount numeric(12,2) not null check (amount > 0),
  fund text not null default 'tithe', method text not null default 'razorpay',
  reference text default '',
  status text not null default 'pending' check (status in ('paid','pending','failed')),
  donated_on date not null default current_date,
  receipt_no text unique,
  created_at timestamptz not null default now()
);
-- A payment reference can only be recorded once (protects against webhook replays).
create unique index if not exists donations_reference_uniq on public.donations (reference) where reference <> '';

create table if not exists public.transparency_reports (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('financial','project')),
  title text not null, period text default '', body text not null,
  goal_amount numeric(12,2), raised_amount numeric(12,2), file_url text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null, body text default '',
  audience text not null default 'public' check (audience in ('public','members','leaders')),
  starts_at timestamptz, ends_at timestamptz,
  "repeat" text not null default 'none' check ("repeat" in ('none','weekly')),
  repeat_day text default '', pinned boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  title text not null, body text default '', is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.monthly_reports (
  id uuid primary key default gen_random_uuid(),
  ministry_slug text not null, month text not null, attendance_avg numeric(8,2),
  summary text not null, highlights text default '', challenges text default '', submitted_by text default '',
  created_at timestamptz not null default now()
);

create index if not exists attendance_date_idx on public.attendance (service_date);
create index if not exists attendance_profile_idx on public.attendance (profile_id);
create index if not exists notifications_profile_idx on public.notifications (profile_id, is_read);
create index if not exists donations_profile_idx on public.donations (profile_id);

-- ============================================================ helper functions
-- security definer so the checks work without looping back through row level security.
create or replace function public.is_staff() returns boolean language sql stable security definer set search_path = public as
$$ select coalesce((select role in ('leader','admin','pastor') and status = 'active' from public.profiles where id = auth.uid()), false) $$;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as
$$ select coalesce((select role in ('admin','pastor') and status = 'active' from public.profiles where id = auth.uid()), false) $$;

-- A new sign-up automatically gets a member profile and a member number such as ZMHC-000012.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, member_no, full_name, email, phone, church_location)
  values (new.id, 'ZMHC-' || lpad(nextval('public.member_seq')::text, 6, '0'),
          coalesce(nullif(new.raw_user_meta_data->>'full_name',''), split_part(new.email,'@',1)), new.email,
          coalesce(new.raw_user_meta_data->>'phone',''), coalesce(new.raw_user_meta_data->>'church_location',''));
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Nobody can promote themselves. Only a pastor/administrator (or you, in the SQL editor) can change role, member number or status.
create or replace function public.guard_profile() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    if new.role is distinct from old.role or new.member_no is distinct from old.member_no or new.status is distinct from old.status or new.id is distinct from old.id then
      raise exception 'Only a pastor or administrator can change role, member number or status';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists guard_profile_trg on public.profiles;
create trigger guard_profile_trg before update on public.profiles for each row execute function public.guard_profile();

-- Paid gifts get a receipt number such as ZMHC-R-0042.
create or replace function public.donation_receipt() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'paid' and new.receipt_no is null then new.receipt_no := 'ZMHC-R-' || lpad(nextval('public.receipt_seq')::text, 4, '0'); end if;
  return new;
end $$;
drop trigger if exists donation_receipt_trg on public.donations;
create trigger donation_receipt_trg before insert or update on public.donations for each row execute function public.donation_receipt();

-- ============================================================ privacy-controlled views
-- Members see each other only if they chose to appear, and phone/email only if they chose to show them.
create or replace view public.directory as
  select id, full_name, photo_url, church_location,
         case when show_phone then phone end as phone, case when show_email then email end as email
  from public.profiles where directory_visible and status = 'active';
create or replace view public.celebrations as
  select full_name, 'birthday'::text as kind, extract(month from dob)::int as month, extract(day from dob)::int as day
    from public.profiles where share_dates and status = 'active' and dob is not null
  union all
  select full_name, 'anniversary'::text, extract(month from anniversary)::int, extract(day from anniversary)::int
    from public.profiles where share_dates and status = 'active' and anniversary is not null;

-- ============================================================ row level security
do $$ declare t text; begin
  foreach t in array array['profiles','family_members','visitors','followups','requests','prayer_requests','testimonies','events','event_registrations','sermons','media_items','ministries','cell_groups','ministry_members','outreach_reports','attendance','volunteer_records','donations','transparency_reports','announcements','notifications','monthly_reports']
  loop execute format('alter table public.%I enable row level security', t); end loop; end $$;

revoke all on all tables in schema public from anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on public.directory, public.celebrations to authenticated;
grant select on public.sermons, public.media_items, public.ministries, public.events, public.cell_groups, public.outreach_reports, public.prayer_requests, public.testimonies, public.announcements to anon;
grant insert on public.visitors, public.requests, public.prayer_requests, public.testimonies, public.event_registrations to anon;
grant execute on function public.is_staff(), public.is_admin() to anon, authenticated;
-- members can only mark their own notifications as read, nothing else on them
revoke update on public.notifications from authenticated;
grant update (is_read) on public.notifications to authenticated;
grant update on public.profiles to authenticated;

-- profiles
create policy profiles_select on public.profiles for select to authenticated using (id = auth.uid() or public.is_staff());
create policy profiles_update on public.profiles for update to authenticated using (id = auth.uid() or public.is_admin()) with check (id = auth.uid() or public.is_admin());
-- family
create policy family_all on public.family_members for all to authenticated using (profile_id = auth.uid() or public.is_staff()) with check (profile_id = auth.uid() or public.is_staff());
-- visitors and follow-ups
create policy visitors_insert on public.visitors for insert to anon, authenticated with check (status = 'new');
create policy visitors_staff on public.visitors for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy followups_staff on public.followups for all to authenticated using (public.is_staff()) with check (public.is_staff());
-- requests inbox
create policy requests_insert on public.requests for insert to anon, authenticated with check (status = 'new' and (profile_id is null or profile_id = auth.uid()));
create policy requests_select on public.requests for select to authenticated using (profile_id = auth.uid() or public.is_staff());
create policy requests_staff on public.requests for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy requests_delete on public.requests for delete to authenticated using (public.is_staff());
-- prayer requests and testimonies: public can submit (pending only) and read approved ones
create policy prayer_insert on public.prayer_requests for insert to anon, authenticated with check (status = 'pending' and (profile_id is null or profile_id = auth.uid()));
create policy prayer_select on public.prayer_requests for select to anon, authenticated using ((is_public and status in ('approved','answered')) or profile_id = auth.uid() or public.is_staff());
create policy prayer_staff on public.prayer_requests for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy prayer_delete on public.prayer_requests for delete to authenticated using (public.is_staff());
create policy testi_insert on public.testimonies for insert to anon, authenticated with check (status = 'pending' and (profile_id is null or profile_id = auth.uid()));
create policy testi_select on public.testimonies for select to anon, authenticated using (status = 'approved' or profile_id = auth.uid() or public.is_staff());
create policy testi_staff on public.testimonies for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy testi_delete on public.testimonies for delete to authenticated using (public.is_staff());
-- events
create policy events_select on public.events for select to anon, authenticated using (is_public or auth.uid() is not null);
create policy events_staff on public.events for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy evreg_insert on public.event_registrations for insert to anon, authenticated with check (profile_id is null or profile_id = auth.uid());
create policy evreg_select on public.event_registrations for select to authenticated using (profile_id = auth.uid() or public.is_staff());
create policy evreg_delete on public.event_registrations for delete to authenticated using (profile_id = auth.uid() or public.is_staff());
-- media: public sees published; pastors/administrators manage
create policy sermons_select on public.sermons for select to anon, authenticated using (is_published or public.is_staff());
create policy sermons_admin on public.sermons for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy media_select on public.media_items for select to anon, authenticated using (is_published or public.is_staff());
create policy media_admin on public.media_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
-- ministries and cell groups
create policy ministries_select on public.ministries for select to anon, authenticated using (active or public.is_staff());
create policy ministries_admin on public.ministries for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy cells_select on public.cell_groups for select to anon, authenticated using ((is_public and active) or (active and auth.uid() is not null) or public.is_staff());
create policy cells_staff on public.cell_groups for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy mm_select on public.ministry_members for select to authenticated using (profile_id = auth.uid() or public.is_staff());
create policy mm_insert on public.ministry_members for insert to authenticated with check ((profile_id = auth.uid() and role = 'member') or public.is_staff());
create policy mm_update on public.ministry_members for update to authenticated using (profile_id = auth.uid() or public.is_staff()) with check ((profile_id = auth.uid() and role = 'member') or public.is_staff());
create policy mm_delete on public.ministry_members for delete to authenticated using (profile_id = auth.uid() or public.is_staff());
create policy outreach_select on public.outreach_reports for select to anon, authenticated using (is_public or public.is_staff());
create policy outreach_staff on public.outreach_reports for all to authenticated using (public.is_staff()) with check (public.is_staff());
-- attendance and volunteering
create policy att_select on public.attendance for select to authenticated using (profile_id = auth.uid() or public.is_staff());
create policy att_insert on public.attendance for insert to authenticated with check ((profile_id = auth.uid() and marked_by = 'self') or public.is_staff());
create policy att_staff_update on public.attendance for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy att_staff_delete on public.attendance for delete to authenticated using (public.is_staff());
create policy vol_select on public.volunteer_records for select to authenticated using (profile_id = auth.uid() or public.is_staff());
create policy vol_insert on public.volunteer_records for insert to authenticated with check (profile_id = auth.uid() or public.is_staff());
create policy vol_staff_update on public.volunteer_records for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy vol_staff_delete on public.volunteer_records for delete to authenticated using (public.is_staff());
-- giving: members see their own gifts; only pastors/administrators (and the payment webhook) write
create policy don_select on public.donations for select to authenticated using (profile_id = auth.uid() or public.is_admin());
create policy don_admin on public.donations for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy trans_select on public.transparency_reports for select to authenticated using (true);
create policy trans_admin on public.transparency_reports for all to authenticated using (public.is_admin()) with check (public.is_admin());
-- announcements and notifications
create policy ann_select on public.announcements for select to anon, authenticated using (audience = 'public' or (audience = 'members' and auth.uid() is not null) or (audience = 'leaders' and public.is_staff()) or public.is_admin());
create policy ann_admin on public.announcements for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy notif_select on public.notifications for select to authenticated using (profile_id = auth.uid() or public.is_admin());
create policy notif_update on public.notifications for update to authenticated using (profile_id = auth.uid()) with check (profile_id = auth.uid());
create policy notif_insert on public.notifications for insert to authenticated with check (public.is_admin());
create policy notif_delete on public.notifications for delete to authenticated using (profile_id = auth.uid() or public.is_admin());
create policy mr_staff on public.monthly_reports for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- ============================================================ file storage (sermon notes, audio, photos)
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
create policy media_read on storage.objects for select using (bucket_id = 'media');
create policy media_upload on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy media_change on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
create policy media_remove on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- ============================================================ starter content
insert into public.sermons (title, speaker, preached_on, category, video_url, tags, description, is_published) values
  ('Latest Live Service', '', null, 'Sunday', 'https://www.youtube.com/live/EQY-RG33x80', 'live, service', 'The most recent live service from Zion Miracle Harvest Church.', true),
  ('Sunday Worship Service', '', null, 'Sunday', 'https://www.youtube.com/live/5i1TR1RPFsg', 'worship, service', 'Worship service recording.', true),
  ('Sunday Worship Service', '', null, 'Sunday', 'https://www.youtube.com/live/4IunHOL72lg', 'worship, service', 'Worship service recording.', true),
  ('Church Service', '', null, 'Sunday', 'https://www.youtube.com/live/1bEwH1fo_o0', 'service', 'Church service recording.', true),
  ('Worship Service', '', null, 'Sunday', 'https://www.youtube.com/live/Kz8j2wjH5j8', 'worship, service', 'Worship service recording.', true);

-- ============================================================ after you sign up on the website: make yourself the first administrator
-- Replace the email, then run this single line in the SQL editor:
--   update public.profiles set role = 'pastor' where email = 'you@example.com';
--
-- Optional: send birthday greetings automatically every morning (needs the pg_cron extension, Database > Extensions):
--   select cron.schedule('zion-greetings', '30 0 * * *', $$
--     insert into public.notifications (profile_id, title, body)
--     select id, 'Happy birthday, ' || split_part(full_name,' ',1) || '!', 'Zion Miracle Harvest Church is praying for you today.'
--     from public.profiles where status = 'active' and dob is not null
--       and to_char(dob,'MM-DD') = to_char(now() at time zone 'Asia/Kolkata','MM-DD')
--       and not exists (select 1 from public.notifications n where n.profile_id = profiles.id and n.created_at::date = current_date and n.title like 'Happy birthday%') $$);
