import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const sevenDaysAgoTimestamp = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const result = await prisma.orders.findMany({
      where: {
        status: "PENDING",
        createdAt: {
          lt: new Date(sevenDaysAgoTimestamp),
        },
      },
    });
    return NextResponse.json({ data: result }, { status: 200 });
  } catch (error) {
    console.error({ error });
    return NextResponse.json(error, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { customer_id, total_amount, status } = await request.json();
    if (!customer_id || !total_amount || !status)
      return NextResponse.json({ error: "Invalid Payload" }, { status: 400 });
    const result = await prisma.orders.create({
      data: { customer_id, total_amount, status },
    });
    return NextResponse.json({ data: result }, { status: 201 });
  } catch (error) {
    console.error({ error });
    return NextResponse.json(error, { status: 400 });
  }
}
