import { z } from "zod";

export const reviewSchema = z.object({
  reviewType: z.enum(["GMB", "STUDENT", "OTHER"]).default("STUDENT"),
  name: z.string().min(1, "Name is required").max(100),
  message: z.string().min(1, "Message is required").max(1000),
  image: z
    .union([
      z.string().url("Image must be a valid URL"),
      z.literal(""),
      z.null(),
      z.undefined(),
    ])
    .optional()
    .nullable(),
  rating: z.number().int().min(1).max(5).optional().nullable(),
  url: z.string().url("URL must be valid").optional().nullable(),
  publishedAt: z.string().optional().nullable(),
  countryIds: z.array(z.string()).default([]),
  countryId: z.string().optional().nullable(),
  destinationId: z.string().optional().nullable(),
});

// Keep testimonialSchema for backward compatibility
export const testimonialSchema = reviewSchema;
