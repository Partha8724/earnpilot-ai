create extension if not exists "pgcrypto";

create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  title text,
  email text unique not null,
  company text,
  bio text,
  experience_level text not null default 'Intermediate',
  hourly_rate numeric(10,2) not null default 0,
  plan_tier text not null default 'Free',
  skills text[] not null default '{}',
  preferred_categories text[] not null default '{}',
  portfolio_links text[] not null default '{}',
  location text,
  availability text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists jobs (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  title text not null,
  company text not null,
  platform text not null,
  category text not null,
  status text not null default 'New',
  budget numeric(10,2) not null default 0,
  description text not null default '',
  keywords text[] not null default '{}',
  skills text[] not null default '{}',
  experience_level text not null default 'Intermediate',
  match_percentage integer not null default 0,
  match_reason text,
  missing_skills text[] not null default '{}',
  next_action text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists proposals (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  job_id uuid references jobs(id) on delete set null,
  client_id uuid,
  title text not null,
  tone text not null default 'Strategic',
  content text not null,
  status text not null default 'Draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  name text not null,
  company text not null,
  email text,
  phone text,
  notes text,
  category text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  client_id uuid references clients(id) on delete set null,
  job_id uuid references jobs(id) on delete set null,
  title text not null,
  description text not null default '',
  status text not null default 'Backlog',
  value_amount numeric(10,2) not null default 0,
  due_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists project_tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  title text not null,
  status text not null default 'Todo',
  completed boolean not null default false,
  assignee text,
  due_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  client_id uuid references clients(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  title text not null,
  payment_type text not null,
  amount numeric(10,2) not null default 0,
  paid_amount numeric(10,2) not null default 0,
  due_date date,
  status text not null default 'Pending',
  reminder_text text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists invoices (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  client_id uuid references clients(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  payment_id uuid references payments(id) on delete set null,
  invoice_number text not null unique,
  amount numeric(10,2) not null default 0,
  status text not null default 'Draft',
  content text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists activity_logs (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  title text not null,
  description text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists jobs_profile_id_idx on jobs(profile_id);
create index if not exists proposals_profile_id_idx on proposals(profile_id);
create index if not exists clients_profile_id_idx on clients(profile_id);
create index if not exists projects_profile_id_idx on projects(profile_id);
create index if not exists project_tasks_project_id_idx on project_tasks(project_id);
create index if not exists payments_profile_id_idx on payments(profile_id);
create index if not exists invoices_profile_id_idx on invoices(profile_id);
create index if not exists activity_logs_profile_id_idx on activity_logs(profile_id);
