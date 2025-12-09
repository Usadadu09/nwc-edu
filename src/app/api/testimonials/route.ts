/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleGetMany, handleDelete } from "@/lib/api-helpers";

export async function GET(req: NextRequest) {
  return handleGetMany(req, prisma.review, {
    searchFields: ["name", "message"],
    defaultSort: { createdAt: "desc" },
    include: {
      countries: { include: { country: true } },
      country: true,
      destination: true,
    },
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    reviewType = "STUDENT",
    name,
    message,
    image,
    rating,
    url,
    publishedAt,
    countryIds,
    destinationIds,
    universityIds,
    countryId,
    destinationId,
  } = body;

  if (!name || !message) {
    return Response.json(
      { error: "Name and message are required" },
      { status: 400 }
    );
  }

  try {
    const review = await prisma.review.create({
      data: {
        reviewType: reviewType as "GMB" | "STUDENT" | "OTHER",
        name,
        message,
        image: image || null,
        rating: rating ? parseInt(rating) : null,
        url: url || null,
        publishedAt: publishedAt ? new Date(publishedAt) : null,
        countryId: countryId || null,
        destinationId: destinationId || null,
        countries: countryIds?.length
          ? {
              create: (countryIds || []).map((countryId: string) => ({
                countryId,
              })),
            }
          : undefined,
        destinations: destinationIds?.length
          ? {
              create: (destinationIds || []).map((destinationId: string) => ({
                destinationId,
              })),
            }
          : undefined,
        universities: universityIds?.length
          ? {
              create: (universityIds || []).map((universityId: string) => ({
                universityId,
              })),
            }
          : undefined,
      } as any,
      include: {
        countries: { include: { country: true } },
        destinations: { include: { destination: true } },
        universities: { include: { university: true } },
        country: true,
        destination: true,
      } as any,
    });

    return Response.json(review, { status: 201 });
  } catch (error: any) {
    console.error("Error creating review:", error);
    return Response.json({ error: "Failed to create review" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, countryIds, destinationIds, universityIds, ...data } = body;

  if (!id) {
    return Response.json({ error: "ID is required" }, { status: 400 });
  }

  try {
    const result = await prisma.$transaction(async (tx) => {
      // Delete existing country associations
      await (tx as any).reviewCountry.deleteMany({
        where: { reviewId: id },
      });
      await (tx as any).reviewDestination.deleteMany({
        where: { reviewId: id },
      });
      await (tx as any).reviewUniversity.deleteMany({
        where: { reviewId: id },
      });

      // Update review
      const review = await (tx as any).review.update({
        where: { id },
        data: {
          ...data,
          countries: countryIds?.length
            ? {
                create: (countryIds || []).map((countryId: string) => ({
                  countryId,
                })),
              }
            : undefined,
          destinations: destinationIds?.length
            ? {
                create: (destinationIds || []).map((destinationId: string) => ({
                  destinationId,
                })),
              }
            : undefined,
          universities: universityIds?.length
            ? {
                create: (universityIds || []).map((universityId: string) => ({
                  universityId,
                })),
              }
            : undefined,
        },
        include: {
          countries: { include: { country: true } },
          destinations: { include: { destination: true } },
          universities: { include: { university: true } },
        } as any,
      });

      return review;
    });

    return Response.json(result, { status: 200 });
  } catch (error: any) {
    console.error("Error updating testimonial:", error);
    return Response.json(
      { error: "Failed to update testimonial" },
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

  return handleDelete(id, prisma.review, {
    revalidatePaths: ["/dashboard/testimonials"],
  });
}
