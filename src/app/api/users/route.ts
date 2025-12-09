import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleGetMany, handleUpdate, handleDelete } from "@/lib/api-helpers";
import bcrypt from "bcrypt";

export async function GET(req: NextRequest) {
  return handleGetMany(req, prisma.user, {
    searchFields: ["name", "email"],
    defaultSort: { createdAt: "desc" },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      updatedAt: true,
      // Exclude password
    },
  });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, password, ...data } = body;

  if (!id) {
    return Response.json({ error: "ID is required" }, { status: 400 });
  }

  // Hash password if provided
  if (password) {
    data.password = await bcrypt.hash(password, 12);
  }

  return handleUpdate(id, data, prisma.user, {
    revalidatePaths: ["/dashboard/users"],
  });
}

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const { id } = body;

  if (!id) {
    return Response.json({ error: "ID is required" }, { status: 400 });
  }

  return handleDelete(id, prisma.user, {
    revalidatePaths: ["/dashboard/users"],
  });
}
