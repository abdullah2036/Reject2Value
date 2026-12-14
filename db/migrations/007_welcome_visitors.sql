-- Visitors who claimed a ticket on the exhibition page (/welcome). Email is optional.
create table if not exists welcome_visitors (
  id bigserial primary key,
  name text not null,
  email text,
  lang text not null default 'ar' check (lang in ('ar', 'en')),
  created_at timestamptz not null default now()
);
create index if not exists welcome_visitors_created_idx on welcome_visitors (created_at desc);
alter table welcome_visitors enable row level security;
