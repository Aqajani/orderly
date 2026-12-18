import { NextResponse } from "next/server";
import { Customer, NewOrderData, Order, STATUSES } from "@/types/type";
import { supabase } from "@/lib/supabase";
import { toOrders, toOrder, toCustomer } from "@/lib/mappers";
import { getDbError } from "@/lib/db-errors";

export async function GET() {
  const { data, error } = await supabase.from("orders").select("*").order("id");
  if (error) {
    console.error("Failed to fetch orders: ", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 },
    );
  }
  const orders: Order[] = toOrders(data);
  return NextResponse.json(orders, { status: 200 });
}

export async function POST(request: Request) {
  let body: NewOrderData;
  try {
    body = await request.json();
  } catch (error) {
    return NextResponse.json({ error: "Request is not json" }, { status: 400 });
  }
  if (body === null) {
    return NextResponse.json({ error: "Request is empty" }, { status: 400 });
  }

  const isNew = body.customerId === "new";
  const customerId = isNew ? null : Number(body.customerId);
  const isIdValid = /^\d+$/.test(body.customerId);
  if (!isNew && !isIdValid) {
    return NextResponse.json({ error: "Invalid Customer ID" }, { status: 400 });
  }

  const name = isNew && typeof body.name === "string" ? body.name.trim() : "";
  const isNameValid = /^[\p{L} ]+$/u.test(name);
  if (isNew && !isNameValid) {
    return NextResponse.json({ error: "Invalid Name" }, { status: 400 });
  }

  const isStatusValid = STATUSES.includes(body.status);
  if (!isStatusValid) {
    return NextResponse.json({ error: "Invalid Status" }, { status: 400 });
  }

  const isTotalValid =
    typeof body.total === "number" &&
    Number.isFinite(body.total) &&
    body.total >= 0;
  if (!isTotalValid) {
    return NextResponse.json({ error: "Invalid Total" }, { status: 400 });
  }

  const { data, error } = await supabase.rpc("create_order", {
    p_customer_id: customerId,
    p_customer_name: isNew ? name : null,
    p_status: body.status,
    p_total: body.total,
  });
  if (error) {
    console.error(error);
    const { message, statusCode } = getDbError(error.code);
    return NextResponse.json({ error: message }, { status: statusCode });
  }

  const newOrder: Order = toOrder(data.order);
  const newCustomer: Customer | null = !data.customer
    ? null
    : toCustomer(data.customer);
  return NextResponse.json({ newOrder, newCustomer }, { status: 201 });
}