create table customers (
    id int generated always as identity primary key,
    name text not null,
    created_at timestamptz not null default now()
);
alter table customers enable row level security;