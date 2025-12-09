"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/Modal";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { useAppForm } from "@/hooks/hooks";
import { destinationSchema } from "@/schemas/destination";
import { toast } from "sonner";
import z from "zod";
import { createEntityApi } from "@/lib/api-client";
 
import { CountrySelect } from "@/components/ui/region-select";
import { ImageUpload } from "@/components/ui/image-upload";
import { Destination } from "../../../../../prisma/src/generated/prisma/browser";

type FormData = z.infer<typeof destinationSchema>;

const destinationApi = createEntityApi<{ id: string }>("/api/destinations");

// no-op

const DestinationFormModal = ({
  isEditing,
  selectedDestination,
  onClose,
  onSuccess,
}: {
  isEditing?: boolean;
  selectedDestination?: Destination & { 
    country?: { name: string };
    countries?: Array<{ country: { id: string } }>;
    thumbnail?: string | null;
  };
  onClose: () => void;
  onSuccess?: () => void;
}) => {
  const isOpen = true;
  const [countryIds, setCountryIds] = useState<string[]>([]);
  // removed studyCountry selection
  // CountrySelect handles its own data fetch

  const form = useAppForm({
    defaultValues: {
      name: selectedDestination?.name || "",
      slug: selectedDestination?.slug || "",
      countryIds: selectedDestination?.countries?.map((c) => c.country.id) || [],
      heroTitle: selectedDestination?.heroTitle || "",
      heroSubtitle: selectedDestination?.heroSubtitle || "",
      thumbnail: selectedDestination?.thumbnail || "",
      whyChoose: selectedDestination?.whyChoose || "",
      topUniversities: selectedDestination?.topUniversities || "",
      campusAndCommunity: selectedDestination?.campusAndCommunity || "",
      destinationLife: selectedDestination?.destinationLife || "",
      metaTitle: selectedDestination?.metaTitle || "",
      metaDescription: selectedDestination?.metaDescription || "",
      metaKeywords: selectedDestination?.metaKeywords || "",
    } satisfies FormData as FormData,
    validators: { onSubmit: destinationSchema },
    onSubmit: async ({ value }) => {
      try {
        let response;
        const submitData = {
          ...value,
          countryIds: countryIds,
          metaTitle: value.metaTitle || null,
          metaDescription: value.metaDescription || null,
          metaKeywords: value.metaKeywords || null,
        };

        if (isEditing && selectedDestination?.id) {
          response = await destinationApi.update(
            selectedDestination.id,
            submitData as unknown as Record<string, unknown>
          );
        } else {
          response = await destinationApi.create(
            submitData as unknown as Record<string, unknown>
          );
        }

        if (response.error) {
          toast.error(response.error);
          return;
        }

        toast.success(
          isEditing
            ? "Destination updated successfully"
            : "Destination created successfully"
        );
        form.reset();
        setCountryIds([]);
        onClose();
        onSuccess?.();
      } catch (err) {
        toast.error("Request failed");
        console.error(err);
      }
    },
  });

  // removed studyCountry data fetch

  useEffect(() => {
    if (selectedDestination) {
      const initialCountryIds =
        selectedDestination.countries?.map((c) => c.country.id) || [];
      setCountryIds(initialCountryIds);

      const values: Partial<FormData> = {
        name: selectedDestination.name || "",
        slug: selectedDestination.slug || "",
        countryIds: initialCountryIds,
        heroTitle: selectedDestination.heroTitle || "",
        heroSubtitle: selectedDestination.heroSubtitle || "",
        thumbnail: selectedDestination.thumbnail || "",
        whyChoose: selectedDestination.whyChoose || "",
        topUniversities: selectedDestination.topUniversities || "",
        campusAndCommunity: selectedDestination.campusAndCommunity || "",
        destinationLife: selectedDestination.destinationLife || "",
        metaTitle: selectedDestination.metaTitle || "",
        metaDescription: selectedDestination.metaDescription || "",
        metaKeywords: selectedDestination.metaKeywords || "",
      };

      (Object.keys(values) as Array<keyof FormData>).forEach((key) => {
        if (values[key] !== undefined) {
          form.setFieldValue(key, values[key]);
        }
      });
    } else {
      setCountryIds([]);
      form.reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDestination]);

  return (
    <Modal
      isOpen={isOpen}
      title={isEditing ? "Edit Destination" : "Add Destination"}
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.AppField name="name">
            {(field) => <field.Input label="Name" />}
          </form.AppField>
          <form.AppField name="slug">
            {(field) => <field.Input label="Slug" />}
          </form.AppField>

          {/* studyCountry selection removed */}

          <form.AppField name="countryIds">
            {(field) => (
              <CountrySelect
                value={countryIds}
                onChange={(ids) => {
                  setCountryIds(ids);
                  field.handleChange(ids);
                }}
                label="Select Countries"
              />
            )}
          </form.AppField>
          <form.AppField name="heroTitle">
            {(field) => <field.Input label="Hero Title" />}
          </form.AppField>
          <form.AppField name="heroSubtitle">
            {(field) => <field.Input label="Hero Subtitle" />}
          </form.AppField>
          <form.AppField name="thumbnail">
            {(field) => (
              <ImageUpload
                value={field.state.value || ""}
                onChange={field.handleChange}
                label="Thumbnail Image"
                folder="destinations"
              />
            )}
          </form.AppField>
          <form.AppField name="whyChoose">
            {(field) => <field.Textarea label="Why choose?" />}
          </form.AppField>
          <form.AppField name="topUniversities">
            {(field) => <field.Textarea label="Top Universities" />}
          </form.AppField>
          <form.AppField name="campusAndCommunity">
            {(field) => <field.Textarea label="Campus and Community" />}
          </form.AppField>
          <form.AppField name="destinationLife">
            {(field) => <field.Textarea label="Destination Life" />}
          </form.AppField>
          <form.AppField name="metaTitle">
            {(field) => <field.Input label="Meta Title" />}
          </form.AppField>
          <form.AppField name="metaDescription">
            {(field) => <field.Textarea label="Meta Description" />}
          </form.AppField>
          <form.AppField name="metaKeywords">
            {(field) => <field.Input label="Meta Keywords" />}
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

export default DestinationFormModal;
