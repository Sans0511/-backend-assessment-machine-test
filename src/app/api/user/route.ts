import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const result = await prisma.user.findMany();
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error({ error });
    return NextResponse.json(error, { status: 500 });
  }
}

export async function POST(requset: Request) {
  try {
    const { name, email } = await requset.json();
    const result = await prisma.user.create({
      data: { name, email },
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error({ error });
    return NextResponse.json(error, { status: 500 });
  }
}
