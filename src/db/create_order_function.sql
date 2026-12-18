create or replace function create_order(
    p_customer_id int,
    p_customer_name text,
    p_status text,
    p_total numeric
)
returns jsonb
langueage plpgsql
as $$
declare
v_customer_id int:=p_customer_id;
v_customer jsonb:=null;
v_order orders;

begin
if v_customer_id is null then
insert into customers (name)
values (p_customer_name)
returning id, to_jsonb(customers) into v_customer_id, v_customer;
end if;

insert into orders (customer_id, status, total)
values (v_customer_id, p_status, p_total)
returning * into v_order;

return jsonb_build_object(
    'order', to_jsonb(v_order),
    'customer', v_customer,
);

end;
$$;

revoke execute on function create_order(int, text, text, numeric) from public, anon, authenticated;
grant execute on function create_order(int, text, text, numeric) to service_role;