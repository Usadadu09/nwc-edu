/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  handleGetMany,
  handleCreate,
  handleUpdate,
  handleDelete,
} from "@/lib/api-helpers";

export async function GET(req: NextRequest) {
  return handleGetMany(req, (prisma as any).accreditation, {
    searchFields: ["name"],
    defaultSort: { sortOrder: "asc" },
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, logo, website, sortOrder } = body;

  if (!name)
    return Response.json({ error: "Name is required" }, { status: 400 });

  return handleCreate(
    { name, logo, website, sortOrder },
    (prisma as any).accreditation,
    {
      revalidatePaths: ["/dashboard/accreditations"],
    }
  );
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, ...data } = body;

  if (!id) return Response.json({ error: "ID is required" }, { status: 400 });

  return handleUpdate(id, data, (prisma as any).accreditation, {
    revalidatePaths: ["/dashboard/accreditations"],
  });
}

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const { id } = body;

  if (!id) return Response.json({ error: "ID is required" }, { status: 400 });

  return handleDelete(id, (prisma as any).accreditation, {
    revalidatePaths: ["/dashboard/accreditations"],
  });
}
