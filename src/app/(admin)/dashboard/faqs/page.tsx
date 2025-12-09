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

import { toast } from "sonner";
import { createEntityApi } from "@/lib/api-client";
import FAQFormModal from "./add-faq-modal";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  createdAt: string;
  updatedAt: string;
  countries?: Array<{ country?: { id: string }; countryId?: string }>;
}

const faqApi = createEntityApi<FAQ>("/api/faqs");

const FAQsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedFAQ, setSelectedFAQ] = useState<FAQ | undefined>();

  const { table, isLoading, error, pagination, refetch } = useDataTable<FAQ>({
    endpoint: "/api/faqs",
    columns: [],
    enableServerSidePagination: true,
    enableServerSideSorting: true,
    enableServerSideFiltering: true,
    pageSize: 10,
    filterColumnKey: "question",
  });

  const handleDelete = useCallback(
    async (faq: FAQ) => {
      if (!confirm(`Are you sure you want to delete this FAQ?`)) {
        return;
      }

      const response = await faqApi.delete(faq.id);
      if (response.error) {
        toast.error(response.error);
      } else {
        toast.success("FAQ deleted successfully");
        refetch();
      }
    },
    [refetch]
  );

  const columns: ColumnDef<FAQ>[] = useMemo(
    () => [
      {
        accessorKey: "question",
        header: "Question",
        enableSorting: true,
        cell: ({ row }) => (
          <div className="max-w-md truncate">{row.original.question}</div>
        ),
      },
      {
        accessorKey: "answer",
        header: "Answer",
        enableSorting: false,
        cell: ({ row }) => (
          <div className="max-w-md truncate">{row.original.answer}</div>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "Created",
        cell: ({ row }) => {
          return new Date(row.original.createdAt).toLocaleDateString();
        },
        enableSorting: true,
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const faq = row.original;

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
                    setSelectedFAQ(faq);
                    setIsModalOpen(true);
                  }}
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() => handleDelete(faq)}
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
    setSelectedFAQ(undefined);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
    setSelectedFAQ(undefined);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">FAQs</h1>
        <p className="text-muted-foreground">
          Manage frequently asked questions
        </p>
      </div>

      {isModalOpen && (
        <FAQFormModal
          isEditing={isEditing}
          selectedFAQ={selectedFAQ}
          onClose={handleCloseModal}
          onSuccess={refetch}
        />
      )}

      <DataTable
        table={table}
        columns={columns}
        filterColumnKey="question"
        filterPlaceholder="Filter FAQs..."
        isLoading={isLoading}
        error={error}
        pagination={pagination}
        toolbar={
          <Button onClick={handleOpenModal}>
            <Plus className="mr-2 h-4 w-4" />
            Add FAQ
          </Button>
        }
      />
    </div>
  );
};

export default FAQsPage;
