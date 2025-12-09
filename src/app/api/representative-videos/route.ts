import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleGetMany } from "@/lib/api-helpers";

export async function GET(req: NextRequest) {
  return handleGetMany(req, prisma.representativeVideo, {
    searchFields: ["title"],
    defaultSort: { createdAt: "desc" },
    include: {
      countries: { include: { country: true } },
      destinations: { include: { destination: true } },
      universities: { include: { university: true } },
    },
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { title, url, thumbnail, countryIds, destinationIds, universityIds } =
    body;
  if (!title || !url)
    return Response.json(
      { error: "Title and url are required" },
      { status: 400 }
    );

  const created = await prisma.representativeVideo.create({
    data: {
      title,
      url,
      thumbnail,
      countries: countryIds?.length
        ? { create: (countryIds as string[]).map((id) => ({ countryId: id })) }
        : undefined,
      destinations: destinationIds?.length
        ? {
            create: (destinationIds as string[]).map((id) => ({
              destinationId: id,
            })),
          }
        : undefined,
      universities: universityIds?.length
        ? {
            create: (universityIds as string[]).map((id) => ({
              universityId: id,
            })),
          }
        : undefined,
    },
    include: {
      countries: { include: { country: true } },
      destinations: { include: { destination: true } },
      universities: { include: { university: true } },
    },
  });
  return Response.json(created, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const {
    id,
    title,
    url,
    thumbnail,
    countryIds = [],
    destinationIds = [],
    universityIds = [],
  } = body;

  if (!id) return Response.json({ error: "ID is required" }, { status: 400 });

  console.log("Updating representative video:", {
    countryIds,
    destinationIds,
    universityIds,
  });

  const updated = await prisma.$transaction(async (tx) => {
    // Clear existing relations
    await tx.representativeVideoCountry.deleteMany({
      where: { representativeVideoId: id },
    });
    await tx.representativeVideoDestination.deleteMany({
      where: { representativeVideoId: id },
    });
    await tx.representativeVideoUniversity.deleteMany({
      where: { representativeVideoId: id },
    });

    // Update main record
    const result = await tx.representativeVideo.update({
      where: { id },
      data: {
        title,
        url,
        thumbnail,
      },
      include: {
        countries: { include: { country: true } },
        destinations: { include: { destination: true } },
        universities: { include: { university: true } },
      },
    });

    // Recreate relations separately to ensure they save
    if (countryIds.length) {
      await tx.representativeVideoCountry.createMany({
        data: countryIds.map((countryId: string) => ({
          representativeVideoId: id,
          countryId,
        })),
      });
    }

    if (destinationIds.length) {
      await tx.representativeVideoDestination.createMany({
        data: destinationIds.map((destinationId: string) => ({
          representativeVideoId: id,
          destinationId,
        })),
      });
    }

    if (universityIds.length) {
      await tx.representativeVideoUniversity.createMany({
        data: universityIds.map((universityId: string) => ({
          representativeVideoId: id,
          universityId,
        })),
      });
    }

    // Return final updated version with fresh relations
    return tx.representativeVideo.findUnique({
      where: { id },
      include: {
        countries: { include: { country: true } },
        destinations: { include: { destination: true } },
        universities: { include: { university: true } },
      },
    });
  });

  return Response.json(updated);
}

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const { id } = body;
  if (!id) return Response.json({ error: "ID is required" }, { status: 400 });
  await prisma.representativeVideo.delete({ where: { id } });
  return new Response(null, { status: 204 });
}
