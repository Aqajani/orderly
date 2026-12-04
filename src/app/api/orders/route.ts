import { NextResponse } from "next/server";
import { orders } from "@/data/orders";
import { customers } from "@/data/customers";
import { Customer, NewOrderData, Order, STATUSES } from "@/types/type";

let nextId: number = 1007; //Known limitation
let nextCustomerId: number = 6; //Known limitation

export async function GET() {
  return NextResponse.json(orders, { status: 200 });
}

export async function POST(request: Request) {
  const body: NewOrderData = await request.json(); //Known limitation

  const customerNames = new Map(customers.map((c) => [c.id, c.name]));
  const isNew = body.customerId === "new";
  const existingName = customerNames.get(body.customerId);
  const name = isNew
    ? typeof body.name === "string"
      ? body.name.trim()
      : ""
    : existingName || "";

  if (!isNew && !existingName) {
    return NextResponse.json(
      { error: "Customer was not found" },
      { status: 404 },
    );
  }

  const conditions = {
    isNameValid: /^[\p{L} ]+$/u.test(name),
    isStatusValid: STATUSES.includes(body.status),
    isTotalValid:
      typeof body.total === "number" &&
      Number.isFinite(body.total) &&
      body.total >= 0,
  };

  if (
    !conditions.isNameValid ||
    !conditions.isStatusValid ||
    !conditions.isTotalValid
  ) {
    return NextResponse.json(
      { error: "Invalid order input or inputs" },
      { status: 400 },
    );
  } //early return

  if (existingName) {
    const newOrder: Order = {
      id: String(nextId++),
      customerId: body.customerId,
      status: body.status,
      date: new Date().toISOString(),
      total: body.total,
    };
    orders.push(newOrder);
    return NextResponse.json({ newOrder, newCustomer: null }, { status: 201 });
  }

  const newCustomer: Customer = {
    id: `c${nextCustomerId++}`,
    name: name,
  };
  customers.push(newCustomer);

  const newOrder: Order = {
    id: String(nextId++),
    customerId: newCustomer.id,
    status: body.status,
    date: new Date().toISOString(),
    total: body.total,
  };
  orders.push(newOrder);
  return NextResponse.json({ newOrder, newCustomer }, { status: 201 });
}
