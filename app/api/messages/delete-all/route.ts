import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const DELETE = async () => {
  try {
    await prisma.message.deleteMany({});
    return NextResponse.json({ message: "All messages deleted" });
  } catch (error) {
    console.error("Failed to delete all messages:", error);
    return NextResponse.json(
      { message: "Failed to delete all messages" },
      { status: 500 }
    );
  }
};
