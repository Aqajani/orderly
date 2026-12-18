create table orders(
    id int generated always as identity primary key,
    customer_id int not null references customers (id) ,
    status text default 'Pending' check( status in ('Pending','Processing','Completed','Cancelled')),
    total numeric(10,2) not null check(total>=0),
    created_at timestamptz not null default now()
);
alter table orders enable row level security;