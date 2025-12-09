/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleGetMany, handleDelete } from "@/lib/api-helpers";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const countryId = url.searchParams.get("countryId");
  const countrySlug = url.searchParams.get("countrySlug");

  const where: any = {};
  if (countryId) {
    where.countries = { some: { countryId } };
  } else if (countrySlug) {
    where.countries = { some: { country: { slug: countrySlug } } };
  }

  return handleGetMany(req, prisma.destination, {
    searchFields: ["name", "slug"],
    where,
    defaultSort: { createdAt: "desc" },
    include: {
      countries: { include: { country: true } },
    },
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    name,
    slug,
    countryIds,
    metaTitle,
    metaDescription,
    metaKeywords,
    heroTitle,
    heroSubtitle,
    whyChoose,
    topUniversities,
    campusAndCommunity,
    destinationLife,
  } = body;

  if (!name || !slug || !countryIds.length) {
    return Response.json(
      { error: "Name, slug and at least one country are required" },
      { status: 400 }
    );
  }

  try {
    const created = await prisma.destination.create({
      data: {
        name,
        slug,
        metaTitle,
        metaDescription,
        metaKeywords,
        heroTitle,
        heroSubtitle,
        whyChoose,
        topUniversities,
        campusAndCommunity,
        destinationLife,
        countries:
          countryIds && Array.isArray(countryIds)
            ? {
                create: countryIds.map((cid: string) => ({ countryId: cid })),
              }
            : undefined,
      }  ,
    });

    return Response.json(created, { status: 201 });
  } catch (error: any) {
    console.error(error);
    return Response.json(
      { error: error.message || "Failed to create destination" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, countryIds, ...data } = body;

  if (!id) {
    return Response.json({ error: "ID is required" }, { status: 400 });
  }

  try {
    const updated = await prisma.$transaction(async (tx) => {
      const dest = await tx.destination.update({
        where: { id },
        data,
      });

      if (Array.isArray(countryIds)) {
        // Sync countries
        const existing = await tx.destinationCountry.findMany({
          where: { destinationId: id },
          select: { countryId: true },
        });
        const existingIds = new Set(existing.map((e) => e.countryId));

        const toCreate = countryIds.filter(
          (cid: string) => !existingIds.has(cid)
        );
        const toDelete = [...existingIds].filter(
          (cid) => !countryIds.includes(cid)
        );

        if (toCreate.length) {
          await tx.destinationCountry.createMany({
            data: toCreate.map((cid) => ({
              destinationId: id,
              countryId: cid,
            })),
            skipDuplicates: true,
          });
        }
        if (toDelete.length) {
          await tx.destinationCountry.deleteMany({
            where: { destinationId: id, countryId: { in: toDelete } },
          });
        }
      }

      return dest;
    });

    return Response.json(updated);
  } catch (error: any) {
    console.error(error);
    return Response.json(
      { error: error.message || "Failed to update destination" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const { id } = body;

  if (!id) {
    return Response.json({ error: "ID is required" }, { status: 400 });
  }

  return handleDelete(id, prisma.destination, {
    revalidatePaths: ["/dashboard/destinations"],
  });
}
