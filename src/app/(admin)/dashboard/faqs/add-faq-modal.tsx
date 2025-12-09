"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/Modal";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { useAppForm } from "@/hooks/hooks";
import { faqSchema } from "@/schemas/faq";
import { toast } from "sonner";
import z from "zod";
import { createEntityApi } from "@/lib/api-client";
import { CountrySelect } from "@/components/ui/region-select";

type FormData = z.infer<typeof faqSchema>;

const faqApi = createEntityApi<FormData & { id: string }>("/api/faqs");

const FAQFormModal = ({
  isEditing,
  selectedFAQ,
  onClose,
  onSuccess,
}: {
  isEditing?: boolean;
  selectedFAQ?: {
    id: string;
    question: string;
    answer: string;
    countries?: Array<{ country?: { id: string }; countryId?: string }>;
  };
  onClose: () => void;
  onSuccess?: () => void;
}) => {
  const isOpen = true;
  const [countryIds, setCountryIds] = useState<string[]>(
    selectedFAQ?.countries?.map(
      (r: { country?: { id: string }; countryId?: string }) =>
        r.country?.id || r.countryId || ""
    ) || []
  );

  const form = useAppForm({
    defaultValues: {
      question: selectedFAQ?.question || "",
      answer: selectedFAQ?.answer || "",
      countryIds: countryIds,
    } satisfies FormData as FormData,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    validators: { onSubmit: faqSchema as any },
    onSubmit: async ({ value }) => {
      try {
        let response;
        const submitData = {
          ...value,
          countryIds: countryIds,
        };
        if (isEditing && selectedFAQ?.id) {
          response = await faqApi.update(selectedFAQ.id, submitData);
        } else {
          response = await faqApi.create(submitData);
        }

        if (response.error) {
          toast.error(response.error);
          return;
        }

        toast.success(
          isEditing ? "FAQ updated successfully" : "FAQ created successfully"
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

  useEffect(() => {
    if (selectedFAQ) {
      form.setFieldValue("question", selectedFAQ.question || "");
      form.setFieldValue("answer", selectedFAQ.answer || "");
      const countries = selectedFAQ.countries || [];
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
      setCountryIds([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFAQ]);

  return (
    <Modal
      isOpen={isOpen}
      title={isEditing ? "Edit FAQ" : "Add FAQ"}
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.AppField name="question">
            {(field) => <field.Input label="Question" />}
          </form.AppField>
          <form.AppField name="answer">
            {(field) => <field.Textarea label="Answer" />}
          </form.AppField>
          <CountrySelect
            value={countryIds}
            onChange={setCountryIds}
            label="Countries"
          />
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

export default FAQFormModal;
