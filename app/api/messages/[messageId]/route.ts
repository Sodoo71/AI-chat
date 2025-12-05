import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const DELETE = async (
  req: NextRequest,
  { params }: { params: Promise<{ messageId: string }> }
) => {
  const { messageId } = await params;

  try {
    await prisma.message.delete({
      where: { id: messageId },
    });
    return NextResponse.json({ message: "Message deleted" });
  } catch (error) {
    console.error("Failed to delete message:", error);
    return NextResponse.json(
      { message: "Failed to delete message" },
      { status: 500 }
    );
  }
};
