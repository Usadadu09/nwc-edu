"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { FormInput, FormTextarea, FormSelect } from "./form";
import { Button } from "./ui/button";
import { SelectItem } from "./ui/select";
import { toast } from "sonner";

type ApplyNowFormData = {
  name: string;
  email: string;
  phone: string;
  destination: string;
  message: string;
};

import { cn } from "@/lib/utils";

type ApplyNowFormProps = {
  countryId?: string;
  destinationId?: string;
  officeSlug?: string;
  className?: string;
};

export function ApplyNowForm({ countryId, destinationId, officeSlug, className }: ApplyNowFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { control, handleSubmit, reset } = useForm<ApplyNowFormData>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      destination: destinationId || "",
      message: "",
    },
  });

  const onSubmit = async (data: ApplyNowFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          countryId,
          destinationId: data.destination || destinationId,
          interestJson: {
            message: data.message,
            source: "global-office",
            officeSlug,
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit application");
      }

      toast.success("Application submitted successfully! We'll contact you soon.");
      reset();
    } catch (error) {
      console.error("Error submitting application:", error);
      toast.error("Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={cn("sticky top-24 bg-card border border-border rounded-2xl p-6 shadow-lg", className)}>
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-foreground mb-2">Apply Now</h3>
        <p className="text-sm text-muted-foreground">
          Fill out the form below and our team will get back to you shortly.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormInput
          control={control}
          name="name"
          label="Full Name"
          description="Enter your full name"
        />

        <FormInput
          control={control}
          name="email"
          label="Email Address"
          description="We'll never share your email"
        />

        <FormInput
          control={control}
          name="phone"
          label="Phone Number"
          description="Include country code"
        />

        <FormSelect
          control={control}
          name="destination"
          label="Study Destination"
          description="Where do you want to study?"
        >
          <SelectItem value="uk">United Kingdom</SelectItem>
          <SelectItem value="australia">Australia</SelectItem>
          <SelectItem value="canada">Canada</SelectItem>
          <SelectItem value="usa">United States</SelectItem>
          <SelectItem value="denmark">Denmark</SelectItem>
          <SelectItem value="sweden">Sweden</SelectItem>
          <SelectItem value="malaysia">Malaysia</SelectItem>
          <SelectItem value="other">Other</SelectItem>
        </FormSelect>

        <FormTextarea
          control={control}
          name="message"
          label="Message (Optional)"
          description="Tell us about your study plans"
        />

        <Button
          type="submit"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          By submitting this form, you agree to our terms and conditions.
        </p>
      </div>
    </div>
  );
}
