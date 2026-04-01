import { NextResponse } from "next/server";
import { getProducts } from "@/src/features/product/api/getProducts";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page")) || 1;

  const data = await getProducts(page);

  return NextResponse.json(data);
}
