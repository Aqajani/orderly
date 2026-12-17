import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { Customer } from "@/types/type";
import { toCustomers } from "@/lib/mappers";

export async function GET() {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .order("id");
  if (error) {
    console.error("Failed to fetch customers: ", error);
    return NextResponse.json(
      { error: "Failed to fetch customers" },
      { status: 500 },
    );
  }
  const customers: Customer[] = toCustomers(data);
  return NextResponse.json(customers, { status: 200 });
}
