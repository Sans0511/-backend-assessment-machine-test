import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const customerName = searchParams.get("name"?.trim());

    console.log({ customerName });

    const result = await prisma.customers.findMany({
      where: {
        name: {
          contains: customerName ?? undefined,
          mode: "insensitive",
        },
      },
    });
    return NextResponse.json({ data: result }, { status: 200 });
  } catch (error) {
    console.error({ error });
    return NextResponse.json(error, { status: 500 });
  }
}
