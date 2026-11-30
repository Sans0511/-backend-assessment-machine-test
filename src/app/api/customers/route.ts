import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const result = await prisma.customers.findMany({
      include: {
        orders: true,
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
    const { name, email, phone } = await request.json();
    if (!name || !email || !phone)
      return NextResponse.json({ error: "Invalid Payload" }, { status: 400 });
    const result = await prisma.customers.create({
      data: { name, email, phone },
    });
    return NextResponse.json({ data: result }, { status: 201 });
  } catch (error) {
    console.error({ error });
    return NextResponse.json(error, { status: 400 });
  }
}
