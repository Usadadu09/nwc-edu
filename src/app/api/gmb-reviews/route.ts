/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleGetMany, handleDelete } from "@/lib/api-helpers";

// This API route is kept for backward compatibility
// It now uses the unified Review model but defaults to GMB review type
export async function GET(req: NextRequest) {
  return handleGetMany(req, prisma.review, {
    searchFields: ["name", "message"],
    defaultSort: { publishedAt: "desc" },
    include: {
      countries: { include: { country: true } },
      country: true,
      destination: true,
    },
    // Filter to only GMB reviews for backward compatibility
    where: { reviewType: "GMB" },
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    author,
    rating,
    content,
    url,
    publishedAt,
    countryId,
    destinationId,
  } = body;

  // Map old GMBReview fields to new Review model
  const reviewData = {
    reviewType: "GMB" as const,
    name: author || "Unknown",
    message: content || "",
    rating: rating ? parseInt(rating) : null,
    url: url || null,
    publishedAt: publishedAt ? new Date(publishedAt) : null,
    countryId: countryId || null,
    destinationId: destinationId || null,
  };

  try {
    const review = await prisma.review.create({
      data: reviewData,
      include: {
        country: true,
        destination: true,
      },
    });

    return Response.json(review, { status: 201 });
  } catch (error: any) {
    console.error("Error creating review:", error);
    return Response.json({ error: "Failed to create review" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const {
    id,
    author,
    content,
    rating,
    url,
    publishedAt,
    countryId,
    destinationId,
    ...data
  } = body;

  if (!id) {
    return Response.json({ error: "ID is required" }, { status: 400 });
  }

  // Map old GMBReview fields to new Review model
  const updateData: any = {
    ...data,
    reviewType: "GMB",
    name: author !== undefined ? author : undefined,
    message: content !== undefined ? content : undefined,
    rating:
      rating !== undefined ? (rating ? parseInt(rating) : null) : undefined,
    url: url !== undefined ? url : undefined,
    publishedAt:
      publishedAt !== undefined
        ? publishedAt
          ? new Date(publishedAt)
          : null
        : undefined,
    countryId: countryId !== undefined ? countryId : undefined,
    destinationId: destinationId !== undefined ? destinationId : undefined,
  };

  // Remove undefined values
  Object.keys(updateData).forEach((key) => {
    if (updateData[key] === undefined) {
      delete updateData[key];
    }
  });

  try {
    const review = await prisma.review.update({
      where: { id },
      data: updateData,
      include: {
        country: true,
        destination: true,
      },
    });

    return Response.json(review, { status: 200 });
  } catch (error: any) {
    console.error("Error updating review:", error);
    return Response.json({ error: "Failed to update review" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const { id } = body;

  if (!id) {
    return Response.json({ error: "ID is required" }, { status: 400 });
  }

  return handleDelete(id, prisma.review, {
    revalidatePaths: ["/dashboard/reviews", "/dashboard/testimonials"],
  });
}
