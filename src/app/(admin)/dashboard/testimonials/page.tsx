"use client";

import { useState, useMemo, useCallback } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataTable } from "@/components/table/data-table";
import { useDataTable } from "@/hooks/use-data-table";
import TestimonialFormModal from "./add-testimonial-modal";
import { toast } from "sonner";
import { createEntityApi } from "@/lib/api-client";
import Image from "next/image";

interface Review {
  id: string;
  reviewType?: "GMB" | "STUDENT" | "OTHER";
  name: string;
  message: string;
  image?: string | null;
  rating?: number | null;
  url?: string | null;
  publishedAt?: string | null;
  createdAt: string;
  countries?: Array<{ country?: { id: string }; countryId?: string }>;
  country?: { id: string; name: string } | null;
  destination?: { id: string; name: string } | null;
}

const reviewApi = createEntityApi<Review>("/api/testimonials");

const TestimonialsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedReview, setSelectedReview] = useState<Review | undefined>();

  const { table, isLoading, error, pagination, refetch } = useDataTable<Review>(
    {
      endpoint: "/api/testimonials",
      columns: [],
      enableServerSidePagination: true,
      enableServerSideSorting: true,
      enableServerSideFiltering: true,
      pageSize: 10,
      filterColumnKey: "name",
    }
  );

  const handleDelete = useCallback(
    async (review: Review) => {
      if (!confirm(`Are you sure you want to delete "${review.name}"?`)) {
        return;
      }

      const response = await reviewApi.delete(review.id);
      if (response.error) {
        toast.error(response.error);
      } else {
        toast.success("Review deleted successfully");
        refetch();
      }
    },
    [refetch]
  );

  const columns: ColumnDef<Review>[] = useMemo(
    () => [
      {
        accessorKey: "image",
        header: "Image",
        cell: ({ row }) => {
          const image = row.original.image;
          return image ? (
            <div className="relative w-12 h-12 rounded-full overflow-hidden">
              <Image src={image} alt="" fill className="object-cover" />
            </div>
          ) : (
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-xs text-muted-foreground">
              No Image
            </div>
          );
        },
      },
      {
        accessorKey: "reviewType",
        header: "Type",
        cell: ({ row }) => {
          const type = row.original.reviewType || "STUDENT";
          return (
            <span className="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {type}
            </span>
          );
        },
        enableSorting: true,
      },
      {
        accessorKey: "name",
        header: "Name",
        enableSorting: true,
      },
      {
        accessorKey: "rating",
        header: "Rating",
        cell: ({ row }) => {
          const rating = row.original.rating;
          return rating ? (
            <span className="font-medium">{rating}/5 ⭐</span>
          ) : (
            <span className="text-muted-foreground">-</span>
          );
        },
      },
      {
        accessorKey: "message",
        header: "Message",
        cell: ({ row }) => (
          <div className="max-w-md truncate">{row.original.message}</div>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "Created",
        cell: ({ row }) =>
          new Date(row.original.createdAt).toLocaleDateString(),
        enableSorting: true,
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const review = row.original;
          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    setIsEditing(true);
                    setSelectedReview(review);
                    setIsModalOpen(true);
                  }}
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() => handleDelete(review)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      },
    ],
    [handleDelete]
  );

  if (table.options.columns.length === 0) {
    table.setOptions((prev) => ({ ...prev, columns }));
  }

  const handleOpenModal = () => {
    setIsEditing(false);
    setSelectedReview(undefined);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
    setSelectedReview(undefined);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reviews</h1>
        <p className="text-muted-foreground">
          Manage all reviews (Student testimonials, GMB reviews, and others)
        </p>
      </div>

      {isModalOpen && (
        <TestimonialFormModal
          isEditing={isEditing}
          selectedTestimonial={
            selectedReview
              ? {
                  ...selectedReview,
                  countries:
                    selectedReview.countries?.map((c) => ({
                      countryId: c.country?.id || c.countryId,
                    })) || [],
                }
              : undefined
          }
          onClose={handleCloseModal}
          onSuccess={refetch}
        />
      )}

      <DataTable
        table={table}
        columns={columns}
        filterColumnKey="name"
        filterPlaceholder="Filter reviews..."
        isLoading={isLoading}
        error={error}
        pagination={pagination}
        toolbar={
          <Button onClick={handleOpenModal}>
            <Plus className="mr-2 h-4 w-4" />
            Add Review
          </Button>
        }
      />
    </div>
  );
};

export default TestimonialsPage;
