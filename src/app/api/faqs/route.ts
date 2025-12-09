/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleGetMany, handleDelete } from "@/lib/api-helpers";

export async function GET(req: NextRequest) {
  return handleGetMany(req, prisma.fAQ, {
    searchFields: ["question", "answer"],
    defaultSort: { createdAt: "desc" },
    include: { countries: { include: { country: true } } },
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { question, answer, countryIds, destinationIds, universityIds } = body;

  if (!question || !answer) {
    return Response.json(
      { error: "Question and answer are required" },
      { status: 400 }
    );
  }

  try {
    const faq = await prisma.fAQ.create({
      data: {
        question,
        answer,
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
      } as any,
    });

    return Response.json(faq, { status: 201 });
  } catch (error: any) {
    console.error("Error creating FAQ:", error);
    return Response.json({ error: "Failed to create FAQ" }, { status: 500 });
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
      await (tx as any).fAQCountry.deleteMany({
        where: { faqId: id },
      });
      await (tx as any).fAQDestination.deleteMany({ where: { faqId: id } });
      await (tx as any).fAQUniversity.deleteMany({ where: { faqId: id } });

      // Update FAQ
      const faq = await tx.fAQ.update({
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

      return faq;
    });

    return Response.json(result, { status: 200 });
  } catch (error: any) {
    console.error("Error updating FAQ:", error);
    return Response.json({ error: "Failed to update FAQ" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const { id } = body;

  if (!id) {
    return Response.json({ error: "ID is required" }, { status: 400 });
  }

  return handleDelete(id, prisma.fAQ, {
    revalidatePaths: ["/dashboard/faqs"],
  });
}
