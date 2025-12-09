"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/Modal";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { useAppForm } from "@/hooks/hooks";
import { scholarshipSchema } from "@/schemas/scholarship";
import { toast } from "sonner";
import z from "zod";
import { createEntityApi } from "@/lib/api-client";
import { apiClient } from "@/lib/api-client";
import { FormBase } from "@/components/form/FormBase";
import { Input } from "@/components/ui/input";
import { SelectItem } from "@/components/ui/select";

type FormData = z.infer<typeof scholarshipSchema>;

const scholarshipApi = createEntityApi<FormData & { id: string }>(
  "/api/scholarships"
);

interface University {
  id: string;
  name: string;
}

interface Destination {
  id: string;
  name: string;
}

const ScholarshipFormModal = ({
  isEditing,
  selectedScholarship,
  onClose,
  onSuccess,
}: {
  isEditing?: boolean;
  selectedScholarship?: {
    id: string;
    title: string;
    slug: string;
    description?: string | null;
    amount?: number | null;
    eligibility?: string | null;
    deadline?: string | null;
    universityId?: string | null;
    destinationId: string;
    metaTitle?: string | null;
    metaDescription?: string | null;
    metaKeywords?: string | null;
  };
  onClose: () => void;
  onSuccess?: () => void;
}) => {
  const isOpen = true;
  const [universities, setUniversities] = useState<University[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [uniRes, destRes] = await Promise.all([
          apiClient.get<{ data: University[] }>("/api/universities", {
            limit: "1000",
          }),
          apiClient.get<{ data: Destination[] }>("/api/destinations", {
            limit: "1000",
          }),
        ]);

        if (uniRes.data) {
          setUniversities(
            Array.isArray(uniRes.data) ? uniRes.data : uniRes.data.data || []
          );
        }
        if (destRes.data) {
          setDestinations(
            Array.isArray(destRes.data) ? destRes.data : destRes.data.data || []
          );
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };
    fetchData();
  }, []);

  const form = useAppForm({
    defaultValues: {
      title: selectedScholarship?.title || "",
      slug: selectedScholarship?.slug || "",
      description: selectedScholarship?.description || "",
      amount: selectedScholarship?.amount?.toString() || "",
      eligibility: selectedScholarship?.eligibility || "",
      deadline: selectedScholarship?.deadline
        ? new Date(selectedScholarship.deadline).toISOString().slice(0, 16)
        : "",
      universityId: selectedScholarship?.universityId || "",
      destinationId: selectedScholarship?.destinationId || "",
      metaTitle: selectedScholarship?.metaTitle || "",
      metaDescription: selectedScholarship?.metaDescription || "",
      metaKeywords: selectedScholarship?.metaKeywords || "",
    } satisfies Partial<FormData> as Partial<FormData>,
    validators: { onSubmit: scholarshipSchema },
    onSubmit: async ({ value }) => {
      try {
        let response;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const submitData: any = {
          ...value,
          amount: value.amount ? parseFloat(value.amount) : null,
          deadline: value.deadline || null,
          universityId: value.universityId || null,
          metaTitle: value.metaTitle || null,
          metaDescription: value.metaDescription || null,
          metaKeywords: value.metaKeywords || null,
        };

        if (isEditing && selectedScholarship?.id) {
          response = await scholarshipApi.update(
            selectedScholarship.id,
            submitData
          );
        } else {
          response = await scholarshipApi.create(submitData);
        }

        if (response.error) {
          toast.error(response.error);
          return;
        }

        toast.success(
          isEditing
            ? "Scholarship updated successfully"
            : "Scholarship created successfully"
        );
        form.reset();
        onClose();
        onSuccess?.();
      } catch (err) {
        toast.error("Request failed");
        console.error(err);
      }
    },
  });

  useEffect(() => {
    if (selectedScholarship) {
      form.setFieldValue("title", selectedScholarship.title || "");
      form.setFieldValue("slug", selectedScholarship.slug || "");
      form.setFieldValue("description", selectedScholarship.description || "");
      if (
        selectedScholarship.amount !== undefined &&
        selectedScholarship.amount !== null
      ) {
        form.setFieldValue("amount", selectedScholarship.amount.toString());
      }
      form.setFieldValue("eligibility", selectedScholarship.eligibility || "");
      form.setFieldValue(
        "deadline",
        selectedScholarship.deadline
          ? new Date(selectedScholarship.deadline).toISOString().slice(0, 16)
          : ""
      );
      form.setFieldValue(
        "universityId",
        selectedScholarship.universityId || ""
      );
      form.setFieldValue(
        "destinationId",
        selectedScholarship.destinationId || ""
      );
      form.setFieldValue("metaTitle", selectedScholarship.metaTitle || "");
      form.setFieldValue(
        "metaDescription",
        selectedScholarship.metaDescription || ""
      );
      form.setFieldValue(
        "metaKeywords",
        selectedScholarship.metaKeywords || ""
      );
    } else {
      form.reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedScholarship]);

  return (
    <Modal
      isOpen={isOpen}
      title={isEditing ? "Edit Scholarship" : "Add Scholarship"}
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.AppField name="title">
            {(field) => <field.Input label="Title" />}
          </form.AppField>
          <form.AppField name="slug">
            {(field) => <field.Input label="Slug" />}
          </form.AppField>
          <form.AppField name="destinationId">
            {(field) => (
              <field.Select label="Destination">
                {destinations.map((dest) => (
                  <SelectItem key={dest.id} value={dest.id}>
                    {dest.name}
                  </SelectItem>
                ))}
              </field.Select>
            )}
          </form.AppField>
          <form.AppField name="universityId">
            {(field) => (
              <field.Select label="University (Optional)">
   
                {universities.map((uni) => (
                  <SelectItem key={uni.id} value={uni.id}>
                    {uni.name}
                  </SelectItem>
                ))}
              </field.Select>
            )}
          </form.AppField>
          <form.AppField name="description">
            {(field) => <field.Textarea label="Description" />}
          </form.AppField>
          <form.AppField name="amount">
            {(field) => (
              <FormBase label="Amount (USD)">
                <Input
                  id={field.name}
                  name={field.name}
                  type="number"
                  step="0.01"
                  value={field.state.value || ""}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  aria-invalid={
                    field.state.meta.isTouched && !field.state.meta.isValid
                  }
                />
              </FormBase>
            )}
          </form.AppField>
          <form.AppField name="eligibility">
            {(field) => <field.Textarea label="Eligibility" />}
          </form.AppField>
          <form.AppField name="deadline">
            {(field) => (
              <FormBase label="Deadline">
                <Input
                  id={field.name}
                  name={field.name}
                  type="datetime-local"
                  value={field.state.value || ""}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  aria-invalid={
                    field.state.meta.isTouched && !field.state.meta.isValid
                  }
                />
              </FormBase>
            )}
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

export default ScholarshipFormModal;
