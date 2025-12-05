import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  const { email, password, name } = await req.json();

  try {
    const user = await prisma.user.create({
      data: {
        email,
        password, // In real app, hash this
        name,
      },
    });
    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }
};
