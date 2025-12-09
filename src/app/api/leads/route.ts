import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleGetMany } from "@/lib/api-helpers";

function getModel(type?: string) {
  switch (type) {
    case "lead":
      return prisma.lead;
    case "offer":
      return prisma.offerRequest;
    case "recommendation":
      return prisma.recommendation;
    default:
      return null;
  }
}

export async function GET(req: NextRequest) {
  const type = req.nextUrl.searchParams.get("type") || "lead";
  const model = getModel(type);
  if (!model) return Response.json({ error: "Invalid type" }, { status: 400 });
  return handleGetMany(req, model as any, { defaultSort: { id: "desc" } });
}

export async function POST(req: NextRequest) {
  const type = req.nextUrl.searchParams.get("type") || "lead";
  const model = getModel(type);
  if (!model) return Response.json({ error: "Invalid type" }, { status: 400 });
  const data = await req.json();
  const created = await (model as any).create({ data });
  return Response.json(created, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const type = req.nextUrl.searchParams.get("type") || "lead";
  const model = getModel(type);
  if (!model) return Response.json({ error: "Invalid type" }, { status: 400 });
  const body = await req.json();
  const { id, ...data } = body;
  if (!id) return Response.json({ error: "ID is required" }, { status: 400 });
  const updated = await (model as any).update({ where: { id }, data });
  return Response.json(updated);
}

export async function DELETE(req: NextRequest) {
  const type = req.nextUrl.searchParams.get("type") || "lead";
  const model = getModel(type);
  if (!model) return Response.json({ error: "Invalid type" }, { status: 400 });
  const { id } = await req.json();
  if (!id) return Response.json({ error: "ID is required" }, { status: 400 });
  await (model as any).delete({ where: { id } });
  return new Response(null, { status: 204 });
}
