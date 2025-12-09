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
  return handleGetMany(req, (prisma as any).career, {
    searchFields: ["title", "slug", "location", "jobType"],
    defaultSort: { createdAt: "desc" },
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    title,
    slug,
    location,
    jobType,
    description,
    requirements,
    applyUrl,
    isActive,
  } = body;

  if (!title || !slug)
    return Response.json(
      { error: "Title and slug are required" },
      { status: 400 }
    );

  return handleCreate(
    {
      title,
      slug,
      location,
      jobType,
      description,
      requirements,
      applyUrl,
      isActive,
    },
    (prisma as any).career,
    { uniqueField: "slug", revalidatePaths: ["/dashboard/careers"] }
  );
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, ...data } = body;

  if (!id) return Response.json({ error: "ID is required" }, { status: 400 });

  return handleUpdate(id, data, (prisma as any).career, {
    revalidatePaths: ["/dashboard/careers"],
  });
}

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const { id } = body;

  if (!id) return Response.json({ error: "ID is required" }, { status: 400 });

  return handleDelete(id, (prisma as any).career, {
    revalidatePaths: ["/dashboard/careers"],
  });
}
