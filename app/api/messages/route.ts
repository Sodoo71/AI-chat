import { Prisma } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  const messages = await prisma.message.findMany({
    include: {
      character: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
  return NextResponse.json(messages);
};
