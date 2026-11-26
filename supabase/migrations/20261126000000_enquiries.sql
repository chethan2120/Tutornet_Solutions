-- Contact and careers form submissions, written only by the send-enquiry Edge Function.
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('contact', 'careers')),
  name text not null,
  email text not null,
  phone text not null check (phone ~ '^[0-9]{10}$'),
  fields jsonb not null,
  page text,
  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);

-- No public access: the Edge Function uses the service role, browsers get nothing.
alter table public.enquiries enable row level security;
