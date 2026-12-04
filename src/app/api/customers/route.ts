import { NextResponse } from "next/server";
import { customers } from "@/data/customers";

export async function GET() {
  return NextResponse.json(customers, { status: 200 });
}
