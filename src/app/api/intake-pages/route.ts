import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleGetMany } from "@/lib/api-helpers";

export async function GET(req: NextRequest) {
  return handleGetMany(req, prisma.intakePage, {
    searchFields: ["title"],
    defaultSort: { updatedAt: "desc" },
    include: { destination: true },
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    destinationId,
    intake,
    title,
    description,
    heroMedia,
    eligibility,
    timelineJson,
    ctaLabel,
    ctaUrl,
  } = body;
  if (!destinationId || !intake || !title)
    return Response.json(
      { error: "destinationId, intake, title are required" },
      { status: 400 }
    );

  const created = await prisma.intakePage.create({
    data: {
      destinationId,
      intake,
      title,
      description,
      heroMedia,
      eligibility,
      timelineJson,
      ctaLabel,
      ctaUrl,
    },
  });
  return Response.json(created, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, ...data } = body;
  if (!id) return Response.json({ error: "ID is required" }, { status: 400 });
  const updated = await prisma.intakePage.update({
    where: { id },
    data,
  });
  return Response.json(updated);
}

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const { id } = body;
  if (!id) return Response.json({ error: "ID is required" }, { status: 400 });
  await prisma.intakePage.delete({ where: { id } });
  return new Response(null, { status: 204 });
}
