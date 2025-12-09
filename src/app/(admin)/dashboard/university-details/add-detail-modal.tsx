"use client";

import { useEffect, useMemo, useState } from "react";
import Modal from "@/components/Modal";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { useAppForm } from "@/hooks/hooks";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";
import { SelectItem } from "@/components/ui/select";
import z from "zod";

interface University {
  id: string;
  name: string;
}

interface UniversityDetail {
  id?: string;
  universityId: string;
  overview: string;
  ranking?: string | null;
  tuitionFees?: string | null;
  famousFor?: string | null;
  servicesHeading?: string | null;
  servicesDescription?: string | null;
  servicesImage?: string | null;
  entryRequirements: string;
}

const detailSchema = z.object({
  universityId: z.string().min(1, "University is required"),
  overview: z.string().min(1, "Overview is required"),
  ranking: z.string().optional(),
  tuitionFees: z.string().optional(),
  famousFor: z.string().optional(),
  servicesHeading: z.string().optional(),
  servicesDescription: z.string().optional(),
  servicesImage: z.string().optional(),
  entryRequirements: z.string().min(1, "Entry requirements are required"),
});

type UniversityDetailFormValues = z.infer<typeof detailSchema>;

const UniversityDetailModal = ({
  isEditing,
  selectedDetail,
  onClose,
  onSuccess,
}: {
  isEditing?: boolean;
  selectedDetail?: UniversityDetail;
  onClose: () => void;
  onSuccess?: () => void;
}) => {
  const [universities, setUniversities] = useState<University[]>([]);

  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        const response = await apiClient.get<{ data: University[] }>(
          "/api/universities",
          { limit: "1000" }
        );
        if (response.data) {
          setUniversities(
            Array.isArray(response.data)
              ? response.data
              : response.data.data || []
          );
        }
      } catch (error) {
        console.error("Failed to fetch universities:", error);
      }
    };
    fetchUniversities();
  }, []);

  const getDefaultValues: UniversityDetailFormValues = useMemo(
    () => ({
      universityId: selectedDetail?.universityId || "",
      overview: selectedDetail?.overview || "",
      ranking: selectedDetail?.ranking || "",
      tuitionFees: selectedDetail?.tuitionFees || "",
      famousFor: selectedDetail?.famousFor || "",
      servicesHeading: selectedDetail?.servicesHeading || "",
      servicesDescription: selectedDetail?.servicesDescription || "",
      servicesImage: selectedDetail?.servicesImage || "",
      entryRequirements: selectedDetail?.entryRequirements || "",
    }),
    [selectedDetail]
  );

  const toNullable = (value?: string) =>
    value && value.trim().length > 0 ? value.trim() : null;

  const form = useAppForm({
    defaultValues: getDefaultValues,
    validators: { onSubmit: detailSchema },
    onSubmit: async ({ value }) => {
      try {
        const endpoint = "/api/university-details";
        let response;
        const payload = {
          ...value,
          overview: value.overview.trim(),
          entryRequirements: value.entryRequirements.trim(),
          ranking: toNullable(value.ranking),
          tuitionFees: toNullable(value.tuitionFees),
          famousFor: toNullable(value.famousFor),
          servicesHeading: toNullable(value.servicesHeading),
          servicesDescription: toNullable(value.servicesDescription),
          servicesImage: toNullable(value.servicesImage),
        };

        if (isEditing && selectedDetail?.id) {
          response = await apiClient.put(endpoint, {
            id: selectedDetail.id,
            ...payload,
          });
        } else {
          response = await apiClient.post(endpoint, payload);
        }

        if (response.error) {
          toast.error(response.error);
          return;
        }

        toast.success(
          isEditing
            ? "University detail updated successfully"
            : "University detail created successfully"
        );
        onClose();
        onSuccess?.();
      } catch (err) {
        toast.error("Request failed");
        console.error(err);
      }
    },
  });

  useEffect(() => {
    form.reset(getDefaultValues);
  }, [getDefaultValues, form]);

  return (
    <Modal
      isOpen
      title={isEditing ? "Edit University Detail" : "Add University Detail"}
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.AppField name="universityId">
            {(field) => (
              <field.Select label="University">
                {universities.length === 0 ? (
                  <SelectItem value="__loading__" disabled>
                    Loading universities...
                  </SelectItem>
                ) : (
                  universities.map((uni) => (
                    <SelectItem key={uni.id} value={uni.id}>
                      {uni.name}
                    </SelectItem>
                  ))
                )}
              </field.Select>
            )}
          </form.AppField>

          <form.AppField name="overview">
            {(field) => <field.Textarea label="Overview" rows={4} />}
          </form.AppField>

          <form.AppField name="ranking">
            {(field) => <field.Input label="Ranking" />}
          </form.AppField>

          <form.AppField name="tuitionFees">
            {(field) => <field.Input label="Tuition Fees" />}
          </form.AppField>

          <form.AppField name="famousFor">
            {(field) => <field.Input label="Famous For" />}
          </form.AppField>

          <form.AppField name="servicesHeading">
            {(field) => <field.Input label="Services Heading" />}
          </form.AppField>

          <form.AppField name="servicesDescription">
            {(field) => (
              <field.Textarea label="Services Description" rows={3} />
            )}
          </form.AppField>

          <form.AppField name="servicesImage">
            {(field) => <field.Input label="Services Image URL" />}
          </form.AppField>

          <form.AppField name="entryRequirements">
            {(field) => <field.Textarea label="Entry Requirements" rows={4} />}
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

export default UniversityDetailModal;
