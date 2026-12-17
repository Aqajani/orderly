import { NextResponse } from "next/server";
import { Order, Status, STATUSES } from "@/types/type";
import { supabase } from "@/lib/supabase";
import { toOrder } from "@/lib/mappers";
import { getDbError } from "@/lib/db-errors";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const isIdValid = /^\d+$/.test(id);
  if (!isIdValid) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  let body: { status: Status };
  try {
    body = await request.json();
  } catch (error) {
    return NextResponse.json({ error: "Request is not json" }, { status: 400 });
  }
  if (body === null) {
    return NextResponse.json({ error: "Request is empty" }, { status: 400 });
  }
  if (!STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("orders")
    .update({ status: body.status })
    .eq("id", id)
    .select();
  if (error) {
    console.error(error);
    const { message, statusCode } = getDbError(error.code);
    return NextResponse.json({ error: message }, { status: statusCode });
  }
  if (data?.length === 0) {
    return NextResponse.json(
      { error: "Order wasn't found for updating" },
      { status: 404 },
    );
  }
  const order: Order = toOrder(data[0]);
  return NextResponse.json(order, { status: 200 });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const isIdValid = /^\d+$/.test(id);
  if (!isIdValid) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("orders")
    .delete()
    .eq("id", id)
    .select();
  if (error) {
    console.error(error);
    const { message, statusCode } = getDbError(error.code);
    return NextResponse.json({ error: message }, { status: statusCode });
  }
  if (data?.length === 0) {
    return NextResponse.json(
      { error: "Order wasn't found for deleting" },
      { status: 404 },
    );
  }
  return NextResponse.json(null, { status: 204 });
}