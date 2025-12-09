"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/Modal";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { useAppForm } from "@/hooks/hooks";
import { testimonialSchema } from "@/schemas/testimonial";
import { toast } from "sonner";
import z from "zod";
import { createEntityApi } from "@/lib/api-client";
import { ImageUpload } from "@/components/ui/image-upload";
import { CountrySelect } from "@/components/ui/region-select";
import { SelectItem } from "@/components/ui/select";
import { apiClient } from "@/lib/api-client";

type FormData = z.infer<typeof testimonialSchema>;

const testimonialApi = createEntityApi<FormData & { id: string }>(
  "/api/testimonials"
);

const TestimonialFormModal = ({
  isEditing,
  selectedTestimonial,
  onClose,
  onSuccess,
}: {
  isEditing?: boolean;
  selectedTestimonial?: {
    id: string;
    reviewType?: "GMB" | "STUDENT" | "OTHER";
    name: string;
    message: string;
    image?: string | null;
    rating?: number | null;
    url?: string | null;
    publishedAt?: string | null;
    countryId?: string | null;
    destinationId?: string | null;
    countries?: Array<{ country?: { id: string }; countryId?: string }>;
  };
  onClose: () => void;
  onSuccess?: () => void;
}) => {
  const isOpen = true;
  const [imageUrl, setImageUrl] = useState<string>(
    selectedTestimonial?.image || ""
  );
  const [countryIds, setCountryIds] = useState<string[]>(
    (
      selectedTestimonial?.countries?.map(
        (r: { country?: { id: string }; countryId?: string }) =>
          r.country?.id || r.countryId || ""
      ) || []
    ).filter((id) => id !== "")
  );
  const [countries, setCountries] = useState<{ id: string; name: string }[]>(
    []
  );
  const [destinations, setDestinations] = useState<
    { id: string; name: string }[]
  >([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [cRes, dRes] = await Promise.all([
          apiClient.get<{ data: { id: string; name: string }[] }>(
            "/api/countries",
            { limit: "1000" }
          ),
          apiClient.get<{ data: { id: string; name: string }[] }>(
            "/api/destinations",
            { limit: "1000" }
          ),
        ]);
        if (cRes.data) {
          const arr = Array.isArray(cRes.data)
            ? cRes.data
            : (cRes.data as { data?: { id: string; name: string }[] })?.data ||
              [];
          setCountries(arr);
        }
        if (dRes.data) {
          const arr = Array.isArray(dRes.data)
            ? dRes.data
            : (dRes.data as { data?: { id: string; name: string }[] })?.data ||
              [];
          setDestinations(arr);
        }
      } catch (e) {
        console.error(e);
      }
    };
    load();
  }, []);

  const form = useAppForm({
    defaultValues: {
      reviewType: (selectedTestimonial?.reviewType || "STUDENT") as
        | "GMB"
        | "STUDENT"
        | "OTHER",
      name: selectedTestimonial?.name || "",
      message: selectedTestimonial?.message || "",
      image: selectedTestimonial?.image || "",
      rating: selectedTestimonial?.rating || null,
      url: selectedTestimonial?.url || "",
      publishedAt: selectedTestimonial?.publishedAt || "",
      countryId: selectedTestimonial?.countryId || "",
      destinationId: selectedTestimonial?.destinationId || "",
      countryIds: countryIds,
    } satisfies FormData as FormData,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    validators: { onSubmit: testimonialSchema as any },
    onSubmit: async ({ value }) => {
      try {
        // Use imageUrl state which is synced with ImageUpload component
        const submitData = {
          reviewType: value.reviewType,
          name: value.name,
          message: value.message,
          image: imageUrl && imageUrl.trim() !== "" ? imageUrl : null,
          rating: value.rating || null,
          url: value.url || null,
          publishedAt: value.publishedAt || null,
          countryId: value.countryId || null,
          destinationId: value.destinationId || null,
          countryIds: countryIds,
        };

        console.log("Submitting review:", submitData);

        let response;
        if (isEditing && selectedTestimonial?.id) {
          response = await testimonialApi.update(
            selectedTestimonial.id,
            submitData
          );
        } else {
          response = await testimonialApi.create(submitData);
        }

        if (response.error) {
          console.error("API Error:", response.error);
          toast.error(response.error);
          return;
        }

        toast.success(
          isEditing
            ? "Review updated successfully"
            : "Review created successfully"
        );
        form.reset();
        setImageUrl("");
        setCountryIds([]);
        onClose();
        onSuccess?.();
      } catch (err) {
        console.error("Review submission error:", err);
        toast.error(err instanceof Error ? err.message : "Request failed");
      }
    },
  });

  useEffect(() => {
    if (selectedTestimonial) {
      form.setFieldValue(
        "reviewType",
        (selectedTestimonial.reviewType || "STUDENT") as
          | "GMB"
          | "STUDENT"
          | "OTHER"
      );
      form.setFieldValue("name", selectedTestimonial.name || "");
      form.setFieldValue("message", selectedTestimonial.message || "");
      const image = selectedTestimonial.image || "";
      setImageUrl(image);
      form.setFieldValue("image", image);
      form.setFieldValue("rating", selectedTestimonial.rating || null);
      form.setFieldValue("url", selectedTestimonial.url || "");
      form.setFieldValue("publishedAt", selectedTestimonial.publishedAt || "");
      form.setFieldValue("countryId", selectedTestimonial.countryId || "");
      form.setFieldValue(
        "destinationId",
        selectedTestimonial.destinationId || ""
      );
      const countries = selectedTestimonial.countries || [];
      const initialCountryIds = countries
        .map(
          (r: { country?: { id: string }; countryId?: string }) =>
            r.country?.id || r.countryId || ""
        )
        .filter((id) => id !== "");
      setCountryIds(initialCountryIds);
      form.setFieldValue("countryIds", initialCountryIds);
    } else {
      form.reset();
      setImageUrl("");
      setCountryIds([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTestimonial]);

  // Sync form's image field with imageUrl state when image is uploaded
  useEffect(() => {
    form.setFieldValue("image", imageUrl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageUrl]);

  const reviewType = form.getFieldValue("reviewType") as
    | "GMB"
    | "STUDENT"
    | "OTHER";

  return (
    <Modal
      isOpen={isOpen}
      title={isEditing ? "Edit Review" : "Add Review"}
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.AppField name="reviewType">
            {(field) => (
              <field.Select label="Review Type">
                <SelectItem value="STUDENT">Student</SelectItem>
                <SelectItem value="GMB">GMB (Google My Business)</SelectItem>
                <SelectItem value="OTHER">Other</SelectItem>
              </field.Select>
            )}
          </form.AppField>
          <form.AppField name="name">
            {(field) => <field.Input label="Name" />}
          </form.AppField>
          <ImageUpload
            value={imageUrl}
            onChange={setImageUrl}
            folder="testimonials"
            label="Profile Image"
          />
          {(reviewType === "GMB" || reviewType === "OTHER") && (
            <>
              <form.AppField name="rating">
                {(field) => (
                  <field.Input
                    label="Rating (1-5)"
                    type="number"
                    min="1"
                    max="5"
                  />
                )}
              </form.AppField>
              <form.AppField name="url">
                {(field) => <field.Input label="Review URL" />}
              </form.AppField>
              <form.AppField name="publishedAt">
                {(field) => <field.Input label="Published At (YYYY-MM-DD)" />}
              </form.AppField>
              <form.AppField name="countryId">
                {(field) => (
                  <field.Select label="Country (Optional)">
                    <SelectItem value="">-- None --</SelectItem>
                    {countries.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </field.Select>
                )}
              </form.AppField>
              <form.AppField name="destinationId">
                {(field) => (
                  <field.Select label="Destination (Optional)">
                    <SelectItem value="">-- None --</SelectItem>
                    {destinations.map((d) => (
                      <SelectItem key={d.id} value={d.id}>
                        {d.name}
                      </SelectItem>
                    ))}
                  </field.Select>
                )}
              </form.AppField>
            </>
          )}
          {reviewType === "STUDENT" && (
            <CountrySelect
              value={countryIds}
              onChange={setCountryIds}
              label="Select Countries"
            />
          )}
          <form.AppField name="message">
            {(field) => <field.Textarea label="Message" />}
          </form.AppField>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{isEditing ? "Update" : "Create"}</Button>
          </div>
        </FieldGroup>
      </form>
    </Modal>
  );
};

export default TestimonialFormModal;
