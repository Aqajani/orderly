insert into customers (name)
values   
  ('Alex Morgan'),
  ('Sarah Chen'),
  ('David Lee'),
  ('Bruce Lee'),
  ('Margarite Banner');

insert into orders (id, customer_id, status, total, created_at)
values
  (1, 'Completed', 240, '2026-10-12'),
  (2, 'Processing', 125, '2026-10-13'),
  (3, 'Pending', 380, '2026-10-14'),
  (4, 'Cancelled', 380, '2026-10-14'),
  (5, 'Completed', 380, '2026-10-15'),
  (1, 'Pending', 880, '2026-10-15');