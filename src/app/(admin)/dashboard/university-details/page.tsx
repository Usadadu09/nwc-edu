"use client";

import { useMemo, useState, useCallback } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/table/data-table";
import { useDataTable } from "@/hooks/use-data-table";
import { createEntityApi } from "@/lib/api-client";
import { toast } from "sonner";
import { MoreHorizontal, Plus, Pencil, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import UniversityDetailModal from "./add-detail-modal";

interface UniversityDetail {
  id: string;
  universityId: string;
  overview: string;
  ranking?: string | null;
  tuitionFees?: string | null;
  famousFor?: string | null;
  servicesHeading?: string | null;
  servicesDescription?: string | null;
  servicesImage?: string | null;
  entryRequirements: string;
  university?: { name: string };
  createdAt: string;
  updatedAt: string;
}

export default function UniversityDetailsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState<
    UniversityDetail | undefined
  >();

  const endpoint = "/api/university-details";
  const api = useMemo(
    () => createEntityApi<UniversityDetail>(endpoint),
    [endpoint]
  );

  const { table, isLoading, error, pagination, refetch } =
    useDataTable<UniversityDetail>({
      endpoint,
      columns: [],
      enableServerSidePagination: true,
      enableServerSideSorting: true,
      pageSize: 10,
      filterColumnKey: "overview",
    });

  const handleDelete = useCallback(
    async (item: UniversityDetail) => {
      if (!confirm("Delete this item?")) return;
      const response = await api.delete(item.id);
      if (response.error) toast.error(response.error);
      else {
        toast.success("Deleted successfully");
        refetch();
      }
    },
    [api, refetch]
  );

  const handleOpenModal = () => {
    setIsEditing(false);
    setSelectedDetail(undefined);
    setIsModalOpen(true);
  };

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setIsEditing(false);
    setSelectedDetail(undefined);
  }, []);

  const handleEdit = (item: UniversityDetail) => {
    setIsEditing(true);
    setSelectedDetail(item);
    setIsModalOpen(true);
  };

  const columns: ColumnDef<UniversityDetail>[] = useMemo(
    () => [
      {
        accessorKey: "university.name",
        header: "University",
        cell: ({ row }) => row.original.university?.name ?? "—",
      },
      {
        accessorKey: "overview",
        header: "Overview",
        cell: ({ row }) => (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {row.original.overview}
          </p>
        ),
      },
      {
        accessorKey: "ranking",
        header: "Ranking",
        cell: ({ row }) => row.original.ranking || "—",
      },
      {
        accessorKey: "tuitionFees",
        header: "Tuition Fees",
        cell: ({ row }) => row.original.tuitionFees || "—",
      },
      {
        accessorKey: "famousFor",
        header: "Famous For",
        cell: ({ row }) => row.original.famousFor || "—",
      },
      {
        accessorKey: "entryRequirements",
        header: "Entry Requirements",
        cell: ({ row }) => (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {row.original.entryRequirements}
          </p>
        ),
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const item = row.original;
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
                <DropdownMenuItem onClick={() => handleEdit(item)}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() => handleDelete(item)}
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            University Details
          </h1>
          <p className="text-muted-foreground">
            Manage narrative details, rankings, tuition fees, and services for
            each university
          </p>
        </div>
        <Button onClick={handleOpenModal}>
          <Plus className="mr-2 h-4 w-4" /> Add Detail
        </Button>
      </div>

      {isModalOpen && (
        <UniversityDetailModal
          isEditing={isEditing}
          selectedDetail={selectedDetail}
          onClose={handleCloseModal}
          onSuccess={refetch}
        />
      )}

      <DataTable
        table={table}
        columns={columns}
        filterColumnKey="overview"
        filterPlaceholder="Filter by overview..."
        isLoading={isLoading}
        error={error}
        pagination={pagination}
        toolbar={
          <Button variant="outline" onClick={refetch} disabled={isLoading}>
            Refresh
          </Button>
        }
      />
    </div>
  );
}
