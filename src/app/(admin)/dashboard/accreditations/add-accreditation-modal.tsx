/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Modal from "@/components/Modal";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { useAppForm } from "@/hooks/hooks";
import { toast } from "sonner";
import z from "zod";
import { createEntityApi } from "@/lib/api-client";

const accreditationSchema = z.object({
  name: z.string().min(1, "Name is required").max(150),
  logo: z.string().url().optional().nullable(),
  website: z.string().url().optional().nullable(),
  sortOrder: z.number().int().optional().nullable(),
});

type FormData = z.infer<typeof accreditationSchema>;

const api = createEntityApi<{ id: string }>("/api/accreditations");

export default function AccreditationFormModal({
  isEditing,
  selected,
  onClose,
  onSuccess,
}: {
  isEditing?: boolean;
  selected?: { id: string } & Partial<FormData>;
  onClose: () => void;
  onSuccess?: () => void;
}) {
  const isOpen = true;

  const form = useAppForm({
    defaultValues: {
      name: selected?.name || "",
      logo: selected?.logo || "",
      website: selected?.website || "",
      sortOrder: selected?.sortOrder ?? null,
    } as unknown as FormData,
    validators: { onSubmit: accreditationSchema as any },
    onSubmit: async ({ value }) => {
      try {
        const payload = {
          ...value,
          logo: value.logo || null,
          website: value.website || null,
          sortOrder:
            typeof value.sortOrder === "number" ? value.sortOrder : null,
        } as Record<string, unknown>;

        const res =
          isEditing && selected?.id
            ? await api.update(selected.id, payload)
            : await api.create(payload);

        if (res.error) return toast.error(res.error);
        toast.success(
          isEditing ? "Accreditation updated" : "Accreditation created"
        );
        onClose();
        onSuccess?.();
      } catch (e) {
        toast.error("Request failed");
        console.error(e);
      }
    },
  });

  return (
    <Modal
      isOpen={isOpen}
      title={isEditing ? "Edit Accreditation" : "Add Accreditation"}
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
          <form.AppField name="logo">
            {(field) => <field.Input label="Logo URL" />}
          </form.AppField>
          <form.AppField name="website">
            {(field) => <field.Input label="Website URL" />}
          </form.AppField>
          <form.AppField name="sortOrder">
            {(field) => <field.Input label="Sort Order" type="number" />}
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
}
