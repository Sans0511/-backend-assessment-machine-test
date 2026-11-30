import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const result = await prisma.categories.findMany({
      include: {
        products: true,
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
    const { name, description } = await request.json();
    if (!name)
      return NextResponse.json({ error: "Invalid Payload" }, { status: 400 });
    const result = await prisma.categories.create({
      data: { name, description },
    });
    return NextResponse.json({ data: result }, { status: 201 });
  } catch (error) {
    console.error({ error });
    return NextResponse.json(error, { status: 400 });
  }
}

export async function DELETE() {
  try {
    const result = await prisma.categories.deleteMany({
      where: {
        products: { none: {} },
      },
    });
    return NextResponse.json({ data: result }, { status: 200 });
  } catch (error) {
    console.error({ error });
    return NextResponse.json(error, { status: 400 });
  }
}
