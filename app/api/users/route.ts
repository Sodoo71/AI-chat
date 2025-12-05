import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  const users = await prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
  return NextResponse.json(users);
};

export const POST = async (req: NextRequest) => {
  const { email, password, name } = await req.json();
  // In real app, hash password
  const user = await prisma.user.create({
    data: {
      email,
      password, // hash it
      name,
    },
  });
  return NextResponse.json(user);
};
